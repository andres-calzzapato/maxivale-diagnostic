"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { BarChart3, CheckCircle, DollarSign, Shield, Target, TrendingUp, Zap } from 'lucide-react'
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

export const Slide44ImplementationROISuccess: React.FC = () => {
  const { investment, stackBenefits } = maxivaleData

  const roiProjection = [
    { month: "Mes 2", investment: 150000, savings: 35000, roi: -77, cumulative: -115000 },
    { month: "Mes 4", investment: 350000, savings: 125000, roi: -64, cumulative: -225000 },
    { month: "Mes 6", investment: 500000, savings: 280000, roi: -44, cumulative: -220000 },
    { month: "Mes 8", investment: 650000, savings: 420000, roi: -35, cumulative: -230000 },
    { month: "Mes 14", investment: 650000, savings: 750000, roi: 15, cumulative: 100000 },
    { month: "Mes 20", investment: 650000, savings: 1400000, roi: 115, cumulative: 750000 },
    { month: "Mes 36", investment: 650000, savings: 2600000, roi: 300, cumulative: 1950000 }
  ]

  const successMetrics = [
    {
      category: "AI First PRD Creation",
      current: "Manual documentation",
      target: "Perplexity + Cursor AI-assisted",
      improvement: "90% accuracy + 3x speed",
      timeline: "2 meses (Stream 1)",
      icon: Target,
      color: "from-amber-500 to-yellow-600"
    },
    {
      category: "AI-First Development",
      current: "Manual coding",
      target: "AI Cursor + Task Master AI",
      improvement: "5x development acceleration",
      timeline: "6 meses (Stream 2)",
      icon: Target,
      color: "from-purple-500 to-pink-600"
    },
    {
      category: "Analytics & BI",
      current: "Manual reports",
      target: "Apache Superset real-time",
      improvement: "Sub-second insights",
      timeline: "4 meses (Stream 3)",
      icon: BarChart3,
      color: "from-blue-500 to-cyan-600"
    },
    {
      category: "Risk Management",
      current: "24h KYC manual",
      target: "4h Ballerine automation",
      improvement: "85% process automation",
      timeline: "5 meses (Stream 4)",
      icon: Shield,
      color: "from-green-500 to-emerald-600"
    },
    {
      category: "DevSecOps",
      current: "Manual deployments",
      target: "Kubernetes + GitOps",
      improvement: "Daily deployment capability",
      timeline: "8 meses (Stream 5)",
      icon: Zap,
      color: "from-red-500 to-orange-600"
    },
    {
      category: "Parallel Efficiency",
      current: "Sequential development",
      target: "5 concurrent streams",
      improvement: "40% time reduction",
      timeline: "6-8 meses total",
      icon: TrendingUp,
      color: "from-indigo-500 to-purple-600"
    },
    {
      category: "ROI Acceleration",
      current: "18M break-even",
      target: "14M break-even",
      improvement: "300-600% ROI boost",
      timeline: "Aceleración inmediata",
      icon: DollarSign,
      color: "from-orange-500 to-red-600"
    }
  ]

  const businessImpact = [
    {
      area: "AI First PRD Foundation",
      impact: "90% documentation accuracy",
      description: "Key Business Users + Product Owner con Perplexity/Cursor",
      value: "$1.8M MXN reduced development errors"
    },
    {
      area: "Parallel Development ROI",
      impact: "+40% faster implementation",
      description: "5 streams concurrentes vs desarrollo secuencial",
      value: "$3.2M MXN saved time-to-market"
    },
    {
      area: "AI-First Acceleration", 
      impact: "5x development velocity",
      description: "AI Cursor + Task Master AI + MCP integration",
      value: "$4.8M MXN productivity gain"
    },
    {
      area: "Ballerine Automation",
      impact: "85% KYC process automation",
      description: "4h onboarding vs 24h manual process",
      value: "$5.2M MXN compliance efficiency"
    },
    {
      area: "Superset Analytics Value",
      impact: "Real-time business intelligence",
      description: "Apache Superset with sub-second insights",
      value: "$2.8M MXN decision acceleration"
    }
  ]

  const implementationValue = [
    {
      benefit: "Escalabilidad Ilimitada",
      description: stackBenefits.comparison.escalabilidad.beneficio,
      currentState: stackBenefits.comparison.escalabilidad.actual,
      futureState: stackBenefits.comparison.escalabilidad.propuesto,
      businessValue: "Enable 25x growth from 2,156 to 50,000+ customers"
    },
    {
      benefit: "Performance Optimization",
      description: stackBenefits.comparison.performance.beneficio,
      currentState: stackBenefits.comparison.performance.actual,
      futureState: stackBenefits.comparison.performance.propuesto,
      businessValue: "Improve customer experience and operational efficiency"
    },
    {
      benefit: "Zero Trust Security",
      description: stackBenefits.comparison.seguridad.beneficio,
      currentState: stackBenefits.comparison.seguridad.actual,
      futureState: stackBenefits.comparison.seguridad.propuesto,
      businessValue: "Complete regulatory compliance and risk mitigation"
    },
    {
      benefit: "AI-First Development",
      description: stackBenefits.comparison.desarrollo.beneficio,
      currentState: stackBenefits.comparison.desarrollo.actual,
      futureState: stackBenefits.comparison.desarrollo.propuesto,
      businessValue: "Accelerate innovation and competitive advantage"
    }
  ]

  const keyPerformanceIndicators = [
    { kpi: "Customer Acquisition", current: "2,156", target: "10,000+", timeline: "12 months", growth: "+364%" },
    { kpi: "System Uptime", current: "95%", target: "99.9%", timeline: "3 months", growth: "+5.2%" },
    { kpi: "API Response Time", current: "300ms", target: "<50ms", timeline: "4 months", growth: "-83%" },
    { kpi: "Development Velocity", current: "1x", target: "5x", timeline: "6 months", growth: "+400%" },
    { kpi: "Compliance Score", current: "70%", target: "95%+", timeline: "6 months", growth: "+36%" },
    { kpi: "Infrastructure Costs", current: "100%", target: "40%", timeline: "8 months", growth: "-60%" }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="lg" className="mb-4">
          <DollarSign className="mr-2 h-4 w-4" />
          Implementation • ROI & Success Metrics
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          ROI Streams Paralelos y Métricas de Éxito
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Análisis del ROI optimizado con desarrollo paralelo de 5 streams especializados: 
          AI First PRD Creation, AI-First Development, Apache Superset, Ballerine Platform y DevSecOps
        </p>
      </motion.div>

      {/* ROI Summary */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <DollarSign className="h-6 w-6 text-green-600 mt-1" />
          <div>
            <h3 className="font-semibold text-green-900 mb-2">ROI Proyectado</h3>
            <p className="text-green-800">
              Desarrollo <strong>paralelo en 5 streams</strong> con inversión <strong>{investment.totalRange}</strong> 
              y ROI <strong>350-600%</strong> en {investment.timeline}. 
              El nuevo <strong>AI First PRD stream</strong> foundation optimiza todos los desarrollos con 
              <strong>40% reducción tiempo implementación</strong>, break-even en <strong>14 meses</strong>, 
              generando <strong>$420K valor neto</strong> optimizado en 36 meses.
            </p>
          </div>
        </div>
      </motion.div>

      {/* ROI Projection Chart */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div {...fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-blue-600" />
            Proyección ROI por Meses
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          {roiProjection.map((projection, index) => (
            <motion.div key={projection.month} {...fadeInUp}>
              <Card variant="default" className={`text-center ${projection.roi > 0 ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                <CardContent className="p-4">
                  <div className="text-lg font-bold text-gray-900 mb-1">{projection.month}</div>
                  <div className="text-sm text-gray-600 mb-2">
                    ROI: <span className={`font-medium ${projection.roi > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {projection.roi}%
                    </span>
                  </div>
                  <div className="text-xs text-gray-700 mb-2">
                    Inversión: ${(projection.investment/1000)}K
                  </div>
                  <div className="text-xs text-gray-700">
                    Ahorros: ${(projection.savings/1000)}K
                  </div>
                  <Progress 
                    value={Math.max(0, Math.min(100, (projection.roi + 100) / 2))} 
                    variant={projection.roi > 0 ? "success" : "danger"}
                    className="mt-2"
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Success Metrics */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div {...fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="h-6 w-6 text-green-600" />
            Métricas de Éxito por Categoría
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {successMetrics.map((metric, index) => {
            const IconComponent = metric.icon
            
            return (
              <motion.div key={metric.category} {...fadeInUp}>
                <Card variant="glass" className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.color}`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{metric.category}</CardTitle>
                        <Badge variant="info" size="sm">{metric.timeline}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 gap-3">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <h4 className="font-medium text-red-900 mb-1">Estado Actual</h4>
                        <p className="text-sm text-red-800">{metric.current}</p>
                      </div>
                      
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <h4 className="font-medium text-green-900 mb-1">Estado Objetivo</h4>
                        <p className="text-sm text-green-800">{metric.target}</p>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                      <h4 className="font-medium text-blue-900 mb-1">Mejora Esperada</h4>
                      <p className="text-lg font-bold text-blue-800">{metric.improvement}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Business Impact */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div {...fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-purple-600" />
            Impacto en el Negocio
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {businessImpact.map((impact, index) => (
            <motion.div key={impact.area} {...fadeInUp}>
              <Card variant="gradient">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">{impact.area}</h4>
                    <Badge variant="success" size="sm">{impact.impact}</Badge>
                  </div>
                  
                  <p className="text-sm text-gray-700 mb-3">{impact.description}</p>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                    <div className="text-lg font-bold text-green-600">{impact.value}</div>
                    <div className="text-xs text-gray-600">Valor anual estimado</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Key Performance Indicators */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div {...fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-orange-600" />
            KPIs de Transformación
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {keyPerformanceIndicators.map((kpi, index) => (
            <motion.div key={kpi.kpi} {...fadeInUp}>
              <Card variant="default">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-gray-900 mb-1">{kpi.kpi}</div>
                  <div className="text-sm text-gray-600 mb-2">
                    {kpi.current} → {kpi.target}
                  </div>
                  <div className="text-xs text-blue-600 mb-2">{kpi.timeline}</div>
                  <Badge 
                    variant={kpi.growth.includes('+') ? 'success' : 'info'} 
                    size="sm"
                  >
                    {kpi.growth}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Implementation Value */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div {...fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-green-600" />
            Valor de la Transformación
          </h3>
        </motion.div>

        <div className="space-y-4">
          {implementationValue.map((value, index) => (
            <motion.div key={value.benefit} {...fadeInUp}>
              <Card variant="default">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{value.benefit}</h4>
                      <p className="text-sm text-blue-700">{value.description}</p>
                    </div>
                    
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <h5 className="font-medium text-red-900 mb-1">Actual</h5>
                      <p className="text-sm text-red-800">{value.currentState}</p>
                    </div>
                    
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <h5 className="font-medium text-green-900 mb-1">Futuro</h5>
                      <p className="text-sm text-green-800">{value.futureState}</p>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <h5 className="font-medium text-blue-900 mb-1">Valor de Negocio</h5>
                      <p className="text-sm text-blue-800">{value.businessValue}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Final ROI Summary */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Resumen Ejecutivo ROI
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">$650K MXN</div>
            <div className="text-sm text-gray-600 mb-1">Inversión Total</div>
            <div className="text-xs text-green-700">6-8 meses (40% faster)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">14M</div>
            <div className="text-sm text-gray-600 mb-1">Break-even</div>
            <div className="text-xs text-blue-700">4 meses más rápido</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">350-600%</div>
            <div className="text-sm text-gray-600 mb-1">ROI 12 meses</div>
            <div className="text-xs text-purple-700">Optimizado con streams</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">$24M MXN</div>
            <div className="text-sm text-gray-600 mb-1">Valor Total 3 años</div>
            <div className="text-xs text-orange-700">+40% vs secuencial</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
