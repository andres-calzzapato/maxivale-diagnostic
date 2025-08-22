"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, Clock, GitBranch, Package, Settings, Target, TestTube } from 'lucide-react'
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

export const Slide17DevOpsCICDEvaluation: React.FC = () => {
  const { technicalAssessmentDetailed } = maxivaleData

  const getVariantByLevel = (current: number) => {
    if (current <= 1) return "destructive"
    if (current <= 2) return "warning" 
    if (current <= 3) return "info"
    return "success"
  }

  const getIconByLevel = (current: number) => {
    if (current <= 2) return AlertTriangle
    if (current <= 3) return Target
    return CheckCircle
  }

  const devopsAreas = [
    {
      icon: GitBranch,
      title: "Pipelines de Integración",
      data: technicalAssessmentDetailed.devops["Pipelines de Integración"],
      color: "from-blue-500 to-indigo-600",
      urgency: "Critical"
    },
    {
      icon: TestTube,
      title: "Testing Automatizado", 
      data: technicalAssessmentDetailed.devops["Testing Automatizado"],
      color: "from-red-500 to-pink-600",
      urgency: "Critical"
    },
    {
      icon: Settings,
      title: "Infraestructura como Código",
      data: technicalAssessmentDetailed.devops["Infraestructura como Código"],
      color: "from-purple-500 to-blue-600",
      urgency: "High"
    },
    {
      icon: Package,
      title: "Contenerización",
      data: technicalAssessmentDetailed.devops["Contenerización"],
      color: "from-green-500 to-teal-600",
      urgency: "High"
    }
  ]

  const currentState = {
    cicd: "Docker Swarm básico, sin automatización",
    testing: "QA completamente manual",
    iac: "Sin IaC, configuración manual",
    containers: "Docker básico, sin Kubernetes"
  }

  const targetState = {
    cicd: "GitHub Actions + Flux CD + Kustomize",
    testing: "Jest + Pytest + Cypress + Detox + K6",
    iac: "Pulumi with TypeScript/Python",
    containers: "Kubernetes 1.33 + GKE"
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="text-center"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="lg" className="mb-4">
          <GitBranch className="mr-2 h-4 w-4" />
          Evaluation Matrix • DevOps & CI/CD
        </Badge>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Evaluación DevOps y CI/CD
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Análisis crítico de la infraestructura de desarrollo y operaciones
        </p>
      </motion.div>

      {/* Critical Alert */}
      <motion.div
        {...fadeInUp}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-6 w-6 text-red-600 mt-1" />
          <div>
            <h3 className="font-semibold text-red-900 mb-2">Estado Crítico - Transformación Urgente</h3>
            <p className="text-red-800">
              <strong>75% de las capacidades DevOps están en nivel 1-2</strong>. Testing completamente manual y 
              sin infraestructura como código representa un <strong>riesgo operativo alto</strong> para escalabilidad.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Current vs Target State */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="glass" className="h-full border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-700">
                <AlertTriangle className="h-5 w-5" />
                Estado Actual
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">CI/CD</h4>
                <p className="text-sm text-red-600">{currentState.cicd}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Testing</h4>
                <p className="text-sm text-red-600">{currentState.testing}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">IaC</h4>
                <p className="text-sm text-red-600">{currentState.iac}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Containers</h4>
                <p className="text-sm text-red-600">{currentState.containers}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="glass" className="h-full border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700">
                <CheckCircle className="h-5 w-5" />
                Estado Objetivo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">CI/CD</h4>
                <p className="text-sm text-green-600">{targetState.cicd}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Testing</h4>
                <p className="text-sm text-green-600">{targetState.testing}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">IaC</h4>
                <p className="text-sm text-green-600">{targetState.iac}</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Containers</h4>
                <p className="text-sm text-green-600">{targetState.containers}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* DevOps Areas Assessment */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {devopsAreas.map((area, index) => {
          const IconComponent = area.icon
          const LevelIcon = getIconByLevel(area.data.current)
          
          return (
            <motion.div key={area.title} variants={fadeInUp}>
              <Card variant="glass" className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${area.color}`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{area.title}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={getVariantByLevel(area.data.current)} size="sm">
                          Nivel {area.data.current}/5
                        </Badge>
                        <Badge variant={area.urgency === "Critical" ? "destructive" : "warning"} size="sm">
                          {area.urgency}
                        </Badge>
                        <LevelIcon className="h-4 w-4 text-gray-500" />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Actual: {area.data.current}</span>
                      <span>Objetivo: {area.data.target}</span>
                    </div>
                    <Progress 
                      value={(area.data.current / 5) * 100} 
                      variant={getVariantByLevel(area.data.current)}
                      className="mb-1"
                    />
                    <Progress 
                      value={(area.data.target / 5) * 100} 
                      variant="success"
                      className="opacity-30"
                    />
                  </div>

                  {/* Evidence */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Evidencias</h4>
                    <p className="text-sm text-gray-600">
                      {area.data.evidence}
                    </p>
                  </div>

                  {/* Gap */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Gap Crítico</h4>
                    <p className="text-sm text-blue-700 font-medium">
                      {area.data.gap}
                    </p>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Recomendaciones</h4>
                    <p className="text-sm text-green-700">
                      {area.data.recommendations}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Implementation Priority & Timeline */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Prioridad Crítica (0-30 días)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <TestTube className="h-4 w-4 text-red-600" />
                  <span className="text-sm">Implementación testing básico automatizado</span>
                </div>
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-red-600" />
                  <span className="text-sm">CI/CD pipeline básico con GitHub Actions</span>
                </div>
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-red-600" />
                  <span className="text-sm">Auditoría de infraestructura actual</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                Timeline de Transformación
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Testing Automatizado</span>
                  <Badge variant="warning" size="sm">1-2 meses</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">CI/CD Completo</span>
                  <Badge variant="info" size="sm">2-3 meses</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Infrastructure as Code</span>
                  <Badge variant="info" size="sm">1-2 meses</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Kubernetes Migration</span>
                  <Badge variant="success" size="sm">2-3 meses</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <motion.div variants={fadeInUp}>
          <Card variant="default">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-red-600 mb-2">1.5</div>
              <div className="text-sm text-gray-600">Promedio DevOps</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-orange-600 mb-2">75%</div>
              <div className="text-sm text-gray-600">Gap Crítico</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">3-6M</div>
              <div className="text-sm text-gray-600">Transformación</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card variant="default">
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">70%</div>
              <div className="text-sm text-gray-600">Reducción Errores</div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}
