CREATE DATABASE RecursosHumanos;
USE RecursosHumanos;

CREATE TABLE Departamentos (
    id_departamento INT AUTO_INCREMENT PRIMARY KEY,
    nombre_departamento VARCHAR(100) NOT NULL,
    id_gerente INT,
    CONSTRAINT fk_gerente FOREIGN KEY (id_gerente) REFERENCES Empleados(id_empleado)
);

CREATE TABLE Puestos (
    id_puesto INT AUTO_INCREMENT PRIMARY KEY,
    titulo_puesto VARCHAR(100) NOT NULL,
    descripcion TEXT,
    nivel_salarial_min DECIMAL(10,2),
    nivel_salarial_max DECIMAL(10,2)
);

CREATE TABLE Empleados (
    id_empleado INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    fecha_nacimiento DATE,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    correo_electronico VARCHAR(100),
    fecha_contratacion DATE,
    id_departamento INT,
    id_puesto INT,
    CONSTRAINT fk_departamento FOREIGN KEY (id_departamento) REFERENCES Departamentos(id_departamento),
    CONSTRAINT fk_puesto FOREIGN KEY (id_puesto) REFERENCES Puestos(id_puesto)
);

ALTER TABLE Departamentos
    ADD CONSTRAINT fk_gerente FOREIGN KEY (id_gerente) REFERENCES Empleados(id_empleado);

CREATE TABLE Salarios (
    id_salario INT AUTO_INCREMENT PRIMARY KEY,
    id_empleado INT NOT NULL,
    monto DECIMAL(10,2) NOT NULL,
    fecha_efectiva DATE NOT NULL,
    CONSTRAINT fk_salario_empleado FOREIGN KEY (id_empleado) REFERENCES Empleados(id_empleado)
);

CREATE TABLE Evaluaciones_Desempeno (
    id_evaluacion INT AUTO_INCREMENT PRIMARY KEY,
    id_empleado INT NOT NULL,
    fecha_evaluacion DATE NOT NULL,
    comentarios TEXT,
    calificacion DECIMAL(3,2),
    CONSTRAINT fk_evaluacion_empleado FOREIGN KEY (id_empleado) REFERENCES Empleados(id_empleado)
);