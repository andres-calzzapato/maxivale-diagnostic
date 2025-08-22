"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Bot, Calendar, CheckCircle, Clock, Database, Shield, Target, TrendingUp, Zap } from 'lucide-react'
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

export const Slide43ImplementationRoadmapPhases: React.FC = () => {
  // 5 Streams Paralelos Detallados (incluyendo PRD)
  const parallelStreamPhases = [
    {
      stream: "AI First PRD Creation",
      icon: Target,
      color: "from-amber-500 to-yellow-600",
      priority: "Crítico",
      duration: "2 meses",
      lead: "Key Business Users + Product Owner",
      keyMilestones: [
        "Requirements gathering con Perplexity AI research",
        "AI-assisted documentation con Cursor IDE",
        "Architecture diagrams con Mermaid integration",
        "Project management setup en Plane platform",
        "PRD handoff para Tempo/Cursor design workflow"
      ],
      successCriteria: [
        "100% key requirements documentados",
        "AI-assisted documentation 90% accuracy",
        "Architecture diagrams completamente detallados", 
        "Project workflows establecidos en Plane"
      ],
      technologies: ["Perplexity", "Cursor", "GitHub", "Mermaid", "Plane", "Tempo"],
      deliverables: [
        "Product Requirements Document completo",
        "Architecture diagrams técnicos",
        "Project management workflows",
        "Documentation AI-assisted templates",
        "Handoff package para development"
      ]
    },
    {
      stream: "AI-First Development",
      icon: Bot,
      color: "from-purple-500 to-pink-600",
      priority: "Crítico",
      duration: "6 meses",
      lead: "Equipo AI/ML + External Consultants",
      keyMilestones: [
        "AI Cursor configurado con custom models para MaxiVale",
        "Task Master AI integrado con project workflows",
        "MCP (Model Context Protocol) implementado",
        "Plane project management con AI insights",
        "Development velocity 5x improvement comprobado"
      ],
      successCriteria: [
        "90%+ code generation accuracy",
        "3-5x faster development cycles",
        "100% team adoption AI tools",
        "Zero AI-related security vulnerabilities"
      ],
      technologies: ["AI Cursor", "Task Master AI", "MCP", "Plane", "GitHub Copilot", "Anthropic Claude"],
      deliverables: [
        "AI development environment setup",
        "Custom AI models trained",
        "Developer workflow automation",
        "Code quality AI gates",
        "AI-assisted debugging tools"
      ]
    },
    {
      stream: "Analytics & BI Platform",
      icon: BarChart3,
      color: "from-blue-500 to-cyan-600",
      priority: "Alto",
      duration: "4 meses",
      lead: "Data Team + Business Intelligence",
      keyMilestones: [
        "Apache Superset deployment en Kubernetes",
        "MariaDB data warehouse optimizado",
        "Redis caching layer para real-time analytics",
        "Executive dashboards completamente funcionales",
        "Self-service analytics para todas las áreas"
      ],
      successCriteria: [
        "Sub-second query performance",
        "24/7 real-time data availability",
        "100% dashboard automation",
        "Self-service adoption >80%"
      ],
      technologies: ["Apache Superset", "MariaDB", "Redis", "GraphQL", "Apache Kafka", "dbt"],
      deliverables: [
        "Data warehouse architecture",
        "Real-time ETL pipelines",
        "Executive dashboard suite",
        "Self-service analytics platform",
        "Mobile BI applications"
      ]
    },
    {
      stream: "Risk Management Platform",
      icon: Shield,
      color: "from-green-500 to-emerald-600",
      priority: "Alto",
      duration: "5 meses",
      lead: "Compliance Team + Risk Management",
      keyMilestones: [
        "Ballerine Platform core deployment",
        "Workflow Engine para KYC automation",
        "Metamap integration con Ballerine workflows",
        "Compliance reporting automation 95%+",
        "4h average onboarding tiempo alcanzado"
      ],
      successCriteria: [
        "85% KYC automation rate",
        "4h average customer onboarding",
        "95%+ compliance score CNBV/UIF",
        "90% reduction manual review time"
      ],
      technologies: ["Ballerine", "Workflow Engine", "Metamap", "MariaDB", "DragonflyDB", "Kafka"],
      deliverables: [
        "KYC workflow automation",
        "Risk scoring algorithms", 
        "Compliance dashboard suite",
        "Automated reporting system",
        "Regulatory integration APIs"
      ]
    },
    {
      stream: "DevSecOps Infrastructure",
      icon: Zap,
      color: "from-red-500 to-orange-600",
      priority: "Crítico",
      duration: "8 meses",
      lead: "DevOps Team + Security",
      keyMilestones: [
        "Kubernetes 1.33 production ready en GKE",
        "Ory Stack (Kratos, Hydra, Keto) completamente implementado",
        "Pulumi IaC workflows operativos",
        "GitOps quality gates automatizados",
        "Zero Trust security architecture activa"
      ],
      successCriteria: [
        "99.9% infrastructure uptime",
        "Zero critical security vulnerabilities",
        "Daily deployment capability",
        "100% Infrastructure as Code"
      ],
      technologies: ["Kubernetes", "Ory Stack", "Pulumi IaC", "GitOps", "Prometheus", "Grafana"],
      deliverables: [
        "Production Kubernetes cluster",
        "Zero Trust security implementation",
        "CI/CD pipeline automation",
        "Monitoring and alerting system",
        "Infrastructure as Code templates"
      ]
    }
  ]

  const streamDependencies = [
    {
      milestone: "AI First PRD Foundation",
      stream: "AI First PRD Creation",
      timeline: "Semana 1-8",
      dependencies: [],
      description: "Requirements gathering + AI-assisted documentation con Perplexity/Cursor",
      risk: "Crítico - Foundation para product development workflow",
      blockedBy: [],
      blocks: ["AI-First Development", "Analytics & BI", "Risk Management"]
    },
    {
      milestone: "DevSecOps Foundation",
      stream: "DevSecOps",
      timeline: "Semana 1-8",
      dependencies: [],
      description: "Kubernetes + Ory Stack deployment - base critical para todos los streams",
      risk: "Crítico - Bloquea todos los otros streams",
      blockedBy: [],
      blocks: ["AI-First Development", "Analytics & BI", "Risk Management"]
    },
    {
      milestone: "AI Development Environment", 
      stream: "AI-First Development",
      timeline: "Semana 4-12",
      dependencies: ["DevSecOps Foundation", "AI First PRD Foundation"],
      description: "AI Cursor + Task Master AI + MCP setup con PRDs como input",
      risk: "Alto - Acelera todos los otros desarrollos",
      blockedBy: ["DevSecOps", "AI First PRD Creation"],
      blocks: []
    },
    {
      milestone: "Superset Analytics Platform",
      stream: "Analytics & BI",
      timeline: "Semana 6-14",
      dependencies: ["DevSecOps Foundation", "AI First PRD Foundation"],
      description: "Apache Superset + MariaDB + Redis deployment basado en PRDs",
      risk: "Medio - Necesita infrastructure base y PRD requirements",
      blockedBy: ["DevSecOps", "AI First PRD Creation"],
      blocks: []
    },
    {
      milestone: "Ballerine Risk Platform",
      stream: "Risk Management",
      timeline: "Semana 8-18",
      dependencies: ["DevSecOps Foundation", "AI Development Environment", "AI First PRD Foundation"],
      description: "Ballerine + Workflow Engine con AI integration y PRD specs",
      risk: "Alto - Depende de AI tools y PRD specifications",
      blockedBy: ["DevSecOps", "AI-First Development", "AI First PRD Creation"],
      blocks: []
    }
  ]

  const riskMitigation = [
    {
      risk: "Curva de aprendizaje del equipo",
      probability: "Alta",
      impact: "Medio",
      mitigation: "Capacitación gradual + mentoring externo",
      contingency: "Consultoría especializada 3-6 meses"
    },
    {
      risk: "Complejidad implementación Kubernetes",
      probability: "Alta", 
      impact: "Alto",
      mitigation: "Implementación por fases + rollback plan",
      contingency: "Mantener Docker Swarm en paralelo 2 meses"
    },
    {
      risk: "Migración de datos legacy",
      probability: "Media",
      impact: "Alto", 
      mitigation: "Testing exhaustivo + migración gradual",
      contingency: "Rollback automático si failure rate >5%"
    },
    {
      risk: "Resistance to change del equipo",
      probability: "Media",
      impact: "Medio",
      mitigation: "Change management + training program",
      contingency: "Programa incentivos + coaching individual"
    }
  ]

  const monthlyMilestones = [
    { month: "Mes 1", deliverables: 5, completed: 0, critical: 3 },
    { month: "Mes 2", deliverables: 7, completed: 0, critical: 3 },
    { month: "Mes 3", deliverables: 6, completed: 0, critical: 2 },
    { month: "Mes 4", deliverables: 8, completed: 0, critical: 1 },
    { month: "Mes 5", deliverables: 7, completed: 0, critical: 1 },
    { month: "Mes 6", deliverables: 5, completed: 0, critical: 1 },
    { month: "Mes 7+", deliverables: 4, completed: 0, critical: 0 }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="lg" className="mb-4">
          <Calendar className="mr-2 h-4 w-4" />
          Implementation Roadmap • Detailed Phases
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Desarrollo Paralelo: 5 Streams Especializados con AI-First PRD
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Implementación concurrente con equipos especializados para AI First PRD Creation, AI-First Development, 
          Apache Superset, Ballerine Platform y DevSecOps, maximizando eficiencia y minimizando dependencias críticas
        </p>
      </motion.div>

      {/* Timeline Overview */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <Clock className="h-6 w-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Timeline Paralelo Ejecutivo</h3>
            <p className="text-blue-800">
              <strong>5 streams concurrentes</strong> • <strong>6-8 meses</strong> total • <strong>50+ deliverables especializados</strong> • 
              <strong>40% reducción tiempo</strong> vs desarrollo secuencial • <strong>300-500% ROI</strong> esperado • 
              <strong>AI-First PRD</strong> como foundation stream
            </p>
          </div>
        </div>
      </motion.div>

      {/* Parallel Streams Implementation */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-8"
      >
        {parallelStreamPhases.map((stream, index) => {
          const IconComponent = stream.icon
          
          return (
            <motion.div key={stream.stream} {...fadeInUp}>
              <Card variant="glass" className="overflow-hidden">
                <CardHeader className={`bg-gradient-to-r ${stream.color} text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/20">
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          {stream.duration}
                        </Badge>
                        <Badge variant="outline" size="sm" className="bg-white/20 border-white/30 text-white">
                          {stream.priority}
                        </Badge>
                      </div>
                      <CardTitle className="text-2xl font-bold">{stream.stream}</CardTitle>
                      <p className="text-white/90 text-sm mt-1">Lead: {stream.lead}</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Key Milestones */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Target className="h-5 w-5 text-blue-600" />
                        Milestones Críticos
                      </h4>
                      <div className="space-y-2">
                        {stream.keyMilestones.map((milestone, milestoneIndex) => (
                          <div
                            key={milestoneIndex}
                            className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200"
                          >
                            <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-blue-800">{milestone}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Success Criteria */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        Criterios de Éxito
                      </h4>
                      <div className="space-y-2">
                        {stream.successCriteria.map((criteria, criteriaIndex) => (
                          <div
                            key={criteriaIndex}
                            className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-200"
                          >
                            <Target className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-green-800">{criteria}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Technologies Stack */}
                  <div className="mt-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Stack Tecnológico</h4>
                    <div className="flex flex-wrap gap-2">
                      {stream.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="mt-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Deliverables Clave</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {stream.deliverables.map((deliverable, deliverableIndex) => (
                        <div key={deliverableIndex} className="flex items-center gap-2 text-sm text-gray-700">
                          <ArrowRight className="h-3 w-3 text-gray-500" />
                          {deliverable}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mt-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progreso Stream</span>
                      <span>0% Completado</span>
                    </div>
                    <Progress value={0} variant={stream.priority === "Crítico" ? "danger" : stream.priority === "Alto" ? "warning" : "info"} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Critical Path */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div {...fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Database className="h-6 w-6 text-red-600" />
            Dependencias Críticas entre Streams
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {streamDependencies.map((dependency, index) => (
            <motion.div key={dependency.milestone} {...fadeInUp}>
              <Card variant="default" className={`border-2 ${dependency.risk.includes('Crítico') ? 'border-red-200 bg-red-50' : dependency.risk.includes('Alto') ? 'border-orange-200 bg-orange-50' : 'border-yellow-200 bg-yellow-50'}`}>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-900">{dependency.milestone}</h4>
                      <Badge variant={dependency.risk.includes('Crítico') ? 'destructive' : dependency.risk.includes('Alto') ? 'warning' : 'secondary'} size="sm">
                        {dependency.stream}
                      </Badge>
                    </div>
                    
                    <div className="text-sm text-gray-600">{dependency.timeline}</div>
                    
                    <p className="text-sm text-gray-700">{dependency.description}</p>
                    
                    <div className={`p-3 rounded-lg ${dependency.risk.includes('Crítico') ? 'bg-red-100 border border-red-200' : dependency.risk.includes('Alto') ? 'bg-orange-100 border border-orange-200' : 'bg-yellow-100 border border-yellow-200'}`}>
                      <h5 className={`font-medium ${dependency.risk.includes('Crítico') ? 'text-red-900' : dependency.risk.includes('Alto') ? 'text-orange-900' : 'text-yellow-900'} mb-1`}>
                        Riesgo: {dependency.risk}
                      </h5>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-2">
                      {dependency.blockedBy.length > 0 && (
                        <div>
                          <h5 className="font-medium text-red-700 mb-1">Bloqueado por:</h5>
                          <div className="text-sm text-red-600">
                            {dependency.blockedBy.join(", ")}
                          </div>
                        </div>
                      )}
                      
                      {dependency.blocks.length > 0 && (
                        <div>
                          <h5 className="font-medium text-blue-700 mb-1">Bloquea a:</h5>
                          <div className="text-sm text-blue-600">
                            {dependency.blocks.join(", ")}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Monthly Progress Tracking */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        <motion.div {...fadeInUp}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600" />
            Tracking Mensual de Progreso
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {monthlyMilestones.map((month, index) => (
            <motion.div key={month.month} {...fadeInUp}>
              <Card variant="default" className="text-center">
                <CardContent className="p-4">
                  <div className="text-lg font-bold text-gray-900 mb-1">{month.month}</div>
                  <div className="text-sm text-gray-600 mb-2">{month.deliverables} deliverables</div>
                  <div className="text-xs text-red-600 mb-2">{month.critical} críticos</div>
                  <Progress 
                    value={(month.completed / month.deliverables) * 100} 
                    variant={month.critical > 1 ? "danger" : month.critical > 0 ? "warning" : "info"}
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {month.completed}/{month.deliverables}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Risk Mitigation */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6"
      >
        <h3 className="font-semibold text-red-900 mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Plan de Mitigación de Riesgos
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {riskMitigation.map((risk, index) => (
            <div key={risk.risk} className="bg-white/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-red-900">{risk.risk}</h4>
                <div className="flex gap-1">
                  <Badge variant="warning" size="sm">{risk.probability}</Badge>
                  <Badge variant="destructive" size="sm">{risk.impact}</Badge>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-900">Mitigación:</span>
                  <span className="text-gray-700 ml-1">{risk.mitigation}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Contingencia:</span>
                  <span className="text-gray-700 ml-1">{risk.contingency}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
