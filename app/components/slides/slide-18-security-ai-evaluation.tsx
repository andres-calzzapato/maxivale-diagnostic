"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Bot, CheckCircle, Lock, Shield, Target, TrendingUp, Zap } from 'lucide-react'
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

export const Slide18SecurityAIEvaluation: React.FC = () => {
  const { technicalAssessmentDetailed } = maxivaleData

  const getVariantByLevel = (current: number) => {
    if (current <= 1) return "destructive"
    if (current <= 2) return "warning" 
    if (current <= 3) return "info"
    return "success"
  }

  const getIconByLevel = (current: number) => {
    if (current <= 2) return AlertTriangle
    if (current <= 3) return Target
    return CheckCircle
  }

  const securityAreas = [
    {
      icon: Shield,
      title: "OWASP Top 10",
      data: technicalAssessmentDetailed.security["OWASP Top 10"],
      color: "from-red-500 to-orange-600",
      category: "Security"
    },
    {
      icon: Lock,
      title: "Seguridad en Código", 
      data: technicalAssessmentDetailed.security["Seguridad en Código"],
      color: "from-orange-500 to-red-600",
      category: "Security"
    },
    {
      icon: Shield,
      title: "Seguridad en APIs",
      data: technicalAssessmentDetailed.security["Seguridad en APIs"],
      color: "from-purple-500 to-pink-600",
      category: "Security"
    },
    {
      icon: Lock,
      title: "RBAC Completo",
      data: technicalAssessmentDetailed.security["RBAC Completo"],
      color: "from-indigo-500 to-purple-600",
      category: "Security"
    }
  ]

  const aiAreas = [
    {
      icon: Bot,
      title: "AI Cursor Integration",
      data: technicalAssessmentDetailed.aiFirst["AI Cursor Integration"],
      color: "from-blue-500 to-cyan-600",
      category: "AI-First"
    },
    {
      icon: Zap,
      title: "Task Master AI", 
      data: technicalAssessmentDetailed.aiFirst["Task Master AI"],
      color: "from-green-500 to-blue-600",
      category: "AI-First"
    },
    {
      icon: Bot,
      title: "MCP Protocol",
      data: technicalAssessmentDetailed.aiFirst["MCP Protocol"],
      color: "from-cyan-500 to-blue-600",
      category: "AI-First"
    },
    {
      icon: Zap,
      title: "Plane Integration",
      data: technicalAssessmentDetailed.aiFirst["Plane Integration"],
      color: "from-purple-500 to-blue-600",
      category: "AI-First"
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
          <Shield className="mr-2 h-4 w-4" />
          Evaluation Matrix • Security & AI-First
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Evaluación de Seguridad y AI-First Readiness
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Análisis de capacidades de seguridad y preparación para transformación AI-First
        </p>
      </motion.div>

      {/* Alert Banner */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-red-600 mt-1" />
          <div>
            <h3 className="font-semibold text-red-900 mb-2">Gaps Críticos Identificados</h3>
            <p className="text-red-800">
              <strong>Seguridad nivel 2/5</strong> con RBAC parcial y sin análisis de vulnerabilidades. 
              <strong>AI-First readiness nivel 1/5</strong> - Sin herramientas AI implementadas.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Security Assessment */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Shield className="h-6 w-6 text-red-600" />
            Evaluación de Seguridad
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {securityAreas.map((area, index) => {
            const IconComponent = area.icon
            const LevelIcon = getIconByLevel(area.data.current)
            
            return (
              <motion.div key={area.title} variants={fadeInUp}>
                <Card variant="glass" className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${area.color}`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{area.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={getVariantByLevel(area.data.current)} size="sm">
                            Nivel {area.data.current}/5
                          </Badge>
                          <LevelIcon className="h-4 w-4 text-gray-500" />
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Actual: {area.data.current}</span>
                        <span>Objetivo: {area.data.target}</span>
                      </div>
                      <Progress 
                        value={(area.data.current / 5) * 100} 
                        variant={getVariantByLevel(area.data.current)}
                        className="mb-1"
                      />
                      <Progress 
                        value={(area.data.target / 5) * 100} 
                        variant="success"
                        className="opacity-30"
                      />
                    </div>

                    {/* Evidence */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Estado Actual</h4>
                      <p className="text-sm text-gray-600">
                        {area.data.evidence}
                      </p>
                    </div>

                    {/* Recommendations */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Solución Propuesta</h4>
                      <p className="text-sm text-green-700">
                        {area.data.recommendations}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* AI-First Assessment */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Bot className="h-6 w-6 text-blue-600" />
            AI-First Development Readiness
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {aiAreas.map((area, index) => {
            const IconComponent = area.icon
            const LevelIcon = getIconByLevel(area.data.current)
            
            return (
              <motion.div key={area.title} variants={fadeInUp}>
                <Card variant="glass" className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${area.color}`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{area.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={getVariantByLevel(area.data.current)} size="sm">
                            Nivel {area.data.current}/5
                          </Badge>
                          <Badge variant="info" size="sm">AI-First</Badge>
                          <LevelIcon className="h-4 w-4 text-gray-500" />
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Actual: {area.data.current}</span>
                        <span>Objetivo: {area.data.target}</span>
                      </div>
                      <Progress 
                        value={(area.data.current / 5) * 100} 
                        variant={getVariantByLevel(area.data.current)}
                        className="mb-1"
                      />
                      <Progress 
                        value={(area.data.target / 5) * 100} 
                        variant="success"
                        className="opacity-30"
                      />
                    </div>

                    {/* Evidence */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Estado Actual</h4>
                      <p className="text-sm text-gray-600">
                        {area.data.evidence}
                      </p>
                    </div>

                    {/* Recommendations */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Implementation Plan</h4>
                      <p className="text-sm text-blue-700">
                        {area.data.recommendations}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Comparison Summary */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="gradient" className="border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-700">
                <Shield className="h-5 w-5" />
                Security Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Promedio Actual</span>
                  <Badge variant="warning" size="sm">2.0/5</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Estado</span>
                  <Badge variant="destructive" size="sm">Crítico</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Prioridad</span>
                  <Badge variant="warning" size="sm">Alta</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Timeline</span>
                  <Badge variant="info" size="sm">2-4 meses</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="gradient" className="border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Bot className="h-5 w-5" />
                AI-First Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Promedio Actual</span>
                  <Badge variant="destructive" size="sm">1.0/5</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Readiness</span>
                  <Badge variant="destructive" size="sm">Muy Baja</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Prioridad</span>
                  <Badge variant="destructive" size="sm">Crítica</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Timeline</span>
                  <Badge variant="info" size="sm">6-12 meses</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Implementation Priority */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Plan de Implementación Prioritario
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Fase 1: Security Foundation (Meses 1-2)</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Auditoría de seguridad completa</li>
              <li>• Implementación Ory Stack (Kratos, Hydra, Oathkeeper)</li>
              <li>• RBAC completo con Cerbos</li>
              <li>• Análisis estático de código (SAST tools)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Fase 2: AI-First Tools (Meses 3-6)</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• AI Cursor setup y configuración</li>
              <li>• Task Master AI implementation</li>
              <li>• MCP Protocol integration</li>
              <li>• Plane con capacidades AI</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
