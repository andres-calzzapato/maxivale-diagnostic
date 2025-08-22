"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { BarChart3, Clock, DollarSign, Eye, Settings, Shield, Target, TrendingUp, Users, Zap } from 'lucide-react'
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

export const Slide33KPIsSystemOverview: React.FC = () => {
  const { kpisDetailed, kpis } = maxivaleData

  const kpiCategories = [
    {
      name: "Financieros",
      count: kpisDetailed.categoriesDetail.financieros.count,
      responsible: kpisDetailed.categoriesDetail.financieros.responsible,
      frequency: kpisDetailed.categoriesDetail.financieros.frequency,
      examples: kpisDetailed.categoriesDetail.financieros.examples,
      icon: DollarSign,
      color: "from-green-500 to-emerald-600",
      description: "Performance financiero y rentabilidad"
    },
    {
      name: "Riesgo",
      count: kpisDetailed.categoriesDetail.riesgo.count,
      responsible: kpisDetailed.categoriesDetail.riesgo.responsible,
      frequency: kpisDetailed.categoriesDetail.riesgo.frequency,
      examples: kpisDetailed.categoriesDetail.riesgo.examples,
      icon: Shield,
      color: "from-red-500 to-pink-600",
      description: "Gestión proactiva de riesgos operativos"
    },
    {
      name: "Operativos",
      count: kpisDetailed.categoriesDetail.operativos.count,
      responsible: kpisDetailed.categoriesDetail.operativos.responsible,
      frequency: kpisDetailed.categoriesDetail.operativos.frequency,
      examples: kpisDetailed.categoriesDetail.operativos.examples,
      icon: Settings,
      color: "from-blue-500 to-cyan-600",
      description: "Eficiencia y automatización operativa"
    },
    {
      name: "Comerciales",
      count: kpisDetailed.categoriesDetail.comerciales.count,
      responsible: kpisDetailed.categoriesDetail.comerciales.responsible,
      frequency: kpisDetailed.categoriesDetail.comerciales.frequency,
      examples: kpisDetailed.categoriesDetail.comerciales.examples,
      icon: TrendingUp,
      color: "from-orange-500 to-red-600",
      description: "Crecimiento y adquisición de clientes"
    },
    {
      name: "Tecnología",
      count: kpisDetailed.categoriesDetail.tecnologia.count,
      responsible: kpisDetailed.categoriesDetail.tecnologia.responsible,
      frequency: kpisDetailed.categoriesDetail.tecnologia.frequency,
      examples: kpisDetailed.categoriesDetail.tecnologia.examples,
      icon: Zap,
      color: "from-purple-500 to-blue-600",
      description: "Performance tecnológico y digitalización"
    },
    {
      name: "Cumplimiento",
      count: kpisDetailed.categoriesDetail.cumplimiento.count,
      responsible: kpisDetailed.categoriesDetail.cumplimiento.responsible,
      frequency: kpisDetailed.categoriesDetail.cumplimiento.frequency,
      examples: kpisDetailed.categoriesDetail.cumplimiento.examples,
      icon: Shield,
      color: "from-indigo-500 to-purple-600",
      description: "Compliance regulatorio integral"
    },
    {
      name: "Cliente",
      count: kpisDetailed.categoriesDetail.cliente.count,
      responsible: kpisDetailed.categoriesDetail.cliente.responsible,
      frequency: kpisDetailed.categoriesDetail.cliente.frequency,
      examples: kpisDetailed.categoriesDetail.cliente.examples,
      icon: Users,
      color: "from-cyan-500 to-blue-600",
      description: "Experiencia y satisfacción del cliente"
    },
    {
      name: "ESG",
      count: kpisDetailed.categoriesDetail.esg.count,
      responsible: kpisDetailed.categoriesDetail.esg.responsible,
      frequency: kpisDetailed.categoriesDetail.esg.frequency,
      examples: kpisDetailed.categoriesDetail.esg.examples,
      icon: Target,
      color: "from-green-500 to-teal-600",
      description: "Sostenibilidad y gobierno corporativo"
    }
  ]

  const frequencyDistribution = [
    { frequency: "Tiempo Real", count: kpis.frequencies["Tiempo Real"], color: "text-red-600", description: "Monitoreo continuo 24/7" },
    { frequency: "Diario", count: kpis.frequencies["Diario"], color: "text-orange-600", description: "Seguimiento operativo diario" },
    { frequency: "Semanal", count: kpis.frequencies["Semanal"], color: "text-blue-600", description: "Revisión táctica semanal" },
    { frequency: "Mensual", count: kpis.frequencies["Mensual"], color: "text-green-600", description: "Análisis estratégico mensual" },
    { frequency: "Trimestral", count: kpis.frequencies["Trimestral"], color: "text-purple-600", description: "Evaluación trimestral" },
  ]

  const realTimeKPIs = kpisDetailed.realTimeKPIs.slice(0, 8) // First 8 for display

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="lg" className="mb-4">
          <BarChart3 className="mr-2 h-4 w-4" />
          KPIs System • Comprehensive Overview
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Sistema Integral de 112 KPIs Estratégicos
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Framework completo de monitoreo distribuido en 8 categorías estratégicas 
          para cumplimiento regulatorio y excelencia operativa
        </p>
      </motion.div>

      {/* System Overview */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <BarChart3 className="h-6 w-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">{kpisDetailed.summary}</h3>
            <p className="text-blue-800">
              <strong>Clasificación:</strong> {kpisDetailed.classification} • 
              <strong> Timeline:</strong> {kpisDetailed.implementationTime} • 
              <strong> Inversión:</strong> {kpisDetailed.investmentLevel}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics Dashboard */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="default" className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">{kpis.total}</div>
              <div className="text-sm text-gray-600 mb-1">KPIs Totales</div>
              <div className="text-xs text-blue-700">Indicadores Estratégicos</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default" className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">{kpis.categories}</div>
              <div className="text-sm text-gray-600 mb-1">Categorías</div>
              <div className="text-xs text-green-700">Áreas Funcionales</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default" className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-red-600 mb-2">{kpis.realTimeMonitoring}</div>
              <div className="text-sm text-gray-600 mb-1">Tiempo Real</div>
              <div className="text-xs text-red-700">Monitoreo Continuo</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default" className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">5</div>
              <div className="text-sm text-gray-600 mb-1">Responsables</div>
              <div className="text-xs text-purple-700">C-Level Owners</div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* KPI Categories */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {kpiCategories.map((category, index) => {
          const IconComponent = category.icon
          
          return (
            <motion.div key={category.name} variants={fadeInUp}>
              <Card variant="glass" className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color}`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                        <Badge variant="info" size="sm">{category.count} KPIs</Badge>
                      </div>
                      <p className="text-sm text-gray-600">{category.description}</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Responsable:</span>
                      <div className="font-medium text-gray-900">{category.responsible}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Frecuencia:</span>
                      <div className="font-medium text-gray-900">{category.frequency}</div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Ejemplos Clave</h4>
                    <div className="space-y-1">
                      {category.examples.slice(0, 3).map((example, exampleIndex) => (
                        <div key={exampleIndex} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                          {example}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Frequency Distribution */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="h-6 w-6 text-blue-600" />
            Distribución por Frecuencia de Monitoreo
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {frequencyDistribution.map((freq, index) => (
            <motion.div key={freq.frequency} variants={fadeInUp}>
              <Card variant="default" className="text-center h-full">
                <CardContent className="p-4">
                  <div className={`text-2xl font-bold ${freq.color} mb-2`}>{freq.count}</div>
                  <div className="text-sm font-medium text-gray-900 mb-1">{freq.frequency}</div>
                  <div className="text-xs text-gray-600">{freq.description}</div>
                  <Progress 
                    value={(freq.count / kpis.total) * 100} 
                    className="mt-3"
                    variant={index === 0 ? "danger" : index === 1 ? "warning" : index === 2 ? "info" : "success"}
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Real-Time KPIs Highlight */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Eye className="h-6 w-6 text-red-600" />
            KPIs Críticos en Tiempo Real
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {realTimeKPIs.map((kpi, index) => (
            <motion.div key={kpi} variants={fadeInUp}>
              <Card variant="default" className="text-center border-red-200">
                <CardContent className="p-4">
                  <div className="text-sm font-medium text-red-800">{kpi}</div>
                  <div className="text-xs text-gray-600 mt-1">Monitoreo 24/7</div>
                  <div className="w-2 h-2 rounded-full bg-red-500 mx-auto mt-2 animate-pulse" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Implementation Benefits */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
          <Target className="h-5 w-5" />
          Beneficios del Sistema Integral de KPIs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <h4 className="font-medium text-green-800 mb-2">Cumplimiento Regulatorio</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 100% reportes CNBV/UIF automáticos</li>
              <li>• 0 multas o sanciones regulatorias</li>
              <li>• Auditorías internas 100% aprobadas</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Gestión de Riesgos</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 30% reducción indicadores de riesgo</li>
              <li>• Detección temprana de amenazas</li>
              <li>• Mejora continua scoring crediticio</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Eficiencia Operativa</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 25% incremento eficiencia operativa</li>
              <li>• 40% reducción tiempo procesamiento</li>
              <li>• Optimización continua de costos</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Experiencia del Cliente</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• NPS &gt;50 en 12 meses</li>
              <li>• CSAT &gt;4.5/5 sostenido</li>
              <li>• 30% reducción tiempo resolución</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
