import { taskSchema, registerSchema, loginSchema } from '../server/validation';

describe('Validation Schemas', () => {
  describe('taskSchema', () => {
    it('should validate valid task data', () => {
      const validTask = {
        title: 'Test Task',
        description: 'Test description',
        status: 'pending' as const,
        dueDate: '2024-12-31T23:59:59.000Z'
      };

      const result = taskSchema.parse(validTask);
      expect(result).toEqual(validTask);
    });

    it('should reject empty title', () => {
      const invalidTask = {
        title: '',
        description: 'Test description'
      };

      expect(() => taskSchema.parse(invalidTask)).toThrow();
    });

    it('should reject invalid status', () => {
      const invalidTask = {
        title: 'Test Task',
        status: 'invalid-status'
      };

      expect(() => taskSchema.parse(invalidTask)).toThrow();
    });
  });

  describe('registerSchema', () => {
    it('should validate valid registration data', () => {
      const validData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        role: 'user' as const
      };

      const result = registerSchema.parse(validData);
      expect(result).toEqual(validData);
    });

    it('should reject short username', () => {
      const invalidData = {
        username: 'ab',
        email: 'test@example.com',
        password: 'password123'
      };

      expect(() => registerSchema.parse(invalidData)).toThrow();
    });

    it('should reject invalid email', () => {
      const invalidData = {
        username: 'testuser',
        email: 'invalid-email',
        password: 'password123'
      };

      expect(() => registerSchema.parse(invalidData)).toThrow();
    });
  });

  describe('loginSchema', () => {
    it('should validate valid login data', () => {
      const validData = {
        email: 'test@example.com',
        password: 'password123'
      };

      const result = loginSchema.parse(validData);
      expect(result).toEqual(validData);
    });

    it('should reject short password', () => {
      const invalidData = {
        email: 'test@example.com',
        password: '123'
      };

      expect(() => loginSchema.parse(invalidData)).toThrow();
    });
  });
});