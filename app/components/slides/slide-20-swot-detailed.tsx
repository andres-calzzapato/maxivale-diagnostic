"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, ArrowRight, Shield, Target, TrendingUp, Users, Zap } from 'lucide-react'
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

export const Slide20SWOTDetailed: React.FC = () => {
  const { swot } = maxivaleData

  const swotCategories = [
    {
      title: "Fortalezas",
      titleEn: "Strengths",
      items: swot.strengths,
      icon: TrendingUp,
      color: "from-green-500 to-emerald-600",
      bgColor: "from-green-50 to-emerald-50",
      borderColor: "border-green-200",
      textColor: "text-green-900",
      itemColor: "text-green-800",
      variant: "success" as const
    },
    {
      title: "Oportunidades",
      titleEn: "Opportunities", 
      items: swot.opportunities,
      icon: Target,
      color: "from-blue-500 to-cyan-600",
      bgColor: "from-blue-50 to-cyan-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-900",
      itemColor: "text-blue-800",
      variant: "info" as const
    },
    {
      title: "Debilidades",
      titleEn: "Weaknesses",
      items: swot.weaknesses,
      icon: AlertTriangle,
      color: "from-orange-500 to-red-600",
      bgColor: "from-orange-50 to-red-50",
      borderColor: "border-orange-200",
      textColor: "text-orange-900",
      itemColor: "text-orange-800",
      variant: "warning" as const
    },
    {
      title: "Amenazas",
      titleEn: "Threats",
      items: swot.threats,
      icon: Shield,
      color: "from-red-500 to-pink-600",
      bgColor: "from-red-50 to-pink-50",
      borderColor: "border-red-200",
      textColor: "text-red-900",
      itemColor: "text-red-800",
      variant: "destructive" as const
    }
  ]

  const strategicInsights = [
    {
      title: "Fortalezas → Oportunidades",
      description: "Aprovechar base sólida de clientes para expansión AI-First",
      items: [
        "2,156 mayoristas establecidos como base para escalabilidad",
        "Stack moderno parcial facilita transformación tecnológica",
        "Compliance básico permite implementar RegTech avanzado"
      ],
      color: "from-green-500 to-blue-500",
      icon: ArrowRight
    },
    {
      title: "Debilidades → Amenazas",
      description: "Mitigar riesgos tecnológicos y de compliance",
      items: [
        "Stack legacy limita capacidad de competir en mercado fintech",
        "Falta de testing aumenta riesgo operativo",
        "Sin liderazgo técnico limita implementación de estrategia AI-First"
      ],
      color: "from-orange-500 to-red-500",
      icon: AlertTriangle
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
          <Target className="mr-2 h-4 w-4" />
          SWOT Analysis • Strategic Assessment
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Análisis SWOT Estratégico
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Evaluación integral de fortalezas, oportunidades, debilidades y amenazas 
          para la transformación AI-First de MaxiVale
        </p>
      </motion.div>

      {/* Strategic Context */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <Zap className="h-6 w-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Contexto Estratégico</h3>
            <p className="text-blue-800">
              MaxiVale se encuentra en un <strong>momento crítico de transformación</strong> donde las fortalezas 
              actuales deben ser maximizadas para capitalizar las oportunidades del mercado fintech, 
              mientras se mitigan las debilidades y amenazas identificadas.
            </p>
          </div>
        </div>
      </motion.div>

      {/* SWOT Matrix */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {swotCategories.map((category, index) => {
          const IconComponent = category.icon
          
          return (
            <motion.div key={category.title} variants={fadeInUp}>
              <Card className={`h-full bg-gradient-to-br ${category.bgColor} ${category.borderColor}`}>
                <CardHeader>
                  <CardTitle className={`flex items-center gap-3 ${category.textColor}`}>
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color}`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="text-xl font-bold">{category.title}</div>
                      <div className="text-sm opacity-80">{category.titleEn}</div>
                    </div>
                    <Badge variant={category.variant} size="sm">
                      {category.items.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      className={`flex items-start gap-3 p-3 rounded-lg bg-white/50 ${category.itemColor}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + itemIndex * 0.1 }}
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} mt-2 flex-shrink-0`} />
                      <p className="text-sm leading-relaxed">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Strategic Insights */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="h-6 w-6 text-blue-600" />
            Insights Estratégicos
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {strategicInsights.map((insight, index) => {
            const IconComponent = insight.icon
            
            return (
              <motion.div key={insight.title} variants={fadeInUp}>
                <Card variant="glass" className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${insight.color}`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">{insight.title}</div>
                        <div className="text-sm text-gray-600">{insight.description}</div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {insight.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="flex items-start gap-3 p-3 rounded-lg bg-gray-50"
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${insight.color} mt-2 flex-shrink-0`} />
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Strategic Priorities */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="gradient" className="text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-green-700">
                <TrendingUp className="h-5 w-5" />
                Maximize Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2">7</div>
              <div className="text-sm text-gray-600 mb-4">Fortalezas Clave</div>
              <div className="text-xs text-green-700">
                Base sólida para transformación AI-First
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="gradient" className="text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-blue-700">
                <Target className="h-5 w-5" />
                Capture Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 mb-2">8</div>
              <div className="text-sm text-gray-600 mb-4">Oportunidades Estratégicas</div>
              <div className="text-xs text-blue-700">
                Mercado fintech en crecimiento
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="gradient" className="text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-red-700">
                <AlertTriangle className="h-5 w-5" />
                Mitigate Risks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 mb-2">17</div>
              <div className="text-sm text-gray-600 mb-4">Debilidades + Amenazas</div>
              <div className="text-xs text-red-700">
                Requieren atención inmediata
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Action Plan Summary */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Users className="h-5 w-5" />
          Plan de Acción Estratégico
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-green-800 mb-2">Aprovechar Fortalezas</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Expandir base de mayoristas con tecnología moderna</li>
              <li>• Usar compliance básico como fundación para RegTech</li>
              <li>• Fortalecer equipo técnico con capacitación AI-First</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Capitalizar Oportunidades</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Implementar transformación a SOFOM</li>
              <li>• Desarrollar plataforma AI-First para microcréditos</li>
              <li>• Expandir geográficamente con infraestructura escalable</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-red-800 mb-2">Mitigar Riesgos</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Modernizar stack tecnológico urgentemente</li>
              <li>• Contratar liderazgo técnico (CTO/CPO)</li>
              <li>• Implementar RegTech para compliance CNBV/UIF</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
