"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Bot, Code, Database, DollarSign, Shield, Users, Zap } from 'lucide-react'

const functionalTeams = [
  {
    area: 'Tecnología & Producto (CTO/CPO)',
    teams: [
      {
        name: 'Desarrollo & Arquitectura',
        lead: 'Antonio Zamudio',
        roles: [
          { title: 'Líder Técnico (Tech Lead Full-Stack)', person: 'Carlos Rios', status: 'Asignado' },
          { title: 'Arquitecto de Microservicios', person: 'Especialista Fintech', status: 'Pendiente' },
          { title: 'Dev Automation + AI-Assisted Development', person: 'Carlos Rios', status: 'Asignado' },
          { title: 'QA Automation + AI-Assisted Testing', person: 'Pendiente', status: 'Pendiente' },
          { title: 'Ingenieros Backend/Frontend/Mobile', person: 'Alfredo Beltran, Francisco Armenta, Jorge Plazola (Junior)', status: 'Asignado' }
        ],
        icon: Code,
        color: 'bg-blue-50 border-blue-200'
      },
      {
        name: 'Datos e IA (Core AI Hub)',
        lead: 'Pendiente Contratación',
        roles: [
          { title: 'Data Science Lead', person: 'Scoring alternativo, predicciones fraude', status: 'Crítico' },
          { title: 'Machine Learning Engineer / MLOps', person: 'Pendiente', status: 'Crítico' },
          { title: 'Data Engineer', person: 'Pipelines tiempo real', status: 'Crítico' },
          { title: 'BI Analyst + AI dashboards', person: 'Pendiente', status: 'Alto' },
          { title: 'Data Governance Specialist', person: 'Calidad datos, compliance', status: 'Alto' }
        ],
        icon: Bot,
        color: 'bg-purple-50 border-purple-200'
      },
      {
        name: 'Producto & UX',
        lead: 'Salvador Carrillo',
        roles: [
          { title: 'Product Manager', person: 'Salvador Carrillo', status: 'Asignado' },
          { title: 'Diseñador UX/UI', person: 'Edna', status: 'Asignado' },
          { title: 'Product Analytics Specialist', person: 'Customer journey, retention AI', status: 'Pendiente' }
        ],
        icon: Users,
        color: 'bg-green-50 border-green-200'
      },
      {
        name: 'Infraestructura & Seguridad',
        lead: 'Guiber Acosta',
        roles: [
          { title: 'DevOps Sr. + SRE', person: 'Pendiente', status: 'Alto' },
          { title: 'CloudOps', person: 'FinOps + Observabilidad AI', status: 'Pendiente' },
          { title: 'Security Engineer', person: 'Zero Trust implementation', status: 'Crítico' },
          { title: 'Backup & DR Specialist', person: 'Pendiente', status: 'Medio' }
        ],
        icon: Shield,
        color: 'bg-red-50 border-red-200'
      }
    ]
  },
  {
    area: 'Operaciones & Riesgo (COO)',
    teams: [
      {
        name: 'Originación & Crédito Inteligente',
        lead: 'Cecilia Bringas',
        roles: [
          { title: 'Analista de Crédito Sr/Jr', person: 'IA sugiere y prioriza expedientes', status: 'Asignado' },
          { title: 'Fraud Prevention Specialist', person: 'IA transaccional reforzado', status: 'Crítico' },
          { title: 'KYC/AML Specialist', person: 'Verificación biométrica y video KYC', status: 'Alto' }
        ],
        icon: Shield,
        color: 'bg-orange-50 border-orange-200'
      },
      {
        name: 'Cobranza Inteligente',
        lead: 'Francisco',
        roles: [
          { title: 'Estratega de Cobranza', person: 'Define tácticas', status: 'Asignado' },
          { title: 'Automatización de Cobranza', person: 'IA determina canales y horarios', status: 'Pendiente' },
          { title: 'Collections Analytics Specialist', person: 'Optimización AI estrategias', status: 'Pendiente' }
        ],
        icon: DollarSign,
        color: 'bg-yellow-50 border-yellow-200'
      },
      {
        name: 'Customer Success & Atención',
        lead: 'Marcela',
        roles: [
          { title: 'Soporte 2do Nivel', person: 'Jorge Plazola', status: 'Asignado' },
          { title: 'Chatbot N1', person: 'IA conversacional 24/7 multiidioma', status: 'Pendiente' },
          { title: 'CS Specialist N2', person: 'Casos complejos, IA resume historial', status: 'Asignado' },
          { title: 'Customer Journey Analyst', person: 'IA retención (churn prevention)', status: 'Pendiente' }
        ],
        icon: Users,
        color: 'bg-cyan-50 border-cyan-200'
      }
    ]
  },
  {
    area: 'Finanzas y Crecimiento (CEO/CFO)',
    teams: [
      {
        name: 'Finanzas & Administración',
        lead: 'Carolina (Apoyo Administrativo)',
        roles: [
          { title: 'Contador General / FP&A Manager', person: 'Asignado', status: 'Asignado' },
          { title: 'Analista de Tesorería', person: 'Cashflow, pagos automáticos', status: 'Asignado' },
          { title: 'Internal Audit Manager', person: 'Control interno independiente', status: 'Pendiente' }
        ],
        icon: DollarSign,
        color: 'bg-emerald-50 border-emerald-200'
      },
      {
        name: 'Growth Marketing & Alianzas',
        lead: 'Pendiente Contratación',
        roles: [
          { title: 'Digital Marketing Manager', person: 'Paid Media con IA', status: 'Crítico' },
          { title: 'Growth Hacker', person: 'Experimentación IA (A/B tests)', status: 'Alto' },
          { title: 'Partnership Development Manager', person: 'Alianzas B2B/B2C', status: 'Medio' }
        ],
        icon: Zap,
        color: 'bg-pink-50 border-pink-200'
      }
    ]
  },
  {
    area: 'Jurídica & Compliance (CRCO)',
    teams: [
      {
        name: 'RegTech & Compliance Automation',
        lead: 'Heraclio - Kimberly',
        roles: [
          { title: 'RegTech Specialist', person: 'Automatización compliance', status: 'Crítico' },
          { title: 'AML/PLD Officer', person: 'Monitoreo automático IA', status: 'Crítico' },
          { title: 'Regulatory Reporting Analyst', person: 'Reportes automáticos CNBV/UIF', status: 'Alto' }
        ],
        icon: Database,
        color: 'bg-indigo-50 border-indigo-200'
      }
    ]
  }
]

const statusColors = {
  'Asignado': 'bg-green-100 text-green-800',
  'Pendiente': 'bg-yellow-100 text-yellow-800',
  'Crítico': 'bg-red-100 text-red-800',
  'Alto': 'bg-orange-100 text-orange-800',
  'Medio': 'bg-blue-100 text-blue-800'
}

export default function Slide41FunctionalTeams() {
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

  // Calculate stats
  const totalRoles = functionalTeams.reduce((acc, area) => 
    acc + area.teams.reduce((teamAcc, team) => teamAcc + team.roles.length, 0), 0)
  
  const assignedRoles = functionalTeams.reduce((acc, area) => 
    acc + area.teams.reduce((teamAcc, team) => 
      teamAcc + team.roles.filter(role => role.status === 'Asignado').length, 0), 0)
  
  const criticalPending = functionalTeams.reduce((acc, area) => 
    acc + area.teams.reduce((teamAcc, team) => 
      teamAcc + team.roles.filter(role => role.status === 'Crítico').length, 0), 0)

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
            <Users className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              Equipos Funcionales MaxiVale
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto">
            Estructura detallada de jefaturas y especialistas con IA integrada y priorización por impacto crítico
          </p>
        </motion.div>

        {/* Summary Stats */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{totalRoles}</div>
                  <div className="text-sm text-slate-600">Roles Totales</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{assignedRoles}</div>
                  <div className="text-sm text-slate-600">Roles Asignados</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">{criticalPending}</div>
                  <div className="text-sm text-slate-600">Críticos Pendientes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{Math.round((assignedRoles/totalRoles)*100)}%</div>
                  <div className="text-sm text-slate-600">Cobertura Actual</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Functional Areas */}
        <motion.div className="space-y-8" variants={itemVariants}>
          {functionalTeams.map((area, areaIndex) => (
            <div key={areaIndex}>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">{area.area}</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {area.teams.map((team, teamIndex) => {
                  const Icon = team.icon
                  return (
                    <Card key={teamIndex} className={`${team.color} border-2`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className="bg-white p-2 rounded-lg shadow-sm">
                            <Icon className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg text-slate-800">{team.name}</CardTitle>
                            <Badge variant={team.lead === 'Pendiente Contratación' ? 'destructive' : 'secondary'} className="mt-1">
                              Lead: {team.lead}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {team.roles.map((role, roleIndex) => (
                            <div key={roleIndex} className="bg-white p-3 rounded-lg shadow-sm">
                              <div className="space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex-1">
                                    <h4 className="font-medium text-slate-800 text-sm">{role.title}</h4>
                                    <p className="text-xs text-slate-600">{role.person}</p>
                                  </div>
                                  <Badge 
                                    className={`text-xs ${statusColors[role.status as keyof typeof statusColors]}`}
                                  >
                                    {role.status}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </motion.div>

        {/* AI Integration Highlights */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-purple-200 bg-purple-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-purple-800">
                <Bot className="h-6 w-6" />
                Integración IA Transversal en Equipos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-purple-800 mb-2">Core AI Hub (Prioridad Crítica)</h4>
                  <p className="text-sm text-purple-700">
                    Data Science Lead + ML Engineer + Data Engineer para implementar scoring alternativo y detección fraude
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-purple-800 mb-2">AI-Assisted Development</h4>
                  <p className="text-sm text-purple-700">
                    DevOps automation, QA testing inteligente, y desarrollo asistido por IA en todos los equipos
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-purple-800 mb-2">Customer Intelligence AI</h4>
                  <p className="text-sm text-purple-700">
                    Chatbot conversacional, customer journey analytics y retención predictiva con IA
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Critical Hiring Plan */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-red-800">
                <Zap className="h-6 w-6" />
                Plan de Contratación Crítica (0-3 meses)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg border-l-4 border-red-500">
                  <h4 className="font-bold text-red-800 mb-2">Mes 1</h4>
                  <ul className="text-sm text-red-700 space-y-1">
                    <li>• Data Science Lead</li>
                    <li>• RegTech Specialist</li>
                    <li>• Security Engineer</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-500">
                  <h4 className="font-bold text-orange-800 mb-2">Mes 2</h4>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li>• ML Engineer</li>
                    <li>• AML/PLD Officer</li>
                    <li>• Fraud Prevention Specialist</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-yellow-500">
                  <h4 className="font-bold text-yellow-800 mb-2">Mes 3</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Data Engineer</li>
                    <li>• Digital Marketing Manager</li>
                    <li>• DevOps Sr.</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-bold text-blue-800 mb-2">Soporte</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Chief of Staff</li>
                    <li>• Product Manager</li>
                    <li>• Growth Hacker</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Navigation */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-between items-center pt-8">
            <div className="text-sm text-slate-500">
              Slide 41 de 45 • Equipos Funcionales
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Siguiente: Roadmap de Implementación →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
