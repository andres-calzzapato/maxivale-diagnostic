"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, Crown, DollarSign, Eye, Shield, Target, TrendingUp, Users, Zap } from 'lucide-react'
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

export const Slide34KPIsByResponsibility: React.FC = () => {
  const { kpisDetailed, okrsSystem } = maxivaleData

  const executiveResponsibilities = [
    {
      role: "CEO",
      name: "Director General",
      totalKPIs: 10,
      categories: ["ESG"],
      primaryFocus: "Sostenibilidad y gobierno corporativo",
      criticalKPIs: [
        "Diversidad Liderazgo >40%",
        "Governance Score >85%", 
        "Impacto Social Positivo",
        "Ethical AI Score >90%"
      ],
      okr: okrsSystem.nivel1.roles.ceo.okr,
      realTimeKPIs: okrsSystem.nivel1.roles.ceo.kpis,
      icon: Crown,
      color: "from-purple-500 to-pink-600",
      urgency: "Estratégico"
    },
    {
      role: "CRCO",
      name: "Chief Risk & Compliance Officer",
      totalKPIs: 28,
      categories: ["Riesgo", "Cumplimiento"],
      primaryFocus: "Supervisión transversal de riesgos y cumplimiento regulatorio",
      criticalKPIs: [
        "IMOR <5%",
        "Cartera Vencida <3%", 
        "VaR <1%",
        "Cumplimiento CNBV 100%",
        "Reportes UIF 100%"
      ],
      okr: okrsSystem.nivel1.roles.crco.okr,
      realTimeKPIs: okrsSystem.nivel1.roles.crco.kpis,
      icon: Shield,
      color: "from-red-500 to-orange-600",
      urgency: "Crítico"
    },
    {
      role: "CTO/CPO",
      name: "Chief Technology & Product Officer",
      totalKPIs: 18,
      categories: ["Tecnología"],
      primaryFocus: "Performance técnico y ciberseguridad AI-First",
      criticalKPIs: [
        "Disponibilidad Sistema >99.9%",
        "AI Model Accuracy >95%",
        "Cybersecurity Score >90%",
        "Tech Debt Ratio <10%",
        "Data Pipeline Reliability >99%"
      ],
      okr: okrsSystem.nivel2.roles.cto.okr,
      realTimeKPIs: okrsSystem.nivel2.roles.cto.kpis,
      icon: Zap,
      color: "from-blue-500 to-purple-600",
      urgency: "Crítico"
    },
    {
      role: "COO",
      name: "Chief Operating Officer",
      totalKPIs: 29,
      categories: ["Operativos", "Cliente"],
      primaryFocus: "Eficiencia operativa y experiencia del cliente",
      criticalKPIs: [
        "SLA Cumplimiento >98%",
        "Tiempo de Procesamiento <24h",
        "Customer Health Score >80%",
        "CSAT >4.5",
        "NPS >50"
      ],
      okr: okrsSystem.nivel2.roles.coo.okr,
      realTimeKPIs: okrsSystem.nivel2.roles.coo.kpis,
      icon: Users,
      color: "from-green-500 to-blue-600",
      urgency: "Alto"
    },
    {
      role: "CFO/CGO",
      name: "Chief Financial & Growth Officer",
      totalKPIs: 27,
      categories: ["Financieros", "Comerciales"],
      primaryFocus: "Rentabilidad y crecimiento sostenible",
      criticalKPIs: [
        "ROE >15%",
        "CAC <$500",
        "LTV/CAC >6:1",
        "Conversión >15%",
        "Margen de Interés Neto >8%"
      ],
      okr: okrsSystem.nivel2.roles.cfo.okr,
      realTimeKPIs: okrsSystem.nivel2.roles.cfo.kpis,
      icon: DollarSign,
      color: "from-orange-500 to-red-600",
      urgency: "Alto"
    }
  ]

  const responsibilityMatrix = [
    { executive: "CRCO", kpis: 28, percentage: 25, description: "Riesgo + Cumplimiento", priority: "Crítico" },
    { executive: "COO", kpis: 29, percentage: 26, description: "Operativos + Cliente", priority: "Alto" },
    { executive: "CFO/CGO", kpis: 27, percentage: 24, description: "Financieros + Comerciales", priority: "Alto" },
    { executive: "CTO/CPO", kpis: 18, percentage: 16, description: "Tecnología", priority: "Crítico" },
    { executive: "CEO", kpis: 10, percentage: 9, description: "ESG", priority: "Estratégico" }
  ]

  const realTimeDashboard = [
    { category: "Riesgo", kpis: 8, status: "Monitoring", color: "text-red-600" },
    { category: "Tecnología", kpis: 12, status: "Active", color: "text-blue-600" },
    { category: "Operativos", kpis: 10, status: "Monitoring", color: "text-green-600" },
    { category: "Financieros", kpis: 8, status: "Tracking", color: "text-orange-600" },
    { category: "Cliente", kpis: 6, status: "Active", color: "text-purple-600" }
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
          KPIs System • Executive Responsibility Matrix
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          KPIs por Responsabilidad Ejecutiva
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Distribución de 112 KPIs entre el comité ejecutivo con alineación 
          a OKRs estratégicos y monitoreo en tiempo real
        </p>
      </motion.div>

      {/* Executive Ownership Alert */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <Target className="h-6 w-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Ownership Ejecutivo Integral</h3>
            <p className="text-blue-800">
              Cada KPI tiene un <strong>owner ejecutivo específico</strong> con responsabilidad directa 
              sobre resultados. <strong>44 KPIs críticos</strong> requieren monitoreo en tiempo real 
              por el comité ejecutivo.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Responsibility Matrix */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-5 gap-6"
      >
        {responsibilityMatrix.map((exec, index) => (
          <motion.div key={exec.executive} variants={fadeInUp}>
            <Card variant="default" className="text-center h-full">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-gray-900 mb-1">{exec.kpis}</div>
                <div className="text-sm font-medium text-gray-700 mb-2">{exec.executive}</div>
                <div className="text-xs text-gray-600 mb-3">{exec.description}</div>
                <Progress value={exec.percentage} variant={exec.priority === "Crítico" ? "danger" : exec.priority === "Alto" ? "warning" : "info"} />
                <Badge variant={exec.priority === "Crítico" ? "destructive" : exec.priority === "Alto" ? "warning" : "info"} size="sm" className="mt-2">
                  {exec.priority}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Executive Detailed Responsibilities */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        {executiveResponsibilities.map((exec, index) => {
          const IconComponent = exec.icon
          
          return (
            <motion.div key={exec.role} variants={fadeInUp}>
              <Card variant="glass" className="overflow-hidden">
                <CardHeader className={`bg-gradient-to-r ${exec.color} text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/20">
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          {exec.totalKPIs} KPIs
                        </Badge>
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          {exec.urgency}
                        </Badge>
                      </div>
                      <CardTitle className="text-2xl font-bold">{exec.role}</CardTitle>
                      <p className="text-white/90 mt-1">{exec.name}</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Primary Focus */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                        Enfoque Primario
                      </h4>
                      <p className="text-sm text-gray-700 mb-3">{exec.primaryFocus}</p>
                      <div className="flex flex-wrap gap-1">
                        {exec.categories.map((category, catIndex) => (
                          <Badge key={catIndex} variant="info" size="sm">
                            {category}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Critical KPIs */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                        KPIs Críticos
                      </h4>
                      <div className="space-y-2">
                        {exec.criticalKPIs.slice(0, 3).map((kpi, kpiIndex) => (
                          <div key={kpiIndex} className="flex items-center gap-2 text-sm text-gray-700">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            {kpi}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* OKR Alignment */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        OKR Estratégico
                      </h4>
                      <p className="text-sm text-gray-700 mb-3">{exec.okr}</p>
                      <div className="space-y-1">
                        {exec.realTimeKPIs.slice(0, 2).map((kpi, kpiIndex) => (
                          <div key={kpiIndex} className="text-xs text-green-700 flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {kpi}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Real-Time Dashboard Overview */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div variants={fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Eye className="h-6 w-6 text-red-600" />
            Dashboard Ejecutivo en Tiempo Real
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {realTimeDashboard.map((dashboard, index) => (
            <motion.div key={dashboard.category} variants={fadeInUp}>
              <Card variant="default" className="text-center">
                <CardContent className="p-4">
                  <div className={`text-2xl font-bold ${dashboard.color} mb-2`}>{dashboard.kpis}</div>
                  <div className="text-sm font-medium text-gray-900 mb-1">{dashboard.category}</div>
                  <div className="text-xs text-gray-600 mb-2">{dashboard.status}</div>
                  <div className={`w-2 h-2 rounded-full ${dashboard.color.replace('text-', 'bg-')} mx-auto animate-pulse`} />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Accountability Framework */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
          <CheckCircle className="h-5 w-5" />
          Framework de Accountability Ejecutivo
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-green-800 mb-2">Monitoreo Continuo</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 44 KPIs críticos tiempo real</li>
              <li>• Dashboards ejecutivos 24/7</li>
              <li>• Alertas automáticas por desviación</li>
              <li>• Reportes ejecutivos semanales</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Responsabilidad Directa</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Owner específico por KPI</li>
              <li>• Escalación automática C-Level</li>
              <li>• Review mensual performance</li>
              <li>• Alineación con OKRs estratégicos</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-800 mb-2">Mejora Continua</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Análisis predictivo tendencias</li>
              <li>• Ajuste dinámico de targets</li>
              <li>• Optimización basada en datos</li>
              <li>• Feedback loop automatizado</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
