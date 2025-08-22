"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Clock, DollarSign, Shield, Target, TrendingUp, Users, Zap } from 'lucide-react'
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

export const Slide22CriticalAreasOverview: React.FC = () => {
  const { criticalAreas } = maxivaleData

  const getUrgencyColor = (status: string) => {
    if (status === "Crítico") return "destructive"
    if (status === "Alto") return "warning"
    return "info"
  }

  const getUrgencyIcon = (status: string) => {
    if (status === "Crítico") return AlertTriangle
    if (status === "Alto") return Target
    return TrendingUp
  }

  const getAreaIcon = (area: string) => {
    if (area.includes("Contabilidad")) return DollarSign
    if (area.includes("Conciliación")) return Target
    if (area.includes("Business Intelligence")) return TrendingUp
    if (area.includes("Arquitectura")) return Zap
    if (area.includes("Testing")) return Shield
    if (area.includes("Seguridad")) return Shield
    if (area.includes("Personal")) return Users
    if (area.includes("AI-First")) return Zap
    return AlertTriangle
  }

  const urgencyStats = {
    critico: criticalAreas.filter(area => area.status === "Crítico").length,
    alto: criticalAreas.filter(area => area.status === "Alto").length,
    total: criticalAreas.length
  }

  const timelineStats = {
    immediate: criticalAreas.filter(area => area.timeline?.includes("1-3")).length,
    shortTerm: criticalAreas.filter(area => area.timeline?.includes("2-4") || area.timeline?.includes("3-6")).length,
    longTerm: criticalAreas.filter(area => area.timeline?.includes("6-12")).length
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="lg" className="mb-4">
          <AlertTriangle className="mr-2 h-4 w-4" />
          Critical Areas • Strategic Overview
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          11 Áreas Críticas de Oportunidad
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Roadmap prioritario de implementación para la transformación tecnológica y organizacional de MaxiVale
        </p>
      </motion.div>

      {/* Critical Summary */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-red-600 mt-1" />
          <div>
            <h3 className="font-semibold text-red-900 mb-2">Estado Crítico Identificado</h3>
            <p className="text-red-800">
              <strong>{urgencyStats.critico} áreas críticas</strong> y <strong>{urgencyStats.alto} áreas de alta prioridad</strong> 
              requieren atención inmediata para evitar riesgos operativos y asegurar el éxito de la transformación AI-First.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Urgency Overview */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="default" className="text-center border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-red-700">
                <AlertTriangle className="h-5 w-5" />
                Crítico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600 mb-2">{urgencyStats.critico}</div>
              <div className="text-sm text-gray-600 mb-2">Áreas Críticas</div>
              <Progress value={(urgencyStats.critico / urgencyStats.total) * 100} variant="danger" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default" className="text-center border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-orange-700">
                <Target className="h-5 w-5" />
                Alto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600 mb-2">{urgencyStats.alto}</div>
              <div className="text-sm text-gray-600 mb-2">Alta Prioridad</div>
              <Progress value={(urgencyStats.alto / urgencyStats.total) * 100} variant="warning" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default" className="text-center border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-blue-700">
                <TrendingUp className="h-5 w-5" />
                Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600 mb-2">{urgencyStats.total}</div>
              <div className="text-sm text-gray-600 mb-2">Áreas Identificadas</div>
              <Progress value={100} variant="info" />
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Critical Areas List */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {criticalAreas.map((area, index) => {
          const IconComponent = getAreaIcon(area.area)
          const UrgencyIcon = getUrgencyIcon(area.status)
          
          return (
            <motion.div key={area.area} variants={fadeInUp}>
              <Card variant="glass" className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={getUrgencyColor(area.status)} size="sm">
                          {area.status}
                        </Badge>
                        <Badge variant="outline" size="sm">
                          #{area.priority}
                        </Badge>
                        <UrgencyIcon className="h-4 w-4 text-gray-500" />
                      </div>
                      <CardTitle className="text-lg leading-tight">{area.area}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Impacto:</span>
                      <div className="font-medium text-gray-900">{area.impact}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Timeline:</span>
                      <div className="font-medium text-gray-900">{area.timeline}</div>
                    </div>
                  </div>
                  
                  {area.benefit && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <h4 className="font-medium text-green-900 mb-1">Beneficio Esperado</h4>
                      <p className="text-sm text-green-800">{area.benefit}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Timeline Distribution */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-700">
                <Clock className="h-5 w-5" />
                Inmediato (0-3 meses)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600 mb-2">{timelineStats.immediate}</div>
                <div className="text-sm text-gray-600">Áreas Críticas</div>
              </div>
              <div className="mt-4 space-y-2">
                {criticalAreas
                  .filter(area => area.timeline?.includes("1-3"))
                  .map((area, index) => (
                    <div key={index} className="text-xs text-gray-700 p-2 bg-white/50 rounded">
                      {area.area}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-700">
                <Clock className="h-5 w-5" />
                Corto Plazo (2-6 meses)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">{timelineStats.shortTerm}</div>
                <div className="text-sm text-gray-600">Áreas Prioritarias</div>
              </div>
              <div className="mt-4 space-y-2">
                {criticalAreas
                  .filter(area => area.timeline?.includes("2-4") || area.timeline?.includes("3-6"))
                  .map((area, index) => (
                    <div key={index} className="text-xs text-gray-700 p-2 bg-white/50 rounded">
                      {area.area}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Clock className="h-5 w-5" />
                Mediano Plazo (6-12 meses)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">{timelineStats.longTerm}</div>
                <div className="text-sm text-gray-600">Transformación Estratégica</div>
              </div>
              <div className="mt-4 space-y-2">
                {criticalAreas
                  .filter(area => area.timeline?.includes("6-12"))
                  .map((area, index) => (
                    <div key={index} className="text-xs text-gray-700 p-2 bg-white/50 rounded">
                      {area.area}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Key Insights */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
          <Target className="h-5 w-5" />
          Insights Estratégicos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Prioridades Inmediatas</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• <strong>7 áreas críticas</strong> requieren intervención en primeros 6 meses</li>
              <li>• Testing y seguridad son <strong>riesgos operativos inmediatos</strong></li>
              <li>• Contrataciones clave (CTO/CPO) deben ser <strong>prioridad #1</strong></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-3">Impacto Estratégico</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Modernización tecnológica permitirá <strong>escalabilidad 25x</strong></li>
              <li>• AI-First strategy posicionará como <strong>líder fintech</strong></li>
              <li>• RegTech compliance reducirá <strong>riesgo regulatorio 90%</strong></li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
