import { useState, useEffect } from 'react'
import { Plus, Search, Edit, Trash2, Eye, X } from 'lucide-react'

const Employees = () => {
  const [employees, setEmployees] = useState([])
  const [filteredEmployees, setFilteredEmployees] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    fecha_nacimiento: '',
    direccion: '',
    telefono: '',
    correo_electronico: '',
    fecha_contratacion: '',
    id_departamento: '',
    id_puesto: ''
  })

  useEffect(() => {
    // Datos de ejemplo
    const mockEmployees = [
      {
        id_empleado: 1,
        nombre: 'Juan',
        apellido: 'Pérez',
        fecha_nacimiento: '1990-05-15',
        direccion: 'Calle Principal 123',
        telefono: '555-0101',
        correo_electronico: 'juan.perez@company.com',
        fecha_contratacion: '2020-01-15',
        departamento: 'IT',
        puesto: 'Desarrollador Senior',
        salario_actual: 65000
      },
      {
        id_empleado: 2,
        nombre: 'María',
        apellido: 'García',
        fecha_nacimiento: '1988-08-22',
        direccion: 'Avenida Central 456',
        telefono: '555-0102',
        correo_electronico: 'maria.garcia@company.com',
        fecha_contratacion: '2019-03-10',
        departamento: 'RRHH',
        puesto: 'Gerente de RRHH',
        salario_actual: 75000
      },
      {
        id_empleado: 3,
        nombre: 'Carlos',
        apellido: 'López',
        fecha_nacimiento: '1992-11-30',
        direccion: 'Boulevard Norte 789',
        telefono: '555-0103',
        correo_electronico: 'carlos.lopez@company.com',
        fecha_contratacion: '2021-06-20',
        departamento: 'Ventas',
        puesto: 'Ejecutivo de Ventas',
        salario_actual: 55000
      },
      {
        id_empleado: 4,
        nombre: 'Ana',
        apellido: 'Martínez',
        fecha_nacimiento: '1995-03-12',
        direccion: 'Calle Sur 321',
        telefono: '555-0104',
        correo_electronico: 'ana.martinez@company.com',
        fecha_contratacion: '2022-09-01',
        departamento: 'Marketing',
        puesto: 'Especialista en Marketing',
        salario_actual: 48000
      }
    ]
    setEmployees(mockEmployees)
    setFilteredEmployees(mockEmployees)
  }, [])

  useEffect(() => {
    const filtered = employees.filter(emp =>
      emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.correo_electronico.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.departamento.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredEmployees(filtered)
  }, [searchTerm, employees])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedEmployee) {
      // Editar empleado
      setEmployees(employees.map(emp =>
        emp.id_empleado === selectedEmployee.id_empleado
          ? { ...emp, ...formData }
          : emp
      ))
    } else {
      // Crear nuevo empleado
      const newEmployee = {
        ...formData,
        id_empleado: employees.length + 1,
        departamento: 'IT',
        puesto: 'Desarrollador',
        salario_actual: 50000
      }
      setEmployees([...employees, newEmployee])
    }
    closeModal()
  }

  const handleEdit = (employee) => {
    setSelectedEmployee(employee)
    setFormData({
      nombre: employee.nombre,
      apellido: employee.apellido,
      fecha_nacimiento: employee.fecha_nacimiento,
      direccion: employee.direccion,
      telefono: employee.telefono,
      correo_electronico: employee.correo_electronico,
      fecha_contratacion: employee.fecha_contratacion,
      id_departamento: employee.id_departamento || '',
      id_puesto: employee.id_puesto || ''
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('¿Está seguro de eliminar este empleado?')) {
      setEmployees(employees.filter(emp => emp.id_empleado !== id))
    }
  }

  const handleViewDetails = (employee) => {
    setSelectedEmployee(employee)
    setShowDetailModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedEmployee(null)
    setFormData({
      nombre: '',
      apellido: '',
      fecha_nacimiento: '',
      direccion: '',
      telefono: '',
      correo_electronico: '',
      fecha_contratacion: '',
      id_departamento: '',
      id_puesto: ''
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Empleados</h1>
          <p className="text-gray-600">Gestión de empleados de la empresa</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Nuevo Empleado
        </button>
      </div>

      {/* Search Bar */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nombre, email o departamento..."
            className="input-field pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Employees Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Empleado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contacto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Departamento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Puesto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Salario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredEmployees.map((employee) => (
                <tr key={employee.id_empleado} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {employee.nombre.charAt(0)}{employee.apellido.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {employee.nombre} {employee.apellido}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {employee.id_empleado}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{employee.correo_electronico}</div>
                    <div className="text-sm text-gray-500">{employee.telefono}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {employee.departamento}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {employee.puesto}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${employee.salario_actual?.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewDetails(employee)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Ver detalles"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => handleEdit(employee)}
                        className="text-green-600 hover:text-green-900"
                        title="Editar"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(employee.id_empleado)}
                        className="text-red-600 hover:text-red-900"
                        title="Eliminar"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {selectedEmployee ? 'Editar Empleado' : 'Nuevo Empleado'}
                </h2>
                <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Nombre</label>
                    <input
                      type="text"
                      className="input-field"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Apellido</label>
                    <input
                      type="text"
                      className="input-field"
                      value={formData.apellido}
                      onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Fecha de Nacimiento</label>
                    <input
                      type="date"
                      className="input-field"
                      value={formData.fecha_nacimiento}
                      onChange={(e) => setFormData({ ...formData, fecha_nacimiento: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="label">Fecha de Contratación</label>
                    <input
                      type="date"
                      className="input-field"
                      value={formData.fecha_contratacion}
                      onChange={(e) => setFormData({ ...formData, fecha_contratacion: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Dirección</label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.direccion}
                    onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Teléfono</label>
                    <input
                      type="tel"
                      className="input-field"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Email</label>
                    <input
                      type="email"
                      className="input-field"
                      value={formData.correo_electronico}
                      onChange={(e) => setFormData({ ...formData, correo_electronico: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="submit" className="btn-primary flex-1">
                    {selectedEmployee ? 'Actualizar' : 'Crear'} Empleado
                  </button>
                  <button type="button" onClick={closeModal} className="btn-secondary flex-1">
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Detalles del Empleado</h2>
                <button onClick={() => setShowDetailModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b">
                  <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-semibold">
                    {selectedEmployee.nombre.charAt(0)}{selectedEmployee.apellido.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedEmployee.nombre} {selectedEmployee.apellido}</h3>
                    <p className="text-gray-600">{selectedEmployee.puesto}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{selectedEmployee.correo_electronico}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Teléfono</p>
                    <p className="font-medium">{selectedEmployee.telefono}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Departamento</p>
                    <p className="font-medium">{selectedEmployee.departamento}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Fecha de Contratación</p>
                    <p className="font-medium">{selectedEmployee.fecha_contratacion}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Salario Actual</p>
                    <p className="font-medium text-green-600">${selectedEmployee.salario_actual?.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Dirección</p>
                    <p className="font-medium">{selectedEmployee.direccion}</p>
                  </div>
                </div>

                <button onClick={() => setShowDetailModal(false)} className="btn-primary w-full mt-6">
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Employees
