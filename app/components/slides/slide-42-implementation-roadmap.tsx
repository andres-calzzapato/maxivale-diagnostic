"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Clock, Rocket, Target, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide42ImplementationRoadmap: React.FC = () => {
  // 5 Streams Paralelos de Implementación (incluyendo PRD)
  const parallelStreams = [
    {
      stream: "AI First PRD Creation",
      color: "bg-amber-500",
      focus: "Product Requirements Documentation",
      tools: ["Perplexity", "Cursor", "GitHub", "Mermaid", "Plane"],
      duration: "2 meses",
      priority: "Crítico"
    },
    {
      stream: "AI-First Development",
      color: "bg-purple-500",
      focus: "Herramientas integradas",
      tools: ["AI Cursor", "Task Master AI", "MCP", "Plane"],
      duration: "6 meses",
      priority: "Crítico"
    },
    {
      stream: "Analytics & BI",
      color: "bg-blue-500", 
      focus: "Apache Superset",
      tools: ["Superset", "MariaDB", "Redis", "GraphQL"],
      duration: "4 meses",
      priority: "Alto"
    },
    {
      stream: "Risk Management",
      color: "bg-green-500",
      focus: "Ballerine Platform",
      tools: ["Ballerine", "Workflow Engine", "KYC APIs", "Compliance"],
      duration: "5 meses",
      priority: "Alto"
    },
    {
      stream: "DevSecOps",
      color: "bg-red-500",
      focus: "Seguridad & CI/CD",
      tools: ["Kubernetes", "Ory Stack", "Pulumi IaC", "GitOps"],
      duration: "8 meses",
      priority: "Crítico"
    }
  ]

  const timeline = [
    { month: "M1-2", phase: "Fundación & Setup", color: "bg-red-500", focus: "Infrastructure & Security" },
    { month: "M3-4", phase: "Desarrollo Paralelo", color: "bg-orange-500", focus: "5 Streams concurrentes" },
    { month: "M5-6", phase: "Integración", color: "bg-blue-500", focus: "Convergencia de streams" },
    { month: "M7-8", phase: "Optimización", color: "bg-green-500", focus: "Performance & Scale" }
  ]

  const successMetrics = [
    {
      metric: "AI-First PRD Creation",
      current: "Manual documentation",
      target: "AI-assisted PRD with Perplexity/Cursor",
      timeline: "2 meses"
    },
    {
      metric: "AI Development Acceleration",
      current: "Manual coding",
      target: "AI-assisted 5x faster",
      timeline: "6 meses"
    },
    {
      metric: "Analytics Time-to-Insight",
      current: "Manual reports",
      target: "Real-time Superset dashboards",
      timeline: "4 meses"
    },
    {
      metric: "Risk Processing",
      current: "24h manual KYC",
      target: "4h automated Ballerine",
      timeline: "5 meses"
    },
    {
      metric: "Deployment Frequency",
      current: "Weekly releases",
      target: "Daily GitOps deployments",
      timeline: "3 meses"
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
          Implementación en 5 Streams Paralelos con AI-First PRD
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Roadmap optimizado con <span className="font-semibold text-purple-600">desarrollo concurrente</span> en 5 líneas de trabajo: 
          <span className="font-semibold text-amber-600"> AI First PRD Creation</span>,
          <span className="font-semibold text-purple-600"> AI-First Tools</span>, 
          <span className="font-semibold text-blue-600"> Apache Superset</span>, 
          <span className="font-semibold text-green-600"> Ballerine Platform</span> y 
          <span className="font-semibold text-red-600"> DevSecOps</span> para maximizar eficiencia y reducir time-to-market.
        </p>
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

      {/* Parallel Streams */}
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
                        <Badge key={idx} variant="outline" className="text-xs">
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

      {/* Investment & ROI */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Inversión y ROI Esperado</h2>
          <p className="text-gray-600">Retorno excepcional en 8 meses</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-purple-600 mb-2">{maxivaleData.investment.totalRange}</div>
            <div className="text-gray-700 font-medium">Inversión Total</div>
            <div className="text-sm text-gray-600 mt-1">8 meses</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">{maxivaleData.investment.expectedROI}</div>
            <div className="text-gray-700 font-medium">ROI Esperado</div>
            <div className="text-sm text-gray-600 mt-1">12 meses</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
            <div className="text-gray-700 font-medium">Mayoristas Target</div>
            <div className="text-sm text-gray-600 mt-1">vs 2,156 actual</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">3-5x</div>
            <div className="text-gray-700 font-medium">Aceleración Dev</div>
            <div className="text-sm text-gray-600 mt-1">Con AI-First tools</div>
          </div>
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
              <li>• Sincronización entre 4 streams concurrentes</li>
              <li>• Dependencias cruzadas entre tecnologías</li>
              <li>• Resource management across teams</li>
              <li>• Integration testing complexity</li>
              <li>• Change management for multiple rollouts</li>
            </ul>
          </div>
        </div>

        {/* Stream Dependencies */}
        <div className="mt-6 bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="font-semibold text-blue-700 mb-4">🔗 Dependencias Críticas entre Streams</h3>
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
              <li>• <strong>Tempo:</strong> Time tracking & planning</li>
              <li>• <strong>Cursor:</strong> AI-assisted development</li>
              <li>• PRD como input para diseño</li>
              <li>• Iteración continua basada en feedback</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 bg-amber-100 rounded-xl p-6 border border-amber-200">
          <h3 className="font-semibold text-amber-700 mb-4">🚀 Proceso AI-First PRD (2 meses)</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-medium text-amber-600">Semana 1-2:</span>
              <span className="text-gray-600 ml-1">Requirements gathering con Perplexity research</span>
            </div>
            <div>
              <span className="font-medium text-amber-600">Semana 3-4:</span>
              <span className="text-gray-600 ml-1">AI-assisted documentation con Cursor</span>
            </div>
            <div>
              <span className="font-medium text-amber-600">Semana 5-6:</span>
              <span className="text-gray-600 ml-1">Architecture diagrams con Mermaid</span>
            </div>
            <div>
              <span className="font-medium text-amber-600">Semana 7-8:</span>
              <span className="text-gray-600 ml-1">Project setup en Plane + handoff</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-blue-50 rounded-2xl p-6 border border-blue-200"
        {...fadeInUp}
        transition={{ delay: 1.4 }}
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-2">🚀 Roadmap Paralelo: Máxima Eficiencia y Velocidad con AI-First PRD</h3>
        <p className="text-blue-700 max-w-4xl mx-auto">
          El roadmap de <span className="font-semibold">5 streams paralelos</span> en <span className="font-semibold">6-8 meses</span> maximiza eficiencia 
          con desarrollo <span className="font-semibold"> concurrente especializado</span>: 
          <span className="font-semibold text-amber-600"> AI First PRD Creation</span> (2M),
          <span className="font-semibold text-purple-600"> AI-First Tools</span> (6M), 
          <span className="font-semibold text-blue-600"> Apache Superset</span> (4M), 
          <span className="font-semibold text-green-600"> Ballerine Platform</span> (5M) y 
          <span className="font-semibold text-red-600"> DevSecOps</span> (8M). 
          El nuevo stream <span className="font-semibold text-amber-600">PRD permitirá a Key Business Users crear documentación</span> con 
          <span className="font-semibold">Perplexity/Cursor/GitHub/Mermaid/Plane</span> para posteriormente usar 
          <span className="font-semibold">Tempo/Cursor en diseño basado en PRD</span>. 
          Esta estrategia reduce <span className="font-semibold">40% el tiempo de implementación</span>, 
          habilita <span className="font-semibold"> entrega incremental de valor</span> y 
          asegura <span className="font-semibold"> transformación AI-First líder</span> en fintech mexicano.
        </p>
      </motion.div>
    </div>
  )
}
