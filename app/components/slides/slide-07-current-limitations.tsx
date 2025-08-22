"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { motion } from 'framer-motion'
import { AlertTriangle, BarChart3, Bug, Clock, Eye, Shield, TrendingDown } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export const Slide07CurrentLimitations: React.FC = () => {
  const limitationCategories = [
    {
      title: "Testing y Calidad",
      icon: Bug,
      status: "critical",
      impact: "Alto",
      currentLevel: 1,
      targetLevel: 4,
      color: "bg-red-500",
      issues: [
        "QA completamente manual",
        "Sin pruebas automatizadas",
        "Sin pruebas de carga y estrés",
        "APIs no documentadas",
        "Riesgo alto de errores en producción"
      ]
    },
    {
      title: "Seguridad y RBAC",
      icon: Shield,
      status: "high",
      impact: "Alto",
      currentLevel: 2,
      targetLevel: 4,
      color: "bg-orange-500",
      issues: [
        "RBAC parcialmente implementado",
        "Sin análisis de vulnerabilidades",
        "Falta de auditoría de seguridad",
        "Sin análisis estático de código (SAST)",
        "APIs sin rate limiting"
      ]
    },
    {
      title: "Monitoreo y Observabilidad",
      icon: Eye,
      status: "high",
      impact: "Medio",
      currentLevel: 1,
      targetLevel: 4,
      color: "bg-yellow-500",
      issues: [
        "Sin Crashlytics implementado",
        "Monitoreo básico muy limitado",
        "Sin observabilidad completa",
        "Sin alertas automáticas",
        "Sin métricas de performance"
      ]
    },
    {
      title: "DevOps y CI/CD",
      icon: Clock,
      status: "critical",
      impact: "Alto",
      currentLevel: 2,
      targetLevel: 4,
      color: "bg-purple-500",
      issues: [
        "CI/CD manual, propenso a errores",
        "Sin infraestructura como código",
        "Docker Swarm básico, sin Kubernetes",
        "Sin automatización completa",
        "Deployments manuales riesgosos"
      ]
    }
  ]

  const performanceMetrics = [
    {
      metric: "Latencia APIs",
      current: "200-500ms",
      target: "<50ms",
      currentValue: 25,
      targetValue: 95,
      status: "poor"
    },
    {
      metric: "Uptime Sistema",
      current: "95%",
      target: "99.9%",
      currentValue: 60,
      targetValue: 100,
      status: "basic"
    },
    {
      metric: "Automatización",
      current: "20%",
      target: "80%",
      currentValue: 20,
      targetValue: 80,
      status: "critical"
    },
    {
      metric: "Cobertura Testing",
      current: "0%",
      target: "90%",
      currentValue: 0,
      targetValue: 90,
      status: "critical"
    },
    {
      metric: "Tiempo Deploy",
      current: "2-4 horas",
      target: "<30 min",
      currentValue: 15,
      targetValue: 85,
      status: "poor"
    },
    {
      metric: "MTTR Incidentes",
      current: "4-8 horas",
      target: "<1 hora",
      currentValue: 25,
      targetValue: 90,
      status: "poor"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-500'
      case 'poor': return 'bg-orange-500'
      case 'basic': return 'bg-yellow-500'
      case 'good': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full mb-6">
          <TrendingDown className="h-5 w-5" />
          Limitaciones Operativas Críticas
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Análisis de Limitaciones del Sistema Actual
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Identificación de <span className="font-semibold text-red-600">barreras críticas</span> que limitan 
          la escalabilidad, calidad y seguridad de la plataforma MaxiVale.
        </p>
      </motion.div>

      {/* Limitation Categories */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {limitationCategories.map((category, index) => {
          const IconComponent = category.icon
          return (
            <motion.div
              key={category.title}
              variants={fadeInUp}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`${category.color} rounded-xl p-3`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-xl">{category.title}</CardTitle>
                    </div>
                    <Badge className={getStatusColor(category.status)}>
                      {category.status === 'critical' ? 'Crítico' : 
                       category.status === 'high' ? 'Alto' : 'Medio'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Nivel Actual vs Objetivo</span>
                        <span className="text-sm text-gray-600">{category.currentLevel}/5 → {category.targetLevel}/5</span>
                      </div>
                      <div className="relative">
                        <Progress 
                          value={(category.currentLevel / 5) * 100} 
                          className="h-2 bg-gray-200"
                        />
                        <div 
                          className="absolute top-0 h-2 bg-green-200 rounded-full"
                          style={{ 
                            left: `${(category.currentLevel / 5) * 100}%`,
                            width: `${((category.targetLevel - category.currentLevel) / 5) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Issues List */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Problemas Identificados:</h4>
                      <ul className="space-y-2">
                        {category.issues.map((issue, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                            {issue}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t">
                      <span className="text-sm font-medium text-gray-700">Impacto: </span>
                      <span className={`text-sm font-medium ${
                        category.impact === 'Alto' ? 'text-red-600' : 
                        category.impact === 'Medio' ? 'text-orange-600' : 'text-yellow-600'
                      }`}>
                        {category.impact}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Performance Metrics */}
      <motion.div 
        className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <BarChart3 className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Métricas de Performance: Estado Actual vs Objetivo</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {performanceMetrics.map((metric, index) => (
            <motion.div
              key={metric.metric}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{metric.metric}</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">Actual</span>
                    <span className="text-sm font-medium text-red-600">{metric.current}</span>
                  </div>
                  <Progress 
                    value={metric.currentValue} 
                    className="h-2 bg-gray-200"
                  />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">Objetivo</span>
                    <span className="text-sm font-medium text-green-600">{metric.target}</span>
                  </div>
                  <Progress 
                    value={metric.targetValue} 
                    className="h-2 bg-gray-200"
                  />
                </div>
                
                <div className="pt-2">
                  <Badge className={getStatusColor(metric.status)}>
                    Gap: {metric.targetValue - metric.currentValue}%
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Impact Analysis */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <AlertTriangle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Impacto de las Limitaciones Actuales</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🚨 Riesgos Operativos</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span><span className="font-medium">Escalabilidad limitada:</span> Arquitectura monolítica no preparada para crecer de 2,156 a 50,000+ mayoristas</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span><span className="font-medium">Calidad del código:</span> Sin testing automatizado aumenta riesgo de errores críticos en producción</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span><span className="font-medium">Vulnerabilidades de seguridad:</span> RBAC parcial y falta de auditorías exponen datos financieros</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span><span className="font-medium">Tiempo de respuesta:</span> Sin observabilidad, difícil detectar y resolver incidentes rápidamente</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 Impacto en el Negocio</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                <span><span className="font-medium">Pérdida de competitividad:</span> Tecnología obsoleta vs competidores con infraestructura moderna</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                <span><span className="font-medium">Costos operativos altos:</span> Procesos manuales aumentan costos y tiempo de desarrollo</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                <span><span className="font-medium">Riesgo regulatorio:</span> Sin automatización de compliance CNBV/UIF</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                <span><span className="font-medium">Retención de talento:</span> Desarrolladores buscan entornos con tecnologías modernas</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-red-50 rounded-2xl p-6 border border-red-200"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <h3 className="text-lg font-semibold text-red-800 mb-2">🚨 Conclusión Crítica</h3>
        <p className="text-red-700 max-w-4xl mx-auto">
          Las limitaciones identificadas representan <span className="font-semibold">barreras críticas</span> para el crecimiento sostenible de MaxiVale. 
          Sin una <span className="font-semibold">transformación tecnológica inmediata</span>, la empresa enfrenta riesgos significativos de 
          <span className="font-semibold"> escalabilidad, seguridad y cumplimiento regulatorio</span> que podrían comprometer su posición 
          competitiva en el mercado fintech mexicano.
        </p>
      </motion.div>
    </div>
  )
}
