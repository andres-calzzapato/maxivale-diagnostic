"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { KPIOKRTooltip } from '@/components/ui/kpi-okr-tooltip'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { BarChart3, Clock, Eye, Layers, Shield, Target, TrendingUp, Users } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide32KPIsSystem: React.FC = () => {
  // Using centralized data from maxivaleData instead of hardcoded values
  const { kpis, kpisDetailed } = maxivaleData
  
  const iconMap = {
    "financieros": TrendingUp,
    "riesgo": Shield,
    "operativos": Target,
    "comerciales": TrendingUp,
    "tecnologia": Layers,
    "cumplimiento": Eye,
    "cliente": Users,
    "esg": Target,
    "riskManagementBallerine": Shield
  }

  const colorMap = {
    "financieros": "bg-green-500",
    "riesgo": "bg-red-500", 
    "operativos": "bg-blue-500",
    "comerciales": "bg-yellow-500",
    "tecnologia": "bg-purple-500",
    "cumplimiento": "bg-orange-500",
    "cliente": "bg-cyan-500",
    "esg": "bg-gray-500",
    "riskManagementBallerine": "bg-pink-500"
  }

  const kpiCategories = Object.entries(kpisDetailed.categoriesDetail).map(([key, category]) => ({
    category: key.charAt(0).toUpperCase() + key.slice(1),
    icon: iconMap[key as keyof typeof iconMap] || Target,
    count: category.count,
    color: colorMap[key as keyof typeof colorMap] || "bg-gray-500",
    frequency: category.frequency,
    responsible: category.responsible,
    examples: category.examples
  })).filter(cat => cat.category !== "Esg") // Filter out ESG for main display

  const frequencyBreakdown = [
    { 
      frequency: "Tiempo Real", 
      count: kpis.frequencies["Tiempo Real"], 
      color: "bg-red-500", 
      description: "Monitoreo continuo crítico" 
    },
    { 
      frequency: "Diario", 
      count: kpis.frequencies["Diario"], 
      color: "bg-orange-500", 
      description: "Operaciones y riesgo" 
    },
    { 
      frequency: "Semanal", 
      count: kpis.frequencies["Semanal"], 
      color: "bg-yellow-500", 
      description: "Comerciales y cliente" 
    },
    { 
      frequency: "Mensual", 
      count: kpis.frequencies["Mensual"], 
      color: "bg-blue-500", 
      description: "Financieros y compliance" 
    },
    { 
      frequency: "Trimestral", 
      count: kpis.frequencies["Trimestral"], 
      color: "bg-green-500", 
      description: "Estratégicos y ESG" 
    }
  ]

  // Using critical KPIs from centralized data
  const criticalKPIs = [
    {
      area: "Riesgo Crítico",
      kpis: kpisDetailed.categoriesDetail.riesgo.examples.map(example => ({
        name: example.split(' ')[0],
        target: example.split(' ')[1],
        frequency: "Tiempo Real"
      }))
    },
    {
      area: "Performance Tecnológico", 
      kpis: kpisDetailed.categoriesDetail.tecnologia.examples.map(example => ({
        name: example.split(' ')[0],
        target: example.split(' ')[1],
        frequency: example.includes('APIs') ? "Tiempo Real" : "Diario"
      }))
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-full mb-6">
          <BarChart3 className="h-5 w-5" />
          Sistema Integral de KPIs
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          <KPIOKRTooltip term="KPI" type="glossary">
            <span>{kpis.total} KPIs Estratégicos</span>
          </KPIOKRTooltip> en {kpis.categories} Categorías
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Marco integral de <span className="font-semibold text-blue-600">{kpis.total} indicadores clave</span> 
          diseñado para cumplir con regulaciones <KPIOKRTooltip term="CNBV" type="glossary">
            <span className="font-semibold text-red-600">CNBV</span>
          </KPIOKRTooltip>, <KPIOKRTooltip term="UIF" type="glossary">
            <span className="font-semibold text-red-600">UIF</span>
          </KPIOKRTooltip> 
          y estándares internacionales fintech con <span className="font-semibold text-green-600">{kpis.realTimeMonitoring} KPIs en tiempo real</span>.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpiCategories.map((category, index) => {
          const IconComponent = category.icon
          return (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${category.color} rounded-xl p-3`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.category}</CardTitle>
                      <Badge variant="outline">{category.count} KPIs</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Responsable:</div>
                      <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded">{category.responsible}</div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Frecuencia:</div>
                      <div className="text-sm text-green-600 bg-green-50 p-2 rounded">{category.frequency}</div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Ejemplos Clave:</div>
                      <ul className="space-y-1">
                        {category.examples.map((example, idx) => {
                          // Extraer el nombre del KPI del ejemplo (primera palabra/sigla)
                          const kpiName = example.split(' ')[0]
                          return (
                            <li key={idx} className="text-sm text-gray-600 bg-gray-50 p-1 rounded">
                              <KPIOKRTooltip term={kpiName} type="kpi">
                                <span className="cursor-help">{example}</span>
                              </KPIOKRTooltip>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Clock className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Distribución por Frecuencia de Monitoreo</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {frequencyBreakdown.map((freq, index) => (
            <motion.div
              key={freq.frequency}
              className="bg-white rounded-xl p-4 text-center border"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <div className={`w-12 h-12 ${freq.color} rounded-full mx-auto mb-3 flex items-center justify-center`}>
                <span className="text-white font-bold">{freq.count}</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{freq.frequency}</h3>
              <p className="text-xs text-gray-600">{freq.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">KPIs Críticos en Tiempo Real</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {criticalKPIs.map((area, index) => (
            <motion.div
              key={area.area}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + index * 0.2 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{area.area}</h3>
              <div className="space-y-3">
                {area.kpis.map((kpi, idx) => (
                  <div key={kpi.name} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div>
                      <KPIOKRTooltip term={kpi.name} type="kpi">
                        <div className="font-medium text-sm cursor-help">{kpi.name}</div>
                      </KPIOKRTooltip>
                      <div className="text-xs text-gray-600">{kpi.frequency}</div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {kpi.target}
                    </Badge>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1.2 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Beneficios del Sistema de KPIs</h2>
          <p className="text-gray-600">Impacto medible en operaciones y compliance</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
            <div className="text-gray-700 font-medium">Reportes CNBV/UIF</div>
            <div className="text-sm text-gray-600 mt-1">Automatizados a tiempo</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">{kpis.realTimeMonitoring}</div>
            <div className="text-gray-700 font-medium">KPIs Tiempo Real</div>
            <div className="text-sm text-gray-600 mt-1">Monitoreo continuo</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">90%</div>
            <div className="text-gray-700 font-medium">Reducción Riesgo</div>
            <div className="text-sm text-gray-600 mt-1">Regulatorio</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-purple-600 mb-2">25%</div>
            <div className="text-gray-700 font-medium">Mejora Eficiencia</div>
            <div className="text-sm text-gray-600 mt-1">Operativa</div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="text-center bg-green-50 rounded-2xl p-6 border border-green-200"
        {...fadeInUp}
        transition={{ delay: 1.4 }}
      >
        <h3 className="text-lg font-semibold text-green-800 mb-2">📊 Sistema de KPIs: Excelencia Operativa</h3>
        <p className="text-green-700 max-w-4xl mx-auto">
          El sistema integral de <span className="font-semibold">{kpis.total} KPIs estratégicos</span> posiciona a MaxiVale como 
          <span className="font-semibold"> líder en compliance regulatorio</span> y <span className="font-semibold">excelencia operativa</span>. 
          Con <span className="font-semibold">{kpis.realTimeMonitoring} indicadores en tiempo real</span> y <span className="font-semibold">monitoreo continuo</span> 
          de riesgos críticos, garantiza <span className="font-semibold">cumplimiento 100% con CNBV/UIF</span> y 
          <span className="font-semibold"> toma de decisiones data-driven</span>.
        </p>
      </motion.div>
    </div>
  )
}
