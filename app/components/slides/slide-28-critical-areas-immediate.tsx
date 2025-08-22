"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, Clock, DollarSign, TrendingUp, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide28CriticalAreasImmediate: React.FC = () => {
  const { criticalAreas } = maxivaleData
  
  // Filter critical and high priority areas
  const immediateCritical = criticalAreas.filter(area => area.status === 'Crítico')
  const highPriority = criticalAreas.filter(area => area.status === 'Alto')
  
  const actionPlan = [
    {
      phase: "Semana 1-2",
      title: "Evaluación y Setup Inicial",
      actions: [
        "Auditoría completa de contabilidad y procesos",
        "Setup inicial de herramientas AI-First (AI Cursor)",
        "Evaluación arquitectura tecnológica actual",
        "Identificación de roles críticos para contratación"
      ],
      status: "pending"
    },
    {
      phase: "Semana 3-6", 
      title: "Implementación Crítica",
      actions: [
        "Implementación sistema conciliación automática",
        "Setup básico de testing automatizado",
        "Implementación monitoreo y observabilidad básica",
        "Inicio migración arquitectura cloud-native"
      ],
      status: "pending"
    },
    {
      phase: "Mes 2-3",
      title: "Estabilización y Mejoras",
      actions: [
        "Completar Business Intelligence con Apache Superset",
        "Finalizar implementación seguridad y RBAC",
        "Completar contrataciones de roles críticos",
        "Optimización y mejoras continuas"
      ],
      status: "pending"
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-400 text-white px-6 py-2 rounded-full mb-6">
          <AlertTriangle className="h-5 w-5" />
          Acciones Inmediatas Críticas
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Plan de Acción: Primeros 90 Días
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Estrategia de <span className="font-semibold text-red-600">intervención inmediata</span> para las 
          <span className="font-semibold text-orange-600"> {immediateCritical.length} áreas críticas</span> que requieren 
          <span className="font-semibold text-blue-600"> atención urgente</span> en los próximos 90 días.
        </p>
      </motion.div>

      {/* Critical Stats */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-red-600 mb-2">{immediateCritical.length}</div>
            <div className="text-gray-700 font-medium">Áreas Críticas</div>
            <div className="text-sm text-gray-600 mt-1">Atención inmediata</div>
          </CardContent>
        </Card>
        
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-orange-600 mb-2">90</div>
            <div className="text-gray-700 font-medium">Días Críticos</div>
            <div className="text-sm text-gray-600 mt-1">Timeline máximo</div>
          </CardContent>
        </Card>
        
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-blue-600 mb-2">70%</div>
            <div className="text-gray-700 font-medium">Reducción Riesgo</div>
            <div className="text-sm text-gray-600 mt-1">Esperada</div>
          </CardContent>
        </Card>
        
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6 text-center">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-green-600 mb-2">25%</div>
            <div className="text-gray-700 font-medium">Mejora Eficiencia</div>
            <div className="text-sm text-gray-600 mt-1">Inmediata</div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Immediate Critical Areas */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <AlertTriangle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Áreas Críticas de Atención Inmediata</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {immediateCritical.map((area, index) => (
            <motion.div
              key={area.area}
              className="bg-white rounded-xl p-6 border-2 border-red-200"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-red-700 text-lg">{area.area}</h3>
                <Badge className="bg-red-100 text-red-800">
                  Prioridad #{area.priority}
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-1">Problema:</div>
                  <div className="text-sm text-gray-600">{area.description}</div>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-green-700 mb-1">Solución Inmediata:</div>
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
                    {area.solution}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t">
                  <div>
                    <div className="text-xs text-gray-500">Timeline</div>
                    <Badge variant="outline" className="text-xs text-red-600">
                      {area.timeline}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Impacto</div>
                    <Badge variant="outline" className="text-xs text-orange-600">
                      {area.impact}
                    </Badge>
                  </div>
                </div>
                
                {area.benefit && (
                  <div className="bg-blue-50 p-3 rounded">
                    <div className="text-sm font-medium text-blue-700 mb-1">Beneficio Inmediato:</div>
                    <div className="text-sm text-blue-600 font-medium">{area.benefit}</div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 90-Day Action Plan */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Plan de Acción Estructurado - 90 Días</h2>
        </div>
        
        <div className="space-y-6">
          {actionPlan.map((phase, index) => (
            <motion.div
              key={phase.phase}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 rounded-lg p-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{phase.title}</h3>
                    <div className="text-sm text-gray-600">{phase.phase}</div>
                  </div>
                </div>
                <Badge variant="outline">
                  {phase.actions.length} acciones
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {phase.actions.map((action, actionIndex) => (
                  <div key={actionIndex} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {action}
                  </div>
                ))}
              </div>
              
              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progreso esperado</span>
                  <span>{(index + 1) * 33}%</span>
                </div>
                <Progress value={(index + 1) * 33} className="h-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Risk Mitigation */}
      <motion.div 
        className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-orange-500 rounded-xl p-3">
            <AlertTriangle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Estrategias de Mitigación de Riesgos</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-orange-700 mb-3">🚨 Riesgos Inmediatos</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Pérdida de datos durante migración</li>
              <li>• Interrupción de servicios críticos</li>
              <li>• Resistencia al cambio del equipo</li>
              <li>• Retrasos en contrataciones críticas</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-blue-700 mb-3">🛡️ Medidas Preventivas</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Backup completo antes de cambios</li>
              <li>• Implementación gradual por fases</li>
              <li>• Capacitación intensiva del equipo</li>
              <li>• Plan de contingencia detallado</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-green-700 mb-3">✅ Factores de Éxito</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Comunicación clara y constante</li>
              <li>• Monitoreo continuo de progreso</li>
              <li>• Flexibilidad en la implementación</li>
              <li>• Celebración de logros tempranos</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Bottom Call to Action */}
      <motion.div 
        className="text-center bg-red-50 rounded-2xl p-6 border border-red-200"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <h3 className="text-lg font-semibold text-red-800 mb-2">🚀 Acción Inmediata: Los Próximos 90 Días Son Críticos</h3>
        <p className="text-red-700 max-w-4xl mx-auto">
          El <span className="font-semibold">éxito de la transformación digital</span> depende de la 
          <span className="font-semibold"> ejecución exitosa</span> de estas 
          <span className="font-semibold"> {immediateCritical.length} áreas críticas</span> en los próximos 90 días. 
          La <span className="font-semibold">implementación estructurada</span> y el 
          <span className="font-semibold"> monitoreo continuo</span> garantizarán una 
          <span className="font-semibold"> base sólida</span> para las siguientes fases de modernización.
        </p>
      </motion.div>
    </div>
  )
}
