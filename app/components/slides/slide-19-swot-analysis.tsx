"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, Target, TrendingUp } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide19SwotAnalysis: React.FC = () => {
  const swotCategories = [
    {
      title: "Fortalezas",
      icon: CheckCircle,
      color: "bg-green-500",
      items: maxivaleData.swot.strengths,
      bgColor: "bg-green-50",
      textColor: "text-green-700"
    },
    {
      title: "Oportunidades", 
      icon: TrendingUp,
      color: "bg-blue-500",
      items: maxivaleData.swot.opportunities,
      bgColor: "bg-blue-50",
      textColor: "text-blue-700"
    },
    {
      title: "Debilidades",
      icon: AlertTriangle,
      color: "bg-orange-500", 
      items: maxivaleData.swot.weaknesses,
      bgColor: "bg-orange-50",
      textColor: "text-orange-700"
    },
    {
      title: "Amenazas",
      icon: Target,
      color: "bg-red-500",
      items: maxivaleData.swot.threats,
      bgColor: "bg-red-50", 
      textColor: "text-red-700"
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-red-500 text-white px-6 py-2 rounded-full mb-6">
          <Target className="h-5 w-5" />
          Análisis FODA Estratégico
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Análisis FODA: MaxiVale 2025
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Evaluación estratégica completa de <span className="font-semibold text-green-600">fortalezas</span>, 
          <span className="font-semibold text-orange-600"> debilidades</span>, 
          <span className="font-semibold text-blue-600"> oportunidades</span> y 
          <span className="font-semibold text-red-600"> amenazas</span> para la transformación digital.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {swotCategories.map((category, index) => {
          const IconComponent = category.icon
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.2 }}
            >
              <Card className={`h-full ${category.bgColor} border-2`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className={`${category.color} rounded-xl p-3`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    {category.title}
                    <Badge variant="outline">{category.items.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {category.items.map((item, idx) => (
                      <li key={idx} className={`flex items-start gap-2 text-sm ${category.textColor}`}>
                        <div className="w-2 h-2 bg-current rounded-full mt-2 flex-shrink-0"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Estrategia Basada en FODA</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-green-700 mb-3">🚀 Estrategias F-O (Maximizar)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Aprovechar base sólida de 2,156 mayoristas para expansión AI-First</li>
              <li>• Utilizar stack moderno parcial para acelerar transformación</li>
              <li>• Capitalizar compliance básico para liderazgo RegTech</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-blue-700 mb-3">⚠️ Estrategias D-O (Convertir)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Transformar arquitectura obsoleta con stack cloud-native</li>
              <li>• Implementar testing automatizado para aprovechar crecimiento</li>
              <li>• Establecer liderazgo técnico para capturar oportunidades</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-orange-700 mb-3">🛡️ Estrategias F-A (Defender)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Usar equipo experimentado para mitigar riesgos técnicos</li>
              <li>• Fortalecer compliance para evitar riesgos regulatorios</li>
              <li>• Acelerar innovación para mantener ventaja competitiva</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-red-700 mb-3">🚨 Estrategias D-A (Supervivencia)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Urgente modernización para evitar obsolescencia</li>
              <li>• Implementar testing para reducir riesgos operativos</li>
              <li>• Establecer plan de retención de talento</li>
            </ul>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="text-center bg-blue-50 rounded-2xl p-6 border border-blue-200"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-2">📊 FODA: Base Sólida con Transformación Urgente</h3>
        <p className="text-blue-700 max-w-4xl mx-auto">
          MaxiVale cuenta con <span className="font-semibold">fortalezas fundamentales</span> (base de clientes, equipo, compliance básico) 
          y <span className="font-semibold">oportunidades excepcionales</span> (mercado en crecimiento, AI-First, RegTech). 
          Sin embargo, las <span className="font-semibold">debilidades tecnológicas</span> y 
          <span className="font-semibold"> amenazas competitivas</span> requieren 
          <span className="font-semibold"> acción inmediata</span> para asegurar liderazgo en fintech mexicano.
        </p>
      </motion.div>
    </div>
  )
}
