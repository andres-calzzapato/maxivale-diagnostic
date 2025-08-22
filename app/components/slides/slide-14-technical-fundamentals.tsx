"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { motion } from 'framer-motion'
import { ArrowRight, Code, Database, Layers, Monitor, Server, Target, TrendingUp } from 'lucide-react'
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

export const Slide14TechnicalFundamentals: React.FC = () => {
  const fundamentalAreas = [
    {
      area: "Arquitectura de Sistemas",
      icon: Layers,
      current: 2,
      target: 4,
      color: "bg-blue-500",
      evidence: "Stack híbrido, sin microservicios",
      observations: "Falta visión arquitectónica moderna, arquitectura monolítica limitante",
      recommendations: [
        "Implementar arquitectura de microservicios con Kubernetes",
        "Capacitación en design patterns modernos",
        "Adopción de Event-Driven Architecture",
        "Training en cloud-native patterns"
      ],
      gap: "Crítico - Arquitectura no escalable para crecimiento objetivo",
      priority: "High"
    },
    {
      area: "Patrones de Diseño",
      icon: Code,
      current: 2,
      target: 4,
      color: "bg-green-500",
      evidence: "Código legacy, sin patrones establecidos",
      observations: "Refactoring necesario, inconsistencia en code structure",
      recommendations: [
        "Establecer patrones de diseño estándar",
        "Code review guidelines con patterns",
        "Refactoring sistemático del código legacy",
        "Training en SOLID principles y clean architecture"
      ],
      gap: "Alto - Código difícil de mantener y escalar",
      priority: "High"
    },
    {
      area: "Frontend Moderno",
      icon: Monitor,
      current: 3,
      target: 4,
      color: "bg-purple-500",
      evidence: "NextJS implementado, MaterialUI",
      observations: "Tecnología actual pero sin optimización, falta PWA y performance",
      recommendations: [
        "Optimizar performance y implementar PWA",
        "Migrar a Next.js 15 con App Router",
        "Implementar Server Components",
        "Advanced state management con Zustand"
      ],
      gap: "Medio - Base sólida pero necesita modernización",
      priority: "Medium"
    },
    {
      area: "Backend y APIs",
      icon: Server,
      current: 2,
      target: 4,
      color: "bg-orange-500",
      evidence: "Loopback 3 legacy, APIs no documentadas",
      observations: "Tecnología obsoleta, falta documentación y estándares",
      recommendations: [
        "Migrar a framework moderno (Bun + TypeScript)",
        "Implementar GraphQL con Apollo Federation",
        "Documentar APIs con OpenAPI/Swagger",
        "Implementar rate limiting y caching"
      ],
      gap: "Crítico - Stack backend obsoleto y limitante",
      priority: "Critical"
    },
    {
      area: "Bases de Datos",
      icon: Database,
      current: 2,
      target: 4,
      color: "bg-red-500",
      evidence: "MySQL 5.6 legacy, MongoDB 4",
      observations: "Versiones obsoletas, sin optimización, falta estrategia unificada",
      recommendations: [
        "Migrar a MariaDB + DragonflyDB + Supabase",
        "Implementar database optimization",
        "Establecer data governance framework",
        "Backup y disaster recovery automation"
      ],
      gap: "Crítico - Bases de datos obsoletas y sin escalabilidad",
      priority: "Critical"
    }
  ]

  const teamCapabilities = [
    {
      name: "Carlos Ríos",
      role: "Senior Developer",
      strengths: ["React Native", "Fullstack", "Leadership técnico"],
      areas: ["Arquitectura de sistemas", "Patterns modernos"],
      potential: "High",
      recommendation: "Líder de migración técnica"
    },
    {
      name: "Antonio Zamudio", 
      role: "Scrum Master",
      strengths: ["Proceso ágil", "Team coordination"],
      areas: ["Technical knowledge", "DevOps practices"],
      potential: "Medium",
      recommendation: "Process optimization y team development"
    },
    {
      name: "Alfredo Beltrán",
      role: "Junior Backoffice",
      strengths: ["Fullstack básico", "Willingness to learn"],
      areas: ["Architecture", "Advanced patterns"],
      potential: "Medium",
      recommendation: "Mentoring intensivo con Carlos"
    },
    {
      name: "Francisco Armenta",
      role: "Junior Backend",
      strengths: ["Backend básico"],
      areas: ["Modern frameworks", "API design"],
      potential: "Medium",
      recommendation: "Backend specialization track"
    }
  ]

  const improvementPlan = [
    {
      phase: "Fase 1: Foundation (Meses 1-2)",
      focus: "Conocimientos básicos y setup",
      activities: [
        "Training intensivo en arquitectura de microservicios",
        "Workshop de patrones de diseño modernos",
        "Setup de entorno de desarrollo moderno",
        "Code review guidelines y best practices"
      ]
    },
    {
      phase: "Fase 2: Implementation (Meses 3-4)",
      focus: "Aplicación práctica",
      activities: [
        "Migración gradual de componentes críticos",
        "Implementación de nuevas APIs con patterns",
        "Refactoring sistemático del código legacy",
        "Performance optimization y monitoring"
      ]
    },
    {
      phase: "Fase 3: Mastery (Meses 5-6)",
      focus: "Expertise y liderazgo",
      activities: [
        "Advanced architecture patterns",
        "Team mentoring y knowledge sharing",
        "Innovation projects y experimentation",
        "Continuous improvement frameworks"
      ]
    }
  ]

  const getLevelColor = (level: number) => {
    if (level <= 1) return 'text-red-600'
    if (level <= 2) return 'text-orange-600'
    if (level <= 3) return 'text-yellow-600'
    if (level <= 4) return 'text-blue-600'
    return 'text-green-600'
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full mb-6">
          <Target className="h-5 w-5" />
          Matriz de Evaluación: Conocimientos Técnicos
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Evaluación de Competencias Técnicas Fundamentales
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Análisis detallado de las competencias técnicas del equipo MaxiVale en 
          <span className="font-semibold text-blue-600"> arquitectura</span>, 
          <span className="font-semibold text-green-600"> patrones de diseño</span>, 
          <span className="font-semibold text-purple-600"> frontend/backend</span> y 
          <span className="font-semibold text-red-600"> bases de datos</span>.
        </p>
      </motion.div>

      {/* Technical Areas Assessment */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {fundamentalAreas.map((area, index) => {
          const IconComponent = area.icon
          const progressPercentage = (area.current / 5) * 100
          const targetPercentage = (area.target / 5) * 100
          
          return (
            <motion.div
              key={area.area}
              variants={fadeInUp}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`${area.color} rounded-xl p-3`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-lg">{area.area}</CardTitle>
                    </div>
                    <Badge className={getPriorityColor(area.priority)}>
                      {area.priority}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Current Level vs Target */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Nivel Actual vs Objetivo</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold ${getLevelColor(area.current)}`}>
                            {area.current}/5
                          </span>
                          <ArrowRight className="h-4 w-4 text-gray-400" />
                          <span className={`text-sm font-bold ${getLevelColor(area.target)}`}>
                            {area.target}/5
                          </span>
                        </div>
                      </div>
                      <div className="relative">
                        <Progress value={progressPercentage} className="h-3 bg-gray-200" />
                        <div 
                          className="absolute top-0 h-3 bg-green-200 rounded-full"
                          style={{ 
                            left: `${progressPercentage}%`,
                            width: `${targetPercentage - progressPercentage}%`
                          }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">
                        Gap: {area.target - area.current} niveles
                      </div>
                    </div>

                    {/* Evidence and Observations */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Evidencias:</div>
                      <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">{area.evidence}</div>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Observaciones:</div>
                      <div className="text-sm text-orange-600 bg-orange-50 p-2 rounded">{area.observations}</div>
                    </div>

                    {/* Gap Analysis */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Análisis del Gap:</div>
                      <div className="text-sm text-red-600 bg-red-50 p-2 rounded font-medium">{area.gap}</div>
                    </div>

                    {/* Recommendations */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Recomendaciones:</div>
                      <ul className="space-y-1">
                        {area.recommendations.slice(0, 2).map((rec, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <TrendingUp className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Team Capabilities Matrix */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Target className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Capacidades del Equipo Técnico</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teamCapabilities.map((member, index) => (
            <motion.div
              key={member.name}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <div className="text-sm text-gray-600">{member.role}</div>
                </div>
                <Badge variant={member.potential === 'High' ? 'default' : 'secondary'}>
                  Potencial: {member.potential}
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-1">Fortalezas:</div>
                  <div className="flex flex-wrap gap-1">
                    {member.strengths.map((strength) => (
                      <Badge key={strength} variant="outline" className="text-xs">
                        {strength}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-1">Áreas de Mejora:</div>
                  <div className="flex flex-wrap gap-1">
                    {member.areas.map((area) => (
                      <Badge key={area} variant="secondary" className="text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-1">Recomendación:</div>
                  <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded">{member.recommendation}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Improvement Plan */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Plan de Mejora de Competencias Técnicas</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {improvementPlan.map((phase, index) => (
            <motion.div
              key={phase.phase}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-2">{phase.phase}</h3>
              <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded mb-4">{phase.focus}</div>
              
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Actividades:</div>
                <ul className="space-y-2">
                  {phase.activities.map((activity, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Summary Assessment */}
      <motion.div 
        className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Resumen de Evaluación Técnica</h2>
          <p className="text-gray-600">Estado actual y roadmap de desarrollo</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">2.2/5</div>
            <div className="text-gray-700 font-medium">Promedio Actual</div>
            <div className="text-sm text-gray-600 mt-1">Nivel Básico-Intermedio</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">4.0/5</div>
            <div className="text-gray-700 font-medium">Objetivo Target</div>
            <div className="text-sm text-gray-600 mt-1">Nivel Avanzado</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">1.8</div>
            <div className="text-gray-700 font-medium">Gap Promedio</div>
            <div className="text-sm text-gray-600 mt-1">Mejora Significativa Requerida</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-purple-600 mb-2">5-6M</div>
            <div className="text-gray-700 font-medium">Timeline</div>
            <div className="text-sm text-gray-600 mt-1">Para alcanzar objetivos</div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-blue-50 rounded-2xl p-6 border border-blue-200"
        {...fadeInUp}
        transition={{ delay: 1.2 }}
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-2">📊 Conocimientos Técnicos: Potencial con Gaps Críticos</h3>
        <p className="text-blue-700 max-w-4xl mx-auto">
          El equipo técnico muestra <span className="font-semibold">potencial sólido</span> con Carlos Ríos como líder técnico competente, 
          pero presenta <span className="font-semibold">gaps críticos</span> en arquitectura moderna, APIs y bases de datos. 
          La <span className="font-semibold">capacitación intensiva</span> en microservicios, patrones modernos y stack actualizado 
          es <span className="font-semibold">esencial</span> para la transformación exitosa de MaxiVale.
        </p>
      </motion.div>
    </div>
  )
}
