"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { KPIOKRTooltip } from '@/components/ui/kpi-okr-tooltip'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { BarChart3, Clock, Eye, Layers, Shield, Target, TrendingUp, Users } from 'lucide-react'

export default function Slide36OkrsOverview() {
  // Using centralized OKRs data from maxivaleData
  const { okrsSystem, kpis } = maxivaleData
  
  const okrsData = {
    overview: {
      totalOkrs: 85, // Total estimated OKRs across all levels
      criticalKpis: kpis.realTimeMonitoring,
      realTimeMetrics: kpis.frequencies["Diario"],
      reviewCycles: ['Tiempo Real', 'Diario', 'Semanal', 'Mensual', 'Trimestral']
    },
    levels: [
      {
        name: 'Dirección Estratégica',
        roles: Object.keys(okrsSystem.nivel1.roles),
        focus: 'Liderazgo digital, compliance total, transformación AI-First',
        icon: Target
      },
      {
        name: 'Comité Ejecutivo (C-Level)',
        roles: Object.keys(okrsSystem.nivel2.roles),
        focus: 'Plataforma cloud native, operaciones IA, crecimiento rentable, seguridad zero trust',
        icon: Users
      },
      {
        name: 'Direcciones Funcionales',
        roles: ['Desarrollo', 'Datos e IA', 'Producto', 'Operaciones', 'Finanzas', 'Legal'],
        focus: 'Implementación técnica, analytics predictivo, experiencia cliente',
        icon: Layers
      }
    ],
    keyFeatures: [
      {
        title: 'Dashboard Ejecutivo AI-Powered',
        description: `${kpis.realTimeMonitoring} KPIs tiempo real con alertas predictivas`,
        icon: Eye,
        color: 'bg-blue-500'
      },
      {
        title: 'Automatización OKR',
        description: 'AI-assisted goal setting con 90% accuracy',
        icon: TrendingUp,
        color: 'bg-green-500'
      },
      {
        title: 'RegTech Integration',
        description: 'Compliance automático con reporting AI',
        icon: Shield,
        color: 'bg-purple-500'
      },
      {
        title: 'Mobile Dashboard',
        description: 'Monitoreo ejecutivo desde cualquier lugar',
        icon: BarChart3,
        color: 'bg-orange-500'
      }
    ]
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <motion.div
        className="max-w-7xl mx-auto space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center space-y-4" variants={itemVariants}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Target className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              Sistema de <KPIOKRTooltip term="OKR" type="okr">
                <span className="cursor-help">OKRs</span>
              </KPIOKRTooltip> MaxiVale 2025+
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto">
            Marco estratégico basado en 112 <KPIOKRTooltip term="KPI" type="glossary">
              <span className="cursor-help">KPIs</span>
            </KPIOKRTooltip> con monitoreo <KPIOKRTooltip term="AI-First" type="okr">
              <span className="cursor-help">AI</span>
            </KPIOKRTooltip> en tiempo real y compliance regulatorio automático
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{okrsData.overview.totalOkrs}</div>
                  <div className="text-sm text-slate-600">Total OKRs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{okrsData.overview.criticalKpis}</div>
                  <div className="text-sm text-slate-600">KPIs Críticos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{okrsData.overview.realTimeMetrics}</div>
                  <div className="text-sm text-slate-600">Métricas Diarias</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">5</div>
                  <div className="text-sm text-slate-600">Niveles de Revisión</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">24/7</div>
                  <div className="text-sm text-slate-600">Monitoreo AI</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Organizational Levels */}
        <motion.div variants={itemVariants}>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Estructura de OKRs por Nivel Organizacional</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {okrsData.levels.map((level, index) => {
              const Icon = level.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <Icon className="h-8 w-8 text-blue-600" />
                      <CardTitle className="text-lg">{level.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {level.roles.map((role, roleIndex) => (
                          <Badge key={roleIndex} variant="secondary" className="text-xs">
                            {role}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm text-slate-600">{level.focus}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </motion.div>

        {/* Key Features */}
        <motion.div variants={itemVariants}>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Características del Sistema OKR AI-Powered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {okrsData.keyFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 mb-2">
                          {feature.title.includes('RegTech') ? (
                            <KPIOKRTooltip term="RegTech" type="glossary">
                              <span className="cursor-help">{feature.title}</span>
                            </KPIOKRTooltip>
                          ) : feature.title.includes('AI-Powered') ? (
                            <KPIOKRTooltip term="AI-First" type="okr">
                              <span className="cursor-help">{feature.title}</span>
                            </KPIOKRTooltip>
                          ) : (
                            feature.title
                          )}
                        </h3>
                        <p className="text-sm text-slate-600">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </motion.div>

        {/* Review Frequency */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-green-600" />
                Frecuencia de Revisión OKRs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {okrsData.overview.reviewCycles.map((cycle, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-green-100 rounded-lg p-4 mb-2">
                      <div className="font-bold text-green-800">{cycle}</div>
                    </div>
                    <div className="text-sm text-slate-600">
                      {cycle === 'Tiempo Real' && `${kpis.realTimeMonitoring} KPIs críticos`}
                      {cycle === 'Diario' && `${kpis.frequencies["Diario"]} KPIs operativos`}
                      {cycle === 'Semanal' && 'Revisión táctica'}
                      {cycle === 'Mensual' && 'Ajuste C-Level'}
                      {cycle === 'Trimestral' && 'Recalibración'}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Navigation */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-between items-center pt-8">
            <div className="text-sm text-slate-500">
              Slide 36 de 45 • Sistema de OKRs
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Siguiente: OKRs Ejecutivos →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
