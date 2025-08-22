"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Cloud, Code, Database, Layers, Monitor, Server, Smartphone } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
}

export const Slide05CurrentTechStack: React.FC = () => {
  const stackCategories = [
    {
      title: "Frontend",
      icon: Monitor,
      technologies: maxivaleData.currentState.currentStack.frontend,
      status: "partial",
      color: "bg-blue-500",
      assessment: "Moderno parcial con NextJS, pero necesita optimización"
    },
    {
      title: "Backend",
      icon: Server,
      technologies: maxivaleData.currentState.currentStack.backend,
      status: "legacy",
      color: "bg-orange-500",
      assessment: "Stack legacy crítico: Loopback 3, MySQL 5.6 obsoletos"
    },
    {
      title: "Infraestructura",
      icon: Cloud,
      technologies: maxivaleData.currentState.currentStack.infrastructure,
      status: "basic",
      color: "bg-purple-500",
      assessment: "AWS parcial, Docker Swarm básico, falta orquestación moderna"
    },
    {
      title: "Identity & Compliance",
      icon: Database,
      technologies: maxivaleData.currentState.currentStack.identityVerification,
      status: "partial",
      color: "bg-indigo-500",
      assessment: "Metamap implementado para KYC básico, expandible con Ballerine Platform"
    },
    {
      title: "Móvil",
      icon: Smartphone,
      technologies: ["Kotlin Apps", "React Native parcial"],
      status: "legacy",
      color: "bg-green-500",
      assessment: "Apps Kotlin legacy, requiere migración a React Native moderno"
    }
  ]

  const architectureIssues = [
    {
      issue: "Arquitectura Monolítica",
      impact: "Alto",
      description: "No escalable, acoplamiento alto, difícil mantenimiento",
      urgency: "critical"
    },
    {
      issue: "Sin Microservicios",
      impact: "Alto", 
      description: "Falta modularidad, escalabilidad limitada por componente",
      urgency: "critical"
    },
    {
      issue: "Sin GraphQL",
      impact: "Medio",
      description: "APIs REST tradicionales, múltiples requests, over-fetching",
      urgency: "high"
    },
    {
      issue: "Base de Datos Híbrida",
      impact: "Alto",
      description: "MongoDB + MySQL sin estrategia unificada, complejidad operativa",
      urgency: "critical"
    },
    {
      issue: "CI/CD Básico",
      impact: "Alto",
      description: "Sin automatización completa, propenso a errores manuales",
      urgency: "high"
    },
    {
      issue: "Sin Observabilidad",
      impact: "Crítico",
      description: "Sin monitoreo, logging, métricas o alertas automáticas",
      urgency: "critical"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'modern': return 'bg-green-100 text-green-800'
      case 'partial': return 'bg-yellow-100 text-yellow-800'
      case 'basic': return 'bg-orange-100 text-orange-800'
      case 'legacy': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-500'
      case 'high': return 'bg-orange-500'
      case 'medium': return 'bg-yellow-500'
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
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full mb-6">
          <Code className="h-5 w-5" />
          Stack Tecnológico Actual
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Evaluación de la Infraestructura Tecnológica
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Análisis detallado del stack tecnológico actual, identificando 
          <span className="font-semibold text-red-600"> componentes legacy críticos</span> y 
          <span className="font-semibold text-orange-600"> limitaciones arquitectónicas</span> que impactan la escalabilidad.
        </p>
      </motion.div>

      {/* Current Stack Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {stackCategories.map((category, index) => {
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
                      {category.status === 'legacy' ? 'Legacy' : 
                       category.status === 'partial' ? 'Parcial' :
                       category.status === 'basic' ? 'Básico' : 'Moderno'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Tecnologías Actuales:</h4>
                      <div className="flex flex-wrap gap-2">
                        {category.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-sm">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Evaluación:</h4>
                      <p className="text-sm text-gray-600">{category.assessment}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Architecture Issues */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <AlertTriangle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Problemas Arquitectónicos Identificados</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {architectureIssues.map((issue, index) => (
            <motion.div
              key={issue.issue}
              className="bg-white rounded-xl p-4 border"
              variants={fadeInUp}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{issue.issue}</h3>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getUrgencyColor(issue.urgency)}`}></div>
                  <span className="text-xs font-medium text-gray-600">
                    {issue.urgency === 'critical' ? 'Crítico' :
                     issue.urgency === 'high' ? 'Alto' : 'Medio'}
                  </span>
                </div>
              </div>
              <div className="mb-2">
                <span className="text-sm font-medium text-gray-700">Impacto: </span>
                <span className="text-sm text-gray-600">{issue.impact}</span>
              </div>
              <p className="text-sm text-gray-600">{issue.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Current Architecture Visual */}
      <motion.div 
        className="bg-gray-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gray-600 rounded-xl p-3">
            <Layers className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Arquitectura Actual: Vista Simplificada</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <Database className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Base de Datos</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <div>MongoDB 4 (Legacy)</div>
              <div>MySQL 5.6 (Obsoleto)</div>
              <div>Redis (Básico)</div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <Server className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Backend</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <div>Loopback 3 (Legacy)</div>
              <div>Express/Node.js</div>
              <div>Remote Factory</div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <Monitor className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Frontend</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <div>NextJS (Backoffice)</div>
              <div>MaterialUI + Redux</div>
              <div>Kotlin Apps (Mobile)</div>
            </div>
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
          El stack tecnológico actual presenta <span className="font-semibold">limitaciones severas</span> para el crecimiento futuro. 
          La <span className="font-semibold">arquitectura monolítica</span> y <span className="font-semibold">tecnologías obsoletas</span> (Loopback 3, MySQL 5.6) 
          requieren una <span className="font-semibold">transformación inmediata</span> para soportar la escalabilidad necesaria 
          de 2,156 a 50,000+ mayoristas y cumplir con estándares fintech modernos.
        </p>
      </motion.div>
    </div>
  )
}
