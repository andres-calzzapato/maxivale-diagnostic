"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle, Rocket, Target, TrendingUp, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide31TransformationTimeline: React.FC = () => {
  const { implementationPhases, investment, finalClassification } = maxivaleData
  
  const timelineData = [
    {
      phase: "Fase 0: Preparación",
      duration: "Semanas 1-2",
      title: "Setup y Evaluación Inicial",
      description: "Auditoría completa, setup herramientas AI, evaluación arquitectura",
      status: "pending",
      color: "bg-orange-500",
      icon: Target,
      progress: 0,
      keyActions: [
        "Auditoría contabilidad y procesos",
        "Setup AI Cursor y herramientas IA",
        "Evaluación arquitectura actual",
        "Plan detallado 90 días"
      ]
    },
    {
      phase: "Fase 1: Fundaciones Críticas",
      duration: "Mes 1-2",
      title: "Intervenciones Inmediatas",
      description: "Resolución áreas críticas, implementación sistemas core",
      status: "pending", 
      color: "bg-red-500",
      icon: Zap,
      progress: 25,
      keyActions: [
        "Sistema conciliación automática",
        "Testing automatizado básico",
        "Monitoreo y observabilidad",
        "Migración cloud-native inicial"
      ]
    },
    {
      phase: "Fase 2: Plataforma Core",
      duration: "Mes 3-4",
      title: "Infraestructura Modern",
      description: "Stack tecnológico completo, arquitectura cloud-native",
      status: "pending",
      color: "bg-blue-500", 
      icon: Rocket,
      progress: 50,
      keyActions: [
        "Kubernetes + GKE completo",
        "CI/CD pipelines avanzados",
        "Microservicios architecture",
        "Security Zero Trust"
      ]
    },
    {
      phase: "Fase 3: AI-First Implementation",
      duration: "Mes 5-6",
      title: "Capacidades Inteligentes",
      description: "Integración IA, ML pipelines, automatización inteligente",
      status: "pending",
      color: "bg-purple-500",
      icon: Brain,
      progress: 75,
      keyActions: [
        "ML pipelines con MLflow",
        "AI-powered analytics",
        "Automatización procesos IA",
        "RegTech implementation"
      ]
    },
    {
      phase: "Fase 4: Escalabilidad y Optimización",
      duration: "Mes 7-8",
      title: "Optimización Final",
      description: "Performance tuning, escalabilidad, optimización completa",
      status: "pending",
      color: "bg-green-500",
      icon: TrendingUp,
      progress: 100,
      keyActions: [
        "Performance optimization",
        "Escalabilidad 50K+ mayoristas",
        "Monitoring avanzado",
        "Compliance final validation"
      ]
    }
  ]

  const milestonesData = [
    {
      milestone: "30 días",
      title: "Áreas Críticas Resueltas",
      achievements: [
        "5/11 áreas críticas completadas",
        "Sistemas contabilidad operativos", 
        "Testing automatizado funcionando",
        "Reducción 40% riesgos operativos"
      ],
      impact: "40% reducción riesgo"
    },
    {
      milestone: "60 días", 
      title: "Cloud-Native Operativo",
      achievements: [
        "Kubernetes cluster productivo",
        "CI/CD pipelines funcionando",
        "Microservicios architecture",
        "Security baseline implementado"
      ],
      impact: "3x velocidad desarrollo"
    },
    {
      milestone: "90 días",
      title: "AI-First Ready", 
      achievements: [
        "ML pipelines operativos",
        "AI tools integrados",
        "Automatización básica",
        "RegTech foundation"
      ],
      impact: "25% eficiencia operativa"
    },
    {
      milestone: "120+ días",
      title: "Escalabilidad Completa",
      achievements: [
        "50K+ mayoristas capacity",
        "Performance optimizado",
        "Compliance 100% automated",
        "ROI targets achieved"
      ],
      impact: `${investment.expectedROI} ROI`
    }
  ]

  const Brain = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
    </svg>
  )

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full mb-6">
          <Calendar className="h-5 w-5" />
          Timeline de Transformación
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          8 Meses hacia Liderazgo AI-First
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Roadmap estructurado de <span className="font-semibold text-green-600">transformación digital completa</span> en 
          <span className="font-semibold text-blue-600"> 8 meses</span>, desde 
          <span className="font-semibold text-red-600"> resolución de áreas críticas</span> hasta 
          <span className="font-semibold text-purple-600"> liderazgo fintech AI-First</span> escalable.
        </p>
      </motion.div>

      {/* Executive Summary Stats */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6 text-center">
            <Calendar className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-green-600 mb-2">8</div>
            <div className="text-gray-700 font-medium">Meses Total</div>
            <div className="text-sm text-gray-600 mt-1">Transformación completa</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6 text-center">
            <Zap className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-blue-600 mb-2">5</div>
            <div className="text-gray-700 font-medium">Fases</div>
            <div className="text-sm text-gray-600 mt-1">Implementación gradual</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6 text-center">
            <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-purple-600 mb-2">{investment.expectedROI}</div>
            <div className="text-gray-700 font-medium">ROI Esperado</div>
            <div className="text-sm text-gray-600 mt-1">Retorno inversión</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-orange-600 mb-2">50K+</div>
            <div className="text-gray-700 font-medium">Mayoristas</div>
            <div className="text-sm text-gray-600 mt-1">Capacidad objetivo</div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Timeline Phases */}
      <motion.div 
        className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Rocket className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Fases de Implementación</h2>
        </div>
        
        <div className="space-y-6">
          {timelineData.map((phase, index) => {
            const IconComponent = phase.icon
            return (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 border hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`${phase.color} rounded-xl p-3 flex-shrink-0`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{phase.title}</h3>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">{phase.phase}</Badge>
                          <Badge variant="outline">{phase.duration}</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-700">{phase.progress}%</div>
                        <div className="text-sm text-gray-500">Progreso objetivo</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{phase.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {phase.keyActions.map((action, actionIndex) => (
                        <div key={actionIndex} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          {action}
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Progreso de fase</span>
                        <span>{phase.progress}%</span>
                      </div>
                      <Progress value={phase.progress} className="h-2" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Key Milestones */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <Target className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Milestones Clave</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestonesData.map((milestone, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-green-600 mb-1">{milestone.milestone}</div>
                <h3 className="font-semibold text-gray-900">{milestone.title}</h3>
              </div>
              
              <ul className="space-y-2 mb-4">
                {milestone.achievements.map((achievement, achIndex) => (
                  <li key={achIndex} className="text-sm text-gray-600 flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                    {achievement}
                  </li>
                ))}
              </ul>
              
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="text-sm font-medium text-green-800">Impacto Esperado</div>
                <div className="text-lg font-bold text-green-600">{milestone.impact}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Success Metrics */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.7 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Métricas de Éxito Final</h2>
          <p className="text-gray-600">Resultados esperados al completar la transformación</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
            <div className="text-gray-700 font-medium">Disponibilidad</div>
            <div className="text-sm text-gray-600 mt-1">Sistema 24/7</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">5x</div>
            <div className="text-gray-700 font-medium">Velocidad</div>
            <div className="text-sm text-gray-600 mt-1">Time-to-market</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
            <div className="text-gray-700 font-medium">Compliance</div>
            <div className="text-sm text-gray-600 mt-1">CNBV/UIF automatizado</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">AI-First</div>
            <div className="text-gray-700 font-medium">Desarrollo</div>
            <div className="text-sm text-gray-600 mt-1">Liderazgo fintech</div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-blue-50 rounded-2xl p-6 border border-blue-200"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-2">🚀 Timeline: Transformación Estructurada y Medible</h3>
        <p className="text-blue-700 max-w-4xl mx-auto">
          El <span className="font-semibold">timeline de 8 meses</span> garantiza 
          <span className="font-semibold"> transformación gradual y controlada</span> desde la 
          <span className="font-semibold"> resolución de áreas críticas</span> hasta el 
          <span className="font-semibold"> liderazgo fintech AI-First</span>. 
          Con <span className="font-semibold">milestones medibles cada 30 días</span> y 
          <span className="font-semibold"> ROI de {investment.expectedROI}</span>, 
          MaxiVale se posicionará como <span className="font-semibold">referente tecnológico</span> en microcréditos mexicanos.
        </p>
      </motion.div>
    </div>
  )
}
