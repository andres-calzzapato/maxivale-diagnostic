"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { KPIOKRTooltip } from "@/components/ui/kpi-okr-tooltip"
import { maxivaleData } from '@/lib/data/maxivale-data'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export const Slide33KPIsDetailedCategories = () => {
  const { kpisDetailed } = maxivaleData
  
  // Datos para el gráfico de distribución
  const distributionData = Object.entries(kpisDetailed.kpiSystem.distribution).map(([category, data]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1),
    count: data.count,
    percentage: data.percentage
  }))

  // Datos para el gráfico de frecuencias
  const frequencyData = Object.entries(kpisDetailed.kpiSystem.frequencies).map(([freq, count]) => ({
    frequency: freq === 'realTime' ? 'Tiempo Real' : 
               freq === 'daily' ? 'Diario' :
               freq === 'weekly' ? 'Semanal' :
               freq === 'monthly' ? 'Mensual' :
               freq === 'quarterly' ? 'Trimestral' :
               freq === 'semiannual' ? 'Semestral' : 'Anual',
    count: count
  }))

  const colors = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
    '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'
  ]

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 overflow-hidden">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Sistema de <KPIOKRTooltip term="KPI" type="glossary">
              <span className="cursor-help">KPIs</span>
            </KPIOKRTooltip> MaxiVale 2025+
          </h1>
          <p className="text-xl text-gray-600">
            {kpisDetailed.summary}
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {kpisDetailed.kpiSystem.totalKPIs} KPIs Totales
            </Badge>
            <Badge variant="default" className="text-lg px-4 py-2">
              {kpisDetailed.kpiSystem.categories} Categorías
            </Badge>
            <Badge variant="destructive" className="text-lg px-4 py-2">
              {kpisDetailed.kpiSystem.realTimeKPIs} Tiempo Real
            </Badge>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-2 gap-6">
          {/* Distribución por Categoría */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">Distribución por Categoría</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distributionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="category" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    fontSize={12}
                  />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      `${value} KPIs (${distributionData.find(d => d.count === value)?.percentage}%)`,
                      'Cantidad'
                    ]}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Frecuencias de Medición */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">Frecuencias de Medición</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={frequencyData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({frequency, count, percent}) => `${frequency}: ${count} (${(percent).toFixed(1)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {frequencyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} KPIs`, 'Cantidad']} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Detalles por Categoría */}
        <div className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Categorías de KPIs - Responsables y Frecuencias</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                {Object.entries(kpisDetailed.categoriesDetail).map(([category, details], index) => (
                  <div 
                    key={category}
                    className="p-4 rounded-lg border-l-4"
                    style={{ borderLeftColor: colors[index % colors.length] }}
                  >
                    <h3 className="font-semibold text-lg capitalize mb-2">
                      {category.replace('_', ' ')}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">KPIs:</span> {details.count}
                      </div>
                      <div>
                        <span className="font-medium">Responsable:</span> {details.responsible}
                      </div>
                      <div>
                        <span className="font-medium">Frecuencia:</span> {details.frequency}
                      </div>
                      <div className="pt-2">
                        <span className="font-medium">Ejemplos:</span>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          {details.examples.slice(0, 3).map((example, idx) => {
                            // Extraer el nombre del KPI del ejemplo
                            const kpiName = example.split(' ')[0]
                            return (
                              <li key={idx} className="text-xs">
                                <KPIOKRTooltip term={kpiName} type="kpi">
                                  <span className="cursor-help">{example}</span>
                                </KPIOKRTooltip>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-4 text-sm text-gray-600">
          <p>Sistema integral basado en datos reales del Cuadro Maestro MaxiVale | Implementación: 3-6 meses</p>
        </div>
      </div>
    </div>
  )
}
