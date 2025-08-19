import 'dotenv/config';
import { Pool } from 'pg';
import bcrypt from 'bcryptjs';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function createUsers() {
  try {
    console.log('Creating test users...');
    
    // Hash passwords
    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('user123', 10);
    
    // Create admin user
    await pool.query(`
      INSERT INTO users (username, email, password, role) 
      VALUES ($1, $2, $3, $4) 
      ON CONFLICT (email) DO NOTHING
    `, ['admin', 'admin@taskflow.com', adminPassword, 'admin']);
    
    // Create regular user
    await pool.query(`
      INSERT INTO users (username, email, password, role) 
      VALUES ($1, $2, $3, $4) 
      ON CONFLICT (email) DO NOTHING
    `, ['user', 'user@taskflow.com', userPassword, 'user']);
    
    console.log('✅ Test users created successfully!');
    console.log('Admin: admin@taskflow.com / admin123');
    console.log('User: user@taskflow.com / user123');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await pool.end();
  }
}

createUsers();