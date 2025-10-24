import { useState, useEffect } from 'react'
import { Users, Building2, DollarSign, TrendingUp, UserPlus, Calendar } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    averageSalary: 0,
    recentHires: 0
  })

  const [departmentData, setDepartmentData] = useState([])
  const [salaryDistribution, setSalaryDistribution] = useState([])

  useEffect(() => {
    // Simulación de datos - en producción vendría del backend
    setStats({
      totalEmployees: 156,
      totalDepartments: 8,
      averageSalary: 45000,
      recentHires: 12
    })

    setDepartmentData([
      { name: 'IT', empleados: 35 },
      { name: 'Ventas', empleados: 28 },
      { name: 'RRHH', empleados: 15 },
      { name: 'Finanzas', empleados: 22 },
      { name: 'Marketing', empleados: 18 },
      { name: 'Operaciones', empleados: 38 }
    ])

    setSalaryDistribution([
      { name: '< $30k', value: 25 },
      { name: '$30k-$50k', value: 45 },
      { name: '$50k-$70k', value: 35 },
      { name: '> $70k', value: 51 }
    ])
  }, [])

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']

  const StatCard = ({ icon: Icon, title, value, color, trend }) => (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 mt-2 text-green-600">
              <TrendingUp size={16} />
              <span className="text-sm">{trend}</span>
            </div>
          )}
        </div>
        <div className={`p-4 rounded-full ${color}`}>
          <Icon size={28} className="text-white" />
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">Resumen general del sistema de recursos humanos</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          title="Total Empleados"
          value={stats.totalEmployees}
          color="bg-primary-600"
          trend="+8% este mes"
        />
        <StatCard
          icon={Building2}
          title="Departamentos"
          value={stats.totalDepartments}
          color="bg-green-600"
        />
        <StatCard
          icon={DollarSign}
          title="Salario Promedio"
          value={`$${stats.averageSalary.toLocaleString()}`}
          color="bg-orange-600"
          trend="+3.2% vs año anterior"
        />
        <StatCard
          icon={UserPlus}
          title="Contrataciones (30d)"
          value={stats.recentHires}
          color="bg-purple-600"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Empleados por Departamento</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="empleados" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribución Salarial</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={salaryDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {salaryDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Actividad Reciente</h3>
        <div className="space-y-3">
          {[
            { type: 'hire', name: 'Juan Pérez', action: 'fue contratado en IT', time: 'Hace 2 horas' },
            { type: 'evaluation', name: 'María García', action: 'recibió evaluación de desempeño', time: 'Hace 5 horas' },
            { type: 'salary', name: 'Carlos López', action: 'recibió ajuste salarial', time: 'Hace 1 día' },
            { type: 'hire', name: 'Ana Martínez', action: 'fue contratada en Ventas', time: 'Hace 2 días' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Calendar className="text-primary-600" size={20} />
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-semibold">{activity.name}</span> {activity.action}
                </p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
