-- Seed data — runs once on startup (Spring Boot picks up data.sql automatically)
-- Passwords are BCrypt of "password123"

INSERT IGNORE INTO users (email, password, first_name, last_name, role, created_at)
VALUES
  ('admin@shopflow.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewE.C09M2yfvqoSe', 'Admin', 'User', 'ADMIN', NOW()),
  ('john@example.com',  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewE.C09M2yfvqoSe', 'John',  'Doe',  'USER',  NOW());

INSERT IGNORE INTO products (name, description, price, stock_quantity, category, image_url, created_at)
VALUES
  ('Wireless Noise-Cancelling Headphones', 'Premium over-ear headphones with 30h battery and ANC technology.', 299.99, 50, 'Electronics', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', NOW()),
  ('Mechanical Keyboard', 'Tenkeyless RGB mechanical keyboard with Cherry MX switches.', 149.99, 30, 'Electronics', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', NOW()),
  ('Running Shoes', 'Lightweight responsive running shoes for all terrains.', 89.99, 100, 'Footwear', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', NOW()),
  ('Minimalist Backpack', '25L waterproof daypack with padded laptop sleeve.', 69.99, 75, 'Bags', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', NOW()),
  ('Stainless Steel Water Bottle', 'Vacuum-insulated 32oz bottle, keeps drinks cold 24h.', 34.99, 200, 'Kitchen', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', NOW()),
  ('Yoga Mat', 'Non-slip 6mm thick mat with alignment lines, includes carry strap.', 45.99, 80, 'Sports', 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400', NOW()),
  ('Desk Lamp LED', 'Adjustable arm lamp with USB charging port and 5 brightness levels.', 39.99, 60, 'Electronics', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', NOW()),
  ('Coffee Grinder', 'Burr grinder with 15 grind settings for espresso to French press.', 79.99, 40, 'Kitchen', 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400', NOW());
