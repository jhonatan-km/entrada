-- Enum para estado de la entrada
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'estado_entrada') THEN
        CREATE TYPE estado_entrada AS ENUM ('activo', 'usado', 'cancelado');
    END IF;
END$$;

-- Tabla Usuario (empleados)
CREATE TABLE IF NOT EXISTS Usuario (
    ID_Usuario SERIAL PRIMARY KEY,
    Nombre VARCHAR(120) NOT NULL,
    Apellido VARCHAR(120) NOT NULL,
    Email VARCHAR(120) NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Rol VARCHAR(50) DEFAULT 'empleado',
    Activo BOOLEAN DEFAULT TRUE,
    Fecha_Creacion TIMESTAMP DEFAULT now(),
    Fecha_Actualizacion TIMESTAMP DEFAULT now()
);

-- Tabla TipoEntrada
CREATE TABLE IF NOT EXISTS TipoEntrada (
    ID_TipoEntrada SERIAL PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,       -- Adulto, Niño, Estudiante
    Precio DECIMAL(10,2) NOT NULL,
    Descripcion TEXT,
    Activo BOOLEAN DEFAULT TRUE,
    Fecha_Creacion TIMESTAMP DEFAULT now(),
    Fecha_Actualizacion TIMESTAMP DEFAULT now()
);

-- Tabla Visitante (clientes)
CREATE TABLE IF NOT EXISTS Visitante (
    ID_Visitante SERIAL PRIMARY KEY,
    Nombre VARCHAR(120) NOT NULL,
    ID_TipoEntrada INT REFERENCES TipoEntrada(ID_TipoEntrada) ON DELETE SET NULL,
    Fecha_Creacion TIMESTAMP DEFAULT now()
);

-- Tabla Venta
CREATE TABLE IF NOT EXISTS Venta (
    ID_Venta SERIAL PRIMARY KEY,
    Fecha TIMESTAMP DEFAULT now(),
    Total DECIMAL(10,2) NOT NULL,
    Metodo_Pago VARCHAR(50) NOT NULL,
    ID_Empleado INT REFERENCES Usuario(ID_Usuario) ON DELETE SET NULL,
    ID_Visitante INT REFERENCES Visitante(ID_Visitante) ON DELETE SET NULL,
    Numero_Ticket VARCHAR(50)
);

-- Tabla DetalleVenta
CREATE TABLE IF NOT EXISTS DetalleVenta (
    ID_DetalleVenta SERIAL PRIMARY KEY,
    ID_Venta INT REFERENCES Venta(ID_Venta) ON DELETE CASCADE,
    ID_TipoEntrada INT REFERENCES TipoEntrada(ID_TipoEntrada) ON DELETE SET NULL,
    Cantidad INT NOT NULL,
    Precio_Unitario DECIMAL(10,2) NOT NULL,
    Subtotal DECIMAL(10,2) NOT NULL,
    Fecha_Creacion TIMESTAMP DEFAULT now()
);

-- Tabla Entrada (tickets)
CREATE TABLE IF NOT EXISTS Entrada (
    ID_Entrada SERIAL PRIMARY KEY,
    ID_Venta INT REFERENCES Venta(ID_Venta) ON DELETE CASCADE,
    ID_DetalleVenta INT REFERENCES DetalleVenta(ID_DetalleVenta) ON DELETE CASCADE,
    ID_Visitante INT REFERENCES Visitante(ID_Visitante) ON DELETE SET NULL,
    Codigo_Ticket VARCHAR(50),
    Fecha_Emision TIMESTAMP DEFAULT now(),
    Fecha_Validez DATE,
    
    Estado estado_entrada DEFAULT 'activo'
);
