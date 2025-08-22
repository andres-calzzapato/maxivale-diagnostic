"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { ArrowRight, Brain, CheckCircle, Code, GitBranch, Lightbulb, Search, Sparkles, Target, Users, Zap } from 'lucide-react'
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

export const Slide11AiFirstDevelopment: React.FC = () => {
  const aiTools = [
    {
      title: "AI Cursor",
      icon: Code,
      category: "Development Editor",
      color: "bg-blue-500",
      current: "Editores tradicionales (VSCode)",
      proposed: "Editor con IA integrada",
      capabilities: [
        "Autocompletado inteligente context-aware",
        "Refactoring automático de código",
        "Pair programming con IA",
        "Code review automático",
        "Bug detection en tiempo real"
      ],
      impact: "3-5x aceleración desarrollo"
    },
    {
      title: "Task Master AI",
      icon: Target,
      category: "Project Management",
      color: "bg-green-500",
      current: "Planificación manual en Jira",
      proposed: "Gestión de proyectos con IA",
      capabilities: [
        "Planificación automática de proyectos",
        "Estimación inteligente de tareas",
        "Tracking predictivo de progreso",
        "Resource allocation optimization",
        "Risk detection temprana"
      ],
      impact: "50% reducción tiempo planificación"
    },
    {
      title: "MCP (Model Context Protocol)",
      icon: Search,
      category: "AI Integration",
      color: "bg-purple-500",
      current: "Herramientas desconectadas",
      proposed: "Integración seamless entre herramientas IA",
      capabilities: [
        "Context sharing entre herramientas",
        "Orquestación de workflows desarrollo",
        "State management inteligente",
        "Cross-tool communication",
        "Unified AI experience"
      ],
      impact: "Workflow de desarrollo unificado"
    },
    {
      title: "Plane con MCP",
      icon: Users,
      category: "Project Platform",
      color: "bg-orange-500",
      current: "Project management básico",
      proposed: "Platform open-source con IA",
      capabilities: [
        "Auto-generación de tasks",
        "Integration con AI Cursor",
        "Predictive analytics",
        "Team collaboration AI-enhanced",
        "Automated reporting"
      ],
      impact: "Gestión de equipos AI-powered"
    }
  ]

  const workflowSteps = [
    {
      step: "1",
      title: "Code Generation",
      description: "AI Cursor genera código con context-awareness completo",
      icon: Code,
      color: "bg-blue-500",
      details: "Autocompletado inteligente, pair programming IA"
    },
    {
      step: "2",
      title: "Quality Assurance", 
      description: "Review automático, testing generation, bug detection",
      icon: CheckCircle,
      color: "bg-green-500",
      details: "Code review IA, testing automático"
    },
    {
      step: "3",
      title: "Project Planning",
      description: "Task Master AI planifica y estima automáticamente",
      icon: Target,
      color: "bg-purple-500",
      details: "Estimación inteligente, resource optimization"
    },
    {
      step: "4",
      title: "Context Sharing",
      description: "MCP sincroniza context entre todas las herramientas",
      icon: Search,
      color: "bg-orange-500",
      details: "Workflow unificado, state management"
    },
    {
      step: "5",
      title: "Team Coordination",
      description: "Plane coordina equipos con insights predictivos",
      icon: Users,
      color: "bg-cyan-500",
      details: "Collaboration AI-enhanced, reporting automático"
    }
  ]

  const implementationPhases = [
    {
      phase: "Fase 1: AI Development Setup (Mes 1)",
      items: [
        "Implementación de AI Cursor en todos los desarrolladores",
        "Setup inicial de MCP protocol",
        "Configuración básica de Task Master AI",
        "Training del equipo en herramientas AI",
        "Establecimiento de workflows básicos"
      ],
      deliverables: "AI development environment funcional"
    },
    {
      phase: "Fase 2: Advanced Integration (Mes 2-3)",
      items: [
        "Integración completa MCP entre herramientas",
        "Setup de Plane con MCP integration",
        "Advanced AI features configuration",
        "Custom AI models para MaxiVale",
        "Automated testing con IA"
      ],
      deliverables: "AI-First development pipeline completo"
    },
    {
      phase: "Fase 3: Optimization & Scale (Mes 4-6)",
      items: [
        "Fine-tuning de modelos AI específicos",
        "Advanced analytics y reporting",
        "Team performance optimization",
        "AI-assisted architecture decisions",
        "Continuous improvement workflows"
      ],
      deliverables: "AI development maturity completa"
    }
  ]

  const benefits = [
    {
      metric: "Development Speed",
      current: "Manual coding completo",
      target: "AI-assisted development",
      improvement: "3-5x aceleración",
      description: "Code generation, autocompletado inteligente"
    },
    {
      metric: "Code Quality",
      current: "Review manual ocasional",
      target: "AI review continuo",
      improvement: "70% reducción bugs",
      description: "Static analysis, pattern detection automático"
    },
    {
      metric: "Project Planning",
      current: "Estimación manual inexacta",
      target: "Estimación AI predictiva",
      improvement: "90% accuracy estimaciones",
      description: "Historical data analysis, pattern recognition"
    },
    {
      metric: "Team Productivity",
      current: "Gestión manual de recursos",
      target: "Optimization automática",
      improvement: "40% mejor utilización",
      description: "Resource allocation inteligente, bottleneck detection"
    },
    {
      metric: "Documentation",
      current: "Documentación manual escasa",
      target: "Auto-generated documentation",
      improvement: "100% cobertura docs",
      description: "AI-generated code docs, API documentation"
    },
    {
      metric: "Technical Debt",
      current: "Acumulación sin control",
      target: "Detección y resolución AI",
      improvement: "60% reducción debt",
      description: "Automated refactoring, pattern optimization"
    }
  ]

  const competitiveAdvantage = [
    {
      area: "Time-to-Market",
      advantage: "50% faster feature delivery",
      impact: "Ventaja competitiva en innovación fintech"
    },
    {
      area: "Code Quality",
      advantage: "Consistencia y estándares automáticos",
      impact: "Menos bugs, mayor confiabilidad"
    },
    {
      area: "Team Scaling",
      advantage: "Onboarding acelerado con AI mentoring",
      impact: "Crecimiento de equipo sin pérdida calidad"
    },
    {
      area: "Innovation Capacity",
      advantage: "Más tiempo para innovation vs maintenance",
      impact: "Productos más innovadores y competitivos"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full mb-6">
          <Sparkles className="h-5 w-5" />
          AI-First Development Stack
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Herramientas de Desarrollo con Inteligencia Artificial
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Stack completo de herramientas AI para acelerar el desarrollo: 
          <span className="font-semibold text-purple-600"> AI Cursor</span>, 
          <span className="font-semibold text-green-600"> Task Master AI</span>, 
          <span className="font-semibold text-blue-600"> MCP</span> y 
          <span className="font-semibold text-orange-600"> Plane</span> para 
          <span className="font-semibold text-red-600"> 3-5x aceleración</span> del desarrollo.
        </p>
      </motion.div>

      {/* AI Tools Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {aiTools.map((tool, index) => {
          const IconComponent = tool.icon
          return (
            <motion.div
              key={tool.title}
              variants={fadeInUp}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${tool.color} rounded-xl p-3`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{tool.title}</CardTitle>
                      <Badge variant="outline" className="mt-1">{tool.category}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Current vs Proposed */}
                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Actual:</div>
                        <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{tool.current}</div>
                      </div>
                      
                      <div className="flex justify-center">
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">AI-First:</div>
                        <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{tool.proposed}</div>
                      </div>
                    </div>

                    {/* Capabilities */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Capacidades AI:</div>
                      <ul className="space-y-1">
                        {tool.capabilities.map((capability, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <Zap className="h-3 w-3 text-purple-500 mt-1 flex-shrink-0" />
                            {capability}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Impact */}
                    <div className="pt-2 border-t">
                      <Badge variant="secondary" className="text-xs">
                        {tool.impact}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* AI Development Workflow */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-500 rounded-xl p-3">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Workflow de Desarrollo AI-First</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {workflowSteps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <motion.div
                key={step.step}
                className="text-center"
                variants={fadeInUp}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div className="relative">
                  <div className={`${step.color} rounded-2xl p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-white border-2 border-gray-200 rounded-full w-8 h-8 flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-700">{step.step}</span>
                  </div>
                  {index < workflowSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full">
                      <ArrowRight className="h-6 w-6 text-gray-400 mx-auto" />
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                <div className="text-xs text-purple-600 bg-purple-50 p-1 rounded">
                  {step.details}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Implementation Phases */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <GitBranch className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Roadmap de Implementación AI-First</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {implementationPhases.map((phase, index) => (
            <motion.div
              key={phase.phase}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{phase.phase}</h3>
              <ul className="space-y-2 mb-4">
                {phase.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t">
                <div className="text-sm font-medium text-gray-700 mb-1">Entregable:</div>
                <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded">{phase.deliverables}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Benefits Matrix */}
      <motion.div 
        className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.9 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-yellow-500 rounded-xl p-3">
            <Lightbulb className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Beneficios Medibles del AI-First Development</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.metric}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 1 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-3">{benefit.metric}</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Actual:</div>
                  <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{benefit.current}</div>
                </div>
                
                <div className="flex justify-center">
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 mb-1">Con AI:</div>
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{benefit.target}</div>
                </div>
                
                <div className="pt-2 border-t">
                  <Badge variant="secondary" className="text-xs mb-2">
                    {benefit.improvement}
                  </Badge>
                  <div className="text-xs text-gray-600">{benefit.description}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Competitive Advantage */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1.1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Ventaja Competitiva AI-First</h2>
          <p className="text-gray-600">Posicionamiento como líder fintech en México</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {competitiveAdvantage.map((advantage, index) => (
            <motion.div
              key={advantage.area}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 1.2 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-3">{advantage.area}</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Ventaja:</div>
                  <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded font-medium">{advantage.advantage}</div>
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 mb-1">Impacto en el Negocio:</div>
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded">{advantage.impact}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-purple-50 rounded-2xl p-6 border border-purple-200"
        {...fadeInUp}
        transition={{ delay: 1.4 }}
      >
        <h3 className="text-lg font-semibold text-purple-800 mb-2">🚀 AI-First Development: El Futuro es Ahora</h3>
        <p className="text-purple-700 max-w-4xl mx-auto">
          La implementación del stack AI-First posiciona a MaxiVale como <span className="font-semibold">pionero tecnológico</span> en el 
          sector fintech mexicano. Con <span className="font-semibold">3-5x aceleración en desarrollo</span>, 
          <span className="font-semibold"> 70% reducción de bugs</span> y <span className="font-semibold">50% faster time-to-market</span>, 
          MaxiVale alcanzará <span className="font-semibold">ventaja competitiva sostenible</span> y 
          <span className="font-semibold"> liderazgo en innovación fintech</span>.
        </p>
      </motion.div>
    </div>
  )
}
