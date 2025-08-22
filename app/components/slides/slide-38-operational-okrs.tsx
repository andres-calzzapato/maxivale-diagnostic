"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { motion } from 'framer-motion'
import { Bot, Code, Database, GitBranch, Shield, TrendingUp, Users, Zap } from 'lucide-react'

const operationalOkrs = [
  {
    area: 'Desarrollo & Arquitectura',
    lead: 'Antonio Zamudio',
    objective: 'Acelerar delivery con microservicios cloud native y DevSecOps automatizado',
    keyResults: [
      { kr: 'Implementar >10 deployments/día con <5% change failure rate', target: '>10/día', current: 25, priority: 'Alta' },
      { kr: 'Reducir tech debt ratio <10% y >90% cobertura testing', target: '<10%', current: 40, priority: 'Crítica' },
      { kr: 'Mantener >99% API success rate y <200ms tiempo respuesta', target: '>99%', current: 60, priority: 'Alta' },
      { kr: 'Lograr >95% automatización CI/CD en todos microservicios', target: '>95%', current: 35, priority: 'Media' }
    ],
    icon: Code,
    color: 'bg-blue-50 border-blue-200'
  },
  {
    area: 'Datos e IA (Core AI Hub)',
    lead: 'Pendiente Contratación',
    objective: 'Potenciar analytics predictivo y modelos ML de clase mundial para scoring y fraude',
    keyResults: [
      { kr: 'Alcanzar >95% AI model accuracy en scoring alternativo y detección fraude', target: '>95%', current: 15, priority: 'Crítica' },
      { kr: 'Mantener >99% data pipeline reliability y >95% calidad datos', target: '>99%', current: 20, priority: 'Crítica' },
      { kr: 'Implementar >80% automatización procesos con IA en todas áreas críticas', target: '>80%', current: 10, priority: 'Alta' },
      { kr: 'Desarrollar 2+ nuevos modelos ML para optimización cobranza y retención', target: '2+', current: 5, priority: 'Media' }
    ],
    icon: Bot,
    color: 'bg-purple-50 border-purple-200'
  },
  {
    area: 'Originación & Crédito Inteligente',
    lead: 'Cecilia Bringas',
    objective: 'Automatizar originación con IA y optimizar scoring con KYC biométrico avanzado',
    keyResults: [
      { kr: 'Mantener scoring promedio >650 y probabilidad incumplimiento <3%', target: '>650', current: 75, priority: 'Alta' },
      { kr: 'Lograr 100% KYC completado con onboarding biométrico <4h', target: '100%', current: 50, priority: 'Crítica' },
      { kr: 'Reducir riesgo fraude <0.5% con IA transaccional tiempo real', target: '<0.5%', current: 30, priority: 'Alta' },
      { kr: 'Alcanzar >80% automatización en evaluación y aprobación crediticia', target: '>80%', current: 45, priority: 'Media' }
    ],
    icon: Shield,
    color: 'bg-green-50 border-green-200'
  },
  {
    area: 'Cobranza Inteligente',
    lead: 'Francisco',
    objective: 'Maximizar recuperación con estrategias AI-driven y analytics predictivo',
    keyResults: [
      { kr: 'Mantener tasa recuperación >65% y tiempo cobranza <30 días', target: '>65%', current: 70, priority: 'Alta' },
      { kr: 'Lograr >90% efectividad cobranza con estrategias IA optimizadas', target: '>90%', current: 40, priority: 'Crítica' },
      { kr: 'Reducir IMORA <8% y pérdidas esperadas <2%', target: '<8%', current: 65, priority: 'Alta' },
      { kr: 'Implementar cobertura reservas >150% con stress testing >80%', target: '>150%', current: 55, priority: 'Media' }
    ],
    icon: TrendingUp,
    color: 'bg-orange-50 border-orange-200'
  },
  {
    area: 'Customer Success & Atención',
    lead: 'Marcela',
    objective: 'Crear experiencia omnicanal AI 24/7 con máxima satisfacción y retención',
    keyResults: [
      { kr: 'Alcanzar CSAT >4.5, NPS >50 y CES <2', target: '>4.5', current: 60, priority: 'Alta' },
      { kr: 'Mantener >80% FCR y tiempo resolución <24h', target: '>80%', current: 50, priority: 'Crítica' },
      { kr: 'Lograr churn rate <5% con retención clientes >85%', target: '<5%', current: 55, priority: 'Alta' },
      { kr: 'Reducir quejas y reclamos <2% con call center response <30s', target: '<2%', current: 45, priority: 'Media' }
    ],
    icon: Users,
    color: 'bg-cyan-50 border-cyan-200'
  },
  {
    area: 'RegTech & Compliance Automation',
    lead: 'Heraclio - Kimberly',
    objective: 'Automatizar compliance regulatorio con RegTech avanzado y reporting AI',
    keyResults: [
      { kr: 'Mantener 100% reportes UIF/CNBV automatizados en tiempo', target: '100%', current: 30, priority: 'Crítica' },
      { kr: 'Lograr <0.1% transacciones inusuales reportadas correctamente', target: '<0.1%', current: 40, priority: 'Alta' },
      { kr: 'Alcanzar >95% casos PLD cerrados y >95% monitoreo AML', target: '>95%', current: 35, priority: 'Crítica' },
      { kr: 'Capacitar 100% personal en nuevas regulaciones 2025+', target: '100%', current: 60, priority: 'Media' }
    ],
    icon: Database,
    color: 'bg-red-50 border-red-200'
  }
]

const priorityColors = {
  'Crítica': 'bg-red-100 text-red-800',
  'Alta': 'bg-orange-100 text-orange-800',
  'Media': 'bg-yellow-100 text-yellow-800'
}

export default function Slide38OperationalOkrs() {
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

  const averageProgress = operationalOkrs.reduce((acc, area) => {
    const areaAvg = area.keyResults.reduce((sum, kr) => sum + kr.current, 0) / area.keyResults.length
    return acc + areaAvg
  }, 0) / operationalOkrs.length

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
            <GitBranch className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              OKRs Operacionales - Jefaturas Funcionales
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto">
            Objetivos tácticos de implementación con métricas específicas por área y priorización según impacto crítico
          </p>
        </motion.div>

        {/* Progress Overview */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{Math.round(averageProgress)}%</div>
                  <div className="text-sm text-slate-600">Progreso Promedio</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">6</div>
                  <div className="text-sm text-slate-600">Áreas Funcionales</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">24</div>
                  <div className="text-sm text-slate-600">KRs Operacionales</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">12</div>
                  <div className="text-sm text-slate-600">Métricas Críticas</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Operational OKRs Grid */}
        <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-6" variants={itemVariants}>
          {operationalOkrs.map((area, index) => {
            const Icon = area.icon
            return (
              <Card key={index} className={`${area.color} border-2`}>
                <CardHeader className="pb-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-white p-2 rounded-lg shadow-sm">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg text-slate-800 mb-1">
                        {area.area}
                      </CardTitle>
                      <p className="text-sm text-slate-600 mb-2">
                        Lead: <span className="font-medium">{area.lead}</span>
                      </p>
                      <p className="text-sm text-slate-700 font-medium">
                        {area.objective}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {area.keyResults.map((kr, krIndex) => (
                      <div key={krIndex} className="bg-white p-3 rounded-lg shadow-sm">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs text-slate-700 flex-1">
                              {kr.kr}
                            </p>
                            <div className="flex gap-2">
                              <Badge 
                                className={`text-xs px-2 py-1 ${priorityColors[kr.priority as keyof typeof priorityColors]}`}
                              >
                                {kr.priority}
                              </Badge>
                              <Badge variant="outline" className="text-xs font-mono">
                                {kr.target}
                              </Badge>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-slate-500">Progreso</span>
                              <span className="text-xs font-medium text-slate-700">{kr.current}%</span>
                            </div>
                            <Progress 
                              value={kr.current} 
                              className="h-1.5"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </motion.div>

        {/* Critical Implementation Areas */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Zap className="h-6 w-6 text-red-600" />
                Áreas de Atención Crítica Inmediata
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-red-800 mb-2">Core AI Hub</h4>
                  <p className="text-sm text-red-700">
                    Contratar urgente: Data Science Lead, ML Engineer, Data Engineer para implementar modelos AI críticos.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-red-800 mb-2">RegTech Automation</h4>
                  <p className="text-sm text-red-700">
                    Implementar automatización compliance UIF/CNBV y sistemas AML/PLD con prioridad crítica.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-red-800 mb-2">Tech Debt Reduction</h4>
                  <p className="text-sm text-red-700">
                    Migración urgente de stack legacy a microservicios cloud native con cobertura testing &gt;90%.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Implementation Timeline */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-800">Timeline de Implementación por Prioridad</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="bg-red-100 p-4 rounded-lg mb-2">
                    <div className="text-2xl font-bold text-red-800">0-3 meses</div>
                    <div className="text-sm text-red-700">Prioridad Crítica</div>
                  </div>
                  <div className="text-xs text-slate-600">AI Hub, RegTech, KYC Biométrico</div>
                </div>
                <div className="text-center">
                  <div className="bg-orange-100 p-4 rounded-lg mb-2">
                    <div className="text-2xl font-bold text-orange-800">3-6 meses</div>
                    <div className="text-sm text-orange-700">Prioridad Alta</div>
                  </div>
                  <div className="text-xs text-slate-600">DevSecOps, Customer 360, Scoring AI</div>
                </div>
                <div className="text-center">
                  <div className="bg-yellow-100 p-4 rounded-lg mb-2">
                    <div className="text-2xl font-bold text-yellow-800">6-8 meses</div>
                    <div className="text-sm text-yellow-700">Prioridad Media</div>
                  </div>
                  <div className="text-xs text-slate-600">Optimizaciones, Nuevos Modelos ML</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Navigation */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-between items-center pt-8">
            <div className="text-sm text-slate-500">
              Slide 38 de 45 • OKRs Operacionales
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Siguiente: Estructura Organizacional →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
