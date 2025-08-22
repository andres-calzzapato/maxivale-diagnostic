"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Building2, Database, GitBranch, Shield, Users, Zap } from 'lucide-react'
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

export const Slide04CurrentStateOverview: React.FC = () => {
  const currentMetrics = [
    {
      icon: Users,
      label: "Tamaño del Equipo",
      value: `${maxivaleData.currentState.teamSize} miembros`,
      status: "stable",
      color: "bg-blue-500"
    },
    {
      icon: Building2,
      label: "Base de Clientes",
      value: "2,156 mayoristas",
      status: "strong",
      color: "bg-green-500"
    },
    {
      icon: Database,
      label: "Arquitectura Actual",
      value: maxivaleData.currentState.currentStack.architecture,
      status: "legacy",
      color: "bg-orange-500"
    },
    {
      icon: GitBranch,
      label: "CI/CD",
      value: maxivaleData.currentState.currentStack.cicd,
      status: "basic",
      color: "bg-yellow-500"
    },
    {
      icon: Shield,
      label: "Observabilidad",
      value: maxivaleData.currentState.currentStack.observability || "Ninguna",
      status: "critical",
      color: "bg-red-500"
    },
    {
      icon: Zap,
      label: "Preparación IA",
      value: maxivaleData.currentState.aiReadiness,
      status: "critical",
      color: "bg-red-500"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'strong':
        return <Badge variant="success">Fortaleza</Badge>
      case 'stable':
        return <Badge variant="info">Estable</Badge>
      case 'basic':
        return <Badge variant="warning">Básico</Badge>
      case 'legacy':
        return <Badge variant="warning">Legacy</Badge>
      case 'critical':
        return <Badge variant="destructive">Crítico</Badge>
      default:
        return <Badge variant="secondary">N/A</Badge>
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-2 rounded-full mb-6">
          <AlertTriangle className="h-5 w-5" />
          Estado Actual: Análisis Integral
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          MaxiVale: Estado Actual de Madurez Tecnológica
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Evaluación completa de la infraestructura, equipo y procesos actuales. 
          <span className="font-semibold text-orange-600"> Clasificación: {maxivaleData.executiveSummary.classification}</span> con 
          <span className="font-semibold text-red-600"> riesgo {maxivaleData.executiveSummary.riskLevel.toLowerCase()}</span> en áreas críticas.
        </p>
      </motion.div>

      {/* Current Metrics Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {currentMetrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <motion.div
              key={metric.label}
              variants={fadeInUp}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${metric.color}`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    {getStatusBadge(metric.status)}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{metric.label}</h3>
                  <div className="text-2xl font-bold text-gray-900 mb-2">{metric.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Key Challenges */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <AlertTriangle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Desafíos Principales Identificados</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">🏗️ Infraestructura y Arquitectura</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Stack tecnológico obsoleto (Loopback 3, MySQL 5.6)</li>
              <li>• Arquitectura monolítica no escalable</li>
              <li>• Falta de microservicios y GraphQL</li>
              <li>• Sin infraestructura como código (IaC)</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">👥 Equipo y Procesos</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• QA completamente manual, sin testing automatizado</li>
              <li>• Roles críticos faltantes (CTO/CPO) - Product Owner y CISO ya asignados</li>
              <li>• Salvador Carrillo (Product Owner): Asignado</li>
              <li>• Sin framework de desarrollo AI-First</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Missing Critical Roles */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Users className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Roles Críticos Faltantes</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {maxivaleData.currentState.missingRoles.map((role, index) => (
            <motion.div
              key={role}
              className="bg-white rounded-xl p-4 text-center shadow-sm border"
              variants={fadeInUp}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <div className="text-red-500 font-semibold text-sm mb-1">FALTANTE</div>
              <div className="text-gray-900 font-medium text-sm">{role}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-gray-50 rounded-2xl p-6"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Conclusión del Estado Actual</h3>
        <p className="text-gray-600 max-w-3xl mx-auto">
          MaxiVale presenta un estado de <span className="font-semibold text-orange-600">madurez tecnológica intermedia</span> con 
          <span className="font-semibold text-red-600"> áreas críticas de oportunidad</span> que requieren atención inmediata. 
          El diagnóstico revela una organización con <span className="font-semibold text-blue-600">potencial significativo</span> pero 
          <span className="font-semibold text-red-600"> limitaciones operativas y tecnológicas</span> que podrían comprometer 
          su capacidad de escalar y cumplir con regulaciones financieras mexicanas.
        </p>
      </motion.div>
    </div>
  )
}
