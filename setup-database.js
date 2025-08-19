/**
 * Manual database setup script for TaskFlow
 * This script creates the database tables and seed data manually
 */

const { Pool, neonConfig } = require('@neondatabase/serverless');
const ws = require('ws');
const bcrypt = require('bcryptjs');

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function setupDatabase() {
  const client = await pool.connect();
  
  try {
    console.log('🚀 Setting up database...');

    // Create enums
    await client.query(`
      DO $$ BEGIN
        CREATE TYPE task_status AS ENUM ('pending', 'in-progress', 'done');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `);

    await client.query(`
      DO $$ BEGIN
        CREATE TYPE user_role AS ENUM ('user', 'admin');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
    `);

    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        username TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role user_role NOT NULL DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      )
    `);

    // Create tasks table
    await client.query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        description TEXT,
        status task_status NOT NULL DEFAULT 'pending',
        due_date TIMESTAMP,
        user_id VARCHAR NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      )
    `);

    console.log('✅ Database tables created successfully');

    // Hash passwords
    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('user123', 10);

    // Insert admin user
    await client.query(`
      INSERT INTO users (username, email, password, role)
      VALUES ('admin', 'admin@taskflow.com', $1, 'admin')
      ON CONFLICT (email) DO NOTHING
    `, [adminPassword]);

    // Insert regular user
    await client.query(`
      INSERT INTO users (username, email, password, role)
      VALUES ('user', 'user@taskflow.com', $1, 'user')
      ON CONFLICT (email) DO NOTHING
    `, [userPassword]);

    console.log('✅ Seed users created successfully');
    console.log('\n📋 Test Accounts:');
    console.log('Admin: admin@taskflow.com / admin123');
    console.log('User:  user@taskflow.com / user123');
    console.log('\n🎉 Database setup completed!');

  } catch (error) {
    console.error('❌ Error setting up database:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

setupDatabase();