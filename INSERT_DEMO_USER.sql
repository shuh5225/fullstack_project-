-- Run this ONCE in Supabase SQL Editor before starting the app
INSERT INTO users (id, name, email, password, role, semester, branch)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Demo Student',
  'demo@placement.com',
  'nologin',
  'student',
  6,
  'CSE'
) ON CONFLICT (id) DO NOTHING;
