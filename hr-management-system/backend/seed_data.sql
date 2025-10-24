-- Datos de ejemplo para el sistema de RRHH

USE RecursosHumanos;

-- Insertar Puestos
INSERT INTO Puestos (titulo_puesto, descripcion, nivel_salarial_min, nivel_salarial_max) VALUES
('Desarrollador Senior', 'Desarrollo de software y liderazgo técnico', 60000, 85000),
('Desarrollador Junior', 'Desarrollo de software bajo supervisión', 35000, 50000),
('Gerente de RRHH', 'Gestión del departamento de recursos humanos', 70000, 95000),
('Ejecutivo de Ventas', 'Ventas y atención al cliente', 45000, 65000),
('Especialista en Marketing', 'Estrategias de marketing digital', 40000, 60000),
('Analista Financiero', 'Análisis financiero y reportes', 50000, 70000),
('Gerente de IT', 'Gestión del departamento de tecnología', 75000, 100000),
('Asistente Administrativo', 'Soporte administrativo general', 30000, 40000);

-- Insertar Departamentos (sin gerentes por ahora)
INSERT INTO Departamentos (nombre_departamento) VALUES
('IT'),
('Recursos Humanos'),
('Ventas'),
('Marketing'),
('Finanzas'),
('Operaciones'),
('Administración'),
('Desarrollo');

-- Insertar Empleados
INSERT INTO Empleados (nombre, apellido, fecha_nacimiento, direccion, telefono, correo_electronico, fecha_contratacion, id_departamento, id_puesto) VALUES
('Juan', 'Pérez', '1990-05-15', 'Calle Principal 123', '555-0101', 'juan.perez@company.com', '2020-01-15', 1, 1),
('María', 'García', '1988-08-22', 'Avenida Central 456', '555-0102', 'maria.garcia@company.com', '2019-03-10', 2, 3),
('Carlos', 'López', '1992-11-30', 'Boulevard Norte 789', '555-0103', 'carlos.lopez@company.com', '2021-06-20', 3, 4),
('Ana', 'Martínez', '1995-03-12', 'Calle Sur 321', '555-0104', 'ana.martinez@company.com', '2022-09-01', 4, 5),
('Pedro', 'Sánchez', '1987-07-18', 'Avenida Este 654', '555-0105', 'pedro.sanchez@company.com', '2018-11-25', 5, 6),
('Laura', 'Rodríguez', '1993-02-28', 'Calle Oeste 987', '555-0106', 'laura.rodriguez@company.com', '2020-05-14', 6, 1),
('Diego', 'Fernández', '1991-09-05', 'Boulevard Sur 147', '555-0107', 'diego.fernandez@company.com', '2021-02-20', 1, 2),
('Carmen', 'Torres', '1994-12-10', 'Avenida Norte 258', '555-0108', 'carmen.torres@company.com', '2022-01-10', 7, 8),
('Roberto', 'Ramírez', '1989-04-25', 'Calle Central 369', '555-0109', 'roberto.ramirez@company.com', '2019-08-15', 1, 7),
('Isabel', 'Flores', '1996-06-14', 'Boulevard Este 741', '555-0110', 'isabel.flores@company.com', '2023-03-01', 8, 2);

-- Actualizar gerentes de departamentos
UPDATE Departamentos SET id_gerente = 9 WHERE id_departamento = 1;  -- Roberto como gerente de IT
UPDATE Departamentos SET id_gerente = 2 WHERE id_departamento = 2;  -- María como gerente de RRHH
UPDATE Departamentos SET id_gerente = 3 WHERE id_departamento = 3;  -- Carlos como gerente de Ventas
UPDATE Departamentos SET id_gerente = 4 WHERE id_departamento = 4;  -- Ana como gerente de Marketing
UPDATE Departamentos SET id_gerente = 5 WHERE id_departamento = 5;  -- Pedro como gerente de Finanzas
UPDATE Departamentos SET id_gerente = 6 WHERE id_departamento = 6;  -- Laura como gerente de Operaciones

-- Insertar Salarios
INSERT INTO Salarios (id_empleado, monto, fecha_efectiva) VALUES
(1, 60000, '2020-01-15'),
(1, 65000, '2024-01-01'),
(2, 72000, '2019-03-10'),
(2, 75000, '2024-01-01'),
(3, 52000, '2021-06-20'),
(3, 55000, '2024-02-15'),
(4, 45000, '2022-09-01'),
(4, 48000, '2024-03-01'),
(5, 58000, '2018-11-25'),
(5, 62000, '2024-01-01'),
(6, 63000, '2020-05-14'),
(6, 67000, '2024-01-01'),
(7, 38000, '2021-02-20'),
(7, 42000, '2024-01-01'),
(8, 32000, '2022-01-10'),
(8, 35000, '2024-01-01'),
(9, 78000, '2019-08-15'),
(9, 85000, '2024-01-01'),
(10, 36000, '2023-03-01'),
(10, 39000, '2024-01-01');

-- Insertar Evaluaciones de Desempeño
INSERT INTO Evaluaciones_Desempeno (id_empleado, fecha_evaluacion, comentarios, calificacion) VALUES
(1, '2024-06-15', 'Excelente desempeño en proyectos críticos. Demuestra liderazgo técnico.', 4.5),
(2, '2024-06-20', 'Gestión excepcional del equipo. Implementó mejoras significativas en procesos.', 4.8),
(3, '2024-07-01', 'Cumplió objetivos de ventas. Buena relación con clientes.', 4.2),
(4, '2024-07-10', 'Creatividad destacada en campañas. Excelentes resultados en redes sociales.', 4.6),
(5, '2024-06-25', 'Análisis financiero preciso. Contribuyó a la optimización de costos.', 4.4),
(6, '2024-07-05', 'Liderazgo efectivo en operaciones. Mejoró la eficiencia del departamento.', 4.7),
(7, '2024-06-18', 'Buen progreso en habilidades técnicas. Necesita mejorar comunicación.', 3.8),
(8, '2024-07-12', 'Excelente organización y atención al detalle.', 4.3),
(9, '2024-06-22', 'Liderazgo técnico sobresaliente. Mentor efectivo para el equipo.', 4.9),
(10, '2024-07-08', 'Rápido aprendizaje y adaptación. Gran potencial.', 4.1);
