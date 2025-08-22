"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Clock, Target, TrendingUp, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide21CriticalAreasOverview: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Crítico': return 'bg-red-100 text-red-800 border-red-200'
      case 'Alto': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'Medio': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'Alto': return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'Medio': return <TrendingUp className="h-4 w-4 text-orange-500" />
      default: return <Target className="h-4 w-4 text-gray-500" />
    }
  }

  const priorityAreas = maxivaleData.criticalAreas.slice(0, 6)

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full mb-6">
          <AlertTriangle className="h-5 w-5" />
          12 Áreas Críticas de Oportunidad
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Roadmap de Transformación Digital
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Identificación y priorización de <span className="font-semibold text-red-600">12 áreas críticas</span> 
          que requieren atención inmediata para garantizar el éxito de la transformación AI-First de MaxiVale, 
          <span className="font-semibold text-pink-600">incluyendo Risk Management automatizado con Ballerine Platform integrando Metamap existente</span>.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {priorityAreas.map((area, index) => (
          <motion.div
            key={area.area}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    Prioridad #{area.priority}
                  </Badge>
                  {getImpactIcon(area.impact)}
                </div>
                <CardTitle className="text-lg">{area.area}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Estado:</span>
                    <Badge className={getStatusColor(area.status)}>
                      {area.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Impacto:</span>
                    <Badge variant="outline">{area.impact}</Badge>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{area.timeline}</span>
                  </div>
                  
                  {area.benefit && (
                    <div className="pt-2 border-t">
                      <div className="text-sm font-medium text-gray-700 mb-1">Beneficio:</div>
                      <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
                        {area.benefit}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Clasificación por Criticidad</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-red-200">
            <h3 className="font-semibold text-red-700 mb-3">🚨 Crítico (6 áreas)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Contabilidad y Estructura Organizacional</li>
              <li>• Conciliación Automática</li>
              <li>• Business Intelligence</li>
              <li>• Arquitectura Tecnológica</li>
              <li>• Testing y Calidad</li>
              <li>• Roles Críticos y Personal</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-orange-200">
            <h3 className="font-semibold text-orange-700 mb-3">⚠️ Alto (4 áreas)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Incrementos Inteligentes Línea Crédito</li>
              <li>• Seguridad y RBAC</li>
              <li>• Monitoreo y Observabilidad</li>
              <li>• Compliance y RegTech</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-purple-200">
            <h3 className="font-semibold text-purple-700 mb-3">🔮 Estratégico (1 área)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• AI-First Strategy Implementation</li>
            </ul>
            <div className="mt-4 text-xs text-purple-600 bg-purple-50 p-2 rounded">
              Timeline extendido: 6-12 meses
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Timeline de Implementación</h2>
          <p className="text-gray-600">Secuencia optimizada para máximo impacto</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-red-600 mb-2">0-3M</div>
            <div className="text-gray-700 font-medium">Fundación Crítica</div>
            <div className="text-sm text-gray-600 mt-2">6 áreas críticas</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">3-6M</div>
            <div className="text-gray-700 font-medium">Modernización</div>
            <div className="text-sm text-gray-600 mt-2">4 áreas de alto impacto</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">6-12M</div>
            <div className="text-gray-700 font-medium">AI-First</div>
            <div className="text-sm text-gray-600 mt-2">1 área estratégica</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">12M+</div>
            <div className="text-gray-700 font-medium">Liderazgo</div>
            <div className="text-sm text-gray-600 mt-2">Fintech AI-First líder</div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="text-center bg-red-50 rounded-2xl p-6 border border-red-200"
        {...fadeInUp}
        transition={{ delay: 1.2 }}
      >
        <h3 className="text-lg font-semibold text-red-800 mb-2">🎯 11 Áreas Críticas: Roadmap para el Éxito</h3>
        <p className="text-red-700 max-w-4xl mx-auto">
          Las <span className="font-semibold">11 áreas críticas identificadas</span> representan el camino estructurado hacia la 
          <span className="font-semibold"> transformación digital completa</span> de MaxiVale. La 
          <span className="font-semibold"> priorización estratégica</span> y <span className="font-semibold">ejecución secuencial</span> 
          garantizan <span className="font-semibold">máximo impacto</span> con <span className="font-semibold">riesgo mínimo</span>, 
          posicionando a MaxiVale como <span className="font-semibold">líder fintech AI-First en México</span>.
        </p>
      </motion.div>
    </div>
  )
}
