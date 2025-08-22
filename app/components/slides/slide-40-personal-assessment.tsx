"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { maxivaleData } from '@/lib/data/maxivale-data'
import { AlertTriangle, CheckCircle, TrendingUp, User, Users } from 'lucide-react'
import { useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

export const Slide40PersonalAssessment = () => {
  const { currentState, organigrama2025 } = maxivaleData
  const [selectedView, setSelectedView] = useState<'current' | 'leadership' | 'needs'>('current')

  // Procesar datos del equipo técnico
  const teamLevelsData = Object.entries(currentState.teamLevels).map(([name, info]) => ({
    name: name.split(' ')[0], // Solo primer nombre
    role: info.role,
    level: info.level,
    description: info.description,
    status: info.status
  }))

  // Datos para gráficos
  const levelDistribution = teamLevelsData.reduce((acc, member) => {
    acc[member.level] = (acc[member.level] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const pieData = Object.entries(levelDistribution).map(([level, count]) => ({
    level,
    count,
    percentage: (count / teamLevelsData.length * 100).toFixed(1)
  }))

  const levelColors = {
    'Competente': '#10B981',
    'Básico': '#F59E0B', 
    'Crítico': '#EF4444',
    'No Preparado': '#DC2626'
  }

  // Datos del equipo directivo
  const leadershipData = Object.entries(currentState.leadershipTeam).map(([name, info]) => ({
    name: name.split(' ')[0],
    role: info.role,
    level: info.level,
    score: (info as any).score || 'N/A',
    responsibilities: info.responsibilities,
    status: (info as any).status || 'Estable'
  }))

  // Necesidades críticas
  const criticalNeeds = currentState.missingRoles

  const renderCurrentTeam = () => (
    <div className="grid grid-cols-2 gap-6">
      {/* Gráfico de distribución */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Distribución por Nivel</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({level, percentage}) => `${level}: ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={levelColors[entry.level as keyof typeof levelColors]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} personas`, 'Cantidad']} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detalles del equipo */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Evaluación Individual</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {teamLevelsData.map((member, index) => (
              <div key={index} className="p-3 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="font-semibold">{member.name}</span>
                  </div>
                  <Badge 
                    style={{ 
                      backgroundColor: levelColors[member.level as keyof typeof levelColors],
                      color: 'white'
                    }}
                  >
                    {member.level}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 mb-1">{member.role}</p>
                <p className="text-xs text-gray-500">{member.status}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderLeadership = () => (
    <div className="grid grid-cols-1 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Equipo Directivo - Evaluación</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {leadershipData.map((leader, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-lg">{leader.name}</span>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={leader.level === 'Excelente' ? 'default' : 
                              leader.level === 'Competente' ? 'secondary' : 'destructive'}
                    >
                      {leader.level}
                    </Badge>
                    {leader.score !== 'N/A' && (
                      <div className="text-sm text-gray-600 mt-1">Score: {leader.score}</div>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium">Rol:</span>
                    <p className="text-sm text-gray-600">{leader.role}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Responsabilidades:</span>
                    <p className="text-xs text-gray-600">{leader.responsibilities}</p>
                  </div>
                  {leader.status !== 'Estable' && (
                    <div className="flex items-center gap-1 text-xs text-orange-600">
                      <AlertTriangle className="h-3 w-3" />
                      {leader.status}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderCriticalNeeds = () => (
    <div className="grid grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            Roles Críticos Faltantes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {criticalNeeds.map((role, index) => (
              <div key={index} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <span className="font-medium text-red-800">{role}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Contrataciones Críticas 2025+
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {organigrama2025.contratacionesCriticas.map((role, index) => (
              <div key={index} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-green-800">{role}</span>
                  <Badge variant="outline" className="text-xs">
                    Prioridad Alta
                  </Badge>
                </div>
              </div>
            ))}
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
            Evaluación de Personal MaxiVale
          </h1>
          <p className="text-xl text-gray-600">
            Estado actual del equipo y plan de contrataciones críticas
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {currentState.teamSize} miembros evaluados
            </Badge>
            <Badge variant="destructive" className="text-lg px-4 py-2">
              {criticalNeeds.length} roles críticos faltantes
            </Badge>
            <Badge variant="default" className="text-lg px-4 py-2">
              Transformación: {maxivaleData.finalClassification.estimatedDevelopmentTime}
            </Badge>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mb-6">
          <Button
            variant={selectedView === 'current' ? 'default' : 'outline'}
            onClick={() => setSelectedView('current')}
            className="flex items-center gap-2"
          >
            <User className="h-4 w-4" />
            Equipo Técnico Actual
          </Button>
          <Button
            variant={selectedView === 'leadership' ? 'default' : 'outline'}
            onClick={() => setSelectedView('leadership')}
            className="flex items-center gap-2"
          >
            <Users className="h-4 w-4" />
            Equipo Directivo
          </Button>
          <Button
            variant={selectedView === 'needs' ? 'default' : 'outline'}
            onClick={() => setSelectedView('needs')}
            className="flex items-center gap-2"
          >
            <TrendingUp className="h-4 w-4" />
            Necesidades Críticas
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {selectedView === 'current' && renderCurrentTeam()}
          {selectedView === 'leadership' && renderLeadership()}
          {selectedView === 'needs' && renderCriticalNeeds()}
        </div>

        {/* Summary Stats */}
        <div className="mt-6">
          <Card>
            <CardContent className="py-4">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {teamLevelsData.filter(m => m.level === 'Competente').length}
                  </div>
                  <div className="text-sm text-gray-600">Competentes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-600">
                    {teamLevelsData.filter(m => m.level === 'Básico').length}
                  </div>
                  <div className="text-sm text-gray-600">Requieren Capacitación</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">
                    {teamLevelsData.filter(m => m.level === 'Crítico' || m.level === 'No Preparado').length}
                  </div>
                  <div className="text-sm text-gray-600">Estado Crítico</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {criticalNeeds.length}
                  </div>
                  <div className="text-sm text-gray-600">Contrataciones Críticas</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-4 text-sm text-gray-600">
          <p>Evaluación basada en Diagnóstico_Integral_MaxiVale_2025.md | Plan de desarrollo: {maxivaleData.finalClassification.estimatedDevelopmentTime}</p>
        </div>
      </div>
    </div>
  )
}
