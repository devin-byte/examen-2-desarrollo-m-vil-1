CREATE DATABASE productos_db;

USE productos_db;

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  descripcion TEXT,
  precio DECIMAL(10,2),
  estado VARCHAR(50),
  categoria VARCHAR(100),
  foto TEXT
);