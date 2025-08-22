"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Bot, CheckCircle, Database, Shield, Target, Zap } from 'lucide-react'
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

export const Slide26CriticalAreasAICompliance: React.FC = () => {
  const { criticalAreas } = maxivaleData

  // AI-First Strategy and Compliance areas (9-11)
  const finalCriticalAreas = [
    {
      ...criticalAreas[9], // AI-First Strategy Implementation
      icon: Bot,
      color: "from-blue-500 to-cyan-600",
      currentGaps: [
        "Sin herramientas de desarrollo AI-First",
        "Falta de infraestructura para ML/AI",
        "Sin data pipeline para analytics",
        "Falta de cultura AI en el equipo"
      ],
      solutions: [
        "AI Cursor con MCP integration",
        "Task Master AI para gestión de proyectos",
        "Plane con MCP para project management",
        "MLflow y Apache Airflow para ML pipelines"
      ],
      aiTools: ["AI Cursor", "Task Master AI", "MCP Protocol", "Plane Integration", "MLflow", "Apache Airflow"]
    },
    {
      ...criticalAreas[10], // Compliance y RegTech
      icon: Shield,
      color: "from-purple-500 to-pink-600",
      currentGaps: [
        "Framework de compliance básico",
        "Falta de automatización regulatoria",
        "Sin monitoreo continuo de compliance",
        "Falta de RegTech implementation"
      ],
      solutions: [
        "RegTech con IA para monitoreo continuo",
        "Automatizar reportes regulatorios (CNBV, UIF)",
        "Implementar monitoreo AML en tiempo real",
        "Establecer Data Governance framework"
      ],
      regulations: ["CNBV", "UIF", "Condusef", "PLD/FT", "GDPR", "Ley Fintech"]
    }
  ]

  const aiReadinessGaps = [
    {
      category: "Infrastructure",
      current: 1,
      target: 4,
      gaps: ["Sin Kubernetes/EKS", "Sin MLflow", "Sin data pipelines", "Sin observabilidad AI"]
    },
    {
      category: "Tools", 
      current: 1,
      target: 4,
      gaps: ["Sin AI Cursor", "Sin Task Master AI", "Sin MCP Protocol", "Sin Plane integration"]
    },
    {
      category: "Culture",
      current: 2, 
      target: 4,
      gaps: ["Resistencia al cambio", "Falta de capacitación AI", "Sin AI champions", "Cultura legacy"]
    },
    {
      category: "Data",
      current: 2,
      target: 4, 
      gaps: ["Data governance débil", "Sin data quality", "Silos de datos", "Sin analytics"]
    }
  ]

  const complianceFramework = [
    {
      regulation: "CNBV",
      current: "Básico",
      target: "Automatizado",
      requirements: ["Reportes automáticos", "Monitoreo continuo", "Stress testing", "Capital adequacy"]
    },
    {
      regulation: "UIF",
      current: "Manual",
      target: "AI-Powered",
      requirements: ["AML en tiempo real", "Pattern detection", "Alertas automáticas", "Reportes operaciones inusuales"]
    },
    {
      regulation: "PLD/FT",
      current: "Implementado",
      target: "Optimizado",
      requirements: ["KYC biométrico", "Scoring AML", "Due diligence automatizada", "Monitoreo transaccional"]
    },
    {
      regulation: "Ley Fintech",
      current: "Parcial",
      target: "Completo",
      requirements: ["Sandboxes regulatorios", "Open banking", "Data protection", "Consumer protection"]
    }
  ]

  const aiFirstBenefits = [
    {
      area: "Development Velocity",
      improvement: "3-5x",
      description: "Aceleración en desarrollo con AI tools"
    },
    {
      area: "Code Quality",
      improvement: "70%",
      description: "Reducción de errores con AI assistance"
    },
    {
      area: "Time to Market",
      improvement: "50%",
      description: "Reducción tiempo de entrega features"
    },
    {
      area: "Scoring Accuracy",
      improvement: ">95%",
      description: "Precisión en modelos de scoring crediticio"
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
          <Bot className="mr-2 h-4 w-4" />
          Critical Areas • AI-First & Compliance
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          AI-First Strategy y Compliance Regulatorio
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Transformación hacia desarrollo AI-First y implementación de RegTech 
          para cumplimiento automatizado con regulaciones financieras mexicanas
        </p>
      </motion.div>

      {/* AI Readiness Crisis */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <Bot className="h-6 w-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">AI-First Readiness: Muy Baja</h3>
            <p className="text-blue-800">
              MaxiVale carece completamente de <strong>herramientas AI-First</strong>, infraestructura ML, 
              y cultura de desarrollo con IA. Sin transformación inmediata, quedará atrás de competidores 
              que ya implementan <strong>estrategias AI-native</strong>.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Final Critical Areas */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-8"
      >
        {finalCriticalAreas.map((area, index) => {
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
                    {/* Current Gaps */}
                    <div>
                      <h4 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                        Gaps Críticos Actuales
                      </h4>
                      <div className="space-y-3">
                        {area.currentGaps.map((gap, gapIndex) => (
                          <div
                            key={gapIndex}
                            className="flex items-start gap-3 p-3 rounded-lg bg-red-50 border border-red-200"
                          >
                            <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                            <p className="text-sm text-red-800">{gap}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Solutions */}
                    <div>
                      <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        Soluciones Implementadas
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

                  {/* Special Features */}
                  {area.aiTools && (
                    <div className="mt-6">
                      <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                        <Zap className="h-5 w-5 text-blue-600" />
                        AI-First Tools Stack
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {area.aiTools.map((tool, toolIndex) => (
                          <Badge key={toolIndex} variant="info" size="sm">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {area.regulations && (
                    <div className="mt-6">
                      <h4 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                        <Shield className="h-5 w-5 text-purple-600" />
                        Regulaciones Cubiertas
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {area.regulations.map((reg, regIndex) => (
                          <Badge key={regIndex} variant="outline" size="sm">
                            {reg}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* AI Readiness Assessment */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Database className="h-6 w-6 text-blue-600" />
            AI Readiness Gap Analysis
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {aiReadinessGaps.map((gap, index) => (
            <motion.div key={gap.category} variants={fadeInUp}>
              <Card variant="default">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{gap.category}</span>
                    <Badge variant={gap.current <= 1 ? "destructive" : "warning"} size="sm">
                      {gap.current}/5
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Actual: {gap.current}</span>
                        <span>Objetivo: {gap.target}</span>
                      </div>
                      <Progress 
                        value={(gap.current / 5) * 100} 
                        variant={gap.current <= 1 ? "danger" : "warning"}
                        className="mb-1"
                      />
                      <Progress 
                        value={(gap.target / 5) * 100} 
                        variant="success"
                        className="opacity-30"
                      />
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Gaps Identificados</h4>
                      <ul className="space-y-1">
                        {gap.gaps.map((gapItem, gapIndex) => (
                          <li key={gapIndex} className="flex items-center gap-2 text-sm text-gray-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                            {gapItem}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Compliance Framework */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Shield className="h-6 w-6 text-purple-600" />
            RegTech Compliance Framework
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {complianceFramework.map((comp, index) => (
            <motion.div key={comp.regulation} variants={fadeInUp}>
              <Card variant="gradient">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{comp.regulation}</span>
                    <div className="flex gap-2">
                      <Badge variant="warning" size="sm">{comp.current}</Badge>
                      <Badge variant="success" size="sm">{comp.target}</Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Requisitos Clave</h4>
                    <ul className="space-y-1">
                      {comp.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle className="h-3 w-3 text-green-600" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI-First Benefits */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        {aiFirstBenefits.map((benefit, index) => (
          <motion.div key={benefit.area} variants={fadeInUp}>
            <Card variant="default" className="text-center">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-blue-600 mb-2">{benefit.improvement}</div>
                <div className="text-sm font-medium text-gray-900 mb-1">{benefit.area}</div>
                <div className="text-xs text-gray-600">{benefit.description}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Implementation Success */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
          <Target className="h-5 w-5" />
          Métricas de Éxito AI-First & Compliance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-green-800 mb-2">AI-First Development</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 300% aceleración desarrollo</li>
              <li>• 70% reducción errores de código</li>
              <li>• 50% reducción time-to-market</li>
              <li>• &gt;95% precisión scoring crediticio</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">RegTech Compliance</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 100% compliance CNBV/UIF</li>
              <li>• 90% reducción riesgo regulatorio</li>
              <li>• Reportes automáticos tiempo real</li>
              <li>• AML monitoring 24/7</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Posicionamiento Estratégico</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Líder fintech AI-First México</li>
              <li>• Ventaja competitiva sostenible</li>
              <li>• Preparado para expansión LATAM</li>
              <li>• Referente en RegTech avanzado</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
