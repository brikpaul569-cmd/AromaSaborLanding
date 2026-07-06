-- Crear tabla de productos
CREATE TABLE IF NOT EXISTS productos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  precio VARCHAR(50),
  imagen TEXT,
  categoria VARCHAR(100) NOT NULL,
  color VARCHAR(50) DEFAULT 'rose',
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla de eventos
CREATE TABLE IF NOT EXISTS eventos (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  descripcion TEXT,
  video TEXT,
  servicios JSONB,
  color VARCHAR(50) DEFAULT 'green',
  orden INTEGER DEFAULT 0,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, descripcion, precio, imagen, categoria, color) VALUES
('Torta Red Velvet Premium', 'Exquisita torta red velvet con frosting de queso crema y decoración artesanal', '$75.000', '/placeholder.svg?height=300&width=300', 'Pasteles Artesanales', 'rose'),
('Cheesecake de Frutos Rojos', 'Cremoso cheesecake con coulis de frutos del bosque y base de galleta', '$68.000', '/placeholder.svg?height=300&width=300', 'Pasteles Artesanales', 'rose'),
('Torta de Chocolate Rosa', 'Delicada torta de chocolate con ganache rosa y decoración floral', '$82.000', '/placeholder.svg?height=300&width=300', 'Pasteles Artesanales', 'rose'),
('Naked Cake de Vainilla', 'Torta estilo naked con crema de vainilla y frutos frescos', '$65.000', '/placeholder.svg?height=300&width=300', 'Pasteles Artesanales', 'rose'),
('Macarons Artesanales', 'Delicados macarons franceses en sabores únicos y colores pastel', '$25.000', '/placeholder.svg?height=300&width=300', 'Postres Gourmet', 'pink'),
('Éclair de Frambuesa', 'Clásico éclair relleno de crema de frambuesa y glaseado rosa', '$18.000', '/placeholder.svg?height=300&width=300', 'Postres Gourmet', 'pink'),
('Tarta de Fresa', 'Elegante tarta con crema pastelera y fresas frescas', '$22.000', '/placeholder.svg?height=300&width=300', 'Postres Gourmet', 'pink'),
('Cupcakes Premium', 'Cupcakes gourmet con frosting artesanal y decoración única', '$15.000', '/placeholder.svg?height=300&width=300', 'Postres Gourmet', 'pink');

-- Insertar eventos de ejemplo
INSERT INTO eventos (titulo, descripcion, video, servicios, color, orden) VALUES
('Catering Saludable', 'Buffets con opciones saludables, ensaladas gourmet y platos nutritivos', '/placeholder.svg?height=400&width=600', '["Ensaladas gourmet", "Wraps saludables", "Jugos naturales", "Opciones veganas"]', 'green', 1),
('Eventos Corporativos Verdes', 'Catering sostenible para empresas conscientes del medio ambiente', '/placeholder.svg?height=400&width=600', '["Menús orgánicos", "Empaques biodegradables", "Opciones locales", "Zero waste"]', 'emerald', 2),
('Buffets de Verduras Gourmet', 'Experiencias gastronómicas centradas en vegetales de temporada', '/placeholder.svg?height=400&width=600', '["Verduras de temporada", "Preparaciones creativas", "Salsas artesanales", "Presentación elegante"]', 'lime', 3);

-- Crear políticas de seguridad (RLS)
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE eventos ENABLE ROW LEVEL SECURITY;

-- Permitir lectura pública
CREATE POLICY "Allow public read access on productos" ON productos FOR SELECT USING (true);
CREATE POLICY "Allow public read access on eventos" ON eventos FOR SELECT USING (true);

-- Crear función para actualizar timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Crear triggers para actualizar timestamp automáticamente
CREATE TRIGGER update_productos_updated_at BEFORE UPDATE ON productos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_eventos_updated_at BEFORE UPDATE ON eventos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
