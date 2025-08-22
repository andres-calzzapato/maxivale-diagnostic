"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { maxivaleData } from '@/lib/data/maxivale-data'
import { Building2, Cpu, Shield, Target, TrendingUp, Users } from 'lucide-react'
import { useState } from 'react'

export const Slide37OKRsByRoleDetailed = () => {
  const { okrsSystem } = maxivaleData
  const [selectedLevel, setSelectedLevel] = useState<'nivel1' | 'nivel2' | 'frequencies'>('nivel1')
  
  const levelIcons = {
    nivel1: Users,
    nivel2: Building2,
    frequencies: Target
  }

  const roleIcons = {
    ceo: Users,
    cos: TrendingUp,
    crco: Shield,
    cto: Cpu,
    coo: Building2,
    cfo: TrendingUp,
    ciso: Shield
  }

  const renderLevel1 = () => (
    <div className="grid grid-cols-3 gap-6">
      {Object.entries(okrsSystem.nivel1.roles).map(([roleKey, role]) => {
        const IconComponent = roleIcons[roleKey as keyof typeof roleIcons] || Users
        return (
          <Card key={roleKey} className="flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2 mb-2">
                <IconComponent className="h-5 w-5 text-blue-600" />
                <Badge variant="outline" className="text-xs">
                  Nivel 1
                </Badge>
              </div>
              <CardTitle className="text-lg leading-tight">
                {role.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Objetivo:</h4>
                  <p className="text-sm text-gray-700">
                    {role.objetivo}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Key Results:</h4>
                  <ul className="space-y-2">
                    {role.keyResults.map((kr, idx) => (
                      <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                        <span className="flex-shrink-0 w-4 h-4 bg-blue-100 text-blue-600 rounded-full text-xs flex items-center justify-center mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{kr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2">KPIs Críticos:</h4>
                  <div className="flex flex-wrap gap-1">
                    {role.kpis.map((kpi, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {kpi}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )

  const renderLevel2 = () => (
    <div className="grid grid-cols-2 gap-6">
      {Object.entries(okrsSystem.nivel2.roles).map(([roleKey, role]) => {
        const IconComponent = roleIcons[roleKey as keyof typeof roleIcons] || Building2
        return (
          <Card key={roleKey} className="flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2 mb-2">
                <IconComponent className="h-5 w-5 text-green-600" />
                <Badge variant="outline" className="text-xs bg-green-50">
                  Nivel 2 - C-Level
                </Badge>
              </div>
              <CardTitle className="text-lg leading-tight">
                {role.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Objetivo:</h4>
                  <p className="text-sm text-gray-700">
                    {role.objetivo}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Key Results:</h4>
                  <ul className="space-y-2">
                    {role.keyResults.map((kr, idx) => (
                      <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                        <span className="flex-shrink-0 w-4 h-4 bg-green-100 text-green-600 rounded-full text-xs flex items-center justify-center mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{kr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2">KPIs Críticos:</h4>
                  <div className="flex flex-wrap gap-1">
                    {role.kpis.map((kpi, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {kpi}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )

  const renderFrequencies = () => (
    <div className="grid grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Frecuencias de Revisión OKRs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(okrsSystem.reviewFrequency).map(([frequency, description]) => (
              <div key={frequency} className="p-4 border rounded-lg">
                <h3 className="font-semibold capitalize mb-2">
                  {frequency === 'realTime' ? 'Tiempo Real' :
                   frequency === 'daily' ? 'Diario' :
                   frequency === 'weekly' ? 'Semanal' :
                   frequency === 'monthly' ? 'Mensual' : 'Trimestral'}
                </h3>
                <p className="text-sm text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Automatización AI-Powered</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {okrsSystem.automationFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full text-xs flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-sm text-blue-800">{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const getCurrentLevelIcon = () => {
    const IconComponent = levelIcons[selectedLevel]
    return <IconComponent className="h-5 w-5" />
  }

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 overflow-hidden">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            OKRs MaxiVale 2025+ por Rol
          </h1>
          <p className="text-xl text-gray-600">
            {okrsSystem.summary}
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {okrsSystem.classification}
            </Badge>
            <Badge variant="default" className="text-lg px-4 py-2">
              Implementación: {okrsSystem.implementationTime}
            </Badge>
            <Badge variant="destructive" className="text-lg px-4 py-2">
              Prioridad: {okrsSystem.priority}
            </Badge>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mb-6">
          <Button
            variant={selectedLevel === 'nivel1' ? 'default' : 'outline'}
            onClick={() => setSelectedLevel('nivel1')}
            className="flex items-center gap-2"
          >
            <Users className="h-4 w-4" />
            Nivel 1 - Dirección Estratégica
          </Button>
          <Button
            variant={selectedLevel === 'nivel2' ? 'default' : 'outline'}
            onClick={() => setSelectedLevel('nivel2')}
            className="flex items-center gap-2"
          >
            <Building2 className="h-4 w-4" />
            Nivel 2 - C-Level
          </Button>
          <Button
            variant={selectedLevel === 'frequencies' ? 'default' : 'outline'}
            onClick={() => setSelectedLevel('frequencies')}
            className="flex items-center gap-2"
          >
            <Target className="h-4 w-4" />
            Frecuencias y Automatización
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          <div className="mb-4">
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-700">
              {getCurrentLevelIcon()}
              {selectedLevel === 'nivel1' && okrsSystem.nivel1.title}
              {selectedLevel === 'nivel2' && okrsSystem.nivel2.title}
              {selectedLevel === 'frequencies' && 'Sistema de Revisión y Automatización'}
            </div>
          </div>
          
          {selectedLevel === 'nivel1' && renderLevel1()}
          {selectedLevel === 'nivel2' && renderLevel2()}
          {selectedLevel === 'frequencies' && renderFrequencies()}
        </div>

        {/* Footer */}
        <div className="text-center mt-4 text-sm text-gray-600">
          <p>OKRs basados en documento OKRs_MaxiVale_2025_Plus.md | Alineación con 112 KPIs | Monitoreo AI predictivo</p>
        </div>
      </div>
    </div>
  )
}
