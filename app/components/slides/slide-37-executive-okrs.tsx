"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { KPIOKRTooltip } from '@/components/ui/kpi-okr-tooltip'
import { Progress } from '@/components/ui/progress'
import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Shield, Target, TrendingUp, Users, Zap } from 'lucide-react'

const executiveOkrs = [
  {
    role: 'CEO – Director General',
    objective: 'Liderar la transformación digital de MaxiVale hacia el liderazgo en microcréditos fintech',
    keyResults: [
      { kr: 'ROE >15% y crecimiento de ingresos >30% anual con expansión a 2 países LATAM', target: '>15%', current: 12, color: 'bg-blue-500', kpis: ['ROE'] },
      { kr: 'Disponibilidad del sistema >99.9% y 0 incidentes de seguridad críticos', target: '>99.9%', current: 85, color: 'bg-green-500', kpis: ['Disponibilidad del Sistema'] },
      { kr: '100% compliance en todas auditorías (CNBV, UIF, GDPR) con $0 MXN en multas', target: '100%', current: 70, color: 'bg-purple-500', kpis: ['CNBV', 'UIF'] },
      { kr: 'AI-First strategy con >95% accuracy en modelos ML y >80% automatización', target: '>95%', current: 45, color: 'bg-orange-500', kpis: ['AI-First'] }
    ],
    icon: Target,
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  },
  {
    role: 'CTO/CPO – Tecnología, Producto e Innovación',
    objective: 'Transformar la plataforma con arquitectura cloud native, microservicios y AI-driven development',
    keyResults: [
      { kr: 'Disponibilidad >99.9% con <200ms respuesta APIs y >99% success rate', target: '>99.9%', current: 75, color: 'bg-blue-500' },
      { kr: 'Cobertura testing >90%, >10 deployments/día y <5% change failure rate', target: '>90%', current: 35, color: 'bg-green-500' },
      { kr: '0 vulnerabilidades críticas y cybersecurity score >90%', target: '0 críticas', current: 60, color: 'bg-red-500' },
      { kr: 'AI model accuracy >95% y >99% data pipeline reliability', target: '>95%', current: 25, color: 'bg-purple-500' }
    ],
    icon: Zap,
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200'
  },
  {
    role: 'COO – Operaciones & Experiencia del Cliente',
    objective: 'Maximizar eficiencia operativa con Customer 360 AI y automatización inteligente',
    keyResults: [
      { kr: 'Procesamiento de créditos <24h con >80% automatización y <10% rechazos', target: '<24h', current: 60, color: 'bg-green-500' },
      { kr: 'SLA cumplimiento >98% con <100 backlog operaciones y <50 errores/mes', target: '>98%', current: 70, color: 'bg-blue-500' },
      { kr: 'CSAT >4.5, NPS >50 y churn rate <5% con >80% FCR', target: '>4.5', current: 65, color: 'bg-orange-500' },
      { kr: 'Utilización capacidad >85% y >95% calidad de datos en tiempo real', target: '>85%', current: 55, color: 'bg-purple-500' }
    ],
    icon: Users,
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200'
  },
  {
    role: 'CFO/CGO – Finanzas, Growth y Estrategia Comercial',
    objective: 'Escalar crecimiento rentable con FinOps optimizado y estrategia comercial AI-driven',
    keyResults: [
      { kr: 'Ratio liquidez >1.5 y EBITDA >$180M MXN con margen operativo >25%', target: '>1.5', current: 80, color: 'bg-green-500' },
      { kr: 'CAC <$9,000 MXN, LTV >$54K MXN y ratio LTV/CAC >6:1', target: '<$9,000 MXN', current: 65, color: 'bg-blue-500' },
      { kr: 'Tasa conversión >15% con >70% canal digital y ticket promedio >$14,400 MXN', target: '>15%', current: 45, color: 'bg-orange-500' },
      { kr: 'Cierre contable <10 días con >60% eficiencia financiera', target: '<10 días', current: 70, color: 'bg-purple-500' }
    ],
    icon: TrendingUp,
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200'
  },
  {
    role: 'CISO – Chief Information Security Officer',
    objective: 'Implementar arquitectura Zero Trust con monitoreo AI 24/7 y compliance de seguridad',
    keyResults: [
      { kr: '0 incidentes seguridad críticos y 0 vulnerabilidades críticas', target: '0', current: 40, color: 'bg-red-500' },
      { kr: 'MTTD <15min, MTTR <30min y MTTC <60min', target: '<15min', current: 30, color: 'bg-yellow-500' },
      { kr: 'Cybersecurity score >90% y >5 certificaciones seguridad', target: '>90%', current: 50, color: 'bg-blue-500' },
      { kr: 'Backup recovery <2h y >95% MFA adoption', target: '<2h', current: 60, color: 'bg-green-500' }
    ],
    icon: Shield,
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200'
  }
]

export default function Slide37ExecutiveOkrs() {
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
            <BarChart3 className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              <KPIOKRTooltip term="OKR" type="okr">
                <span className="cursor-help">OKRs</span>
              </KPIOKRTooltip> Nivel Ejecutivo (C-Level)
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto">
            Objetivos y resultados clave para la transformación <KPIOKRTooltip term="AI-First" type="okr">
              <span className="cursor-help">AI-First</span>
            </KPIOKRTooltip> con métricas tiempo real y compliance integral
          </p>
        </motion.div>

        {/* Executive OKRs Grid */}
        <motion.div className="space-y-8" variants={itemVariants}>
          {executiveOkrs.map((executive, index) => {
            const Icon = executive.icon
            return (
              <Card key={index} className={`${executive.bgColor} border-2 ${executive.borderColor}`}>
                <CardHeader className="pb-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl text-slate-800 mb-2">
                        {executive.role}
                      </CardTitle>
                      <p className="text-slate-600 font-medium">
                        {executive.objective}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {executive.keyResults.map((kr, krIndex) => (
                      <div key={krIndex} className="bg-white p-4 rounded-lg shadow-sm">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <p className="text-sm text-slate-700 flex-1 mr-3">
                              {/* Render with tooltips for KPIs if available */}
                              {kr.kpis ? (
                                <>
                                  {kr.kr.split(' ').map((word, wordIdx) => {
                                    const matchedKpi = kr.kpis.find(kpi => 
                                      word.toLowerCase().includes(kpi.toLowerCase()) ||
                                      kpi.toLowerCase().includes(word.toLowerCase())
                                    )
                                    
                                    if (matchedKpi) {
                                      return (
                                        <KPIOKRTooltip 
                                          key={wordIdx} 
                                          term={matchedKpi} 
                                          type={matchedKpi === 'AI-First' ? 'okr' : matchedKpi === 'CNBV' || matchedKpi === 'UIF' ? 'glossary' : 'kpi'}
                                        >
                                          <span className="cursor-help">{word} </span>
                                        </KPIOKRTooltip>
                                      )
                                    }
                                    return <span key={wordIdx}>{word} </span>
                                  })}
                                </>
                              ) : (
                                kr.kr
                              )}
                            </p>
                            <Badge variant="outline" className="text-xs font-mono">
                              {kr.target}
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-slate-500">Progreso Actual</span>
                              <span className="text-xs font-medium text-slate-700">{kr.current}%</span>
                            </div>
                            <Progress 
                              value={kr.current} 
                              className="h-2"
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

        {/* Summary Metrics */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Target className="h-6 w-6 text-blue-600" />
                Métricas de Monitoreo Tiempo Real (44 KPIs Críticos)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">99.9%</div>
                  <div className="text-sm text-slate-600">Disponibilidad Sistema</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">&lt;5%</div>
                  <div className="text-sm text-slate-600">IMOR Target</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">&gt;95%</div>
                  <div className="text-sm text-slate-600">AI Model Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">0</div>
                  <div className="text-sm text-slate-600">Incidentes Críticos</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Key Implementation Note */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <ArrowRight className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h3 className="font-bold text-green-800 mb-2">
                    Implementación Dashboard Ejecutivo AI-Powered
                  </h3>
                  <p className="text-green-700">
                    44 KPIs críticos en tiempo real con alertas automáticas, integración RegTech para compliance 
                    automático, analytics predictivo para todos los OKRs, y mobile dashboard para C-Level.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Navigation */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-between items-center pt-8">
            <div className="text-sm text-slate-500">
              Slide 37 de 45 • OKRs Ejecutivos
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Siguiente: OKRs Operacionales →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
