-- =============================================
-- Mini JEE Template - Database Initialization
-- =============================================

-- This script runs automatically on first container start.
-- The database is created by Docker via MYSQL_DATABASE env var.
-- Add any seed data or additional schema here.

USE mini_jee_db;

-- Optional: Insert sample data
INSERT INTO students (first_name, last_name, email, program, created_at, updated_at)
VALUES
    ('Ahmed', 'Ben Salah', 'ahmed.bensalah@university.tn', 'Computer Science', NOW(), NOW()),
    ('Fatma', 'Trabelsi', 'fatma.trabelsi@university.tn', 'Software Engineering', NOW(), NOW()),
    ('Mohamed', 'Gharbi', 'mohamed.gharbi@university.tn', 'Data Science', NOW(), NOW())
ON DUPLICATE KEY UPDATE updated_at = NOW();
