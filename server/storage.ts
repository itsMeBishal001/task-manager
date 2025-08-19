import { users, tasks, type User, type InsertUser, type Task, type InsertTask } from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Task methods
  getTasks(userId: string, isAdmin?: boolean): Promise<Task[]>;
  getTask(id: string, userId: string, isAdmin?: boolean): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<InsertTask>, userId: string, isAdmin?: boolean): Promise<Task | undefined>;
  deleteTask(id: string, userId: string, isAdmin?: boolean): Promise<boolean>;
  getTaskStats(userId: string, isAdmin?: boolean): Promise<{ pending: number; inProgress: number; completed: number; total: number }>;
  markAllTasksDone(userId: string): Promise<void>;
  
  // Admin methods
  getAllUsers(): Promise<User[]>;
  getSystemStats(): Promise<{ totalTasks: number; totalUsers: number }>;
  
  // User profile methods
  updateUserProfile(userId: string, data: { username: string }): Promise<User>;
  changeUserPassword(userId: string, currentPassword: string, newPassword: string): Promise<void>;
  
  sessionStore: any;
}

export class DatabaseStorage implements IStorage {
  sessionStore: any;

  constructor() {
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      createTableIfMissing: true 
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getTasks(userId: string, isAdmin: boolean = false): Promise<Task[]> {
    if (isAdmin) {
      return await db.select().from(tasks).orderBy(desc(tasks.createdAt));
    }
    return await db.select().from(tasks).where(eq(tasks.userId, userId)).orderBy(desc(tasks.createdAt));
  }

  async getTask(id: string, userId: string, isAdmin: boolean = false): Promise<Task | undefined> {
    const conditions = isAdmin ? eq(tasks.id, id) : and(eq(tasks.id, id), eq(tasks.userId, userId));
    const [task] = await db.select().from(tasks).where(conditions);
    return task || undefined;
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const [task] = await db
      .insert(tasks)
      .values({
        ...insertTask,
        updatedAt: new Date(),
      })
      .returning();
    return task;
  }

  async updateTask(id: string, updateData: Partial<InsertTask>, userId: string, isAdmin: boolean = false): Promise<Task | undefined> {
    const conditions = isAdmin ? eq(tasks.id, id) : and(eq(tasks.id, id), eq(tasks.userId, userId));
    const [task] = await db
      .update(tasks)
      .set({
        ...updateData,
        updatedAt: new Date(),
      })
      .where(conditions)
      .returning();
    return task || undefined;
  }

  async deleteTask(id: string, userId: string, isAdmin: boolean = false): Promise<boolean> {
    const conditions = isAdmin ? eq(tasks.id, id) : and(eq(tasks.id, id), eq(tasks.userId, userId));
    const result = await db.delete(tasks).where(conditions);
    return (result.rowCount ?? 0) > 0;
  }

  async getTaskStats(userId: string, isAdmin: boolean = false): Promise<{ pending: number; inProgress: number; completed: number; total: number }> {
    const whereClause = isAdmin ? undefined : eq(tasks.userId, userId);
    
    const stats = await db
      .select({
        status: tasks.status,
        count: sql<number>`count(*)::int`,
      })
      .from(tasks)
      .where(whereClause)
      .groupBy(tasks.status);

    const result = {
      pending: 0,
      inProgress: 0,
      completed: 0,
      total: 0,
    };

    stats.forEach((stat) => {
      const count = Number(stat.count);
      result.total += count;
      
      switch (stat.status) {
        case 'pending':
          result.pending = count;
          break;
        case 'in-progress':
          result.inProgress = count;
          break;
        case 'done':
          result.completed = count;
          break;
      }
    });

    return result;
  }

  async markAllTasksDone(userId: string): Promise<void> {
    await db
      .update(tasks)
      .set({
        status: 'done',
        updatedAt: new Date(),
      })
      .where(and(eq(tasks.userId, userId), eq(tasks.status, 'pending')));
  }

  // Admin methods
  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  async getSystemStats(): Promise<{ totalTasks: number; totalUsers: number }> {
    const [taskCount] = await db.select({ count: sql<number>`count(*)::int` }).from(tasks);
    const [userCount] = await db.select({ count: sql<number>`count(*)::int` }).from(users);
    
    return {
      totalTasks: Number(taskCount.count),
      totalUsers: Number(userCount.count),
    };
  }

  // User profile methods
  async updateUserProfile(userId: string, data: { username: string }): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ username: data.username })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async changeUserPassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
    const user = await this.getUser(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const bcrypt = await import('bcryptjs');
    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) {
      throw new Error('Current password is incorrect');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db
      .update(users)
      .set({ password: hashedPassword })
      .where(eq(users.id, userId));
  }
}

export const storage = new DatabaseStorage();
