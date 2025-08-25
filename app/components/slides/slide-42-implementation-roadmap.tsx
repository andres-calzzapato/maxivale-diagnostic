"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Clock, Crown, GitBranch, Rocket, Target, Users, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide42ImplementationRoadmap: React.FC = () => {
  // 5 Fases Paralelas de Implementación - Timeline 4 Meses
  const parallelStreams = [
    {
      stream: "AI First PRD Creation",
      color: "bg-amber-500",
      focus: "Product Requirements Documentation",
      tools: ["Perplexity", "Cursor", "GitHub", "Mermaid", "Plane"],
      duration: "1.5 meses",
      priority: "Crítico"
    },
    {
      stream: "AI-First Development",
      color: "bg-purple-500",
      focus: "Herramientas integradas + Tempo collaboration",
      tools: ["Cursor IDE", "Task Master AI", "MCP", "Tempo", "Plane"],
      duration: "4 meses",
      priority: "Crítico"
    },
    {
      stream: "Analytics & BI Platform",
      color: "bg-blue-500", 
      focus: "Apache Superset",
      tools: ["Superset", "MariaDB", "Redis", "GraphQL", "DragonflyDB"],
      duration: "3 meses",
      priority: "Alto"
    },
    {
      stream: "Risk Management Platform",
      color: "bg-green-500",
      focus: "Ballerine Platform",
      tools: ["Ballerine", "Workflow Engine", "KYC APIs", "Compliance"],
      duration: "3.5 meses",
      priority: "Alto"
    },
    {
      stream: "DevSecOps Infrastructure",
      color: "bg-red-500",
      focus: "Seguridad & CI/CD",
      tools: ["Kubernetes", "Ory Stack", "Pulumi IaC", "GitOps"],
      duration: "4 meses",
      priority: "Crítico"
    }
  ]

  const timeline = [
    { month: "M1", phase: "Kickoff & Setup", color: "bg-red-500", focus: "Foundation & 5 Fases Launch" },
    { month: "M2", phase: "Desarrollo Paralelo", color: "bg-orange-500", focus: "5 Fases concurrentes" },
    { month: "M3", phase: "Integración", color: "bg-blue-500", focus: "Convergencia de fases" },
    { month: "M4", phase: "Optimización & Deploy", color: "bg-green-500", focus: "Production Ready" }
  ]

  const successMetrics = [
    {
      metric: "AI-First PRD Creation",
      current: "Manual documentation",
      target: "AI-assisted PRD with Perplexity/Cursor",
      timeline: "1.5 meses"
    },
    {
      metric: "AI Development Acceleration",
      current: "Manual coding",
      target: "AI-assisted 5x faster with Tempo collaboration",
      timeline: "4 meses"
    },
    {
      metric: "Analytics Time-to-Insight",
      current: "Manual reports",
      target: "Real-time Superset dashboards",
      timeline: "3 meses"
    },
    {
      metric: "Risk Processing",
      current: "24h manual KYC",
      target: "4h automated Ballerine",
      timeline: "3.5 meses"
    },
    {
      metric: "DevSecOps Infrastructure",
      current: "Weekly releases",
      target: "Daily GitOps + Zero Trust Security",
      timeline: "4 meses"
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-full mb-6">
          <Rocket className="h-5 w-5" />
          Roadmap de Implementación
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Implementación en 5 Fases Paralelas - Máximo 4 Meses
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Roadmap optimizado con <span className="font-semibold text-purple-600">desarrollo concurrente</span> en 5 fases: 
          <span className="font-semibold text-amber-600"> AI First PRD Creation</span>,
          <span className="font-semibold text-purple-600"> AI-First Development</span>, 
          <span className="font-semibold text-blue-600"> Analytics & BI Platform</span>, 
          <span className="font-semibold text-green-600"> Risk Management Platform</span> y 
          <span className="font-semibold text-red-600"> DevSecOps Infrastructure</span>. 
          Implementación en máximo <span className="font-semibold text-indigo-600">4 meses</span> con fases ejecutándose en paralelo para maximizar eficiencia.
        </p>
      </motion.div>

      {/* Kickoff Meeting - 1 Hora */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Kickoff Meeting - Reunión de Alineación (1 Hora)</h2>
        </div>
        
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-6 border border-blue-200 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">🎯</div>
            <h3 className="text-xl font-semibold text-blue-900">Objetivo del Kickoff</h3>
          </div>
          <p className="text-blue-800 text-lg">
            Presentar a todo el equipo de Maxivale la nueva forma de trabajar basada en 
            <span className="font-semibold"> 5 fases en paralelo</span> con agenda optimizada de 
            <span className="font-semibold"> 1 hora</span> para la transformación AI-First.
          </p>
        </div>
        
        {/* Agenda del Día - 1 Hora */}
        <div className="bg-white rounded-xl p-6 border border-green-200">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200 mb-4">
            <div className="font-medium text-blue-900 flex items-center gap-2 mb-4">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">📋</span>
              Agenda del Kickoff Meeting - 1 Hora Total
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-white p-3 rounded border border-blue-100">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">1</span>
                    <span className="text-sm font-medium text-blue-900">Introducción & Contexto</span>
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">5 min</span>
                </div>
                
                <div className="flex items-center justify-between bg-white p-3 rounded border border-amber-100">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">2</span>
                    <span className="text-sm font-medium text-amber-900">5 Fases Paralelas Overview</span>
                  </div>
                  <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded font-medium">20 min</span>
                </div>
                
                <div className="flex items-center justify-between bg-white p-3 rounded border border-purple-100">
                  <div className="flex items-center gap-2">
                    <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">3</span>
                    <span className="text-sm font-medium text-purple-900">Organigrama & Roles</span>
                  </div>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded font-medium">15 min</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-white p-3 rounded border border-green-100">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">4</span>
                    <span className="text-sm font-medium text-green-900">Stack Tecnológico</span>
                  </div>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-medium">10 min</span>
                </div>
                
                <div className="flex items-center justify-between bg-white p-3 rounded border border-red-100">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">5</span>
                    <span className="text-sm font-medium text-red-900">Timeline & Métricas</span>
                  </div>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded font-medium">5 min</span>
                </div>
                
                <div className="flex items-center justify-between bg-white p-3 rounded border border-gray-100">
                  <div className="flex items-center gap-2">
                    <span className="bg-gray-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">6</span>
                    <span className="text-sm font-medium text-gray-900">Q&A y Siguientes Pasos</span>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded font-medium">5 min</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 text-center">
              <div className="inline-flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                <Clock className="h-4 w-4" />
                <span>Total: 60 minutos</span>
              </div>
            </div>
            
            <div className="mt-3 text-xs text-blue-700 bg-blue-50 p-2 rounded border border-blue-200 text-center">
              <strong>💡 Formato optimizado:</strong> Presentación enfocada en alineación estratégica y inicio inmediato de las 5 fases paralelas
            </div>
          </div>
        </div>
        
        <div className="mt-6 bg-white rounded-xl p-6 border border-green-200">
          <h3 className="font-semibold text-green-700 mb-4 flex items-center gap-2">
            <Target className="h-5 w-5" />
            Resultado Esperado del Kickoff
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="text-lg font-semibold text-green-800 mb-2">✅ 100% Alineación Estratégica</div>
              <div className="text-sm text-green-700">Todo el equipo comprende la visión AI-First y su rol en las 5 fases</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="text-lg font-semibold text-blue-800 mb-2">🚀 Inicio Inmediato</div>
              <div className="text-sm text-blue-700">Equipos listos para comenzar desarrollo paralelo en 4 meses</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Team Kickoff Section */}
      <motion.div 
        className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.15 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-indigo-500 rounded-xl p-3">
            <Users className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Kickoff (Team) - Fase Preparatoria</h2>
        </div>
        
        {/* Estructura de Roles Propuesta - Expandida */}
        <div className="bg-white rounded-xl p-6 border border-indigo-200 mb-6">
          <h3 className="font-semibold text-indigo-700 mb-6 flex items-center gap-2">
            <Crown className="h-6 w-6" />
            Estructura Organizacional Completa Propuesta
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Nivel 1 - Dirección Estratégica */}
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <h4 className="font-medium text-purple-900 mb-3 flex items-center gap-2">
                <Crown className="h-4 w-4" />
                Nivel 1 - Dirección Estratégica
              </h4>
              <ul className="text-sm text-purple-800 space-y-2">
                <li>• <strong>CEO/CFO:</strong> <span className="bg-purple-200 px-2 py-1 rounded font-semibold text-purple-900">Teodoro Salazar</span> (Dirección General y Finanzas)</li>
                <li>• <strong>COS:</strong> <span className="bg-purple-200 px-2 py-1 rounded font-semibold text-purple-900">Ernesto Ramos</span> - Gerente General (Coordinación Estratégica)</li>
                <li>• <strong>CRCO:</strong> <span className="bg-purple-200 px-2 py-1 rounded font-semibold text-purple-900">Heraclio</span> & <span className="bg-purple-200 px-2 py-1 rounded font-semibold text-purple-900">Kimberly</span> (Compliance CNBV/UIF)</li>
              </ul>
            </div>

            {/* Nivel 2 - C-Level Ejecutivo */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-3 flex items-center gap-2">
                <Users className="h-4 w-4" />
                Nivel 2 - C-Level Ejecutivo
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• <strong>CTO/CPO:</strong> <span className="bg-yellow-200 px-2 py-1 rounded font-semibold text-blue-900">Andrés</span> (AI-First Technology) <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded ml-2">Nuevo Apoyo</span></li>
                <li>• <strong>COO:</strong> Sergio Valenzuela (Operaciones AI)</li>
                <li>• <strong>CISO:</strong> <span className="bg-yellow-200 px-2 py-1 rounded font-semibold text-blue-900">Guiber</span> (Security Zero Trust) <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded ml-2">Nuevo Apoyo</span></li>
              </ul>
            </div>
          </div>

          {/* Nivel 3 - Jefaturas Funcionales */}
          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-green-600" />
              Nivel 3 - Jefaturas Funcionales Expandidas
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Tecnología & Producto */}
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h5 className="font-medium text-green-900 mb-2">Tecnología & Producto (CTO/CPO)</h5>
                <ul className="text-sm text-green-800 space-y-2">
                  <li>• <strong>Desarrollo & Arquitectura:</strong> <span className="bg-blue-200 px-2 py-1 rounded font-semibold text-green-900">Antonio Zamudio</span> - <span className="text-blue-700 font-medium">Líder Técnico Principal</span></li>
                  <li>&nbsp;&nbsp;- Tech Lead: <span className="font-semibold">Carlos Rios</span></li>
                  <li>&nbsp;&nbsp;- Engineers: <span className="font-semibold">Carlos Rios</span>, <span className="font-semibold">Alfredo Beltran</span>, <span className="font-semibold">Francisco Armenta</span></li>
                  <li>• <strong>Datos e IA (Core AI Hub):</strong> <span className="bg-purple-200 px-2 py-1 rounded font-semibold text-green-900">Alejandra/Kenia</span></li>
                  <li>&nbsp;&nbsp;- Data Science Lead, ML Engineer, Data Engineer</li>
                  <li>• <strong>Producto & UX</strong></li>
                  <li>&nbsp;&nbsp;- <span className="bg-purple-100 px-2 py-1 rounded font-bold text-purple-800">Producto Manager:</span> <span className="bg-yellow-200 px-2 py-1 rounded font-semibold text-purple-900">Salvador Carrillo</span> <span className="text-purple-700 font-medium">- Estrategia de Producto</span></li>
                  <li>&nbsp;&nbsp;- <span className="bg-blue-100 px-2 py-1 rounded font-bold text-blue-800">Product Analytics Specialist:</span> <span className="bg-yellow-200 px-2 py-1 rounded font-semibold text-blue-900">Uriel</span></li>
                  <li>&nbsp;&nbsp;- <span className="bg-pink-100 px-2 py-1 rounded font-bold text-pink-800">UX/UI Designer:</span> <span className="bg-pink-200 px-2 py-1 rounded font-semibold text-pink-900">Edna</span></li>
                  <li>&nbsp;&nbsp;- <span className="bg-green-100 px-2 py-1 rounded font-bold text-green-800">PMO:</span> <span className="bg-yellow-200 px-2 py-1 rounded font-semibold text-green-900">Miguel Hull</span></li>
                  <li>• <strong>DevSecOps:</strong> <span className="bg-red-200 px-2 py-1 rounded font-semibold text-green-900">Guiber Acosta</span></li>
                  <li>&nbsp;&nbsp;- DevOps Sr., CloudOps, Security Engineer</li>
                </ul>
              </div>

              {/* Operaciones & Riesgo */}
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h5 className="font-medium text-orange-900 mb-2">Operaciones & Riesgo (COO)</h5>
                <ul className="text-sm text-orange-800 space-y-2">
                  <li>• <strong>Originación & Crédito:</strong> <span className="bg-orange-200 px-2 py-1 rounded font-semibold text-orange-900">Cecilia Bringas</span></li>
                  <li>&nbsp;&nbsp;- Analista Crédito Sr/Jr, Fraud Prevention, KYC/AML</li>
                  <li>• <strong>Cobranza Inteligente:</strong> <span className="bg-orange-200 px-2 py-1 rounded font-semibold text-orange-900">Francisco</span></li>
                  <li>&nbsp;&nbsp;- Estratega Cobranza, Automatización AI, Collections Analytics</li>
                  <li>• <strong>Customer Success:</strong> <span className="bg-orange-200 px-2 py-1 rounded font-semibold text-orange-900">Marcela</span></li>
                  <li>&nbsp;&nbsp;- Soporte N2 (<span className="font-semibold">Jorge Plazola</span>), Chatbot AI, Voice of Customer</li>
                </ul>
              </div>

              {/* Finanzas y Crecimiento */}
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h5 className="font-medium text-yellow-900 mb-2">Finanzas & Crecimiento (CEO/CFO)</h5>
                <ul className="text-sm text-yellow-800 space-y-2">
                  <li>• <strong>Finanzas & Administración:</strong> <span className="bg-yellow-200 px-2 py-1 rounded font-semibold text-yellow-900">Carolina</span> (Apoyo Administrativo)</li>
                  <li>&nbsp;&nbsp;- Contador General, Analista Tesorería, Internal Audit</li>
                  <li>• <strong>Recursos Humanos:</strong> <span className="bg-gray-200 px-2 py-1 rounded font-medium text-gray-700">Pendiente</span></li>
                  <li>&nbsp;&nbsp;- RRHH Generalista, People Analytics, Culture & Learning</li>
                  <li>• <strong>Growth Marketing:</strong> <span className="bg-gray-200 px-2 py-1 rounded font-medium text-gray-700">Pendiente</span></li>
                  <li>&nbsp;&nbsp;- Digital Marketing, SEO/Content, Growth Hacker, Partnerships</li>
                </ul>
              </div>

              {/* Jurídica & Compliance */}
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h5 className="font-medium text-red-900 mb-2">Jurídica & Compliance (CRCO)</h5>
                <ul className="text-sm text-red-800 space-y-2">
                  <li>• <strong>RegTech & Compliance:</strong> <span className="bg-red-200 px-2 py-1 rounded font-medium text-red-900">Automation</span></li>
                  <li>&nbsp;&nbsp;- RegTech Specialist, AML/PLD Officer, KYC Operations</li>
                  <li>• <strong>Legal & Data Governance:</strong> <span className="bg-red-200 px-2 py-1 rounded font-medium text-red-900">DPO</span></li>
                  <li>&nbsp;&nbsp;- Abogado Interno, Data Protection Officer, Legal Operations</li>
                  <li>• <strong>Risk Management:</strong> Credit & Operational</li>
                  <li>&nbsp;&nbsp;- Credit Risk Manager, Operational Risk, Model Risk Validator</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Nivel 4 - Soporte Expandido */}
          <div className="mt-6">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h5 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Nivel 4 - Soporte Expandido
              </h5>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Soporte Técnico & Operaciones (<span className="bg-gray-200 px-2 py-1 rounded font-semibold text-gray-900">Marcela</span>)</li>
                <li>• IT Helpdesk con IA diagnóstica</li>
                <li>• BackOffice Operations (RPA + IA)</li>
                <li>• Servicios Externos Estratégicos</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Nuevos Integrantes Destacados */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 border border-green-200 mb-6">
          <h3 className="font-semibold text-green-700 mb-4 flex items-center gap-2">
            <Users className="h-6 w-6" />
            Nuevos Integrantes Clave - Apoyo al Equipo
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
            {/* Andrés - CTO/CPO */}
            <div className="bg-white p-4 rounded-lg border border-green-200 text-center">
              <div className="bg-blue-500 text-white rounded-full w-16 h-16 flex items-center justify-center text-lg font-bold mx-auto mb-3">
                A
              </div>
              <div className="bg-yellow-200 px-3 py-2 rounded-lg mb-2">
                <div className="font-bold text-blue-900 text-lg">Andrés</div>
              </div>
              <div className="text-sm font-medium text-blue-700 mb-2">CTO/CPO</div>
              <div className="text-xs text-gray-600">AI-First Technology</div>
              <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mt-2 font-medium">
                Nuevo Apoyo al Equipo
              </div>
            </div>

            {/* Guiber - CISO & DevSecOps */}
            <div className="bg-white p-4 rounded-lg border border-green-200 text-center">
              <div className="bg-red-500 text-white rounded-full w-16 h-16 flex items-center justify-center text-lg font-bold mx-auto mb-3">
                G
              </div>
              <div className="bg-yellow-200 px-3 py-2 rounded-lg mb-2">
                <div className="font-bold text-red-900 text-lg">Guiber</div>
              </div>
              <div className="text-sm font-medium text-red-700 mb-2">CISO & DevSecOps</div>
              <div className="text-xs text-gray-600">Security Zero Trust & CI/CD</div>
              <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mt-2 font-medium">
                Nuevo Apoyo al Equipo
              </div>
            </div>

            {/* Edna - UX/UI Designer */}
            <div className="bg-white p-4 rounded-lg border border-green-200 text-center">
              <div className="bg-pink-500 text-white rounded-full w-16 h-16 flex items-center justify-center text-lg font-bold mx-auto mb-3">
                E
              </div>
              <div className="bg-yellow-200 px-3 py-2 rounded-lg mb-2">
                <div className="font-bold text-pink-900 text-lg">Edna</div>
              </div>
              <div className="text-sm font-medium text-pink-700 mb-2">UX/UI Designer</div>
              <div className="text-xs text-gray-600">Diseño & Experiencia</div>
              <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mt-2 font-medium">
                Nuevo Apoyo al Equipo
              </div>
            </div>

            {/* Uriel - Product Analytics Specialist */}
            <div className="bg-white p-4 rounded-lg border border-green-200 text-center">
              <div className="bg-cyan-500 text-white rounded-full w-16 h-16 flex items-center justify-center text-lg font-bold mx-auto mb-3">
                U
              </div>
              <div className="bg-yellow-200 px-3 py-2 rounded-lg mb-2">
                <div className="font-bold text-cyan-900 text-lg">Uriel</div>
              </div>
              <div className="text-sm font-medium text-cyan-700 mb-2">Product Analytics</div>
              <div className="text-xs text-gray-600">Analytics & Data Insights</div>
              <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mt-2 font-medium">
                Nuevo Apoyo al Equipo
              </div>
            </div>

            {/* Miguel Hull - PMO */}
            <div className="bg-white p-4 rounded-lg border border-green-200 text-center">
              <div className="bg-emerald-500 text-white rounded-full w-16 h-16 flex items-center justify-center text-lg font-bold mx-auto mb-3">
                M
              </div>
              <div className="bg-yellow-200 px-3 py-2 rounded-lg mb-2">
                <div className="font-bold text-emerald-900 text-lg">Miguel Hull</div>
              </div>
              <div className="text-sm font-medium text-emerald-700 mb-2">PMO</div>
              <div className="text-xs text-gray-600">Project Management</div>
              <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mt-2 font-medium">
                Nuevo Apoyo al Equipo
              </div>
            </div>

            {/* Salvador - Product Manager */}
            <div className="bg-white p-4 rounded-lg border border-purple-200 text-center">
              <div className="bg-purple-500 text-white rounded-full w-16 h-16 flex items-center justify-center text-lg font-bold mx-auto mb-3">
                S
              </div>
              <div className="bg-purple-200 px-3 py-2 rounded-lg mb-2">
                <div className="font-bold text-purple-900 text-lg">Salvador</div>
              </div>
              <div className="text-sm font-medium text-purple-700 mb-2 bg-purple-100 px-2 py-1 rounded">Product Manager</div>
              <div className="text-xs text-gray-600">Estrategia de Producto</div>
              <div className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded mt-2 font-medium">
                Rol Destacado
              </div>
            </div>

            {/* Antonio - Líder Técnico */}
            <div className="bg-white p-4 rounded-lg border border-blue-200 text-center">
              <div className="bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-lg font-bold mx-auto mb-3">
                A
              </div>
              <div className="bg-blue-200 px-3 py-2 rounded-lg mb-2">
                <div className="font-bold text-green-900 text-lg">Antonio</div>
              </div>
              <div className="text-sm font-medium text-blue-700 mb-2 bg-blue-100 px-2 py-1 rounded">Líder Técnico Principal</div>
              <div className="text-xs text-gray-600">Desarrollo & Arquitectura</div>
              <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mt-2 font-medium">
                Rol Destacado
              </div>
            </div>
          </div>
        </div>

        {/* Plan de Capacitación AI-First - 5 Fases Especializadas */}
        <div className="bg-white rounded-xl p-6 border border-indigo-200 mb-6">
          <h3 className="font-semibold text-indigo-700 mb-4 flex items-center gap-2">
            <Target className="h-5 w-5" />
            Plan de Capacitación AI-First - 5 Fases Especializadas
          </h3>
          <div className="mb-4 text-sm text-indigo-600 bg-indigo-50 p-3 rounded-lg border border-indigo-200 text-center">
            🔄 <strong>Desarrollo en Paralelo:</strong> 5 fases especializadas ejecutándose simultáneamente con equipos dedicados
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* AI First PRD Creation */}
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <h4 className="font-medium text-amber-900 mb-3 flex items-center gap-2">
                ⚡ AI First PRD Creation
                <span className="text-xs bg-amber-200 text-amber-800 px-2 py-1 rounded">1.5M</span>
              </h4>
              <ul className="text-sm text-amber-800 space-y-1 mb-3">
                <li>• <strong>Perplexity:</strong> Research & market analysis</li>
                <li>• <strong>Cursor IDE:</strong> AI-assisted documentation</li>
                <li>• <strong>GitHub:</strong> Version control & collaboration</li>
                <li>• <strong>Mermaid:</strong> Architecture diagrams</li>
                <li>• <strong>Plane:</strong> Project management</li>
              </ul>
              <div className="text-sm bg-amber-100 p-2 rounded border border-amber-300">
                <strong>Focus:</strong> Product Requirements Documentation AI-assisted
              </div>
            </div>

            {/* AI-First Development */}
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <h4 className="font-medium text-purple-900 mb-3 flex items-center gap-2">
                ⚡ AI-First Development
                <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded">4M</span>
              </h4>
              <ul className="text-sm text-purple-800 space-y-1 mb-3">
                <li>• <strong>Cursor IDE:</strong> AI pair programming</li>
                <li>• <strong>Task Master AI:</strong> Automated task management</li>
                <li>• <strong>MCP Protocol:</strong> AI tool integration</li>
                <li>• <strong>GitHub Copilot:</strong> Code generation</li>
                <li>• <strong>Plane:</strong> Development workflows</li>
              </ul>
              <div className="text-sm bg-purple-100 p-2 rounded border border-purple-300">
                <strong>Focus:</strong> AI-accelerated development 3-5x faster
              </div>
            </div>

            {/* Analytics & BI */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-3 flex items-center gap-2">
                ⚡ Analytics & BI Platform
                <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">3M</span>
              </h4>
              <ul className="text-sm text-blue-800 space-y-1 mb-3">
                <li>• <strong>Apache Superset:</strong> Dashboard creation</li>
                <li>• <strong>MariaDB:</strong> Data warehouse setup</li>
                <li>• <strong>Redis:</strong> Cache optimization</li>
                <li>• <strong>GraphQL:</strong> API federation</li>
                <li>• <strong>DragonflyDB:</strong> Ultra-fast cache</li>
              </ul>
              <div className="text-sm bg-blue-100 p-2 rounded border border-blue-300">
                <strong>Focus:</strong> Real-time analytics & business intelligence
              </div>
            </div>

            {/* Risk Management */}
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-900 mb-3 flex items-center gap-2">
                ⚡ Risk Management Platform
                <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded">3.5M</span>
              </h4>
              <ul className="text-sm text-green-800 space-y-1 mb-3">
                <li>• <strong>Ballerine Platform:</strong> Workflow automation</li>
                <li>• <strong>Workflow Engine:</strong> Business process</li>
                <li>• <strong>KYC APIs:</strong> Identity verification</li>
                <li>• <strong>Compliance:</strong> CNBV/UIF automation</li>
                <li>• <strong>Metamap:</strong> Integration & enhancement</li>
              </ul>
              <div className="text-sm bg-green-100 p-2 rounded border border-green-300">
                <strong>Focus:</strong> 85% automation, 4h onboarding, 95% accuracy
              </div>
            </div>

            {/* DevSecOps */}
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 className="font-medium text-red-900 mb-3 flex items-center gap-2">
                ⚡ DevSecOps Infrastructure
                <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded">4M</span>
              </h4>
              <ul className="text-sm text-red-800 space-y-1 mb-3">
                <li>• <strong>Kubernetes:</strong> Container orchestration</li>
                <li>• <strong>Ory Stack:</strong> Identity & access</li>
                <li>• <strong>Pulumi IaC:</strong> Infrastructure as code</li>
                <li>• <strong>GitOps:</strong> Automated deployments</li>
                <li>• <strong>Zero Trust:</strong> Security architecture</li>
              </ul>
              <div className="text-sm bg-red-100 p-2 rounded border border-red-300">
                <strong>Focus:</strong> Security foundation & automated CI/CD
              </div>
            </div>
          </div>
          
          <div className="mt-4 text-sm text-gray-600 text-center bg-gray-50 p-3 rounded-lg">
            <strong>Optimización temporal:</strong> 5 fases especializadas con equipos dedicados ejecutándose en paralelo para máxima eficiencia
          </div>
        </div>

        {/* Stack Detallado por Categorías */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6 border border-indigo-200 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-indigo-500 rounded-xl p-3">
              <GitBranch className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Stack Detallado por Categorías - {maxivaleData.proposedStack.detailedStack.totalTechnologies} Tecnologías</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(maxivaleData.proposedStack.detailedStack).filter(([key]) => 
              key !== 'totalTechnologies' && key !== 'categories'
            ).map(([categoryKey, category]: [string, any], index) => (
              <motion.div
                key={categoryKey}
                className="bg-white rounded-xl p-6 border"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900 text-lg">
                    {categoryKey.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </h4>
                  <Badge variant="outline" className="text-xs">
                    {category.count} tech
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  {Object.entries(category.technologies || {}).slice(0, 4).map(([techKey, techValue]) => (
                    <div key={techKey} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                      <strong className="text-gray-800">{techKey}:</strong> {String(techValue).slice(0, 60)}{String(techValue).length > 60 ? '...' : ''}
                    </div>
                  ))}
                  {Object.keys(category.technologies || {}).length > 4 && (
                    <div className="text-sm text-gray-500 italic">
                      +{Object.keys(category.technologies || {}).length - 4} más tecnologías
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI-First Workflow */}
        <div className="bg-white rounded-xl p-6 border border-indigo-200 mb-6">
          <h3 className="font-semibold text-indigo-700 mb-6 flex items-center gap-2">
            <Rocket className="h-5 w-5" />
            Forma de Trabajar AI-First
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Punto 1 - PRD AI-Assisted */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-indigo-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">1</div>
                <div className="font-medium text-gray-900">PRD AI-Assisted</div>
              </div>
              <div className="text-sm text-gray-600 mb-2">Business Users + PO colaborativo con herramientas IA</div>
              <div className="flex flex-wrap gap-1">
                {["PRD", "Diagramming", "stateDiagram", "flowchart", "journey"].map((item, idx) => (
                                        <Badge key={idx} variant="outline" className="text-sm bg-amber-50 border-amber-200 text-amber-700">
                        {item}
                      </Badge>
                ))}
              </div>
            </div>

            {/* Punto 2 - Diseño con Tempo / Cursor AI */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-indigo-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">2</div>
                <div className="font-medium text-gray-900">Diseño con Tempo / Cursor AI</div>
              </div>
              <div className="text-sm text-gray-600 mb-2">Diseñadores y developers colaboran en código con AI</div>
              <div className="flex flex-wrap gap-1">
                {["Tempo", "Cursor AI", "React Builder", "AI Design", "Collaboration"].map((item, idx) => (
                  <Badge key={idx} variant="outline" className="text-sm bg-blue-50 border-blue-200 text-blue-700">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            
            {/* Punto 3 - Development AI-Accelerated */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-indigo-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">3</div>
                <div className="font-medium text-gray-900">Development AI-Accelerated</div>
              </div>
              <div className="text-sm text-gray-600 mb-2">Cursor IDE + Task Master AI + MCP integrations</div>
              <div className="flex flex-wrap gap-1">
                {["Cursor IDE", "Task Master AI", "MCP Protocol", "Plane", "GitHub"].map((item, idx) => (
                  <Badge key={idx} variant="outline" className="text-sm bg-purple-50 border-purple-200 text-purple-700">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            
            {/* Punto 4 - Continuous Deployment */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-indigo-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">4</div>
                <div className="font-medium text-gray-900">Continuous Deployment</div>
              </div>
              <div className="text-sm text-gray-600 mb-2">Pipeline completo GitOps + Kubernetes + Monitoreo</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                <div className="bg-blue-50 p-1 rounded border border-blue-200">
                  <div className="font-medium text-blue-700">🔄 CI Pipeline</div>
                </div>
                <div className="bg-green-50 p-1 rounded border border-green-200">
                  <div className="font-medium text-green-700">🚀 Deployment</div>
                </div>
                <div className="bg-purple-50 p-1 rounded border border-purple-200">
                  <div className="font-medium text-purple-700">📦 Infrastructure</div>
                </div>
                <div className="bg-cyan-50 p-1 rounded border border-cyan-200">
                  <div className="font-medium text-cyan-700">📊 Monitoring</div>
                </div>
              </div>
            </div>
          </div>
        </div>


      </motion.div>

      {/* Timeline Overview */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Clock className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Timeline de Transformación</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {timeline.map((phase, index) => (
            <motion.div
              key={phase.month}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <div className="bg-white rounded-xl p-6 text-center border">
                <div className={`w-12 h-12 ${phase.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{phase.month}</h3>
                <div className="text-lg font-bold text-gray-900 mb-2">{phase.phase}</div>
                <div className="text-sm text-gray-600">{phase.focus}</div>
              </div>
              {index < timeline.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
                  <ArrowRight className="h-6 w-6 text-gray-400" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Parallel Phases */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {parallelStreams.map((stream, index) => (
          <motion.div
            key={stream.stream}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.2 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className={`${stream.color} rounded-xl p-3`}>
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{stream.stream}</CardTitle>
                    <div className="flex gap-2">
                      <Badge variant="outline">{stream.duration}</Badge>
                      <Badge variant={stream.priority === "Crítico" ? "destructive" : "secondary"}>{stream.priority}</Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Enfoque:</div>
                    <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded">{stream.focus}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Tecnologías Clave:</div>
                    <div className="flex flex-wrap gap-1">
                      {stream.tools.map((tool, idx) => (
                        <Badge key={idx} variant="outline" className="text-sm">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Desarrollo Status:</div>
                    <div className="bg-orange-50 border border-orange-200 rounded p-2 text-xs text-orange-800">
                      <CheckCircle className="h-3 w-3 text-orange-600 inline mr-1" />
                      En preparación para desarrollo paralelo
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Success Metrics */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Métricas de Éxito por Timeline</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {successMetrics.map((metric, index) => (
            <motion.div
              key={metric.metric}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{metric.metric}</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Actual:</div>
                  <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{metric.current}</div>
                </div>
                
                <div className="flex justify-center">
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 mb-1">Objetivo:</div>
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{metric.target}</div>
                </div>
                
                <div className="pt-2 border-t">
                  <Badge variant="outline" className="text-xs">
                    {metric.timeline}
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>



      {/* Parallel Development Strategy */}
      <motion.div 
        className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-orange-500 rounded-xl p-3">
            <Target className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Estrategia de Desarrollo Paralelo</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-green-700 mb-4">✅ Ventajas del Paralelismo</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Reducción 40% tiempo total implementación</li>
              <li>• Equipos especializados por stream</li>
              <li>• Entrega incremental de valor cada 2 semanas</li>
              <li>• Mitigación de riesgos por diversificación</li>
              <li>• Testing continuo e integración gradual</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border">
            <h3 className="font-semibold text-red-700 mb-4">⚠️ Desafíos de Coordinación</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Sincronización entre 5 fases concurrentes</li>
              <li>• Dependencias cruzadas entre tecnologías</li>
              <li>• Resource management across teams</li>
              <li>• Integration testing complexity</li>
              <li>• Change management for multiple rollouts</li>
            </ul>
          </div>
        </div>

        {/* Stream Dependencies */}
        <div className="mt-6 bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="font-semibold text-blue-700 mb-4">🔗 Dependencias Críticas entre Fases</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-blue-600">DevSecOps → AI-First:</span>
              <span className="text-gray-600 ml-1">Kubernetes y security foundation requeridos</span>
            </div>
            <div>
              <span className="font-medium text-green-600">DevSecOps → Superset:</span>
              <span className="text-gray-600 ml-1">PostgreSQL y Redis deployment</span>
            </div>
            <div>
              <span className="font-medium text-orange-600">AI-First → Ballerine:</span>
              <span className="text-gray-600 ml-1">MCP protocols para workflow integration</span>
            </div>
            <div>
              <span className="font-medium text-purple-600">Superset → Ballerine:</span>
              <span className="text-gray-600 ml-1">Analytics dashboard para compliance reporting</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* AI First PRD Workflow */}
      <motion.div 
        className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1.3 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-amber-500 rounded-xl p-3">
            <Target className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">AI First PRD Creation: Nuevo Workflow</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-amber-200">
            <h3 className="font-semibold text-amber-700 mb-4">👥 Key Business Users</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Identifican necesidades del negocio</li>
              <li>• Definen objetivos y alcance</li>
              <li>• Proporcionan contexto de dominio</li>
              <li>• Validan requisitos funcionales</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-amber-200">
            <h3 className="font-semibold text-amber-700 mb-4">🎯 Product Owner (Apoyo)</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• <strong>Perplexity:</strong> Research de best practices</li>
              <li>• <strong>Cursor:</strong> AI-assisted documentation</li>
              <li>• <strong>GitHub:</strong> Version control & collaboration</li>
              <li>• <strong>Mermaid:</strong> Diagramas arquitectura</li>
              <li>• <strong>Plane:</strong> Project management</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-amber-200">
            <h3 className="font-semibold text-amber-700 mb-4">🔄 Diseño Basado en PRD</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• <strong>Tempo (@https://www.tempo.new/):</strong> Diseñadores y developers colaboran en código</li>
              <li>• <strong>Cursor:</strong> AI-assisted development</li>
              <li>• PRD como input para diseño</li>
              <li>• Iteración continua basada en feedback</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-blue-50 rounded-2xl p-6 border border-blue-200"
        {...fadeInUp}
        transition={{ delay: 1.4 }}
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-2">🚀 Agenda Optimizada 1 Hora: Transformación AI-First en 5 Fases Paralelas</h3>
        <p className="text-blue-700 max-w-4xl mx-auto">
          <span className="font-semibold text-indigo-600">Reunión de alineación de 1 hora</span> con agenda optimizada para presentar al equipo MaxiVale la 
          <span className="font-semibold">estrategia de transformación</span> basada en 
          <span className="font-semibold">5 fases paralelas</span> ejecutándose en <span className="font-semibold">máximo 4 meses</span>. 
          Cobertura completa: <span className="font-semibold text-amber-600">5 Fases Overview</span> (20 min), 
          <span className="font-semibold text-purple-600">Organigrama & Roles</span> (15 min), 
          <span className="font-semibold text-green-600">Stack Tecnológico</span> (10 min), 
          <span className="font-semibold text-red-600">Timeline & Métricas</span> (5 min) y 
          <span className="font-semibold text-gray-600">Q&A</span> (5 min). 
          La agenda incluye <span className="font-semibold text-purple-600">7 C-Level roles</span>, 
          <span className="font-semibold text-green-600">12 jefaturas funcionales</span> y 
          <span className="font-semibold text-orange-600">25+ especialistas</span> con 
          <span className="font-semibold text-green-600">plan de capacitación especializado</span> para 
          <span className="font-semibold">transformación AI-First líder</span> en fintech mexicano.
        </p>
      </motion.div>
    </div>
  )
}
