"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { BarChart3, Bot, CheckCircle, Clock, Database, Settings, Shield, Target, TrendingUp, Zap } from 'lucide-react'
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

export const Slide35KPIsImplementation: React.FC = () => {
  const { kpisDetailed } = maxivaleData

  const implementationPhases = [
    {
      phase: "Fase 1: Foundation",
      duration: "Meses 1-2",
      focus: "KPIs Críticos Tiempo Real",
      deliverables: [
        "62 KPIs críticos en tiempo real",
        "Dashboards básicos monitoreo operativo",
        "Alertas automáticas indicadores riesgo",
        "Integración sistemas existentes MaxiVale"
      ],
      kpisCount: 62,
      color: "from-red-500 to-orange-600",
      priority: "Crítico"
    },
    {
      phase: "Fase 2: Complete Deployment",
      duration: "Meses 3-4",
      focus: "Todos los 112 KPIs",
      deliverables: [
        "Implementación completa 112 KPIs",
        "Dashboards ejecutivos y operativos",
        "Sistema reportes automatizados compliance",
        "Integración herramientas IA análisis predictivo"
      ],
      kpisCount: 112,
      color: "from-blue-500 to-purple-600",
      priority: "Alto"
    },
    {
      phase: "Fase 3: Optimization",
      duration: "Meses 5-6",
      focus: "Refinamiento y AI",
      deliverables: [
        "Análisis tendencias y patrones históricos",
        "Ajuste metas basado en datos reales",
        "Alertas inteligentes implementadas",
        "Capacitación equipo uso avanzado"
      ],
      kpisCount: 112,
      color: "from-green-500 to-blue-600",
      priority: "Medio"
    }
  ]

  const technologyStack = [
    {
      component: "Apache Superset",
      description: "Plataforma BI open-source para dashboards ejecutivos",
      responsibility: "Dashboards y visualización",
      features: ["Dashboards interactivos", "Reportes automáticos", "Análisis en tiempo real", "SQL Lab avanzado"],
      icon: BarChart3,
      color: "from-blue-500 to-cyan-600"
    },
    {
      component: "Prometheus + Grafana",
      description: "Sistema monitoreo y alertas en tiempo real",
      responsibility: "Monitoreo infraestructura y aplicaciones",
      features: ["Métricas tiempo real", "Alertas automáticas", "Dashboards técnicos", "Historical data"],
      icon: Database,
      color: "from-orange-500 to-red-600"
    },
    {
      component: "DragonflyDB",
      description: "In-memory datastore 25x más rápido que Redis",
      responsibility: "Cache y sesiones de alta performance",
      features: ["Cache ultrarrápido", "Session storage", "Real-time data", "High throughput"],
      icon: Zap,
      color: "from-purple-500 to-pink-600"
    },
    {
      component: "MariaDB + Supabase",
      description: "Base de datos con APIs automáticas y RLS",
      responsibility: "Almacenamiento datos y APIs KPIs",
      features: ["ACID compliance", "Row Level Security", "APIs automáticas", "Real-time subscriptions"],
      icon: Shield,
      color: "from-green-500 to-teal-600"
    }
  ]

  const aiFeatures = [
    {
      feature: "Dashboards AI-powered",
      description: "Alertas predictivas y análisis automático",
      benefit: "Detección temprana de problemas operativos",
      implementation: "Machine Learning integrado en Apache Superset"
    },
    {
      feature: "APIs en tiempo real",
      description: "Monitoreo continuo 62 indicadores críticos",
      benefit: "Visibilidad inmediata de métricas críticas",
      implementation: "Supabase Realtime + DragonflyDB cache"
    },
    {
      feature: "Machine Learning",
      description: "Detección automática de anomalías",
      benefit: "Identificación proactiva de riesgos",
      implementation: "MLflow + Apache Airflow pipelines"
    },
    {
      feature: "Automatización reportes",
      description: "Reportes regulatorios automáticos",
      benefit: "100% compliance CNBV/UIF",
      implementation: "RegTech automatizado con Apache Superset"
    }
  ]

  const successMetrics = [
    { metric: "Implementation Time", current: "N/A", target: "3-6 meses", improvement: "Complete" },
    { metric: "Real-time KPIs", current: "0", target: "62", improvement: "100%" },
    { metric: "Executive Dashboards", current: "0", target: "5", improvement: "New" },
    { metric: "Automated Reports", current: "Manual", target: "100%", improvement: "Automated" },
    { metric: "Compliance Score", current: "Basic", target: ">95%", improvement: "Excellent" },
    { metric: "Decision Speed", current: "Days", target: "Minutes", improvement: "Real-time" }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="lg" className="mb-4">
          <Settings className="mr-2 h-4 w-4" />
          KPIs System • Implementation & Technology
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Implementación y Stack Tecnológico KPIs
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Roadmap técnico para implementar sistema integral de 112 KPIs 
          con monitoreo en tiempo real y analytics predictivo
        </p>
      </motion.div>

      {/* Technology Readiness */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <Database className="h-6 w-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Stack Tecnológico Moderno</h3>
            <p className="text-blue-800">
              Implementación con <strong>Apache Superset + Prometheus + Grafana + DragonflyDB</strong> 
              para dashboards ejecutivos, monitoreo tiempo real y analytics predictivo con IA integrada.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Implementation Phases */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="h-6 w-6 text-blue-600" />
            Roadmap de Implementación
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {implementationPhases.map((phase, index) => (
            <motion.div key={phase.phase} variants={fadeInUp}>
              <Card className={`h-full overflow-hidden border-2 ${phase.priority === 'Crítico' ? 'border-red-200' : phase.priority === 'Alto' ? 'border-blue-200' : 'border-green-200'}`}>
                <CardHeader className={`bg-gradient-to-r ${phase.color} text-white`}>
                  <div className="text-center">
                    <CardTitle className="text-xl font-bold mb-1">{phase.phase}</CardTitle>
                    <div className="text-sm opacity-90">{phase.duration}</div>
                    <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white mt-2">
                      {phase.kpisCount} KPIs
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Enfoque</h4>
                      <p className="text-sm text-gray-700">{phase.focus}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Entregables Clave</h4>
                      <ul className="space-y-1">
                        {phase.deliverables.map((deliverable, deliverableIndex) => (
                          <li key={deliverableIndex} className="flex items-start gap-2 text-sm text-gray-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Progreso</h4>
                      <Progress 
                        value={index === 0 ? 0 : index === 1 ? 0 : 0} 
                        variant={phase.priority === 'Crítico' ? 'danger' : phase.priority === 'Alto' ? 'warning' : 'success'}
                      />
                      <div className="text-xs text-gray-600 mt-1">Pendiente implementación</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Technology Stack */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Database className="h-6 w-6 text-purple-600" />
            Stack Tecnológico Integral
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {technologyStack.map((tech, index) => {
            const IconComponent = tech.icon
            
            return (
              <motion.div key={tech.component} variants={fadeInUp}>
                <Card variant="glass" className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${tech.color}`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{tech.component}</CardTitle>
                        <p className="text-sm text-gray-600">{tech.responsibility}</p>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-700">{tech.description}</p>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Características Clave</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {tech.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-1 text-xs text-gray-700">
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* AI Features */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Bot className="h-6 w-6 text-blue-600" />
            Características AI-Powered
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {aiFeatures.map((feature, index) => (
            <motion.div key={feature.feature} variants={fadeInUp}>
              <Card variant="default">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold text-gray-900">{feature.feature}</h4>
                    </div>
                    
                    <p className="text-sm text-gray-700">{feature.description}</p>
                    
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <h5 className="font-medium text-green-900 mb-1">Beneficio</h5>
                      <p className="text-sm text-green-800">{feature.benefit}</p>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <h5 className="font-medium text-blue-900 mb-1">Implementación</h5>
                      <p className="text-sm text-blue-800">{feature.implementation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Success Metrics */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="h-6 w-6 text-green-600" />
            Métricas de Éxito de Implementación
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {successMetrics.map((metric, index) => (
            <motion.div key={metric.metric} variants={fadeInUp}>
              <Card variant="default">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-gray-900 mb-1">{metric.metric}</div>
                  <div className="text-sm text-gray-600 mb-2">
                    {metric.current} → {metric.target}
                  </div>
                  <Badge variant="success" size="sm">
                    {metric.improvement}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Implementation Benefits */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Beneficios de la Implementación
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <h4 className="font-medium text-green-800 mb-2">Visibilidad Ejecutiva</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Dashboards 24/7 tiempo real</li>
              <li>• 62 KPIs críticos monitoreados</li>
              <li>• Alertas automáticas desviaciones</li>
              <li>• Reportes ejecutivos automáticos</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Compliance Automatizado</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 100% reportes CNBV/UIF</li>
              <li>• Monitoreo continuo compliance</li>
              <li>• Alertas regulatorias automáticas</li>
              <li>• Auditorías siempre preparadas</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Decisiones Data-Driven</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Análisis predictivo AI</li>
              <li>• Detección temprana problemas</li>
              <li>• Optimización continua procesos</li>
              <li>• ROI medible en tiempo real</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Escalabilidad Empresarial</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Sistema preparado 50,000+ usuarios</li>
              <li>• Arquitectura cloud-native</li>
              <li>• Performance garantizada</li>
              <li>• Expansión LATAM ready</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
