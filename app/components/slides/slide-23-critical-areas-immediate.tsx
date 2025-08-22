"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, ArrowRight, CheckCircle, Clock, DollarSign, Target, TrendingUp, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export const Slide23CriticalAreasImmediate: React.FC = () => {
  const { criticalAreas } = maxivaleData

  // Top 3 critical areas
  const topCriticalAreas = [
    {
      ...criticalAreas[0], // Contabilidad y Estructura Organizacional
      icon: DollarSign,
      color: "from-red-500 to-pink-600",
      solutions: [
        "Implementar sistema contable robusto (SAP, Oracle Financials)",
        "Establecer estructura organizacional clara con roles definidos",
        "Preparar transición a SOFOM con asesoría legal especializada"
      ],
      risks: [
        "Incumplimiento regulatorio CNBV",
        "Limitaciones para expansión como SOFOM",
        "Falta de control financiero adecuado"
      ]
    },
    {
      ...criticalAreas[1], // Conciliación Automática
      icon: Target,
      color: "from-orange-500 to-red-600",
      solutions: [
        "Implementar sistema de conciliación automática",
        "Integrar con APIs bancarias (BBVA, STP)",
        "Implementar validaciones automáticas de datos"
      ],
      risks: [
        "Errores manuales constantes",
        "Tiempo operativo excesivo",
        "Duplicaciones y pérdidas financieras"
      ]
    },
    {
      ...criticalAreas[2], // Business Intelligence
      icon: TrendingUp,
      color: "from-blue-500 to-purple-600",
      solutions: [
        "Implementar plataforma de BI (Apache Superset)",
        "Definir KPIs críticos del negocio (112 indicadores)",
        "Crear dashboards ejecutivos y operativos"
      ],
      risks: [
        "Decisiones basadas en intuición",
        "Falta de visibilidad operativa",
        "Incapacidad de medir performance"
      ]
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="lg" className="mb-4">
          <AlertTriangle className="mr-2 h-4 w-4" />
          Critical Areas • Immediate Action Required
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Top 3 Áreas Críticas - Acción Inmediata
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Prioridades críticas que requieren intervención en los próximos 3-6 meses 
          para asegurar estabilidad operativa y compliance
        </p>
      </motion.div>

      {/* Critical Alert */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-red-600 mt-1" />
          <div>
            <h3 className="font-semibold text-red-900 mb-2">Estado de Emergencia Operativa</h3>
            <p className="text-red-800">
              Estas <strong>3 áreas críticas</strong> representan riesgos inmediatos para la operación y compliance de MaxiVale. 
              La falta de acción podría resultar en <strong>sanciones regulatorias</strong> y <strong>limitaciones de crecimiento</strong>.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Critical Areas Detailed */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-8"
      >
        {topCriticalAreas.map((area, index) => {
          const IconComponent = area.icon
          
          return (
            <motion.div key={area.area} variants={fadeInUp}>
              <Card variant="glass" className="overflow-hidden">
                <CardHeader className={`bg-gradient-to-r ${area.color} text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/20">
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          Prioridad #{area.priority}
                        </Badge>
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          {area.status}
                        </Badge>
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          {area.timeline}
                        </Badge>
                      </div>
                      <CardTitle className="text-2xl font-bold">{area.area}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Current Risks */}
                    <div>
                      <h4 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                        Riesgos Actuales
                      </h4>
                      <div className="space-y-3">
                        {area.risks.map((risk, riskIndex) => (
                          <div
                            key={riskIndex}
                            className="flex items-start gap-3 p-3 rounded-lg bg-red-50 border border-red-200"
                          >
                            <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                            <p className="text-sm text-red-800">{risk}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Proposed Solutions */}
                    <div>
                      <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        Soluciones Propuestas
                      </h4>
                      <div className="space-y-3">
                        {area.solutions.map((solution, solutionIndex) => (
                          <div
                            key={solutionIndex}
                            className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-200"
                          >
                            <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                            <p className="text-sm text-green-800">{solution}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Impact & Timeline */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card variant="default" className="text-center">
                      <CardContent className="p-4">
                        <div className="text-lg font-bold text-gray-900 mb-1">{area.impact}</div>
                        <div className="text-sm text-gray-600">Impacto</div>
                      </CardContent>
                    </Card>
                    
                    <Card variant="default" className="text-center">
                      <CardContent className="p-4">
                        <div className="text-lg font-bold text-gray-900 mb-1">{area.timeline}</div>
                        <div className="text-sm text-gray-600">Timeline</div>
                      </CardContent>
                    </Card>

                    {area.benefit && (
                      <Card variant="default" className="text-center">
                        <CardContent className="p-4">
                          <div className="text-sm font-bold text-green-600 mb-1">{area.benefit}</div>
                          <div className="text-xs text-gray-600">Beneficio Esperado</div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Implementation Roadmap */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="gradient" className="text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-red-700">
                <Clock className="h-5 w-5" />
                Mes 1-2
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-red-600" />
                  <span>Auditoría contable completa</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-red-600" />
                  <span>Definir estructura organizacional</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-red-600" />
                  <span>Iniciar implementación BI básico</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="gradient" className="text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-orange-700">
                <Zap className="h-5 w-5" />
                Mes 3-4
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-orange-600" />
                  <span>Sistema contable ERP implementado</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-orange-600" />
                  <span>Conciliación automática operativa</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-orange-600" />
                  <span>APIs bancarias integradas</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="gradient" className="text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-green-700">
                <CheckCircle className="h-5 w-5" />
                Mes 5-6
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-green-600" />
                  <span>Dashboards ejecutivos completos</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-green-600" />
                  <span>112 KPIs en tiempo real</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ArrowRight className="h-4 w-4 text-green-600" />
                  <span>Preparación transición SOFOM</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Success Metrics */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
          <Target className="h-5 w-5" />
          Métricas de Éxito Esperadas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-green-800 mb-2">Contabilidad & Estructura</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 100% compliance regulatorio CNBV</li>
              <li>• Reducción 80% tiempo cierre contable</li>
              <li>• Estructura organizacional clara definida</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Conciliación Automática</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 70% reducción errores operativos</li>
              <li>• Automatización 95% conciliaciones</li>
              <li>• Tiempo real processing bancario</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Business Intelligence</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 112 KPIs monitoreados tiempo real</li>
              <li>• Dashboards ejecutivos operativos</li>
              <li>• Decisiones 100% basadas en datos</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
