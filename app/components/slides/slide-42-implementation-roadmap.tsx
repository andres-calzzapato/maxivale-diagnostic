"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Clock, Rocket, Target, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide42ImplementationRoadmap: React.FC = () => {
  const phases = maxivaleData.implementationPhases

  const timeline = [
    { month: "M1-2", phase: "Fundación", color: "bg-red-500", focus: "Infraestructura crítica" },
    { month: "M3-4", phase: "Modernización", color: "bg-orange-500", focus: "Stack moderno" },
    { month: "M5-6", phase: "Inteligencia", color: "bg-blue-500", focus: "AI & ML" },
    { month: "M7+", phase: "Escalabilidad", color: "bg-green-500", focus: "Growth & Optimization" }
  ]

  const successMetrics = [
    {
      metric: "Time-to-Market",
      current: "6-8 semanas",
      target: "2-3 semanas",
      timeline: "6 meses"
    },
    {
      metric: "API Performance",
      current: "200-500ms",
      target: "<50ms",
      timeline: "4 meses"
    },
    {
      metric: "Developer Velocity",
      current: "1x baseline",
      target: "3-5x",
      timeline: "6 meses"
    },
    {
      metric: "Infrastructure Costs",
      current: "100% baseline",
      target: "40-60% reducción",
      timeline: "8 meses"
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-full mb-6">
          <Rocket className="h-5 w-5" />
          Roadmap de Implementación
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Transformación AI-First en 4 Fases
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Plan estructurado de <span className="font-semibold text-blue-600">8 meses</span> para transformar MaxiVale 
          de arquitectura legacy a <span className="font-semibold text-green-600">líder fintech AI-First</span> 
          con <span className="font-semibold text-red-600">ROI 300-500%</span>.
        </p>
      </motion.div>

      {/* Timeline Overview */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Clock className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Timeline de Transformación</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {timeline.map((phase, index) => (
            <motion.div
              key={phase.month}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <div className="bg-white rounded-xl p-6 text-center border">
                <div className={`w-12 h-12 ${phase.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{phase.month}</h3>
                <div className="text-lg font-bold text-gray-900 mb-2">{phase.phase}</div>
                <div className="text-sm text-gray-600">{phase.focus}</div>
              </div>
              {index < timeline.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
                  <ArrowRight className="h-6 w-6 text-gray-400" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Implementation Phases */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {phases.map((phase, index) => (
          <motion.div
            key={phase.phase}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.2 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className={`${timeline[index]?.color || 'bg-gray-500'} rounded-xl p-3`}>
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{phase.phase}</CardTitle>
                    <Badge variant="outline">{phase.duration}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Entregables Clave:</div>
                    <ul className="space-y-2">
                      {phase.deliverables.slice(0, 4).map((deliverable, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {deliverable}
                        </li>
                      ))}
                      {phase.deliverables.length > 4 && (
                        <li className="text-sm text-gray-500 italic">
                          +{phase.deliverables.length - 4} entregables adicionales
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Success Metrics */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Métricas de Éxito por Timeline</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {successMetrics.map((metric, index) => (
            <motion.div
              key={metric.metric}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{metric.metric}</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Actual:</div>
                  <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{metric.current}</div>
                </div>
                
                <div className="flex justify-center">
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 mb-1">Objetivo:</div>
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{metric.target}</div>
                </div>
                
                <div className="pt-2 border-t">
                  <Badge variant="outline" className="text-xs">
                    {metric.timeline}
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Investment & ROI */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Inversión y ROI Esperado</h2>
          <p className="text-gray-600">Retorno excepcional en 8 meses</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-purple-600 mb-2">{maxivaleData.investment.totalRange}</div>
            <div className="text-gray-700 font-medium">Inversión Total</div>
            <div className="text-sm text-gray-600 mt-1">8 meses</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">{maxivaleData.investment.expectedROI}</div>
            <div className="text-gray-700 font-medium">ROI Esperado</div>
            <div className="text-sm text-gray-600 mt-1">12 meses</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
            <div className="text-gray-700 font-medium">Mayoristas Target</div>
            <div className="text-sm text-gray-600 mt-1">vs 2,156 actual</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">3-5x</div>
            <div className="text-gray-700 font-medium">Aceleración Dev</div>
            <div className="text-sm text-gray-600 mt-1">Con AI-First tools</div>
          </div>
        </div>
      </motion.div>

      {/* Critical Success Factors */}
      <motion.div 
        className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-orange-500 rounded-xl p-3">
            <Target className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Factores Críticos de Éxito</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-green-700 mb-4">✅ Elementos Facilitadores</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Base sólida: 2,156 mayoristas establecidos</li>
              <li>• Equipo técnico con potencial (Carlos Ríos liderazgo)</li>
              <li>• Compliance básico implementado (Kimberly 5/5)</li>
              <li>• Stack moderno parcial (NextJS, React Native)</li>
              <li>• Proceso ágil funcionando (Scrum + dailys)</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-red-700 mb-4">⚠️ Riesgos a Mitigar</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Reemplazo de Salvador Carrillo (Gerente Sistemas)</li>
              <li>• Curva de aprendizaje en nuevas tecnologías</li>
              <li>• Coordinación entre 11 áreas críticas</li>
              <li>• Migración de datos sin interrupciones</li>
              <li>• Retención de talento durante transformación</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-blue-50 rounded-2xl p-6 border border-blue-200"
        {...fadeInUp}
        transition={{ delay: 1.4 }}
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-2">🚀 Roadmap: Transformación Estructurada y Exitosa</h3>
        <p className="text-blue-700 max-w-4xl mx-auto">
          El roadmap de <span className="font-semibold">8 meses en 4 fases</span> garantiza una transformación 
          <span className="font-semibold"> estructurada y de bajo riesgo</span> hacia liderazgo fintech AI-First. 
          Con <span className="font-semibold">inversión de $400K-650K MXN</span> y <span className="font-semibold">ROI 280-420%</span>, 
          MaxiVale alcanzará <span className="font-semibold">escalabilidad para 50,000+ mayoristas</span>, 
          <span className="font-semibold"> 3-5x aceleración en desarrollo</span> y 
          <span className="font-semibold"> posicionamiento competitivo dominante</span> en el mercado mexicano.
        </p>
      </motion.div>
    </div>
  )
}
