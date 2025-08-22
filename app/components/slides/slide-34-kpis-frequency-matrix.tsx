"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { maxivaleData } from '@/lib/data/maxivale-data'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export const Slide34KPIsFrequencyMatrix = () => {
  const { kpisDetailed } = maxivaleData
  
  // Datos de la matriz de frecuencias
  const frequencyMatrixData = Object.entries(kpisDetailed.kpiSystem.frequencyMatrix).map(([frequency, data]) => ({
    frequency,
    count: data.count,
    categories: data.categories
  }))

  // Datos para el gráfico principal
  const chartData = frequencyMatrixData.map(item => ({
    frequency: item.frequency,
    count: item.count
  }))

  const colors = ['#DC2626', '#EA580C', '#D97706', '#CA8A04', '#65A30D', '#16A34A', '#059669', '#0891B2']

  // Función para obtener el color según la frecuencia
  const getFrequencyColor = (frequency: string) => {
    const colorMap: {[key: string]: string} = {
      'Tiempo Real': '#DC2626',
      'Diario': '#EA580C', 
      'Semanal': '#D97706',
      'Mensual': '#CA8A04',
      'Trimestral': '#65A30D',
      'Semestral': '#16A34A',
      'Anual': '#059669'
    }
    return colorMap[frequency] || '#6B7280'
  }

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 overflow-hidden">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Matriz de Frecuencias KPI MaxiVale
          </h1>
          <p className="text-xl text-gray-600">
            Distribución de 112 KPIs por periodicidad de medición y categoría
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge variant="destructive" className="text-lg px-4 py-2">
              44 KPIs Tiempo Real
            </Badge>
            <Badge variant="default" className="text-lg px-4 py-2">
              71 KPIs Diarios
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Monitoreo Continuo
            </Badge>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-3 gap-6">
          {/* Gráfico de Frecuencias */}
          <Card className="col-span-2 flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">Distribución por Frecuencia de Medición</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="frequency" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    fontSize={12}
                  />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [`${value} KPIs`, 'Cantidad']}
                    labelFormatter={(label) => `Frecuencia: ${label}`}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getFrequencyColor(entry.frequency)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Resumen Ejecutivo */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">Resumen Ejecutivo</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-4">
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h3 className="font-semibold text-red-800 mb-2">Tiempo Real (44 KPIs)</h3>
                  <p className="text-sm text-red-700">
                    Monitoreo crítico para operaciones continuas, riesgo y seguridad
                  </p>
                </div>
                
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <h3 className="font-semibold text-orange-800 mb-2">Diario (71 KPIs)</h3>
                  <p className="text-sm text-orange-700">
                    Seguimiento operativo para ajustes tácticos inmediatos
                  </p>
                </div>
                
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">Semanal (28 KPIs)</h3>
                  <p className="text-sm text-yellow-700">
                    Revisión táctica por área funcional
                  </p>
                </div>
                
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">Mensual+ (25 KPIs)</h3>
                  <p className="text-sm text-green-700">
                    Análisis estratégico y cumplimiento regulatorio
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Matriz Detallada */}
        <div className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Matriz Detallada por Frecuencia y Categoría</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-4 font-semibold">Frecuencia</th>
                      <th className="text-center py-2 px-4 font-semibold">Total KPIs</th>
                      <th className="text-left py-2 px-4 font-semibold">Distribución por Categoría</th>
                    </tr>
                  </thead>
                  <tbody>
                    {frequencyMatrixData.map((item, index) => (
                      <tr key={item.frequency} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <Badge 
                            style={{ backgroundColor: getFrequencyColor(item.frequency) }}
                            className="text-white"
                          >
                            {item.frequency}
                          </Badge>
                        </td>
                        <td className="text-center py-3 px-4 font-semibold">
                          {item.count}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {item.categories.map((category, idx) => (
                              <span 
                                key={idx}
                                className="px-2 py-1 bg-gray-100 rounded text-xs"
                              >
                                {category}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-4 text-sm text-gray-600">
          <p>Matriz basada en datos reales de MaxiVale_Matriz_Frecuencias.csv | Dashboard AI para monitoreo en tiempo real</p>
        </div>
      </div>
    </div>
  )
}
