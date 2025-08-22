"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { ArrowRight, Bot, Calendar, CheckCircle, Clock, Database, Shield, Target, TrendingUp, Zap } from 'lucide-react'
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

export const Slide43ImplementationRoadmapPhases: React.FC = () => {
  const { implementationPhases } = maxivaleData

  const enhancedPhases = [
    {
      ...implementationPhases[0],
      icon: Shield,
      color: "from-red-500 to-orange-600",
      priority: "Crítico",
      keyMilestones: [
        "Kubernetes 1.33 operational en GKE",
        "MariaDB + DragonflyDB migration completa",
        "Ory Stack security completamente implementado",
        "Prometheus + Grafana monitoring activo",
        "AI Cursor + Task Master AI configurados"
      ],
      successCriteria: [
        "99.9% uptime infrastructure",
        "Zero security vulnerabilities críticas",
        "Todas las APIs <200ms response time",
        "Monitoring 24/7 operativo"
      ]
    },
    {
      ...implementationPhases[1],
      icon: Zap,
      color: "from-blue-500 to-purple-600",
      priority: "Alto",
      keyMilestones: [
        "Next.js 15 + React 19 + Turborepo deployado",
        "GraphQL APIs con Cosmo GraphQL operativo",
        "Apache Superset dashboards completos",
        "Testing automatizado >90% coverage",
        "APIs bancarias integradas y funcionando"
      ],
      successCriteria: [
        "70% reducción errores operativos",
        "25% incremento eficiencia operativa",
        "Dashboards ejecutivos tiempo real",
        "100% automated testing pipeline"
      ]
    },
    {
      ...implementationPhases[2],
      icon: Bot,
      color: "from-green-500 to-blue-600",
      priority: "Estratégico",
      keyMilestones: [
        "Bun + TypeScript + MLflow + scikit-learn deployado",
        "Apache Superset con analytics predictivos",
        "DragonflyDB optimization completa",
        "Cobranza inteligente con IA operativa",
        "Customer 360 AI completamente funcional"
      ],
      successCriteria: [
        ">95% AI model accuracy scoring crediticio",
        "Tiempo real KPIs (62 indicadores)",
        "25x mejora performance vs Redis",
        "Onboarding digital <4h"
      ]
    },
    {
      ...implementationPhases[3],
      icon: Target,
      color: "from-purple-500 to-pink-600",
      priority: "Expansión",
      keyMilestones: [
        "Auto-scaling optimizado y funcionando",
        "Costos cloud optimizados 40-60%",
        "Disaster recovery completamente probado",
        "Preparación expansión LATAM lista",
        "Compliance regional multi-país"
      ],
      successCriteria: [
        "Escalabilidad 50,000+ mayoristas",
        "40-60% reducción costos infraestructura",
        "RTO <15min, RPO <5min",
        "Regulatory readiness 3+ países"
      ]
    }
  ]

  const criticalPath = [
    {
      milestone: "Security Foundation",
      phase: "Fase 1",
      timeline: "Semana 1-4",
      dependencies: [],
      description: "Implementación Ory Stack + Cerbos + Zero Trust",
      risk: "Alto - Bloquea todo desarrollo posterior"
    },
    {
      milestone: "Infrastructure Modernization", 
      phase: "Fase 1",
      timeline: "Semana 2-6",
      dependencies: ["Security Foundation"],
      description: "Kubernetes + MariaDB + DragonflyDB",
      risk: "Alto - Base para todas las aplicaciones"
    },
    {
      milestone: "API Modernization",
      phase: "Fase 2", 
      timeline: "Semana 8-12",
      dependencies: ["Infrastructure Modernization"],
      description: "GraphQL Federation + Cosmo GraphQL",
      risk: "Medio - Puede usar APIs legacy en paralelo"
    },
    {
      milestone: "AI Integration",
      phase: "Fase 3",
      timeline: "Semana 18-24",
      dependencies: ["API Modernization"],
      description: "MLflow + Apache Airflow + Bun + TypeScript ML endpoints",
      risk: "Medio - Funcionalidad nueva, no crítica para operación"
    }
  ]

  const riskMitigation = [
    {
      risk: "Curva de aprendizaje del equipo",
      probability: "Alta",
      impact: "Medio",
      mitigation: "Capacitación gradual + mentoring externo",
      contingency: "Consultoría especializada 3-6 meses"
    },
    {
      risk: "Complejidad implementación Kubernetes",
      probability: "Alta", 
      impact: "Alto",
      mitigation: "Implementación por fases + rollback plan",
      contingency: "Mantener Docker Swarm en paralelo 2 meses"
    },
    {
      risk: "Migración de datos legacy",
      probability: "Media",
      impact: "Alto", 
      mitigation: "Testing exhaustivo + migración gradual",
      contingency: "Rollback automático si failure rate >5%"
    },
    {
      risk: "Resistance to change del equipo",
      probability: "Media",
      impact: "Medio",
      mitigation: "Change management + training program",
      contingency: "Programa incentivos + coaching individual"
    }
  ]

  const monthlyMilestones = [
    { month: "Mes 1", deliverables: 4, completed: 0, critical: 2 },
    { month: "Mes 2", deliverables: 6, completed: 0, critical: 3 },
    { month: "Mes 3", deliverables: 5, completed: 0, critical: 2 },
    { month: "Mes 4", deliverables: 7, completed: 0, critical: 1 },
    { month: "Mes 5", deliverables: 6, completed: 0, critical: 1 },
    { month: "Mes 6", deliverables: 4, completed: 0, critical: 1 },
    { month: "Mes 7+", deliverables: 3, completed: 0, critical: 0 }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="lg" className="mb-4">
          <Calendar className="mr-2 h-4 w-4" />
          Implementation Roadmap • Detailed Phases
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Roadmap Detallado de Implementación
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Plan ejecutivo de transformación tecnológica en 4 fases con milestones críticos,
          criterios de éxito y mitigación de riesgos
        </p>
      </motion.div>

      {/* Timeline Overview */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <Clock className="h-6 w-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Timeline Ejecutivo</h3>
            <p className="text-blue-800">
              <strong>8 meses</strong> de transformación completa • <strong>35+ deliverables</strong> clave • 
              <strong>$400-650K MXN</strong> inversión total • <strong>280-420% ROI</strong> esperado en 12 meses
            </p>
          </div>
        </div>
      </motion.div>

      {/* Enhanced Implementation Phases */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-8"
      >
        {enhancedPhases.map((phase, index) => {
          const IconComponent = phase.icon
          
          return (
            <motion.div key={phase.phase} variants={fadeInUp}>
              <Card variant="glass" className="overflow-hidden">
                <CardHeader className={`bg-gradient-to-r ${phase.color} text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/20">
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          {phase.duration}
                        </Badge>
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          {phase.priority}
                        </Badge>
                      </div>
                      <CardTitle className="text-2xl font-bold">{phase.phase}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Key Milestones */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Target className="h-5 w-5 text-blue-600" />
                        Milestones Críticos
                      </h4>
                      <div className="space-y-2">
                        {phase.keyMilestones.map((milestone, milestoneIndex) => (
                          <div
                            key={milestoneIndex}
                            className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200"
                          >
                            <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-blue-800">{milestone}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Success Criteria */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        Criterios de Éxito
                      </h4>
                      <div className="space-y-2">
                        {phase.successCriteria.map((criteria, criteriaIndex) => (
                          <div
                            key={criteriaIndex}
                            className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-200"
                          >
                            <Target className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-green-800">{criteria}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Original Deliverables */}
                  <div className="mt-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Deliverables Detallados</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {phase.deliverables.map((deliverable, deliverableIndex) => (
                        <div key={deliverableIndex} className="flex items-center gap-2 text-sm text-gray-700">
                          <ArrowRight className="h-3 w-3 text-gray-500" />
                          {deliverable}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mt-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progreso de Implementación</span>
                      <span>0% Completado</span>
                    </div>
                    <Progress value={0} variant={phase.priority === "Crítico" ? "danger" : phase.priority === "Alto" ? "warning" : "info"} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Critical Path */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Database className="h-6 w-6 text-red-600" />
            Ruta Crítica de Implementación
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {criticalPath.map((path, index) => (
            <motion.div key={path.milestone} variants={fadeInUp}>
              <Card variant="default" className={`border-2 ${path.risk.includes('Alto') ? 'border-red-200 bg-red-50' : 'border-orange-200 bg-orange-50'}`}>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-900">{path.milestone}</h4>
                      <Badge variant={path.risk.includes('Alto') ? 'destructive' : 'warning'} size="sm">
                        {path.phase}
                      </Badge>
                    </div>
                    
                    <div className="text-sm text-gray-600">{path.timeline}</div>
                    
                    <p className="text-sm text-gray-700">{path.description}</p>
                    
                    <div className={`p-3 rounded-lg ${path.risk.includes('Alto') ? 'bg-red-100 border border-red-200' : 'bg-orange-100 border border-orange-200'}`}>
                      <h5 className={`font-medium ${path.risk.includes('Alto') ? 'text-red-900' : 'text-orange-900'} mb-1`}>
                        Riesgo: {path.risk}
                      </h5>
                    </div>
                    
                    {path.dependencies.length > 0 && (
                      <div>
                        <h5 className="font-medium text-gray-900 mb-1">Dependencias</h5>
                        <div className="text-sm text-blue-700">
                          {path.dependencies.join(", ")}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Monthly Progress Tracking */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600" />
            Tracking Mensual de Progreso
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {monthlyMilestones.map((month, index) => (
            <motion.div key={month.month} variants={fadeInUp}>
              <Card variant="default" className="text-center">
                <CardContent className="p-4">
                  <div className="text-lg font-bold text-gray-900 mb-1">{month.month}</div>
                  <div className="text-sm text-gray-600 mb-2">{month.deliverables} deliverables</div>
                  <div className="text-xs text-red-600 mb-2">{month.critical} críticos</div>
                  <Progress 
                    value={(month.completed / month.deliverables) * 100} 
                    variant={month.critical > 1 ? "danger" : month.critical > 0 ? "warning" : "info"}
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {month.completed}/{month.deliverables}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Risk Mitigation */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-red-900 mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Plan de Mitigación de Riesgos
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {riskMitigation.map((risk, index) => (
            <div key={risk.risk} className="bg-white/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-red-900">{risk.risk}</h4>
                <div className="flex gap-1">
                  <Badge variant="warning" size="sm">{risk.probability}</Badge>
                  <Badge variant="destructive" size="sm">{risk.impact}</Badge>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-900">Mitigación:</span>
                  <span className="text-gray-700 ml-1">{risk.mitigation}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Contingencia:</span>
                  <span className="text-gray-700 ml-1">{risk.contingency}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
