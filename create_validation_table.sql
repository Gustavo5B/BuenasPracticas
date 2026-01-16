-- Script para crear la tabla de validación en MySQL
-- Ejecuta esto en tu SQLyog en la base de datos 'demo_productos'

USE demo_productos;

CREATE TABLE IF NOT EXISTS validation_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  data LONGTEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_created_at (created_at)
);

-- Verificar que la tabla fue creada
SHOW TABLES;
DESCRIBE validation_data;
