"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { GlossaryTooltip } from '@/components/ui/glossary-tooltip'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Cloud, Cpu, Database, GitBranch, Lock, Monitor, Rocket, Zap } from 'lucide-react'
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

export const Slide09ProposedStackOverview: React.FC = () => {
  const proposedCategories = [
    {
      title: "Orquestación & Core",
      icon: Cpu,
      current: "Docker Swarm",
      proposed: "Kubernetes 1.33 + GKE",
      color: "bg-blue-500",
      benefits: ["Auto-scaling", "High availability", "Resource optimization", "Multi-cloud ready"]
    },
    {
      title: "Frontend & Apps",
      icon: Monitor,
      current: "NextJS + Kotlin Apps",
      proposed: "Next.js 15 + React Native + Expo",
      color: "bg-green-500",
      benefits: ["Server Components", "Type safety", "Hot reload", "Cross-platform"]
    },
    {
      title: "Backend & APIs",
      icon: GitBranch,
      current: "Loopback 3 + Express",
      proposed: "Bun + TypeScript + GraphQL",
      color: "bg-purple-500",
      benefits: ["Ultra-fast APIs", "Type safety", "Federation", "Real-time"]
    },
    {
      title: "Datos & Storage",
      icon: Database,
      current: "MySQL 5.6 + MongoDB 4",
      proposed: "MariaDB + DragonflyDB + Supabase",
      color: "bg-orange-500",
      benefits: ["25x faster cache", "ACID compliance", "Real-time APIs", "Row-level security"]
    },
    {
      title: "Seguridad & Identity",
      icon: Lock,
      current: "JWT + RBAC parcial",
      proposed: "Ory Stack + Cerbos + Zero Trust",
      color: "bg-red-500",
      benefits: ["Zero Trust", "OAuth2/OIDC", "ABAC policies", "Compliance ready"]
    },
    {
      title: "Infraestructura",
      icon: Cloud,
      current: "AWS parcial + Manual",
      proposed: "GCP + Pulumi IaC + GitOps",
      color: "bg-cyan-500",
      benefits: ["Infrastructure as Code", "TypeScript IaC", "Automated deployments", "Cost optimization"]
    },
    {
      title: "Risk Management",
      icon: Lock,
      current: "Metamap KYC + Procesos manuales",
      proposed: "Ballerine Platform + Metamap integrado + Workflow Engine",
      color: "bg-pink-500",
      benefits: ["85% automation", "4h onboarding", "95% accuracy", "100% compliance"]
    }
  ]

  const keyFeatures = [
    {
      title: "100% Cloud-Native",
      description: (
        <>
          Arquitectura moderna escalable con <GlossaryTooltip term="Kubernetes">Kubernetes</GlossaryTooltip> y <GlossaryTooltip term="Microservicios">microservicios</GlossaryTooltip>
        </>
      ),
      icon: Cloud
    },
    {
      title: "AI-First Development", 
      description: (
        <>
          Herramientas integradas: <GlossaryTooltip term="AI Cursor">AI Cursor</GlossaryTooltip>, <GlossaryTooltip term="Task Master AI">Task Master AI</GlossaryTooltip>, <GlossaryTooltip term="MCP">MCP</GlossaryTooltip>, Plane
        </>
      ),
      icon: Zap
    },
    {
      title: "Open Source Priority",
      description: "Stack basado en tecnologías open source para reducir vendor lock-in",
      icon: CheckCircle
    },
    {
      title: "Compliance-Ready",
      description: (
        <>
          Diseñado para cumplir regulaciones <GlossaryTooltip term="CNBV">CNBV</GlossaryTooltip>, <GlossaryTooltip term="UIF">UIF</GlossaryTooltip> y estándares fintech
        </>
      ),
      icon: Lock
    }
  ]

  const benefitsComparison = [
    {
      metric: "Escalabilidad",
      current: "2,156 mayoristas",
      proposed: "50,000+ mayoristas",
      improvement: "23x growth capacity"
    },
    {
      metric: "API Performance",
      current: "200-500ms",
      proposed: "<50ms",
      improvement: "10x faster response"
    },
    {
      metric: "Development Speed",
      current: "Manual coding",
      proposed: "AI-assisted development",
      improvement: "3-5x acceleration"
    },
    {
      metric: "Infrastructure Costs",
      current: "100% baseline",
      proposed: "40-60% reduction",
      improvement: "Significant savings"
    },
    {
      metric: "Time-to-Market",
      current: "6-8 semanas",
      proposed: "2-3 semanas",
      improvement: "50% faster delivery"
    },
    {
      metric: "Compliance",
      current: "Manual processes",
      proposed: "Automated RegTech",
      improvement: "90% risk reduction"
    },
    {
      metric: "Risk Decisions",
      current: "100% manual review",
      proposed: "85% automated with Ballerine",
      improvement: "80% reduction onboarding time"
    },
    {
      metric: "KYC Processing",
      current: "24h average",
      proposed: "4h with workflows",
      improvement: "80% time reduction"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full mb-6">
          <Rocket className="h-5 w-5" />
          Stack Tecnológico Propuesto
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Arquitectura AI-First para MaxiVale 2025+
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Stack tecnológico con <span className="font-semibold text-blue-600">{maxivaleData.proposedStack.detailedStack.totalTechnologies} tecnologías integradas</span> en 
          <span className="font-semibold text-green-600"> {maxivaleData.proposedStack.detailedStack.categories} categorías</span>, diseñado para ser 
          <GlossaryTooltip term="Cloud-Native">
            <span className="font-semibold text-purple-600"> 100% cloud-native</span>
          </GlossaryTooltip>, 
          <GlossaryTooltip term="AI-First">
            <span className="font-semibold text-orange-600"> AI-First</span>
          </GlossaryTooltip>, con prioridad 
          <span className="font-semibold text-red-600"> open source</span> y 
          <span className="font-semibold text-blue-600"> compliance-ready</span> para regulaciones financieras mexicanas.
        </p>
      </motion.div>

      {/* Key Features */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {keyFeatures.map((feature, index) => {
          const IconComponent = feature.icon
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.6 }}
            >
              <Card className="h-full text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="bg-gradient-primary rounded-2xl p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <div className="text-sm text-gray-600">{feature.description}</div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Technology Stack Comparison */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {proposedCategories.map((category, index) => {
          const IconComponent = category.icon
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${category.color} rounded-xl p-3`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Current vs Proposed */}
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Actual:</div>
                        <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{category.current}</div>
                      </div>
                      
                      <div className="flex justify-center">
                        <ArrowRight className="h-5 w-5 text-gray-400" />
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Propuesto:</div>
                        <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{category.proposed}</div>
                      </div>
                    </div>

                    {/* Benefits */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Beneficios:</div>
                      <div className="flex flex-wrap gap-1">
                        {category.benefits.map((benefit) => (
                          <Badge key={benefit} variant="outline" className="text-xs">
                            {benefit}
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

      {/* Benefits Comparison Table */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Beneficios Clave vs Estado Actual</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefitsComparison.map((benefit, index) => (
            <motion.div
              key={benefit.metric}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{benefit.metric}</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Actual:</div>
                  <div className="text-sm text-red-600 font-medium">{benefit.current}</div>
                </div>
                
                <div className="flex justify-center">
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 mb-1">Propuesto:</div>
                  <div className="text-sm text-green-600 font-medium">{benefit.proposed}</div>
                </div>
                
                <div className="pt-2 border-t">
                  <Badge variant="secondary" className="text-xs">
                    {benefit.improvement}
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Detailed Stack Categories */}
      <motion.div 
        className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gray-500 rounded-xl p-3">
            <GitBranch className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Stack Detallado por Categorías</h2>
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
                <h3 className="font-semibold text-gray-900 text-sm">
                  {categoryKey.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </h3>
                <Badge variant="outline" className="text-xs">
                  {category.count} tech
                </Badge>
              </div>
              
              <div className="space-y-2">
                {Object.entries(category.technologies || {}).slice(0, 3).map(([techKey, techValue]) => (
                  <div key={techKey} className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                    <strong>{techKey}:</strong> {String(techValue).slice(0, 50)}...
                  </div>
                ))}
                {Object.keys(category.technologies || {}).length > 3 && (
                  <div className="text-xs text-gray-500 italic">
                    +{Object.keys(category.technologies || {}).length - 3} más tecnologías
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Investment Summary */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.9 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Inversión y ROI Estimado</h2>
          <p className="text-gray-600">Transformación completa en 8 meses con ROI excepcional</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-purple-600 mb-2">{maxivaleData.investment.totalRange}</div>
            <div className="text-gray-700 font-medium">Inversión Total</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">{maxivaleData.investment.expectedROI}</div>
            <div className="text-gray-700 font-medium">ROI Esperado</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">{maxivaleData.investment.timeline}</div>
            <div className="text-gray-700 font-medium">Timeline</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">40-60%</div>
            <div className="text-gray-700 font-medium">Reducción Costos</div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-green-50 rounded-2xl p-6 border border-green-200"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <h3 className="text-lg font-semibold text-green-800 mb-2">🚀 Stack Tecnológico: Liderazgo Fintech</h3>
        <p className="text-green-700 max-w-4xl mx-auto">
          El stack tecnológico propuesto con <span className="font-semibold">{maxivaleData.proposedStack.detailedStack.totalTechnologies} tecnologías</span> en 
          <span className="font-semibold"> {maxivaleData.proposedStack.detailedStack.categories} categorías</span> posiciona a MaxiVale como 
          <span className="font-semibold"> líder fintech AI-First</span> en México, 
          con <span className="font-semibold">arquitectura cloud-native escalable</span>, 
          <span className="font-semibold"> herramientas de desarrollo AI integradas</span> y 
          <span className="font-semibold"> compliance regulatorio automatizado</span>. 
          Esta transformación garantiza <span className="font-semibold">crecimiento sostenible</span> y 
          <span className="font-semibold"> ventaja competitiva</span> a largo plazo.
        </p>
      </motion.div>
    </div>
  )
}
