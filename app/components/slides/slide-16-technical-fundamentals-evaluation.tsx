"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, Code, Database, Globe, Layers, Target } from 'lucide-react'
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

export const Slide16TechnicalFundamentalsEvaluation: React.FC = () => {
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

  const fundamentalsAreas = [
    {
      icon: Layers,
      title: "Arquitectura de Sistemas",
      data: technicalAssessmentDetailed.fundamentals["Arquitectura de Sistemas"],
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: Code,
      title: "Patrones de Diseño", 
      data: technicalAssessmentDetailed.fundamentals["Patrones de Diseño"],
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: Globe,
      title: "Frontend Moderno",
      data: technicalAssessmentDetailed.fundamentals["Frontend Moderno"],
      color: "from-green-500 to-blue-500"
    },
    {
      icon: Database,
      title: "Backend y APIs",
      data: technicalAssessmentDetailed.fundamentals["Backend y APIs"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Database,
      title: "Bases de Datos",
      data: technicalAssessmentDetailed.fundamentals["Bases de Datos"],
      color: "from-cyan-500 to-blue-500"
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
          <Code className="mr-2 h-4 w-4" />
          Evaluation Matrix • Technical Fundamentals
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Evaluación de Conocimientos Técnicos Fundamentales
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Análisis detallado del estado actual vs. objetivos de transformación tecnológica
        </p>
      </motion.div>

      {/* Overall Summary */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-orange-600 mt-1" />
          <div>
            <h3 className="font-semibold text-orange-900 mb-2">Estado Crítico - Modernización Requerida</h3>
            <p className="text-orange-800">
              El stack tecnológico actual presenta <strong>niveles 2-3 de 5</strong> en áreas fundamentales. 
              Se requiere modernización inmediata para alcanzar los objetivos de transformación AI-First.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Technical Areas Assessment */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {fundamentalsAreas.map((area, index) => {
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
                    <h4 className="font-medium text-gray-900 mb-1">Evidencias</h4>
                    <p className="text-sm text-gray-600">
                      {area.data.evidence}
                    </p>
                  </div>

                  {/* Gap */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Gap Identificado</h4>
                    <p className="text-sm text-blue-700 font-medium">
                      {area.data.gap}
                    </p>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Recomendaciones</h4>
                    <p className="text-sm text-green-700">
                      {area.data.recommendations}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="default">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-red-600 mb-2">2.4</div>
              <div className="text-sm text-gray-600">Promedio Actual</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">4.0</div>
              <div className="text-sm text-gray-600">Objetivo Target</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-orange-600 mb-2">67%</div>
              <div className="text-sm text-gray-600">Gap a Cerrar</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">3-6M</div>
              <div className="text-sm text-gray-600">Timeline Estimado</div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Key Insights */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.5 }}
        className="bg-blue-50 border border-blue-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-blue-900 mb-4">Insights Clave</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Fortalezas Identificadas</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Frontend moderno parcialmente implementado (NextJS)</li>
              <li>• Base sólida para construir arquitectura moderna</li>
              <li>• Equipo con experiencia en tecnologías actuales</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Áreas Críticas</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Arquitectura monolítica requiere modernización</li>
              <li>• Stack backend legacy (Loopback 3)</li>
              <li>• Falta de patrones de diseño establecidos</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
