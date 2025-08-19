import 'dotenv/config';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function checkDatabase() {
  try {
    console.log('Checking database...');
    
    // Check users
    const users = await pool.query('SELECT username, email, role, created_at FROM users ORDER BY created_at');
    console.log('\n=== USERS IN DATABASE ===');
    console.log(`Found ${users.rows.length} users:`);
    users.rows.forEach(user => {
      console.log(`- ${user.username} (${user.email}) - ${user.role} - Created: ${user.created_at}`);
    });
    
    // Check tasks
    const tasks = await pool.query('SELECT title, status, user_id, created_at FROM tasks ORDER BY created_at');
    console.log('\n=== TASKS IN DATABASE ===');
    console.log(`Found ${tasks.rows.length} tasks:`);
    tasks.rows.forEach(task => {
      console.log(`- "${task.title}" - ${task.status} - User: ${task.user_id} - Created: ${task.created_at}`);
    });
    
  } catch (error) {
    console.error('Database error:', error.message);
  } finally {
    await pool.end();
  }
}

checkDatabase();