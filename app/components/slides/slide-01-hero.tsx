"use client"

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { Clock, DollarSign, Target, TrendingUp, Users, Zap } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
}

export const Slide01Hero: React.FC = () => {
  const keyMetrics = [
    {
      icon: Target,
      label: "Clasificación",
      value: maxivaleData.executiveSummary.classification,
      color: "bg-blue-500",
      description: "Nivel general de madurez"
    },
    {
      icon: Clock,
      label: "Cronograma",
      value: maxivaleData.executiveSummary.transformationTime,
      color: "bg-green-500",
      description: "Tiempo estimado de transformación"
    },
    {
      icon: DollarSign,
      label: "Inversión",
      value: maxivaleData.investment.totalRange,
      color: "bg-purple-500",
      description: "Rango total de inversión"
    },
    {
      icon: TrendingUp,
      label: "ROI Esperado",
      value: maxivaleData.investment.expectedROI,
      color: "bg-orange-500",
      description: "Retorno sobre la inversión"
    },
    {
      icon: Users,
      label: "Tamaño del Equipo",
      value: `${maxivaleData.currentState.teamSize} miembros`,
      color: "bg-cyan-500",
      description: "Evaluación actual del equipo"
    },
    {
      icon: Zap,
      label: "Preparación AI",
      value: maxivaleData.executiveSummary.aiReadiness,
      color: "bg-red-500",
      description: "Preparación actual para AI-First"
    }
  ]

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] px-4">
      {/* Main Badge */}
      <motion.div
        className="mb-8"
        {...fadeInUp}
      >
        <Badge variant="gradient" size="xl" className="shadow-lg">
          <Zap className="mr-2 h-5 w-5" />
          Transformación AI-First • Líder Fintech México
        </Badge>
      </motion.div>

      {/* Subtitle */}
      <motion.p 
        className="text-xl text-gray-600 mb-12 max-w-4xl text-center leading-relaxed"
        {...fadeInUp}
        transition={{ delay: 0.1 }}
      >
        Evaluación tecnológica integral y hoja de ruta estratégica para transformar MaxiVale 
        desde sistemas legacy hacia una plataforma fintech moderna, potenciada por IA, que atienda a más de 50,000 mayoristas.
      </motion.p>

      {/* Key Metrics Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 w-full max-w-6xl"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {keyMetrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <motion.div
              key={metric.label}
              variants={fadeInUp}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card variant="glass" className="h-full hover:scale-105 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${metric.color} mb-4`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{metric.label}</h3>
                  <div className="text-2xl font-bold text-gray-900 mb-2">{metric.value}</div>
                  <p className="text-sm text-gray-600">{metric.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Call to Action */}
      <motion.div 
        className="flex flex-col sm:flex-row items-center gap-4"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <Link href="/slide/2">
          <Button size="xl" className="shadow-lg hover:scale-105 transition-all duration-300">
            Iniciar Evaluación
            <TrendingUp className="ml-2 h-5 w-5" />
          </Button>
        </Link>
        
        <Link href="/overview">
          <Button variant="outline" size="xl" className="shadow-lg hover:scale-105 transition-all duration-300">
            Ver Todas las Diapositivas
          </Button>
        </Link>
      </motion.div>

      {/* Bottom Info */}
      <motion.div 
        className="mt-16 text-center"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <div className="text-sm text-gray-500 mb-2">
          Análisis integral de {maxivaleData.kpis.total} KPIs a través de {maxivaleData.kpis.categories} categorías
        </div>
        <div className="text-sm text-gray-500">
          Abarcando {maxivaleData.criticalAreas.length} áreas críticas de oportunidad • {maxivaleData.implementationPhases.length} fases de implementación
        </div>
      </motion.div>

      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -top-40 left-1/2 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}
