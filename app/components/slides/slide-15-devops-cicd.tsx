"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { motion } from 'framer-motion'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide15DevOpsCICD: React.FC = () => {
  const devopsAreas = [
    {
      area: "Pipelines de Integración",
      current: 2,
      target: 4,
      evidence: "Docker Swarm básico, sin automatización",
      observations: "CI/CD manual, propenso a errores",
      recommendations: "Implementar GitHub Actions + ArgoCD",
      priority: "Critical"
    },
    {
      area: "Testing Automatizado",
      current: 1,
      target: 4,
      evidence: "QA manual, sin pruebas automatizadas",
      observations: "Riesgo alto de calidad",
      recommendations: "Implementar testing automatizado completo",
      priority: "Critical"
    },
    {
      area: "Infraestructura como Código",
      current: 1,
      target: 4,
      evidence: "Sin IaC, configuración manual",
      observations: "Escalabilidad limitada",
      recommendations: "Implementar Pulumi con TypeScript",
      priority: "High"
    },
    {
      area: "Contenerización",
      current: 2,
      target: 4,
      evidence: "Docker básico, sin Kubernetes",
      observations: "Orquestación limitada",
      recommendations: "Migrar a Kubernetes/EKS",
      priority: "High"
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Evaluación DevOps y CI/CD
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Análisis crítico de capacidades DevOps, pipelines de CI/CD y automatización
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {devopsAreas.map((area, index) => (
          <Card key={area.area} className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {area.area}
                <Badge variant={area.priority === 'Critical' ? 'destructive' : 'secondary'}>
                  {area.priority}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Nivel</span>
                    <span className="text-sm">{area.current}/5 → {area.target}/5</span>
                  </div>
                  <Progress value={(area.current / 5) * 100} className="h-2" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2"><strong>Evidencia:</strong> {area.evidence}</p>
                  <p className="text-sm text-orange-600 mb-2"><strong>Observación:</strong> {area.observations}</p>
                  <p className="text-sm text-green-600"><strong>Recomendación:</strong> {area.recommendations}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <motion.div className="text-center bg-red-50 rounded-2xl p-6" {...fadeInUp}>
        <h3 className="text-lg font-semibold text-red-800 mb-2">🚨 DevOps: Transformación Crítica Requerida</h3>
        <p className="text-red-700">
          El estado actual de DevOps presenta <span className="font-semibold">riesgos operativos críticos</span>. 
          La implementación de CI/CD automatizado, testing y Kubernetes es <span className="font-semibold">urgente</span> 
          para garantizar calidad y escalabilidad.
        </p>
      </motion.div>
    </div>
  )
}
