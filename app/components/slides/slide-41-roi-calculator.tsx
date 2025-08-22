"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { maxivaleData } from '@/lib/data/maxivale-data'
import { Calculator, CheckCircle, Clock, DollarSign, Target, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export const Slide41ROICalculator = () => {
  const { investment, stackBenefits } = maxivaleData
  const [selectedView, setSelectedView] = useState<'overview' | 'breakdown' | 'benefits' | 'timeline'>('overview')

  // Datos de inversión (MXN - Propuesta Conservadora)
  const investmentData = [
    { category: 'Infraestructura Cloud', amount: 150000, percentage: 27.8 },
    { category: 'Herramientas de Desarrollo', amount: 40000, percentage: 7.4 },
    { category: 'Capacitación del Equipo', amount: 120000, percentage: 22.2 },
    { category: 'Consultoría Especializada', amount: 230000, percentage: 42.6 },
  ]

  // ROI Timeline (MXN - Propuesta Conservadora)
  const roiTimeline = [
    { month: 'Mes 1-2', investment: 180000, savings: 0, cumulative: -180000 },
    { month: 'Mes 3-4', investment: 220000, savings: 35000, cumulative: -365000 },
    { month: 'Mes 5-6', investment: 180000, savings: 85000, cumulative: -460000 },
    { month: 'Mes 7-8', investment: 80000, savings: 150000, cumulative: -390000 },
    { month: 'Mes 9-12', investment: 40000, savings: 240000, cumulative: -190000 },
    { month: 'Año 2', investment: 40000, savings: 380000, cumulative: 150000 },
    { month: 'Año 3', investment: 40000, savings: 520000, cumulative: 630000 }
  ]

  // Beneficios cuantificados (MXN - Propuesta Conservadora)
  const quantifiedBenefits = [
    { 
      category: 'Reducción de Costos Operativos',
      current: '$280,000 MXN/mes',
      future: '$120,000 MXN/mes',
      savings: '$160,000 MXN/mes',
      annual: '$1,920,000 MXN',
      description: 'Automatización de procesos y reducción de errores manuales'
    },
    {
      category: 'Escalabilidad de Infraestructura',
      current: '$140,000 MXN/mes',
      future: '$85,000 MXN/mes', 
      savings: '$55,000 MXN/mes',
      annual: '$660,000 MXN',
      description: 'Migración a cloud-native con auto-scaling y GCP optimizado'
    },
    {
      category: 'Velocidad de Desarrollo',
      current: '6 meses/feature',
      future: '2 meses/feature',
      savings: '4 meses/feature',
      annual: '$1,080,000 MXN',
      description: 'AI-First development con acceleration 3x'
    },
    {
      category: 'Reducción de Incidentes',
      current: '50 incidentes/mes',
      future: '15 incidentes/mes',
      savings: '35 incidentes/mes',
      annual: '$810,000 MXN',
      description: 'Monitoreo proactivo con Prometheus/Grafana y testing automatizado'
    },
    {
      category: 'Compliance y Riesgos',
      current: 'Manual/Reactivo',
      future: 'Automatizado/Proactivo',
      savings: 'Riesgo $0',
      annual: '$540,000 MXN',
      description: 'RegTech automatizado con Ballerine, reducción 90% riesgo regulatorio'
    }
  ]

  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

  const renderOverview = () => (
    <div className="grid grid-cols-2 gap-6">
      {/* Investment Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            Inversión Total Estimada
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-4">
            <div className="text-4xl font-bold text-blue-600">
              ${investment.totalRange}
            </div>
            <div className="text-lg text-gray-600 mt-2">
              ROI Esperado: {investment.expectedROI}
            </div>
            <div className="text-sm text-gray-500">
              Timeline: {investment.timeline}
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={investmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({category, percentage}) => `${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="amount"
              >
                {investmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Inversión']} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ROI Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            Resumen de ROI
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Ahorro Anual Proyectado</h3>
              <div className="text-3xl font-bold text-green-600">$3,200,000 MXN</div>
              <p className="text-sm text-green-700 mt-1">Basado en automatización y eficiencias conservadoras</p>
            </div>
            
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Punto de Equilibrio</h3>
              <div className="text-2xl font-bold text-blue-600">14-16 meses</div>
              <p className="text-sm text-blue-700 mt-1">Break-even con beneficios acumulados</p>
            </div>
            
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <h3 className="font-semibold text-purple-800 mb-2">ROI a 3 años</h3>
              <div className="text-2xl font-bold text-purple-600">380%</div>
              <p className="text-sm text-purple-700 mt-1">Retorno sobre inversión acumulado conservador</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderBreakdown = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Desglose Detallado de Inversión</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            {Object.entries(investment.breakdown).map(([category, amount], index) => (
              <div key={category} className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold capitalize">
                    {category.replace(/([A-Z])/g, ' $1').trim()}
                  </h3>
                  <Badge style={{ backgroundColor: colors[index % colors.length] }}>
                    {amount}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  {category === 'cloudInfrastructure' && 'GCP, Kubernetes, monitoreo y backup'}
                  {category === 'developmentTools' && 'AI Cursor, Task Master AI, licencias desarrollo'}
                  {category === 'teamTraining' && 'Capacitación AI-First, certificaciones, workshops'}
                  {category === 'specializedConsulting' && 'Arquitectura, seguridad, compliance y migración'}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Comparación de Costos</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={investmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="category" 
                angle={-45}
                textAnchor="end"
                height={100}
                fontSize={12}
              />
              <YAxis />
              <Tooltip 
                formatter={(value) => [`$${value.toLocaleString()}`, 'Costo']}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {investmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )

  const renderBenefits = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Beneficios Cuantificados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {quantifiedBenefits.map((benefit, index) => (
              <div key={benefit.category} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg">{benefit.category}</h3>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {benefit.annual}/año
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div className="text-center p-2 bg-red-50 rounded">
                    <div className="text-sm text-gray-600">Estado Actual</div>
                    <div className="font-semibold text-red-600">{benefit.current}</div>
                  </div>
                  <div className="text-center p-2 bg-green-50 rounded">
                    <div className="text-sm text-gray-600">Estado Futuro</div>
                    <div className="font-semibold text-green-600">{benefit.future}</div>
                  </div>
                  <div className="text-center p-2 bg-blue-50 rounded">
                    <div className="text-sm text-gray-600">Ahorro</div>
                    <div className="font-semibold text-blue-600">{benefit.savings}</div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderTimeline = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Timeline de ROI - Acumulado</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={roiTimeline}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  `$${value.toLocaleString()}`, 
                  name === 'cumulative' ? 'ROI Acumulado' : 
                  name === 'investment' ? 'Inversión' : 'Ahorros'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="cumulative" 
                stroke="#8884d8" 
                strokeWidth={3}
                name="ROI Acumulado"
              />
              <Line 
                type="monotone" 
                dataKey="savings" 
                stroke="#82ca9d" 
                strokeWidth={2}
                name="Ahorros Mensuales"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Hitos de Beneficios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-semibold">Mes 3: Primeros Ahorros</div>
                  <div className="text-sm text-gray-600">Automatización básica</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-semibold">Mes 6: Break-even Operativo</div>
                  <div className="text-sm text-gray-600">Ahorros mensuales &gt; costos operativos</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <Target className="h-5 w-5 text-purple-600" />
                <div>
                  <div className="font-semibold">Año 1: ROI Positivo</div>
                  <div className="text-sm text-gray-600">Recuperación completa de inversión</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                <TrendingUp className="h-5 w-5 text-orange-600" />
                <div>
                  <div className="font-semibold">Año 2: Escalabilidad</div>
                  <div className="text-sm text-gray-600">Soporte para 50K+ mayoristas</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-indigo-50 rounded-lg">
                <DollarSign className="h-5 w-5 text-indigo-600" />
                <div>
                  <div className="font-semibold">Año 3: ROI Máximo</div>
                  <div className="text-sm text-gray-600">450% retorno acumulado</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                <div>
                  <div className="font-semibold">Beneficios Continuos</div>
                  <div className="text-sm text-gray-600">$3.2M+ MXN ahorros anuales</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 overflow-hidden">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Calculadora ROI - Transformación MaxiVale
          </h1>
          <p className="text-xl text-gray-600">
            Análisis financiero de retorno sobre inversión de la modernización tecnológica
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Inversión: {investment.totalRange}
            </Badge>
            <Badge variant="default" className="text-lg px-4 py-2">
              ROI Esperado: {investment.expectedROI}
            </Badge>
            <Badge variant="destructive" className="text-lg px-4 py-2">
              Timeline: {investment.timeline}
            </Badge>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mb-6">
          <Button
            variant={selectedView === 'overview' ? 'default' : 'outline'}
            onClick={() => setSelectedView('overview')}
            className="flex items-center gap-2"
          >
            <Calculator className="h-4 w-4" />
            Resumen General
          </Button>
          <Button
            variant={selectedView === 'breakdown' ? 'default' : 'outline'}
            onClick={() => setSelectedView('breakdown')}
            className="flex items-center gap-2"
          >
            <DollarSign className="h-4 w-4" />
            Desglose de Inversión
          </Button>
          <Button
            variant={selectedView === 'benefits' ? 'default' : 'outline'}
            onClick={() => setSelectedView('benefits')}
            className="flex items-center gap-2"
          >
            <TrendingUp className="h-4 w-4" />
            Beneficios Cuantificados
          </Button>
          <Button
            variant={selectedView === 'timeline' ? 'default' : 'outline'}
            onClick={() => setSelectedView('timeline')}
            className="flex items-center gap-2"
          >
            <Clock className="h-4 w-4" />
            Timeline de ROI
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {selectedView === 'overview' && renderOverview()}
          {selectedView === 'breakdown' && renderBreakdown()}
          {selectedView === 'benefits' && renderBenefits()}
          {selectedView === 'timeline' && renderTimeline()}
        </div>

        {/* Footer */}
        <div className="text-center mt-4 text-sm text-gray-600">
          <p>Análisis basado en Investment & ROI del diagnóstico integral | ROI conservador basado en beneficios medibles</p>
        </div>
      </div>
    </div>
  )
}
