"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CircularProgress, Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { getReadinessLevel } from '@/lib/utils'
import { motion } from 'framer-motion'
import { AlertTriangle, Clock, DollarSign, Shield, Target, TrendingUp, Zap } from 'lucide-react'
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

export const Slide02ExecutiveSummary: React.FC = () => {
  const { executiveSummary, investment, currentState, finalClassification, kpis, criticalAreas } = maxivaleData

  // Calculate readiness scores
  const aiReadinessLevel = getReadinessLevel(executiveSummary.aiReadiness)
  const overallReadiness = getReadinessLevel(finalClassification.potentialGeneral)
  const riskLevel = getReadinessLevel(finalClassification.currentRisk)

  // Métricas críticas para dashboard
  const dashboardMetrics = [
    {
      title: "Clasificación General",
      value: executiveSummary.classification,
      icon: Target,
      variant: "outline" as const,
      description: "Evaluación de madurez tecnológica"
    },
    {
      title: "Nivel de Riesgo", 
      value: finalClassification.currentRisk,
      icon: AlertTriangle,
      variant: "destructive" as const,
      description: "Riesgo operativo actual"
    },
    {
      title: "Prioridad de Desarrollo",
      value: finalClassification.developmentPriority,
      icon: TrendingUp,
      variant: "warning" as const,
      description: "Urgencia de implementación"
    },
    {
      title: "Nivel de Inversión",
      value: executiveSummary.investmentLevel,
      icon: DollarSign,
      variant: "info" as const,
      description: "Compromiso financiero requerido"
    }
  ]

  // Indicadores de progreso
  const progressMetrics = [
    {
      label: "Tamaño de Equipo Evaluado",
      current: currentState.teamSize,
      total: currentState.teamSize,
      description: "Diagnósticos individuales completados"
    },
    {
      label: "Áreas Críticas Identificadas",
      current: criticalAreas.filter(area => area.status === 'Crítico').length,
      total: criticalAreas.length,
      description: "Áreas que requieren atención inmediata"
    },
    {
      label: "Marco de KPIs",
      current: kpis.total,
      total: kpis.total,
      description: "Sistema integral de monitoreo"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Alert Banner */}
      <motion.div
        {...fadeInUp}
        className="bg-orange-50 border border-orange-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-orange-600 mt-1" />
          <div>
            <h3 className="font-semibold text-orange-900 mb-2">Resumen de Evaluación Crítica</h3>
            <p className="text-orange-800 leading-relaxed">
              MaxiVale presenta <strong>potencial significativo</strong> pero requiere <strong>atención inmediata</strong> en 
              {" " + criticalAreas.filter(area => area.status === 'Crítico').length} áreas críticas para asegurar crecimiento sostenible y cumplimiento regulatorio.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Dashboard Metrics */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {dashboardMetrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <motion.div key={metric.title} variants={fadeInUp}>
              <Card variant="glass" className="h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <IconComponent className="h-6 w-6 text-gray-600" />
                    <Badge variant={metric.variant} size="sm">
                      {metric.value}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-lg mb-2">{metric.title}</CardTitle>
                  <p className="text-sm text-gray-600">{metric.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Readiness Assessment */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-600" />
                Preparación AI-First
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CircularProgress 
                value={aiReadinessLevel.level * 20} 
                size={120}
                variant={aiReadinessLevel.level <= 2 ? "danger" : aiReadinessLevel.level <= 3 ? "warning" : "success"}
                className="mb-4"
              />
              <div className="text-lg font-semibold text-gray-900 mb-1">
                {executiveSummary.aiReadiness}
              </div>
              <div className="text-sm text-gray-600">
                {aiReadinessLevel.description}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                Potencial General
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CircularProgress 
                value={overallReadiness.level * 20} 
                size={120}
                variant="success"
                className="mb-4"
              />
              <div className="text-lg font-semibold text-gray-900 mb-1">
                {finalClassification.potentialGeneral}
              </div>
              <div className="text-sm text-gray-600">
                {overallReadiness.description}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-red-600" />
                Evaluación de Riesgo
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CircularProgress 
                value={riskLevel.level * 20} 
                size={120}
                variant="danger"
                className="mb-4"
              />
              <div className="text-lg font-semibold text-gray-900 mb-1">
                {finalClassification.currentRisk}
              </div>
              <div className="text-sm text-gray-600">
                Atención inmediata requerida
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Progress Metrics */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {progressMetrics.map((metric, index) => (
          <motion.div key={metric.label} variants={fadeInUp}>
            <Card variant="default">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">{metric.label}</h3>
                  <span className="text-2xl font-bold text-blue-600">
                    {metric.current}
                  </span>
                </div>
                <Progress 
                  value={(metric.current / metric.total) * 100} 
                  className="mb-3"
                />
                <p className="text-sm text-gray-600">{metric.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Investment & Timeline Summary */}
      <motion.div
        variants={fadeInUp}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <Card variant="gradient">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              Inversión y Proyección de ROI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Inversión Total</span>
                <span className="font-bold text-xl text-gray-900">{investment.totalRange}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">ROI Esperado</span>
                <span className="font-bold text-xl text-green-600">{investment.expectedROI}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Cronograma</span>
                <span className="font-bold text-xl text-blue-600">{investment.timeline}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="gradient">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Cronograma de Transformación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Duración Estimada</span>
                <span className="font-bold text-xl text-gray-900">{executiveSummary.transformationTime}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Fases de Implementación</span>
                <span className="font-bold text-xl text-blue-600">4 Fases</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Estado Objetivo</span>
                <span className="font-bold text-lg text-green-600">Fintech AI-First</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
