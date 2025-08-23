"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Bot, CheckCircle, Crown, Palette, Shield, Target, UserPlus, Users, X } from 'lucide-react'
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

export const Slide25CriticalAreasPersonnel: React.FC = () => {
  const { currentState, organigrama2025 } = maxivaleData

  const criticalHiringNeeds = [
    {
      role: "CTO/CPO",
      priority: "Crítica",
      timeline: "0-30 días",
      description: "Liderazgo técnico estratégico para transformación AI-First",
      requirements: [
        "Experiencia en fintech y transformación digital",
        "Conocimiento en arquitectura cloud-native",
        "Liderazgo en equipos técnicos 50+ personas",
        "Experiencia con regulación financiera mexicana"
      ],
      impact: "Sin este rol, la transformación tecnológica carece de dirección estratégica",
      icon: Crown,
      color: "from-red-500 to-pink-600"
    },
    {
      role: "Product Owner",
      priority: "Crítica", 
      timeline: "0-30 días",
      description: "Dirección clara en desarrollo de productos fintech",
      requirements: [
        "Experiencia en fintech y metodologías ágiles",
        "Conocimiento de productos de microcréditos",
        "Gestión de stakeholders complejos",
        "Análisis de métricas de producto"
      ],
      impact: "Falta de dirección en desarrollo de productos y priorización",
      icon: Target,
      color: "from-orange-500 to-red-600"
    },
    {
      role: "CISO", 
      priority: "Alta",
      timeline: "30-60 días",
      description: "Estrategia de ciberseguridad Zero Trust para fintech",
      requirements: [
        "Experiencia en ciberseguridad financiera",
        "Conocimiento regulaciones CNBV/UIF",
        "Implementación Zero Trust Architecture",
        "Gestión de riesgos de terceros"
      ],
      impact: "Vulnerabilidades de seguridad no detectadas y riesgo regulatorio",
      icon: Shield,
      color: "from-purple-500 to-blue-600"
    },
    {
      role: "Data Scientist/ML Engineer",
      priority: "Alta",
      timeline: "30-90 días", 
      description: "Implementación de soluciones de IA para scoring crediticio",
      requirements: [
        "Experiencia en ML para fintech",
        "Scoring alternativo y detección de fraude",
        "MLOps y deployment de modelos",
        "Conocimiento regulatorio IA financiera"
      ],
      impact: "Imposibilidad de implementar AI-First strategy y scoring inteligente",
      icon: Bot,
      color: "from-blue-500 to-cyan-600"
    },
    {
      role: "UX/UI Designer",
      priority: "Media",
      timeline: "60-90 días",
      description: "Especialista en aplicaciones financieras y experiencia digital",
      requirements: [
        "Experiencia en diseño fintech",
        "Conocimiento de UX para microcréditos",
        "Design system y accesibilidad",
        "Investigación de usuarios"
      ],
      impact: "Productos que no satisfacen necesidades de usuarios mayoristas",
      icon: Palette,
      color: "from-green-500 to-blue-600"
    }
  ]

  const currentTeamIssues = [
    {
      person: "Salvador Carrillo",
      role: "Product Owner",
      issue: "ASIGNADO",
      problems: [
        "Asignado como Product Owner del equipo",
        "Enfoque en gestión de productos y requerimientos",
        "Coordinación con equipo de desarrollo"
      ],
      recommendation: "Continuar en rol de Product Owner",
      status: "resolved"
    },
    {
      person: "Jorge Plazola",
      role: "Soporte 2do Nivel / Dev Junior",
      issue: "REASIGNADO",
      problems: [
        "Reasignado a soporte técnico nivel 2",
        "Desarrollo junior bajo supervisión",
        "Enfoque en capacitación técnica"
      ],
      recommendation: "Asignado a soporte 2do nivel y desarrollo junior",
      status: "resolved"
    }
  ]

  const organizationalChanges = [
    {
      change: "Estructura C-Level Expandida",
      description: "Implementar comité ejecutivo con CTO/CPO, COO, CFO/CGO, CISO",
      timeline: "0-60 días",
      impact: "Liderazgo estratégico claro por área funcional"
    },
    {
      change: "Core AI Hub",
      description: "Establecer jefatura de datos e inteligencia artificial",
      timeline: "30-90 días", 
      impact: "Capacidad de implementar y mantener soluciones AI-First"
    },
    {
      change: "RegTech & Compliance Automation",
      description: "Equipo especializado en compliance automatizado",
      timeline: "60-120 días",
      impact: "Cumplimiento proactivo con regulaciones CNBV/UIF"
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
          <Users className="mr-2 h-4 w-4" />
          Critical Areas • Personnel & Organization
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Roles Críticos y Transformación Organizacional
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Contrataciones estratégicas y reestructuración organizacional necesarias 
          para soportar la transformación AI-First de MaxiVale
        </p>
      </motion.div>

      {/* Leadership Crisis Alert */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-red-600 mt-1" />
          <div>
            <h3 className="font-semibold text-red-900 mb-2">Crisis de Liderazgo Técnico</h3>
            <p className="text-red-800">
              <strong>CEO/CFO consolidado en Teodoro Salazar, CISO asignado (Guiber), Product Owner asignado (Salvador)</strong> - MaxiVale ha 
              consolidado las funciones de CEO y CFO bajo Teodoro Salazar para optimizar la toma de decisiones estratégicas y financieras. 
              Carolina mantiene rol de apoyo administrativo. Aún se requiere CTO/CPO para completar la transformación AI-First.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Current Team Issues */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <X className="h-6 w-6 text-red-600" />
            Problemas Actuales del Equipo
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {currentTeamIssues.map((issue, index) => (
            <motion.div key={issue.person} variants={fadeInUp}>
              <Card className={`border-2 ${issue.status === 'critical' ? 'border-red-200 bg-red-50' : 'border-orange-200 bg-orange-50'}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className={`h-6 w-6 ${issue.status === 'critical' ? 'text-red-600' : 'text-orange-600'}`} />
                    <div>
                      <CardTitle className="text-lg">{issue.person}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={issue.status === 'critical' ? 'destructive' : 'warning'} size="sm">
                          {issue.issue}
                        </Badge>
                        <span className="text-sm text-gray-600">{issue.role}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Problemas Identificados</h4>
                      <ul className="space-y-1">
                        {issue.problems.map((problem, problemIndex) => (
                          <li key={problemIndex} className="flex items-start gap-2 text-sm text-gray-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                            {problem}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <h4 className="font-medium text-green-900 mb-1">Recomendación</h4>
                      <p className="text-sm text-green-800">{issue.recommendation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Critical Hiring Needs */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <UserPlus className="h-6 w-6 text-blue-600" />
            Contrataciones Críticas Requeridas
          </h3>
        </motion.div>

        <div className="space-y-6">
          {criticalHiringNeeds.map((hire, index) => {
            const IconComponent = hire.icon
            
            return (
              <motion.div key={hire.role} variants={fadeInUp}>
                <Card variant="glass" className="overflow-hidden">
                  <CardHeader className={`bg-gradient-to-r ${hire.color} text-white`}>
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-white/20">
                        <IconComponent className="h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                            {hire.priority}
                          </Badge>
                          <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                            {hire.timeline}
                          </Badge>
                        </div>
                        <CardTitle className="text-2xl font-bold">{hire.role}</CardTitle>
                        <p className="text-white/90 mt-1">{hire.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Requisitos Clave</h4>
                        <ul className="space-y-2">
                          {hire.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="flex items-start gap-2 text-sm text-gray-700">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Impacto de No Contratar</h4>
                        <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                          <p className="text-sm text-red-800">{hire.impact}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Organizational Changes */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="h-6 w-6 text-purple-600" />
            Cambios Organizacionales Estratégicos
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {organizationalChanges.map((change, index) => (
            <motion.div key={change.change} variants={fadeInUp}>
              <Card variant="gradient" className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg text-center">{change.change}</CardTitle>
                  <Badge variant="info" size="sm" className="mx-auto">
                    {change.timeline}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-700">{change.description}</p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <h4 className="font-medium text-blue-900 mb-1">Impacto Esperado</h4>
                      <p className="text-sm text-blue-800">{change.impact}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Hiring Timeline */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
          <Users className="h-5 w-5" />
          Timeline de Contrataciones Estratégicas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Mes 1 (Crítico)</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• CTO/CPO: Liderazgo técnico</li>
              <li>✅ Product Owner: Salvador Carrillo asignado</li>
              <li>✅ Infraestructura & Seguridad: Guiber Acosta</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Mes 2-3 (Alto)</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>✅ CISO: Guiber Acosta (Infraestructura & Seguridad)</li>
              <li>• Data Scientist: AI/ML capabilities</li>
              <li>✅ Jorge Plazola: Asignado a soporte 2do nivel</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Mes 3-4 (Medio)</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• UX/UI Designer: Experiencia digital</li>
              <li>• Data Governance Specialist</li>
              <li>• Core AI Hub team expansion</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
