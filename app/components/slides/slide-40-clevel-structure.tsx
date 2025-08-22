"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Crown, DollarSign, Shield, Users, Zap } from 'lucide-react'

const cLevelStructure = {
  strategic: {
    title: 'Nivel 1 - Dirección Estratégica',
    roles: [
      {
        position: 'CEO – Director General',
        name: 'Teodoro Salazar',
        responsibilities: [
          'Visión y estrategia global',
          'Stakeholders e inversionistas', 
          'Cultura AI-First',
          'Expansión geográfica LATAM'
        ],
        icon: Crown,
        color: 'bg-purple-50 border-purple-200'
      },
      {
        position: 'Chief of Staff (COS) - Gerente General',
        name: 'Ernesto Ramos',
        responsibilities: [
          'Coordinación estratégica C-Level',
          'Dashboards predictivos AI',
          'Gestión operaciones diarias como brazo derecho del CEO',
          'Visibilidad transversal y seguimiento iniciativas estratégicas',
          'Facilitador comunicación CEO-equipos operativos'
        ],
        icon: Users,
        color: 'bg-blue-50 border-blue-200'
      },
      {
        position: 'Chief Risk & Compliance Officer (CRCO)',
        name: 'Heraclio - Kimberly',
        responsibilities: [
          'Autoridad transversal compliance',
          'RegTech con IA',
          'Cumplimiento CNBV/PLD/FT',
          'Coordinación con DPO'
        ],
        icon: Shield,
        color: 'bg-red-50 border-red-200'
      }
    ]
  },
  executive: {
    title: 'Nivel 2 - Comité Ejecutivo (C-Level)',
    roles: [
      {
        position: 'CTO/CPO – Tecnología, Producto e Innovación',
        name: 'Andrés',
        responsibilities: [
          'Fusión producto + plataforma + IA',
          'Arquitectura microservicios',
          'Seguridad y modelo de datos',
          'Coordinación directa con CISO'
        ],
        icon: Zap,
        color: 'bg-purple-50 border-purple-200',
        reportingLines: ['Jefatura Desarrollo & Arquitectura', 'Jefatura Datos e IA', 'Jefatura Producto & UX', 'Infraestructura & Seguridad']
      },
      {
        position: 'COO – Operaciones & Experiencia del Cliente',
        name: 'Sergio Valenzuela',
        responsibilities: [
          'Orquestador de operaciones',
          'Responsable SLA operativos',
          'Customer 360 con IA predictiva',
          'Créditos y cobranza inteligente'
        ],
        icon: Users,
        color: 'bg-green-50 border-green-200',
        reportingLines: ['Originación & Crédito Inteligente', 'Cobranza Inteligente', 'Customer Success & Atención']
      },
      {
        position: 'CFO/CGO – Finanzas, Growth y Estrategia Comercial',
        name: 'Carolina',
        responsibilities: [
          'Eje financiero + crecimiento',
          'FinOps + monetización eficiente',
          'Supervisión auditoría interna',
          'Ventas, marketing, alianzas'
        ],
        icon: DollarSign,
        color: 'bg-orange-50 border-orange-200',
        reportingLines: ['Finanzas & Administración', 'Recursos Humanos & Cultura', 'Growth Marketing & Alianzas']
      },
      {
        position: 'CISO – Chief Information Security Officer',
        name: 'Guiber',
        responsibilities: [
          'Ciberseguridad Zero Trust',
          'AI monitoring 24/7',
          'Gestión riesgos terceros',
          'Coordinación con CRCO'
        ],
        icon: Shield,
        color: 'bg-red-50 border-red-200',
        reportingLines: ['DevSecOps Team', 'Security Operations', 'Risk Management']
      }
    ]
  }
}

export default function Slide40CLevelStructure() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <motion.div
        className="max-w-7xl mx-auto space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center space-y-4" variants={itemVariants}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Crown className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              Estructura Ejecutiva MaxiVale
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto">
            Liderazgo estratégico y comité ejecutivo optimizado para transformación AI-First y compliance regulatorio
          </p>
        </motion.div>

        {/* Strategic Level */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-purple-200 bg-purple-50 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-800 mb-4">
                {cLevelStructure.strategic.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cLevelStructure.strategic.roles.map((role, index) => {
                  const Icon = role.icon
                  return (
                    <Card key={index} className={`${role.color} border-2`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className="bg-white p-2 rounded-lg shadow-sm">
                            <Icon className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg text-slate-800">{role.position}</CardTitle>
                            <Badge variant="secondary" className="mt-1">
                              {role.name}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {role.responsibilities.map((resp, respIndex) => (
                            <div key={respIndex} className="bg-white p-2 rounded text-xs text-slate-700">
                              • {resp}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Executive Level */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-2xl text-blue-800 mb-4">
                {cLevelStructure.executive.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cLevelStructure.executive.roles.map((role, index) => {
                  const Icon = role.icon
                  return (
                    <Card key={index} className={`${role.color} border-2`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-start gap-3">
                          <div className="bg-white p-2 rounded-lg shadow-sm">
                            <Icon className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-lg text-slate-800 mb-2">{role.position}</CardTitle>
                            <Badge variant="secondary" className="mb-3">
                              {role.name}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-bold text-slate-700 text-sm mb-2">Responsabilidades Clave:</h4>
                            <div className="space-y-1">
                              {role.responsibilities.map((resp, respIndex) => (
                                <div key={respIndex} className="bg-white p-2 rounded text-xs text-slate-700">
                                  • {resp}
                                </div>
                              ))}
                            </div>
                          </div>
                          {role.reportingLines && (
                            <div>
                              <h4 className="font-bold text-slate-700 text-sm mb-2">Áreas de Reporte:</h4>
                              <div className="space-y-1">
                                {role.reportingLines.map((line, lineIndex) => (
                                  <div key={lineIndex} className="bg-white p-2 rounded text-xs text-slate-600 border-l-3 border-blue-400">
                                    {line}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Key Coordination Points */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-800">Puntos de Coordinación Críticos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2">CTO/CPO ↔ CISO</h4>
                  <p className="text-sm text-green-700">
                    Coordinación directa para arquitectura cloud native con seguridad Zero Trust integrada
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2">CRCO ↔ CISO</h4>
                  <p className="text-sm text-green-700">
                    Alineación compliance de seguridad con regulaciones CNBV, UIF y mejores prácticas
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2">COO ↔ CFO/CGO</h4>
                  <p className="text-sm text-green-700">
                    Coordinación operaciones-finanzas para SLA, eficiencia y crecimiento rentable
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Integration Across Leadership */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-orange-200 bg-orange-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-orange-800">
                <Zap className="h-6 w-6" />
                Integración AI-First en Liderazgo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-orange-800 mb-2">CEO + COS</h4>
                  <p className="text-sm text-orange-700">
                    Dashboards ejecutivos AI con 44 KPIs tiempo real y alertas predictivas
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-orange-800 mb-2">CTO/CPO</h4>
                  <p className="text-sm text-orange-700">
                    AI-driven development, ML ops, y stack tecnológico inteligente
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-orange-800 mb-2">COO</h4>
                  <p className="text-sm text-orange-700">
                    Customer 360 AI, automatización operativa y analytics predictivo
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-orange-800 mb-2">CFO/CGO</h4>
                  <p className="text-sm text-orange-700">
                    FinOps AI, forecasting automático y growth intelligence
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Governance Model */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-slate-200 bg-slate-50">
            <CardHeader>
              <CardTitle className="text-slate-800">Modelo de Governance AI-First</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-purple-500">
                    <h4 className="font-bold text-purple-800 mb-2">Decisiones Estratégicas</h4>
                    <p className="text-sm text-slate-600">CEO + C-Level con AI insights y data-driven decisions</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-bold text-blue-800 mb-2">Coordinación Operativa</h4>
                    <p className="text-sm text-slate-600">COS facilita con dashboards AI y métricas tiempo real</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-500">
                    <h4 className="font-bold text-green-800 mb-2">Compliance Integrado</h4>
                    <p className="text-sm text-slate-600">CRCO + CISO aseguran compliance y seguridad transversal</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Navigation */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-between items-center pt-8">
            <div className="text-sm text-slate-500">
              Slide 40 de 45 • Estructura C-Level
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Siguiente: Equipos Funcionales →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
