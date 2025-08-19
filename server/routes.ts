import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { insertTaskSchema } from "@shared/schema";
import { z } from "zod";
import { setupSwagger } from "./swagger";
import { validateBody, taskSchema, registerSchema, updateProfileSchema, changePasswordSchema, errorHandler } from "./validation";

export function registerRoutes(app: Express): Server {
  // Setup API documentation
  setupSwagger(app);
  
  // Sets up /api/register, /api/login, /api/logout, /api/user
  setupAuth(app);

  // Middleware to ensure user is authenticated
  const requireAuth = (req: any, res: any, next: any) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Authentication required" });
    }
    next();
  };

  // Task routes
  
  /**
   * @swagger
   * /api/tasks:
   *   get:
   *     summary: Get user tasks
   *     description: Get all tasks for the authenticated user (or all tasks if admin)
   *     security:
   *       - sessionAuth: []
   *     responses:
   *       200:
   *         description: List of tasks
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Task'
   *       401:
   *         description: Authentication required
   */
  app.get("/api/tasks", requireAuth, async (req, res, next) => {
    try {
      const user = req.user!;
      const isAdmin = user.role === 'admin';
      const tasks = await storage.getTasks(user.id, isAdmin);
      res.json(tasks);
    } catch (error) {
      next(error);
    }
  });

  // GET /api/tasks/stats - Get task statistics
  app.get("/api/tasks/stats", requireAuth, async (req, res, next) => {
    try {
      const user = req.user!;
      const isAdmin = user.role === 'admin';
      const stats = await storage.getTaskStats(user.id, isAdmin);
      res.json(stats);
    } catch (error) {
      next(error);
    }
  });

  /**
   * @swagger
   * /api/tasks:
   *   post:
   *     summary: Create a new task
   *     security:
   *       - sessionAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - title
   *             properties:
   *               title:
   *                 type: string
   *               description:
   *                 type: string
   *               status:
   *                 type: string
   *                 enum: [pending, in-progress, done]
   *               dueDate:
   *                 type: string
   *                 format: date-time
   *     responses:
   *       201:
   *         description: Task created successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Task'
   *       400:
   *         description: Invalid task data
   *       401:
   *         description: Authentication required
   */
  app.post("/api/tasks", requireAuth, validateBody(taskSchema), async (req, res, next) => {
    try {
      const user = req.user!;
      const taskData = {
        ...req.body,
        userId: user.id,
        dueDate: req.body.dueDate ? new Date(req.body.dueDate) : null,
      };

      const task = await storage.createTask(taskData);
      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  });

  // PUT /api/tasks/:id - Update a task
  app.put("/api/tasks/:id", requireAuth, validateBody(taskSchema.partial()), async (req, res, next) => {
    try {
      const user = req.user!;
      const taskId = req.params.id;
      const isAdmin = user.role === 'admin';

      const updateData = {
        ...req.body,
        dueDate: req.body.dueDate ? new Date(req.body.dueDate) : undefined,
      };

      const task = await storage.updateTask(taskId, updateData, user.id, isAdmin);
      
      if (!task) {
        return res.status(404).json({ message: "Task not found or access denied" });
      }

      res.json(task);
    } catch (error) {
      next(error);
    }
  });

  // DELETE /api/tasks/:id - Delete a task
  app.delete("/api/tasks/:id", requireAuth, async (req, res, next) => {
    try {
      const user = req.user!;
      const taskId = req.params.id;
      const isAdmin = user.role === 'admin';

      const deleted = await storage.deleteTask(taskId, user.id, isAdmin);
      
      if (!deleted) {
        return res.status(404).json({ message: "Task not found or access denied" });
      }

      res.sendStatus(204);
    } catch (error) {
      next(error);
    }
  });

  // POST /api/tasks/mark-all-done - Mark all pending tasks as done
  app.post("/api/tasks/mark-all-done", requireAuth, async (req, res, next) => {
    try {
      const user = req.user!;
      await storage.markAllTasksDone(user.id);
      res.sendStatus(200);
    } catch (error) {
      next(error);
    }
  });

  // Admin routes
  const requireAdmin = (req: any, res: any, next: any) => {
    if (!req.isAuthenticated() || req.user.role !== 'admin') {
      return res.status(403).json({ message: "Admin access required" });
    }
    next();
  };

  /**
   * @swagger
   * /api/admin/users:
   *   get:
   *     summary: Get all users (Admin only)
   *     security:
   *       - sessionAuth: []
   *     responses:
   *       200:
   *         description: List of all users
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/User'
   *       403:
   *         description: Admin access required
   */
  app.get("/api/admin/users", requireAdmin, async (req, res, next) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      next(error);
    }
  });

  // GET /api/admin/stats - Get system statistics (admin only)
  app.get("/api/admin/stats", requireAdmin, async (req, res, next) => {
    try {
      const stats = await storage.getSystemStats();
      res.json(stats);
    } catch (error) {
      next(error);
    }
  });

  // POST /api/admin/create-user - Create new user (admin only)
  app.post("/api/admin/create-user", requireAdmin, validateBody(registerSchema), async (req, res, next) => {
    try {
      const { username, email, password, role } = req.body;
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: "Email already exists" });
      }

      const existingUsername = await storage.getUserByUsername(username);
      if (existingUsername) {
        return res.status(409).json({ message: "Username already exists" });
      }

      const bcrypt = await import('bcryptjs');
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const user = await storage.createUser({
        username,
        email,
        password: hashedPassword,
        role: role || 'user'
      });
      
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  });

  // User profile routes
  // PUT /api/user/profile - Update user profile
  app.put("/api/user/profile", requireAuth, validateBody(updateProfileSchema), async (req, res, next) => {
    try {
      const user = req.user!;
      const { username } = req.body;
      const updatedUser = await storage.updateUserProfile(user.id, { username });
      res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  });

  // PUT /api/user/password - Change user password
  app.put("/api/user/password", requireAuth, validateBody(changePasswordSchema), async (req, res, next) => {
    try {
      const user = req.user!;
      const { currentPassword, newPassword } = req.body;
      await storage.changeUserPassword(user.id, currentPassword, newPassword);
      res.json({ message: "Password changed successfully" });
    } catch (error) {
      next(error);
    }
  });

  // Global error handler (must be last)
  app.use(errorHandler);

  const httpServer = createServer(app);

  return httpServer;
}
