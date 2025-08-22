"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { Bot, Brain, Cloud, Database, GitBranch, Lock, Search, Zap } from 'lucide-react'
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

export const Slide08AiReadinessGaps: React.FC = () => {
  const aiReadinessAreas = [
    {
      category: "Infraestructura Cloud-Native",
      icon: Cloud,
      current: 1,
      target: 4,
      status: "critical",
      color: "bg-red-500",
      requirements: [
        "Kubernetes/EKS: No implementado (requerido para AI-First)",
        "Contenedores: Docker básico, sin orquestación",
        "Serverless: No implementado",
        "Observabilidad AI: No implementada"
      ]
    },
    {
      category: "Herramientas AI-First Development",
      icon: Bot,
      current: 1,
      target: 4,
      status: "critical",
      color: "bg-orange-500",
      requirements: [
        "AI Cursor: No implementado",
        "Task Master AI: No implementado", 
        "MCP Integration: No implementado",
        "Plane con MCP: No implementado"
      ]
    },
    {
      category: "Data Pipeline y ML Infrastructure",
      icon: Database,
      current: 1,
      target: 4,
      status: "critical",
      color: "bg-purple-500",
      requirements: [
        "Apache Airflow: No implementado",
        "MLflow: No implementado",
        "Scikit-learn: No implementado", 
        "Jupyter Hub: No implementado"
      ]
    },
    {
      category: "AI/ML Engineering Capabilities",
      icon: Brain,
      current: 1,
      target: 4,
      status: "critical",
      color: "bg-pink-500",
      requirements: [
        "Data Scientists/ML Engineers: No contratados",
        "AI Model Development: Sin capacidad interna",
        "Model Deployment: Sin pipeline MLOps",
        "Model Monitoring: Sin infraestructura"
      ]
    }
  ]

  const aiFirstGaps = [
    {
      area: "Development Tools",
      currentState: "Editores tradicionales (VSCode básico)",
      targetState: "AI Cursor con MCP integration",
      impact: "3-5x aceleración desarrollo",
      urgency: "High",
      timeline: "1-2 meses"
    },
    {
      area: "Project Management", 
      currentState: "Jira tradicional, planificación manual",
      targetState: "Task Master AI + Plane con MCP",
      impact: "Planificación automática, estimación inteligente",
      urgency: "High",
      timeline: "2-3 meses"
    },
    {
      area: "Code Generation",
      currentState: "Desarrollo manual completo",
      targetState: "AI-assisted coding, refactoring automático",
      impact: "50% reducción tiempo desarrollo",
      urgency: "Critical",
      timeline: "1-2 meses"
    },
    {
      area: "Testing Automation",
      currentState: "QA manual, sin testing automatizado",
      targetState: "AI-assisted testing, generación automática",
      impact: "70% reducción errores operativos",
      urgency: "Critical",
      timeline: "1-3 meses"
    },
    {
      area: "Data Analytics",
      currentState: "Sin capacidad de analytics predictivos",
      targetState: "ML models para scoring, fraud detection",
      impact: "Decisiones basadas en datos AI",
      urgency: "High",
      timeline: "3-6 meses"
    },
    {
      area: "Customer Intelligence",
      currentState: "Análisis básico, sin personalización",
      targetState: "Customer 360 con AI predictivo",
      impact: "Mejora retención y cross-selling",
      urgency: "Medium",
      timeline: "6-12 meses"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'Critical': return 'bg-red-500'
      case 'High': return 'bg-orange-500'
      case 'Medium': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full mb-6">
          <Zap className="h-5 w-5" />
          AI-First Readiness Assessment
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Gaps Críticos para Transformación AI-First
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Evaluación completa de la preparación actual para implementar una estrategia 
          <span className="font-semibold text-purple-600"> AI-First</span> y identificación de 
          <span className="font-semibold text-red-600"> brechas críticas</span> en infraestructura, herramientas y capacidades.
        </p>
      </motion.div>

      {/* AI Readiness Status */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 border border-red-200"
        {...fadeInUp}
        transition={{ delay: 0.2 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Estado Actual de AI Readiness</h2>
          <div className="inline-flex items-center gap-2">
            <Badge variant="destructive" className="text-lg px-4 py-2">
              {maxivaleData.executiveSummary.aiReadiness}
            </Badge>
            <span className="text-gray-600">- Requiere transformación tecnológica previa</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-xl p-6 border">
            <div className="text-3xl font-bold text-red-600 mb-2">1/5</div>
            <div className="text-gray-700">Infrastructure Readiness</div>
          </div>
          <div className="bg-white rounded-xl p-6 border">
            <div className="text-3xl font-bold text-red-600 mb-2">0/5</div>
            <div className="text-gray-700">AI Tools & Platform</div>
          </div>
          <div className="bg-white rounded-xl p-6 border">
            <div className="text-3xl font-bold text-red-600 mb-2">0/5</div>
            <div className="text-gray-700">Team AI Capabilities</div>
          </div>
        </div>
      </motion.div>

      {/* AI Readiness Areas */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {aiReadinessAreas.map((area, index) => {
          const IconComponent = area.icon
          return (
            <motion.div
              key={area.category}
              variants={fadeInUp}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`${area.color} rounded-xl p-3`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-lg">{area.category}</CardTitle>
                    </div>
                    <Badge className={getStatusColor(area.status)}>
                      Crítico
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Madurez Actual</span>
                        <span className="text-sm text-gray-600">{area.current}/5 → {area.target}/5</span>
                      </div>
                      <Progress 
                        value={(area.current / 5) * 100} 
                        className="h-3 bg-gray-200"
                      />
                    </div>

                    {/* Requirements */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Componentes Faltantes:</h4>
                      <ul className="space-y-2">
                        {area.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* AI-First Development Gaps */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-500 rounded-xl p-3">
            <GitBranch className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Gaps de AI-First Development</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {aiFirstGaps.map((gap, index) => (
            <motion.div
              key={gap.area}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-gray-900 text-lg">{gap.area}</h3>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getUrgencyColor(gap.urgency)}`}></div>
                  <span className="text-xs font-medium text-gray-600">{gap.urgency}</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-1">Estado Actual:</div>
                  <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{gap.currentState}</div>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-1">Estado Objetivo:</div>
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded">{gap.targetState}</div>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-1">Impacto Esperado:</div>
                  <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded">{gap.impact}</div>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t">
                  <span className="text-sm font-medium text-gray-700">Timeline:</span>
                  <Badge variant="outline">{gap.timeline}</Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Missing AI Infrastructure */}
      <motion.div 
        className="bg-gradient-to-r from-gray-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gray-600 rounded-xl p-3">
            <Search className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Infraestructura AI Faltante</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <Bot className="h-12 w-12 text-purple-500 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">ML/AI Platform</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Apache Airflow</li>
              <li>• MLflow</li>
              <li>• Scikit-learn</li>
              <li>• Jupyter Hub</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <Cloud className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Cloud AI Services</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Kubernetes ML</li>
              <li>• GPU clusters</li>
              <li>• Model registry</li>
              <li>• Auto-scaling</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <Lock className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Data & Security</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Data pipelines</li>
              <li>• Feature stores</li>
              <li>• Model governance</li>
              <li>• AI compliance</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-purple-50 rounded-2xl p-6 border border-purple-200"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <h3 className="text-lg font-semibold text-purple-800 mb-2">🤖 Conclusión: AI-First Readiness</h3>
        <p className="text-purple-700 max-w-4xl mx-auto">
          MaxiVale presenta una <span className="font-semibold">readiness AI-First muy baja</span> que requiere una 
          <span className="font-semibold"> transformación tecnológica completa</span> antes de implementar herramientas AI. 
          Es crítico establecer la <span className="font-semibold">infraestructura cloud-native</span>, 
          <span className="font-semibold"> herramientas de desarrollo AI</span> y 
          <span className="font-semibold"> capacidades ML/Data Science</span> para posicionar a MaxiVale como líder fintech AI-First en México.
        </p>
      </motion.div>
    </div>
  )
}
