"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, Building2, Shield, Star, TrendingUp, User, Users, X } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export const Slide06OrganizationalTeam: React.FC = () => {
  const directivos = [
    { name: "Teodoro Salazar", role: "Director", assessment: "stable", level: "N/A" },
    { name: "Ernesto Ramos", role: "Gerencia General", assessment: "stable", level: "N/A" }
  ]

  const gerencias = [
    { name: "Cecilia Bringas", role: "Crédito", assessment: "good", level: "3/5" },
    { name: "Francisco", role: "Cobranza", assessment: "good", level: "4/5" },
    { name: "Sergio Valenzuela", role: "Operación", assessment: "basic", level: "2/5" },
    { name: "Kimberly", role: "PLB/EBR", assessment: "excellent", level: "5/5" },
    { name: "Carolina", role: "Administración/Finanzas", assessment: "good", level: "4/5" },
    { name: "Jorge", role: "Auditoría", assessment: "good", level: "4/5" }
  ]

  const equipoTecnico = [
    { name: "Salvador Carrillo", role: "Gerencia Sistemas (PO/PM)", assessment: "critical", level: "NO PREPARADO", issue: "No preparado para el rol" },
    { name: "Antonio Zamudio", role: "Scrum Master", assessment: "good", level: "Competente" },
    { name: "Carlos Ríos", role: "Senior Developer", assessment: "excellent", level: "React Native, Fullstack" },
    { name: "Alfredo Beltrán", role: "Junior Backoffice", assessment: "basic", level: "Fullstack" },
    { name: "Francisco Armenta", role: "Junior Backend", assessment: "basic", level: "Backend" },
    { name: "Jorge Plazola", role: "Junior Frontend/DevSecOps", assessment: "critical", level: "SIN EXPERIENCIA" },
    { name: "Marcela Cárdenas", role: "Analista/QA", assessment: "good", level: "Ingeniera Industrial" },
    { name: "Ulises Beltrán", role: "Soporte", assessment: "basic", level: "2do nivel, medio tiempo" }
  ]

  const getAssessmentIcon = (assessment: string) => {
    switch (assessment) {
      case 'excellent': return <Star className="h-4 w-4 text-green-600" />
      case 'good': return <TrendingUp className="h-4 w-4 text-blue-600" />
      case 'basic': return <User className="h-4 w-4 text-yellow-600" />
      case 'critical': return <AlertTriangle className="h-4 w-4 text-red-600" />
      case 'stable': return <Shield className="h-4 w-4 text-gray-600" />
      default: return <User className="h-4 w-4 text-gray-400" />
    }
  }

  const getAssessmentColor = (assessment: string) => {
    switch (assessment) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200'
      case 'good': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'basic': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'stable': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getAssessmentLabel = (assessment: string) => {
    switch (assessment) {
      case 'excellent': return 'Excelente'
      case 'good': return 'Bueno'
      case 'basic': return 'Básico'
      case 'critical': return 'Crítico'
      case 'stable': return 'Estable'
      default: return 'N/A'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full mb-6">
          <Users className="h-5 w-5" />
          Estructura Organizacional Actual
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Evaluación del Equipo MaxiVale
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Análisis completo de la estructura organizacional, capacidades del equipo técnico y 
          <span className="font-semibold text-red-600"> roles críticos faltantes</span> para la transformación digital.
        </p>
      </motion.div>

      {/* Directivos y Gerencias Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Directivos */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-gray-600" />
                Dirección Estratégica
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {directivos.map((persona) => (
                  <div key={persona.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{persona.name}</div>
                      <div className="text-sm text-gray-600">{persona.role}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getAssessmentIcon(persona.assessment)}
                      <Badge className={getAssessmentColor(persona.assessment)}>
                        {getAssessmentLabel(persona.assessment)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Gerencias */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Gerencias Funcionales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {gerencias.map((persona) => (
                  <div key={persona.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{persona.name}</div>
                      <div className="text-sm text-gray-600">{persona.role}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getAssessmentIcon(persona.assessment)}
                      <Badge className={getAssessmentColor(persona.assessment)}>
                        {persona.level}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Equipo Técnico */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-purple-600" />
              Equipo Técnico - Evaluación Detallada
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {equipoTecnico.map((persona, index) => (
                <motion.div
                  key={persona.name}
                  className="p-4 border rounded-lg hover:shadow-md transition-all duration-300"
                  variants={fadeInUp}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-medium text-gray-900">{persona.name}</div>
                      <div className="text-sm text-gray-600">{persona.role}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getAssessmentIcon(persona.assessment)}
                      <Badge className={getAssessmentColor(persona.assessment)}>
                        {getAssessmentLabel(persona.assessment)}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-sm text-gray-700 mb-2">
                    <span className="font-medium">Nivel: </span>{persona.level}
                  </div>
                  {persona.issue && (
                    <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
                      <AlertTriangle className="h-4 w-4 inline mr-1" />
                      {persona.issue}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Critical Missing Roles */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <X className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Roles Críticos Faltantes</h2>
          <Badge variant="destructive" className="ml-2">
            {maxivaleData.currentState.missingRoles.length} roles críticos
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {maxivaleData.currentState.missingRoles.map((role, index) => (
            <motion.div
              key={role}
              className="bg-white rounded-xl p-4 border border-red-200 text-center"
              variants={fadeInUp}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <X className="h-8 w-8 text-red-500 mx-auto mb-3" />
              <div className="font-semibold text-gray-900 mb-1">{role}</div>
              <div className="text-sm text-red-600 font-medium">CRÍTICO</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Problem Analysis */}
      <motion.div 
        className="bg-yellow-50 rounded-2xl p-8 border border-yellow-200"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-yellow-500 rounded-xl p-3">
            <AlertTriangle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Problemas Críticos Identificados</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🚨 Salvador Carrillo - Gerente de Sistemas</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <span className="font-medium text-red-600">No preparado</span> para el rol de liderazgo tecnológico</li>
              <li>• No se integra efectivamente con equipo de desarrollo</li>
              <li>• No conoce plataformas a nivel técnico detallado</li>
              <li>• Obsoleto en tecnologías modernas (AI, cloud, microservicios)</li>
              <li>• Reportes en Excel, presentaciones en Word (no técnico)</li>
              <li>• <span className="font-medium text-red-600">Requiere reemplazo inmediato</span></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">⚠️ Otros Problemas del Equipo</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <span className="font-medium">Jorge Plazola (DevSecOps):</span> Sin experiencia en el área</li>
              <li>• <span className="font-medium">Product Owner:</span> Rol no existe, falta dirección clara</li>
              <li>• <span className="font-medium">CTO/CPO:</span> Falta liderazgo técnico estratégico</li>
              <li>• <span className="font-medium">CISO:</span> Sin estrategia de ciberseguridad</li>
              <li>• <span className="font-medium">Data Scientists:</span> Sin capacidad de aprovechar datos</li>
              <li>• <span className="font-medium">UX/UI Designer:</span> Productos no centrados en usuario</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-gray-50 rounded-2xl p-6"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Conclusión: Equipo y Organización</h3>
        <p className="text-gray-600 max-w-4xl mx-auto">
          El equipo técnico actual tiene <span className="font-semibold text-blue-600">potencial y experiencia valiosa</span> 
          (Carlos Ríos, Antonio Zamudio), pero requiere <span className="font-semibold text-red-600">reestructuración crítica</span> en 
          roles de liderazgo y <span className="font-semibold text-orange-600">contratación de {maxivaleData.currentState.missingRoles.length} roles críticos</span> 
          para ejecutar la transformación digital exitosamente.
        </p>
      </motion.div>
    </div>
  )
}
