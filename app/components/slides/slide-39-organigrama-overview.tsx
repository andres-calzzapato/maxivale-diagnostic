"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { Building2, Crown, Shield, Users, Zap } from 'lucide-react'

const priorityColors = {
  'Crítica': 'bg-red-100 text-red-800',
  'Alta': 'bg-orange-100 text-orange-800',
  'Media': 'bg-yellow-100 text-yellow-800'
}

export default function Slide39OrganigramaOverview() {
  // Using centralized organigrama data from maxivaleData
  const { organigrama2025 } = maxivaleData
  
  const organizationalData = {
    levels: [
      {
        level: 'Nivel 1',
        title: organigrama2025.nivel1.title,
        roles: Object.values(organigrama2025.nivel1.roles).map((role: any) => role.name),
        focus: 'Visión AI-First, compliance CNBV/UIF, crecimiento LATAM',
        icon: Crown,
        color: 'bg-purple-50 border-purple-200',
        count: Object.keys(organigrama2025.nivel1.roles).length
      },
      {
        level: 'Nivel 2',
        title: organigrama2025.nivel2.title,
        roles: Object.values(organigrama2025.nivel2.roles).map((role: any) => role.name),
        focus: 'Cloud native, operaciones IA, growth, seguridad zero trust',
        icon: Users,
        color: 'bg-blue-50 border-blue-200',
        count: Object.keys(organigrama2025.nivel2.roles).length
      },
      {
        level: 'Nivel 3',
        title: organigrama2025.nivel3.title,
        roles: Object.values(organigrama2025.nivel3.areas).flatMap((area: any) => 
          area.jefaturas.map((jefatura: any) => jefatura.name)
        ).slice(0, 7), // Show first 7 for display
        focus: 'Implementación técnica, analytics predictivo, customer experience',
        icon: Building2,
        color: 'bg-green-50 border-green-200',
        count: Object.values(organigrama2025.nivel3.areas).reduce(
          (total: number, area: any) => total + area.jefaturas.length, 0
        )
      },
      {
        level: 'Nivel 4',
        title: organigrama2025.nivel4.title,
        roles: organigrama2025.nivel4.areas,
        focus: 'RPA, IA diagnóstica, consultoría especializada fintech',
        icon: Zap,
        color: 'bg-orange-50 border-orange-200',
        count: organigrama2025.nivel4.areas.length
      }
    ],
    keyFeatures: organigrama2025.characteristics.map((char: string) => ({
      title: char.split(' - ')[0],
      description: char.split(' - ')[1] || char,
      icon: char.includes('IA') ? Zap : char.includes('Security') ? Shield : Building2
    })),
    criticalRoles: organigrama2025.contratacionesCriticas.map((role: string) => ({
      role: role,
      area: role.includes('Data') || role.includes('ML') ? 'Core AI Hub' : 
            role.includes('CISO') ? 'Seguridad' :
            role.includes('Product') ? 'Producto' :
            role.includes('UX') ? 'Diseño' : 'General',
      status: 'Pendiente Contratación',
      priority: role.includes('CTO') || role.includes('Data') || role.includes('ML') ? 'Crítica' :
               role.includes('CISO') || role.includes('UX') ? 'Alta' : 'Media'
    }))
  }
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
            <Building2 className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              Organigrama Propuesto MaxiVale 2025+
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto">
            Estructura AI-First optimizada para compliance México LATAM con microservicios cloud native y RegTech avanzado
          </p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">17</div>
                  <div className="text-sm text-slate-600">Total Posiciones</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">4</div>
                  <div className="text-sm text-slate-600">Niveles Organizacionales</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">6</div>
                  <div className="text-sm text-slate-600">Roles Críticos Pendientes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">100%</div>
                  <div className="text-sm text-slate-600">IA Integrada</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Organizational Levels */}
        <motion.div variants={itemVariants}>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Estructura por Niveles Organizacionales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {organizationalData.levels.map((level, index) => {
              const Icon = level.icon
              return (
                <Card key={index} className={`${level.color} border-2`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className="h-8 w-8 text-blue-600" />
                        <div>
                          <CardTitle className="text-lg">{level.level}</CardTitle>
                          <p className="text-sm text-slate-600">{level.title}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-lg px-3 py-1">
                        {level.count}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm text-slate-700 font-medium mb-3">{level.focus}</p>
                      <div className="space-y-2">
                        {level.roles.map((role, roleIndex) => (
                          <div key={roleIndex} className="bg-white p-2 rounded text-xs text-slate-700">
                            {role}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </motion.div>

        {/* Key Features */}
        <motion.div variants={itemVariants}>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Características Diferenciales del Organigrama AI-First</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {organizationalData.keyFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 mb-2">{feature.title}</h3>
                        <p className="text-sm text-slate-600">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </motion.div>

        {/* Critical Hiring Needs */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-red-800">
                <Users className="h-6 w-6" />
                Roles Críticos Pendientes de Contratación
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {organizationalData.criticalRoles.map((role, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="font-bold text-slate-800 text-sm">{role.role}</h4>
                        <Badge 
                          className={`text-xs ${priorityColors[role.priority as keyof typeof priorityColors]}`}
                        >
                          {role.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-600">Área: {role.area}</p>
                      <p className="text-xs text-red-700 font-medium">{role.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Compliance Focus */}
        <motion.div variants={itemVariants}>
          <Card className="border-2 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-green-800">
                <Shield className="h-6 w-6" />
                Compliance Regulatorio México 2025+ Integrado
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2">PLD/FT Automatizado</h4>
                  <p className="text-sm text-green-700">
                    Monitoreo transacciones sospechosas con IA, reportes automáticos UIF/CNBV
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2">KYC Biométrico Digital</h4>
                  <p className="text-sm text-green-700">
                    Verificación contra INE, video KYC, AI liveness detection
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-green-800 mb-2">RegTech Adaptive</h4>
                  <p className="text-sm text-green-700">
                    Actualización automática cambios regulatorios, compliance proactivo
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Navigation */}
        <motion.div variants={itemVariants}>
          <div className="flex justify-between items-center pt-8">
            <div className="text-sm text-slate-500">
              Slide 39 de 45 • Estructura Organizacional
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Siguiente: Estructura C-Level →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
