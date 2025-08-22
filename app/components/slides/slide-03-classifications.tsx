"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CircularProgress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { getReadinessLevel } from '@/lib/utils'
import { motion } from 'framer-motion'
import { AlertTriangle, Clock, DollarSign, Gauge, Shield, Target, TrendingUp, Zap } from 'lucide-react'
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

interface GaugeProps {
  title: string
  value: string
  level: number
  icon: React.ElementType
  color: string
  description: string
  maxLevel?: number
}

const GaugeComponent: React.FC<GaugeProps> = ({ 
  title, 
  value, 
  level, 
  icon: IconComponent, 
  color, 
  description,
  maxLevel = 5 
}) => {
  const percentage = (level / maxLevel) * 100
  
  return (
    <Card variant="glass" className="h-full">
      <CardHeader className="text-center pb-4">
        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${color} mb-3`}>
          <IconComponent className="h-6 w-6 text-white" />
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <CircularProgress 
          value={percentage}
          size={120}
          variant={level <= 2 ? "danger" : level <= 3 ? "warning" : "success"}
          className="mb-4"
        />
        <div className="text-xl font-bold text-gray-900 mb-2">{value}</div>
        <p className="text-sm text-gray-600">{description}</p>
      </CardContent>
    </Card>
  )
}

export const Slide03Classifications: React.FC = () => {
  const { finalClassification, executiveSummary } = maxivaleData

  // Get readiness levels for gauge calculations
  const aiReadinessLevel = getReadinessLevel(finalClassification.aiReadiness)
  const potentialLevel = getReadinessLevel(finalClassification.potentialGeneral)
  const riskLevel = getReadinessLevel(finalClassification.currentRisk)
  const complianceLevel = getReadinessLevel(finalClassification.complianceReadiness)

  const gauges = [
    {
      title: "Potencial General",
      value: finalClassification.potentialGeneral,
      level: potentialLevel.level,
      icon: Target,
      color: "bg-green-500",
      description: "Potencial general de transformación y valor de negocio"
    },
    {
      title: "Riesgo Actual",
      value: finalClassification.currentRisk,
      level: 6 - riskLevel.level, // Invert for risk (higher risk = lower gauge)
      icon: AlertTriangle,
      color: "bg-red-500",
      description: "Exposición a riesgos operativos y regulatorios"
    },
    {
      title: "Preparación AI-First",
      value: finalClassification.aiReadiness,
      level: aiReadinessLevel.level,
      icon: Zap,
      color: "bg-purple-500",
      description: "Preparación para transformación impulsada por IA"
    },
    {
      title: "Preparación de Cumplimiento",
      value: finalClassification.complianceReadiness,
      level: complianceLevel.level,
      icon: Shield,
      color: "bg-blue-500",
      description: "Madurez en cumplimiento regulatorio y gobernanza"
    }
  ]

  const classificationTable = [
    {
      criterion: "Potential General",
      classification: finalClassification.potentialGeneral,
      justification: "Base sólida, equipo experimentado, mercado en crecimiento"
    },
    {
      criterion: "Riesgo Actual",
      classification: finalClassification.currentRisk,
      justification: "Áreas críticas sin resolver, stack obsoleto"
    },
    {
      criterion: "Tiempo Desarrollo",
      classification: finalClassification.estimatedDevelopmentTime,
      justification: "Transformación tecnológica completa requerida"
    },
    {
      criterion: "Inversión Capacitación",
      classification: finalClassification.trainingInvestment,
      justification: "Necesaria para modernización tecnológica"
    },
    {
      criterion: "Prioridad Desarrollo",
      classification: finalClassification.developmentPriority,
      justification: "Riesgos operativos y regulatorios identificados"
    },
    {
      criterion: "Readiness para IA",
      classification: finalClassification.aiReadiness,
      justification: "Infraestructura no preparada para implementación de IA"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Classification Gauges */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {gauges.map((gauge, index) => (
          <motion.div key={gauge.title} variants={fadeInUp}>
            <GaugeComponent {...gauge} />
          </motion.div>
        ))}
      </motion.div>

      {/* Key Insights */}
      <motion.div
        variants={fadeInUp}
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
      >
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Resumen de Evaluación Estratégica</h3>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto">
            MaxiVale demuestra <strong>alto potencial</strong> para la transformación pero requiere 
            <strong> acción inmediata</strong> en múltiples áreas críticas para alcanzar el estatus AI-First.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="text-center">
            <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Alto Potencial</h4>
            <p className="text-sm text-gray-600">Base sólida con 2,156 clientes mayoristas establecidos y equipo experimentado</p>
          </div>
          
          <div className="text-center">
            <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-8 w-8 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Cronograma 5-7 Meses</h4>
            <p className="text-sm text-gray-600">Transformación integral a través de 4 fases de implementación</p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="h-8 w-8 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Inversión $400K-650K MXN</h4>
            <p className="text-sm text-gray-600">ROI esperado 280-420% dentro de 12 meses de finalización</p>
          </div>
        </div>
      </motion.div>

      {/* Classification Table */}
      <motion.div variants={fadeInUp}>
        <Card variant="default">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Gauge className="h-6 w-6 text-blue-600" />
              Matriz de Clasificación Final
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Criterio</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Clasificación</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Justificación</th>
                  </tr>
                </thead>
                <tbody>
                  {classificationTable.map((row, index) => (
                    <motion.tr 
                      key={row.criterion}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.3 }}
                    >
                      <td className="py-4 px-4 font-medium text-gray-900">{row.criterion}</td>
                      <td className="py-4 px-4">
                        <Badge 
                          variant={
                            row.classification.includes('Alto') || row.classification.includes('Crítica') ? 'critico' :
                            row.classification.includes('Media') ? 'medio' :
                            row.classification.includes('Baja') ? 'alto' : 'default'
                          }
                        >
                          {row.classification}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-gray-600 text-sm">{row.justification}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Projected Role */}
      <motion.div variants={fadeInUp}>
        <Card variant="gradient" className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Rol Proyectado 2025+</h3>
            <p className="text-xl mb-6">{finalClassification.projectedRole}</p>
            <div className="flex items-center justify-center gap-4 text-sm opacity-90">
              <span>• Arquitectura Cloud-Native Moderna</span>
              <span>• Stack de Desarrollo AI-First</span>
              <span>• Cumplimiento RegTech Integral</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
