import { useState, useEffect } from 'react'
import { Plus, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'

const Salaries = () => {
  const [salaries, setSalaries] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    id_empleado: '',
    monto: '',
    fecha_efectiva: ''
  })

  useEffect(() => {
    const mockSalaries = [
      {
        id_salario: 1,
        empleado: 'Juan Pérez',
        puesto: 'Desarrollador Senior',
        monto_anterior: 60000,
        monto: 65000,
        fecha_efectiva: '2024-01-01',
        cambio: 8.33
      },
      {
        id_salario: 2,
        empleado: 'María García',
        puesto: 'Gerente de RRHH',
        monto_anterior: 72000,
        monto: 75000,
        fecha_efectiva: '2024-01-01',
        cambio: 4.17
      },
      {
        id_salario: 3,
        empleado: 'Carlos López',
        puesto: 'Ejecutivo de Ventas',
        monto_anterior: 52000,
        monto: 55000,
        fecha_efectiva: '2024-02-15',
        cambio: 5.77
      },
      {
        id_salario: 4,
        empleado: 'Ana Martínez',
        puesto: 'Especialista en Marketing',
        monto_anterior: 45000,
        monto: 48000,
        fecha_efectiva: '2024-03-01',
        cambio: 6.67
      }
    ]
    setSalaries(mockSalaries)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const newSalary = {
      ...formData,
      id_salario: salaries.length + 1,
      empleado: 'Empleado',
      puesto: 'Puesto',
      monto_anterior: 0,
      monto: parseFloat(formData.monto),
      cambio: 0
    }
    setSalaries([...salaries, newSalary])
    closeModal()
  }

  const closeModal = () => {
    setShowModal(false)
    setFormData({
      id_empleado: '',
      monto: '',
      fecha_efectiva: ''
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Salarios</h1>
          <p className="text-gray-600">Gestión de salarios y ajustes</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Nuevo Ajuste Salarial
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Salario Promedio</p>
              <p className="text-2xl font-bold text-gray-800">$60,750</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <TrendingUp className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Incremento Promedio</p>
              <p className="text-2xl font-bold text-gray-800">6.24%</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Nómina Mensual</p>
              <p className="text-2xl font-bold text-gray-800">$789,000</p>
            </div>
          </div>
        </div>
      </div>

      {/* Salary History Table */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Historial de Ajustes Salariales</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Empleado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Puesto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Salario Anterior
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Salario Actual
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Cambio
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Fecha Efectiva
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {salaries.map((salary) => (
                <tr key={salary.id_salario} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{salary.empleado}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{salary.puesto}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">${salary.monto_anterior?.toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-green-600">${salary.monto?.toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      {salary.cambio > 0 ? (
                        <>
                          <TrendingUp size={16} className="text-green-600" />
                          <span className="text-sm font-medium text-green-600">+{salary.cambio}%</span>
                        </>
                      ) : (
                        <>
                          <TrendingDown size={16} className="text-red-600" />
                          <span className="text-sm font-medium text-red-600">{salary.cambio}%</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{salary.fecha_efectiva}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Nuevo Ajuste Salarial</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Empleado</label>
                <select
                  className="input-field"
                  value={formData.id_empleado}
                  onChange={(e) => setFormData({ ...formData, id_empleado: e.target.value })}
                  required
                >
                  <option value="">Seleccione un empleado</option>
                  <option value="1">Juan Pérez</option>
                  <option value="2">María García</option>
                  <option value="3">Carlos López</option>
                </select>
              </div>

              <div>
                <label className="label">Nuevo Salario</label>
                <input
                  type="number"
                  className="input-field"
                  value={formData.monto}
                  onChange={(e) => setFormData({ ...formData, monto: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="label">Fecha Efectiva</label>
                <input
                  type="date"
                  className="input-field"
                  value={formData.fecha_efectiva}
                  onChange={(e) => setFormData({ ...formData, fecha_efectiva: e.target.value })}
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  Crear Ajuste
                </button>
                <button type="button" onClick={closeModal} className="btn-secondary flex-1">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Salaries
