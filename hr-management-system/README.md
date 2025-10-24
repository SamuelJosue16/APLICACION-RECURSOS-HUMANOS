# HR Management System

Sistema completo de gestión de recursos humanos desarrollado con React + Vite y Node.js + Express + MySQL.

## 🚀 Características

- **Dashboard**: Métricas y estadísticas en tiempo real
- **Gestión de Empleados**: CRUD completo con búsqueda y filtros
- **Departamentos**: Organización por departamentos con asignación de gerentes
- **Puestos**: Catálogo de puestos con rangos salariales
- **Salarios**: Historial de cambios salariales
- **Evaluaciones**: Sistema de evaluaciones de desempeño
- **Interfaz Moderna**: UI/UX profesional con TailwindCSS
- **Gráficos**: Visualización de datos con Recharts

## 📋 Requisitos Previos

- Node.js (v16 o superior)
- MySQL (v8 o superior)
- npm o yarn

## 🛠️ Instalación

### 1. Configurar la Base de Datos

Ejecuta el archivo SQL para crear la base de datos:

```bash
mysql -u root -p < hr_management_system.sql
```

### 2. Configurar el Backend

```bash
cd backend
npm install
```

Crea un archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de MySQL:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=RecursosHumanos
JWT_SECRET=tu_clave_secreta
```

### 3. Configurar el Frontend

```bash
# Desde la raíz del proyecto
npm install
```

## 🚀 Ejecutar el Proyecto

### Iniciar el Backend

```bash
cd backend
npm run dev
```

El servidor estará disponible en `http://localhost:5000`

### Iniciar el Frontend

En otra terminal, desde la raíz del proyecto:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
hr-management-system/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── employees.js
│   │   ├── departments.js
│   │   ├── positions.js
│   │   ├── salaries.js
│   │   └── evaluations.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── src/
│   ├── components/
│   │   └── Layout.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Employees.jsx
│   │   ├── Departments.jsx
│   │   ├── Positions.jsx
│   │   ├── Salaries.jsx
│   │   ├── Evaluations.jsx
│   │   └── Login.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── hr_management_system.sql
├── package.json
└── README.md
```

## 🔑 Credenciales de Acceso

Para el demo, puedes usar cualquier usuario y contraseña para acceder al sistema.

## 🛠️ Tecnologías Utilizadas

### Frontend
- React 18
- Vite
- React Router DOM
- TailwindCSS
- Lucide React (iconos)
- Recharts (gráficos)
- Axios

### Backend
- Node.js
- Express
- MySQL2
- JWT (autenticación)
- bcryptjs
- CORS
- dotenv

## 📊 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión

### Empleados
- `GET /api/employees` - Obtener todos los empleados
- `GET /api/employees/:id` - Obtener empleado por ID
- `POST /api/employees` - Crear empleado
- `PUT /api/employees/:id` - Actualizar empleado
- `DELETE /api/employees/:id` - Eliminar empleado

### Departamentos
- `GET /api/departments` - Obtener todos los departamentos
- `GET /api/departments/:id` - Obtener departamento por ID
- `POST /api/departments` - Crear departamento
- `PUT /api/departments/:id` - Actualizar departamento
- `DELETE /api/departments/:id` - Eliminar departamento

### Puestos
- `GET /api/positions` - Obtener todos los puestos
- `GET /api/positions/:id` - Obtener puesto por ID
- `POST /api/positions` - Crear puesto
- `PUT /api/positions/:id` - Actualizar puesto
- `DELETE /api/positions/:id` - Eliminar puesto

### Salarios
- `GET /api/salaries` - Obtener todos los salarios
- `GET /api/salaries/employee/:id` - Obtener historial de salarios de un empleado
- `POST /api/salaries` - Crear registro de salario
- `PUT /api/salaries/:id` - Actualizar salario
- `DELETE /api/salaries/:id` - Eliminar registro de salario

### Evaluaciones
- `GET /api/evaluations` - Obtener todas las evaluaciones
- `GET /api/evaluations/employee/:id` - Obtener evaluaciones de un empleado
- `POST /api/evaluations` - Crear evaluación
- `PUT /api/evaluations/:id` - Actualizar evaluación
- `DELETE /api/evaluations/:id` - Eliminar evaluación

## 🎨 Características de la UI

- Diseño responsive
- Sidebar colapsable
- Búsqueda y filtros en tiempo real
- Modales para formularios
- Gráficos interactivos
- Tarjetas de estadísticas
- Tablas con acciones CRUD
- Animaciones suaves

## 📝 Notas

- El sistema actualmente usa datos de ejemplo en el frontend
- Para conectar con la base de datos real, asegúrate de que el backend esté corriendo
- Puedes modificar los datos de ejemplo en cada página según necesites

## 🔒 Seguridad

- Autenticación JWT
- Validación de datos en backend
- Manejo de errores
- Variables de entorno para configuración sensible

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia ISC.
