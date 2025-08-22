"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Clock, DollarSign, TrendingUp, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide27CriticalAreasOverview: React.FC = () => {
  const { criticalAreas } = maxivaleData
  
  const priorityColors = {
    1: 'bg-red-500',
    2: 'bg-orange-500', 
    3: 'bg-yellow-500',
    4: 'bg-blue-500',
    5: 'bg-green-500'
  }

  const statusColors = {
    'Crítico': 'bg-red-100 text-red-800',
    'Alto': 'bg-orange-100 text-orange-800',
    'Medio': 'bg-yellow-100 text-yellow-800'
  }

  const iconMap = {
    'Contabilidad': DollarSign,
    'Conciliación': TrendingUp,
    'Business': Zap,
    'Incrementos': TrendingUp,
    'Arquitectura': AlertTriangle,
    'Testing': Clock,
    'Seguridad': AlertTriangle,
    'Monitoreo': Clock,
    'Roles': AlertTriangle,
    'AI-First': Zap,
    'Compliance': AlertTriangle
  }

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full mb-6">
          <AlertTriangle className="h-5 w-5" />
          Áreas Críticas de Oportunidad
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {criticalAreas.length} Áreas Críticas Identificadas
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Evaluación completa de <span className="font-semibold text-red-600">áreas críticas</span> que requieren 
          <span className="font-semibold text-orange-600"> atención inmediata</span> para garantizar el 
          <span className="font-semibold text-green-600"> éxito de la transformación digital</span> y 
          <span className="font-semibold text-blue-600"> escalabilidad sostenible</span>.
        </p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">
              {criticalAreas.filter(area => area.status === 'Crítico').length}
            </div>
            <div className="text-gray-700 font-medium">Críticas</div>
            <div className="text-sm text-gray-600 mt-1">Atención inmediata</div>
          </CardContent>
        </Card>
        
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {criticalAreas.filter(area => area.status === 'Alto').length}
            </div>
            <div className="text-gray-700 font-medium">Alta Prioridad</div>
            <div className="text-sm text-gray-600 mt-1">Corto plazo</div>
          </CardContent>
        </Card>
        
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {criticalAreas.reduce((sum, area) => {
                const months = parseInt(area.timeline.split('-')[1]) || parseInt(area.timeline.split(' ')[0])
                return sum + months
              }, 0)}
            </div>
            <div className="text-gray-700 font-medium">Meses Total</div>
            <div className="text-sm text-gray-600 mt-1">Timeline estimado</div>
          </CardContent>
        </Card>
        
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {criticalAreas.filter(area => area.benefit).length}
            </div>
            <div className="text-gray-700 font-medium">Con Beneficios</div>
            <div className="text-sm text-gray-600 mt-1">Cuantificables</div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Critical Areas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {criticalAreas.map((area, index) => {
          const IconComponent = iconMap[area.area.split(' ')[0] as keyof typeof iconMap] || AlertTriangle
          const priorityColor = priorityColors[area.priority as keyof typeof priorityColors] || 'bg-gray-500'
          
          return (
            <motion.div
              key={area.area}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`${priorityColor} rounded-xl p-3`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <Badge className={statusColors[area.status as keyof typeof statusColors]}>
                          {area.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      Prioridad #{area.priority}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{area.area}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Descripción:</div>
                      <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        {area.description}
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Solución:</div>
                      <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
                        {area.solution}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-2 border-t">
                      <div>
                        <div className="text-xs text-gray-500">Timeline</div>
                        <Badge variant="outline" className="text-xs">
                          {area.timeline}
                        </Badge>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Impacto</div>
                        <Badge variant="outline" className="text-xs">
                          {area.impact}
                        </Badge>
                      </div>
                    </div>
                    
                    {area.benefit && (
                      <div>
                        <div className="text-sm font-medium text-blue-700 mb-1">Beneficio:</div>
                        <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded font-medium">
                          {area.benefit}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Implementation Priority */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Estrategia de Implementación por Prioridad</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border-2 border-red-200">
            <h3 className="font-semibold text-red-700 mb-3">🚨 Críticas (Inmediato)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {criticalAreas.filter(area => area.status === 'Crítico').slice(0, 3).map((area, idx) => (
                <li key={idx}>• {area.area}</li>
              ))}
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border-2 border-orange-200">
            <h3 className="font-semibold text-orange-700 mb-3">⚠️ Altas (0-3 meses)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {criticalAreas.filter(area => area.status === 'Alto').slice(0, 3).map((area, idx) => (
                <li key={idx}>• {area.area}</li>
              ))}
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border-2 border-blue-200">
            <h3 className="font-semibold text-blue-700 mb-3">📋 Medias (3-6 meses)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {criticalAreas.filter(area => area.timeline.includes('3-6') || area.timeline.includes('4-8')).slice(0, 3).map((area, idx) => (
                <li key={idx}>• {area.area}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-orange-50 rounded-2xl p-6 border border-orange-200"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <h3 className="text-lg font-semibold text-orange-800 mb-2">⚡ Áreas Críticas: Transformación Estructurada</h3>
        <p className="text-orange-700 max-w-4xl mx-auto">
          Las <span className="font-semibold">{criticalAreas.length} áreas críticas identificadas</span> requieren 
          <span className="font-semibold"> atención inmediata y estructurada</span> para garantizar el éxito de la transformación digital. 
          Con <span className="font-semibold">{criticalAreas.filter(area => area.status === 'Crítico').length} áreas críticas</span> y 
          <span className="font-semibold"> {criticalAreas.filter(area => area.status === 'Alto').length} de alta prioridad</span>, 
          la implementación secuencial <span className="font-semibold">minimiza riesgos</span> y 
          <span className="font-semibold"> maximiza el impacto</span> de cada intervención.
        </p>
      </motion.div>
    </div>
  )
}
