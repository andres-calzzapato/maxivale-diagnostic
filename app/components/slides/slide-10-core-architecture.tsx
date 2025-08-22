"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Cloud, Cpu, GitBranch, Layers, Package, Settings, Shield, Zap } from 'lucide-react'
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

export const Slide10CoreArchitecture: React.FC = () => {
  const coreComponents = [
    {
      title: "Kubernetes 1.33 + GKE",
      icon: Cpu,
      category: "Orquestación",
      color: "bg-blue-500",
      current: "Docker Swarm básico",
      proposed: "Kubernetes cloud-native",
      benefits: [
        "Auto-scaling horizontal y vertical",
        "High availability con multi-zone",
        "Resource optimization inteligente",
        "Rolling deployments sin downtime",
        "Service mesh con Istio"
      ],
      features: [
        "Cluster autoscaling",
        "Pod autoscaling (HPA/VPA)",
        "Node pools especializados", 
        "GPU nodes para ML workloads"
      ]
    },
    {
      title: "Pulumi Infrastructure as Code",
      icon: Package,
      category: "IaC",
      color: "bg-green-500",
      current: "Configuración manual",
      proposed: "TypeScript IaC programático",
      benefits: [
        "Infrastructure as Code con TypeScript",
        "Testing nativo de infraestructura",
        "Versionado y rollback automático",
        "Cross-cloud compatibility",
        "Policy as Code"
      ],
      features: [
        "Pulumi Testing con Jest/pytest",
        "Módulos reutilizables",
        "State management automático",
        "CI/CD integration nativa"
      ]
    },
    {
      title: "Flux CD + Kustomize",
      icon: GitBranch,
      category: "GitOps",
      color: "bg-purple-500", 
      current: "Deployments manuales",
      proposed: "GitOps declarativo",
      benefits: [
        "GitOps workflow completo",
        "Declarative configuration",
        "Automatic reconciliation",
        "Multi-environment management",
        "Security scanning integrado"
      ],
      features: [
        "Git-based deployments",
        "Helm charts support",
        "Progressive delivery",
        "Policy enforcement"
      ]
    },
    {
      title: "GitHub Actions CI/CD",
      icon: Settings,
      category: "CI/CD",
      color: "bg-orange-500",
      current: "CI/CD básico local",
      proposed: "CI/CD cloud nativo",
      benefits: [
        "Testing automatizado completo",
        "Security scanning continuo",
        "Multi-environment pipelines",
        "Artifact management",
        "Deployment automation"
      ],
      features: [
        "Matrix testing",
        "Dependency scanning",
        "Container scanning",
        "Performance testing"
      ]
    }
  ]

  const architectureFlow = [
    {
      step: "1",
      title: "Code Commit",
      description: "Developers push to GitHub con AI Cursor",
      icon: GitBranch,
      color: "bg-blue-500"
    },
    {
      step: "2", 
      title: "CI Pipeline",
      description: "GitHub Actions ejecuta testing y security scanning",
      icon: Settings,
      color: "bg-green-500"
    },
    {
      step: "3",
      title: "Infrastructure",
      description: "Pulumi provision/update de recursos GCP",
      icon: Package,
      color: "bg-purple-500"
    },
    {
      step: "4",
      title: "Deployment",
      description: "Flux CD deploy automático a Kubernetes",
      icon: Cpu,
      color: "bg-orange-500"
    },
    {
      step: "5",
      title: "Monitoring",
      description: "Prometheus + Grafana monitoring continuo",
      icon: Shield,
      color: "bg-cyan-500"
    }
  ]

  const migrationSteps = [
    {
      phase: "Fase 1: Fundación (Meses 1-2)",
      items: [
        "Setup de cluster Kubernetes 1.33 en GKE",
        "Implementación de Pulumi IaC con TypeScript",
        "Configuración de Flux CD + Kustomize",
        "Setup de GitHub Actions pipelines",
        "Migración de servicios críticos"
      ]
    },
    {
      phase: "Fase 2: Modernización (Meses 3-4)", 
      items: [
        "Migración completa de microservicios",
        "Implementación de service mesh",
        "Setup de monitoring y observabilidad",
        "Testing automatizado completo",
        "Performance optimization"
      ]
    },
    {
      phase: "Fase 3: Optimización (Meses 5-6)",
      items: [
        "Auto-scaling configuration",
        "Multi-region deployment",
        "Disaster recovery setup",
        "Cost optimization",
        "Security hardening"
      ]
    }
  ]

  const benefits = [
    {
      metric: "Deployment Frequency",
      current: "1-2 por semana",
      target: "10+ por día",
      improvement: "500% incremento"
    },
    {
      metric: "Lead Time",
      current: "2-4 semanas",
      target: "2-3 días",
      improvement: "90% reducción"
    },
    {
      metric: "MTTR",
      current: "4-8 horas",
      target: "<30 minutos",
      improvement: "95% reducción"
    },
    {
      metric: "Infrastructure Costs",
      current: "Baseline 100%",
      target: "40-60% baseline",
      improvement: "40-60% ahorro"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full mb-6">
          <Layers className="h-5 w-5" />
          Arquitectura Core y Orquestación
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Infraestructura Cloud-Native Moderna
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Arquitectura basada en <span className="font-semibold text-blue-600">Kubernetes 1.33</span>, 
          <span className="font-semibold text-green-600"> Pulumi IaC</span> y 
          <span className="font-semibold text-purple-600"> GitOps</span> para máxima escalabilidad, 
          confiabilidad y automatización.
        </p>
      </motion.div>

      {/* Core Components */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {coreComponents.map((component, index) => {
          const IconComponent = component.icon
          return (
            <motion.div
              key={component.title}
              variants={fadeInUp}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${component.color} rounded-xl p-3`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{component.title}</CardTitle>
                      <Badge variant="outline" className="mt-1">{component.category}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Current vs Proposed */}
                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Actual:</div>
                        <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{component.current}</div>
                      </div>
                      
                      <div className="flex justify-center">
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Propuesto:</div>
                        <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{component.proposed}</div>
                      </div>
                    </div>

                    {/* Benefits */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Beneficios Clave:</div>
                      <ul className="space-y-1">
                        {component.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Características:</div>
                      <div className="flex flex-wrap gap-1">
                        {component.features.map((feature) => (
                          <Badge key={feature} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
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

      {/* Architecture Flow */}
      <motion.div 
        className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Flujo de Arquitectura DevOps</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {architectureFlow.map((flow, index) => {
            const IconComponent = flow.icon
            return (
              <motion.div
                key={flow.step}
                className="text-center"
                variants={fadeInUp}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div className="relative">
                  <div className={`${flow.color} rounded-2xl p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-white border-2 border-gray-200 rounded-full w-8 h-8 flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-700">{flow.step}</span>
                  </div>
                  {index < architectureFlow.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full">
                      <ArrowRight className="h-6 w-6 text-gray-400 mx-auto" />
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{flow.title}</h3>
                <p className="text-sm text-gray-600">{flow.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Migration Timeline */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <Cloud className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Timeline de Migración</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {migrationSteps.map((phase, index) => (
            <motion.div
              key={phase.phase}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{phase.phase}</h3>
              <ul className="space-y-2">
                {phase.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Benefits Metrics */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.9 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Mejoras de Performance Esperadas</h2>
          <p className="text-gray-600">Métricas clave de DevOps y eficiencia operativa</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.metric}
              className="bg-white rounded-xl p-6 text-center border"
              variants={fadeInUp}
              transition={{ delay: 1 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-3">{benefit.metric}</h3>
              
              <div className="space-y-2 mb-4">
                <div>
                  <div className="text-sm text-gray-600">Actual</div>
                  <div className="text-sm text-red-600 font-medium">{benefit.current}</div>
                </div>
                
                <ArrowRight className="h-4 w-4 text-gray-400 mx-auto" />
                
                <div>
                  <div className="text-sm text-gray-600">Objetivo</div>
                  <div className="text-sm text-green-600 font-medium">{benefit.target}</div>
                </div>
              </div>
              
              <Badge variant="secondary" className="text-xs">
                {benefit.improvement}
              </Badge>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-blue-50 rounded-2xl p-6 border border-blue-200"
        {...fadeInUp}
        transition={{ delay: 1.2 }}
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-2">🏗️ Arquitectura Core: Fundación Sólida</h3>
        <p className="text-blue-700 max-w-4xl mx-auto">
          La arquitectura core propuesta establece una <span className="font-semibold">base tecnológica sólida</span> con 
          <span className="font-semibold"> Kubernetes cloud-native</span>, <span className="font-semibold">Pulumi IaC</span> y 
          <span className="font-semibold"> GitOps automático</span>. Esta infraestructura moderna garantiza 
          <span className="font-semibold"> escalabilidad ilimitada</span>, <span className="font-semibold">alta disponibilidad</span> y 
          <span className="font-semibold"> deployments sin riesgo</span> para soportar el crecimiento exponencial de MaxiVale.
        </p>
      </motion.div>
    </div>
  )
}
