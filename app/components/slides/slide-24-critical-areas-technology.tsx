"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, ArrowRight, CheckCircle, Code, Database, Eye, Settings, Shield, TestTube, Zap } from 'lucide-react'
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

export const Slide24CriticalAreasTechnology: React.FC = () => {
  const { criticalAreas, stackBenefits } = maxivaleData

  // Technology focused critical areas (4-8)
  const technologyAreas = [
    {
      ...criticalAreas[4], // Arquitectura Tecnológica
      icon: Code,
      color: "from-blue-500 to-purple-600",
      currentState: "Loopback 3, MySQL 5.6, sin microservicios",
      targetState: "Kubernetes 1.33 + GKE, MariaDB + DragonflyDB + Supabase",
      benefits: ["Escalabilidad 2,156 a 50,000+ mayoristas", "Performance APIs <50ms", "Auto-scaling cloud native"]
    },
    {
      ...criticalAreas[5], // Testing y Calidad
      icon: TestTube,
      color: "from-green-500 to-blue-600",
      currentState: "QA completamente manual, sin pruebas automatizadas",
      targetState: "Jest + Pytest + Cypress + Detox + K6 testing completo",
      benefits: ["70% reducción errores operativos", "CI/CD automatizado", "Quality gates automáticos"]
    },
    {
      ...criticalAreas[6], // Seguridad y RBAC
      icon: Shield,
      color: "from-purple-500 to-pink-600",
      currentState: "RBAC parcial, sin análisis vulnerabilidades",
      targetState: "Ory Stack + Cerbos + Zero Trust Architecture",
      benefits: ["Compliance total CNBV/UIF", "Zero Trust Security", "RBAC granular completo"]
    },
    {
      ...criticalAreas[7], // Monitoreo y Observabilidad
      icon: Eye,
      color: "from-orange-500 to-red-600",
      currentState: "Sin Crashlytics, monitoreo básico limitado",
      targetState: "Prometheus + Grafana + Jaeger observabilidad completa",
      benefits: ["Monitoreo 62 KPIs tiempo real", "Alertas predictivas", "Debugging distribuido"]
    }
  ]

  const modernizationPhases = [
    {
      phase: "Fase 1: Foundation",
      duration: "Meses 1-2",
      focus: "Infrastructure & Security",
      deliverables: [
        "Kubernetes 1.33 en GKE",
        "MariaDB + DragonflyDB migration",
        "Ory Stack security implementation",
        "Prometheus + Grafana monitoring"
      ]
    },
    {
      phase: "Fase 2: Modernization", 
      duration: "Meses 3-4",
      focus: "Applications & APIs",
      deliverables: [
        "React 19 + Next.js 15 + Turborepo",
        "GraphQL APIs con Cosmo GraphQL",
        "Testing automatizado completo",
        "CI/CD con GitHub Actions"
      ]
    },
    {
      phase: "Fase 3: Intelligence",
      duration: "Meses 5-6", 
      focus: "AI & Analytics",
      deliverables: [
        "Bun + TypeScript + MLflow + Apache Airflow",
        "Apache Superset dashboards",
        "DragonflyDB optimization",
        "Observabilidad AI completa"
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
          <Zap className="mr-2 h-4 w-4" />
          Critical Areas • Technology Modernization
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Modernización Tecnológica Crítica
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Transformación de arquitectura legacy a stack cloud-native moderno con 
          enfoque en escalabilidad, seguridad y observabilidad
        </p>
      </motion.div>

      {/* Technology Gap Alert */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-orange-600 mt-1" />
          <div>
            <h3 className="font-semibold text-orange-900 mb-2">Technology Debt Crítico</h3>
            <p className="text-orange-800">
              Stack tecnológico actual presenta <strong>5+ años de deuda técnica</strong> con 
              Loopback 3 (EOL), MySQL 5.6 (legacy), y arquitectura monolítica que limita escalabilidad a 2,156 mayoristas.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Technology Areas Detailed */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-8"
      >
        {technologyAreas.map((area, index) => {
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
                  {/* Current vs Target State */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                        <Settings className="h-5 w-5 text-red-600" />
                        Estado Actual
                      </h4>
                      <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                        <p className="text-sm text-red-800">{area.currentState}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        Estado Objetivo
                      </h4>
                      <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                        <p className="text-sm text-green-800">{area.targetState}</p>
                      </div>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <Zap className="h-5 w-5 text-blue-600" />
                      Beneficios Esperados
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {area.benefits.map((benefit, benefitIndex) => (
                        <div
                          key={benefitIndex}
                          className="flex items-center gap-2 p-3 rounded-lg bg-blue-50 border border-blue-200"
                        >
                          <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                          <p className="text-sm text-blue-800">{benefit}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Progress Indicator */}
                  <div className="mt-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Estado de Modernización</span>
                      <span>Objetivo: 100%</span>
                    </div>
                    <Progress value={area.area.includes("Arquitectura") ? 25 : area.area.includes("Testing") ? 10 : area.area.includes("Seguridad") ? 30 : 20} variant="info" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Modernization Phases */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Database className="h-6 w-6 text-blue-600" />
            Roadmap de Modernización Tecnológica
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {modernizationPhases.map((phase, index) => (
            <motion.div key={phase.phase} variants={fadeInUp}>
              <Card variant="gradient" className="h-full">
                <CardHeader>
                  <CardTitle className="text-center">
                    <div className="text-lg font-bold text-gray-900 mb-1">{phase.phase}</div>
                    <div className="text-sm text-gray-600">{phase.duration}</div>
                    <Badge variant="info" size="sm" className="mt-2">
                      {phase.focus}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {phase.deliverables.map((deliverable, deliverableIndex) => (
                      <div
                        key={deliverableIndex}
                        className="flex items-start gap-2 text-sm"
                      >
                        <ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Performance Comparison */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-700">Performance Actual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">API Latency</span>
                  <Badge variant="destructive" size="sm">200-500ms</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Uptime</span>
                  <Badge variant="warning" size="sm">95%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Scalability</span>
                  <Badge variant="destructive" size="sm">2,156 users</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Automation</span>
                  <Badge variant="destructive" size="sm">20%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-700">Performance Objetivo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">API Latency</span>
                  <Badge variant="success" size="sm">&lt;50ms</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Uptime</span>
                  <Badge variant="success" size="sm">99.9%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Scalability</span>
                  <Badge variant="success" size="sm">50,000+ users</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Automation</span>
                  <Badge variant="success" size="sm">80%</Badge>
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
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
          <CheckCircle className="h-5 w-5" />
          Métricas de Éxito Tecnológico
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">25x</div>
            <div className="text-sm text-gray-600">Escalabilidad</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">75%</div>
            <div className="text-sm text-gray-600">Reducción Latencia</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">70%</div>
            <div className="text-sm text-gray-600">Reducción Errores</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">99.9%</div>
            <div className="text-sm text-gray-600">Uptime Target</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
