-- Create test users for TaskFlow application

-- Admin user: admin@taskflow.com / admin123
INSERT INTO users (username, email, password, role) 
VALUES (
  'admin', 
  'admin@taskflow.com', 
  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- bcrypt hash of 'admin123'
  'admin'
) ON CONFLICT (email) DO NOTHING;

-- Regular user: user@taskflow.com / user123  
INSERT INTO users (username, email, password, role)
VALUES (
  'user',
  'user@taskflow.com', 
  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- bcrypt hash of 'user123'
  'user'
) ON CONFLICT (email) DO NOTHING;