/**
 * Database seeding script for TaskFlow
 * 
 * This script creates initial admin and user accounts for testing the application.
 * Run this script after setting up the database to create test accounts.
 * 
 * Admin Account:
 * Email: admin@taskflow.com
 * Password: admin123
 * 
 * Regular User Account:
 * Email: user@taskflow.com  
 * Password: user123
 */

require('dotenv/config');
const { Pool } = require('pg');
const { drizzle } = require('drizzle-orm/node-postgres');
const bcrypt = require('bcryptjs');
const { users } = require('../shared/schema');
const { eq } = require('drizzle-orm');

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema: { users } });

async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

async function seedUsers() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Check if admin already exists
    const [existingAdmin] = await db.select().from(users).where(eq(users.email, 'admin@taskflow.com'));
    
    if (!existingAdmin) {
      // Create admin user
      const adminPassword = await hashPassword('admin123');
      await db.insert(users).values({
        username: 'admin',
        email: 'admin@taskflow.com',
        password: adminPassword,
        role: 'admin'
      });
      console.log('✅ Admin user created: admin@taskflow.com / admin123');
    } else {
      console.log('⚠️  Admin user already exists');
    }
    
    // Check if regular user already exists  
    const [existingUser] = await db.select().from(users).where(eq(users.email, 'user@taskflow.com'));
    
    if (!existingUser) {
      // Create regular user
      const userPassword = await hashPassword('user123');
      await db.insert(users).values({
        username: 'user',
        email: 'user@taskflow.com', 
        password: userPassword,
        role: 'user'
      });
      console.log('✅ Regular user created: user@taskflow.com / user123');
    } else {
      console.log('⚠️  Regular user already exists');
    }
    
    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Test Accounts:');
    console.log('Admin: admin@taskflow.com / admin123');
    console.log('User:  user@taskflow.com / user123');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

// Run the seed function
seedUsers();