"use client"

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { BarChart3, BookOpen, Building2, Eye, Layers, Map, Play, Settings, Shield, Target, TrendingUp, Users, Zap } from 'lucide-react'
import Link from 'next/link'
import React, { useState } from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.05
    }
  }
}

// Componente de Tooltip para Slides
interface SlideTooltipProps {
  slideNumber: number
  isReady: boolean
  children: React.ReactNode
}

const SlideTooltip: React.FC<SlideTooltipProps> = ({ slideNumber, isReady, children }) => {
  const [isVisible, setIsVisible] = useState(false)
  const slideInfo = maxivaleData.glosarioIntegral.slidesMapping[slideNumber as keyof typeof maxivaleData.glosarioIntegral.slidesMapping]
  
  if (!slideInfo) {
    return <>{children}</>
  }
  
  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </div>
      
      {isVisible && (
        <div className="absolute z-50 w-72 p-4 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl -left-32 transform">
          <div className="flex items-center gap-2 mb-2">
            <div className="font-semibold text-gray-900">Diapositiva {slideNumber}</div>
            <Badge variant={isReady ? 'success' : 'warning'} className="text-xs">
              {isReady ? 'Lista' : 'En Desarrollo'}
            </Badge>
          </div>
          <div className="font-medium text-blue-600 mb-1 text-sm">
            {slideInfo.title}
          </div>
          <div className="text-sm text-gray-700 leading-relaxed">
            {slideInfo.description}
          </div>
          <div className="mt-3 pt-2 border-t border-gray-100">
            <div className="text-xs text-gray-500">
              💡 Haz clic para navegar a esta diapositiva
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const slidesSections = [
  {
    title: "Resumen Ejecutivo",
    slides: [1, 2, 3],
    description: "Hallazgos clave y visión estratégica",
    icon: BarChart3,
    color: "from-blue-500 to-purple-600",
    status: "ready"
  },
  {
    title: "Análisis del Estado Actual", 
    slides: [4, 5, 6, 7, 8],
    description: "Evaluación organizacional y técnica",
    icon: Eye,
    color: "from-orange-500 to-red-500",
    status: "ready"
  },
  {
    title: "Stack Tecnológico Propuesto",
    slides: [9, 10, 11, 12, 13],
    description: "Arquitectura moderna cloud-native",
    icon: Zap,
    color: "from-green-500 to-teal-500", 
    status: "ready"
  },
  {
    title: "Matriz de Evaluación",
    slides: [14, 15, 16, 17, 18],
    description: "Evaluación de competencias por áreas",
    icon: Users,
    color: "from-purple-500 to-pink-500",
    status: "ready"
  },
  {
    title: "Análisis FODA",
    slides: [19, 20],
    description: "Fortalezas, debilidades, oportunidades, amenazas",
    icon: Shield,
    color: "from-cyan-500 to-blue-500",
    status: "ready"
  },
  {
    title: "11 Áreas Críticas de Oportunidad",
    slides: [21, 22, 23, 24, 25, 26, 27, 28],
    description: "Hoja de ruta de implementación prioritaria",
    icon: TrendingUp,
    color: "from-red-500 to-orange-500",
    status: "ready"
  },
  {
    title: "Plataformas y Productos",
    slides: [29],
    description: "Ecosistema de plataformas y módulos MaxiVale",
    icon: Layers,
    color: "from-indigo-500 to-purple-500",
    status: "ready"
  },
  {
    title: "Glosario y Timeline",
    slides: [30, 31],
    description: "Términos AI y timeline de transformación",
    icon: BookOpen,
    color: "from-emerald-500 to-blue-500",
    status: "ready"
  },
  {
    title: "Sistema de KPIs",
    slides: [32, 33, 34, 35],
    description: "Marco integral de indicadores estratégicos",
    icon: Settings,
    color: "from-blue-500 to-cyan-500",
    status: "ready"
  },
  {
    title: "OKRs",
    slides: [36, 37, 38],
    description: "Objetivos y resultados clave por roles",
    icon: Target,
    color: "from-violet-500 to-purple-500",
    status: "ready"
  },
  {
    title: "Organigrama Propuesto",
    slides: [39, 40, 41],
    description: "Estructura organizacional optimizada",
    icon: Building2,
    color: "from-pink-500 to-rose-500",
    status: "ready"
  },
  {
    title: "Hoja de Ruta de Implementación",
    slides: [42, 43, 44, 45],
    description: "Roadmap, fases, ROI y conclusiones finales",
    icon: Map,
    color: "from-amber-500 to-orange-500",
    status: "ready"
  }
]

// Generate all slides - Total de 45 diapositivas implementadas
const allSlides = Array.from({ length: 45 }, (_, i) => i + 1)

export default function OverviewPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <motion.div 
        className="px-6 pt-8 pb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link href="/">
              <Button variant="outline" className="hover:scale-105 transition-transform">
                ← Volver al Inicio
              </Button>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/slide/1">
                <Button className="hover:scale-105 transition-transform">
                  <Play className="h-4 w-4 mr-2" />
                  Iniciar Presentación
                </Button>
              </Link>
            </div>
          </div>
          
          <motion.div {...fadeInUp}>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Secciones de la Presentación
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Navega directamente a secciones específicas o sigue el viaje 
              completo de transformación
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Sections Overview */}
      <motion.div 
        className="px-6 pb-12 min-h-fit"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <div className="max-w-7xl mx-auto">
          {/* Debug info - Temporal */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700">
              <strong>Secciones Totales:</strong> {slidesSections.length} | 
              <strong>Diapositivas Cubiertas:</strong> {slidesSections.reduce((total, section) => total + section.slides.length, 0)} de 45
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12 auto-rows-fr">
            {slidesSections.map((section, index) => {
              const IconComponent = section.icon
              return (
                <motion.div key={section.title} variants={fadeInUp}>
                  <Card variant="glass" className="h-full hover:scale-105 transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-r ${section.color}`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            Sección {index + 1}
                          </Badge>
                          <Badge variant={section.status === 'ready' ? 'success' : 'warning'}>
                            {section.status === 'ready' ? 'Listo' : 'En Desarrollo'}
                          </Badge>
                        </div>
                      </div>
                      <CardTitle className="text-xl">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{section.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          Diapositivas {section.slides[0]}-{section.slides[section.slides.length - 1]}
                        </span>
                        <Link href={`/slide/${section.slides[0]}`}>
                          <Button size="sm" variant={section.status === 'ready' ? 'default' : 'outline'}>
                            <Eye className="h-4 w-4 mr-1" />
                            Ver
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* All Slides Grid */}
          <motion.div variants={fadeInUp}>
            <Card variant="default">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                  Todas las Diapositivas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-15 gap-3">
                  {allSlides.map((slideNumber) => {
                    const isReady = true // Todas las 45 diapositivas están implementadas
                    return (
                      <SlideTooltip key={slideNumber} slideNumber={slideNumber} isReady={isReady}>
                        <Link href={`/slide/${slideNumber}`}>
                          <motion.div
                            className={`
                              aspect-square rounded-lg border-2 flex items-center justify-center text-sm font-semibold
                              transition-all duration-200 hover:scale-110 hover:shadow-lg cursor-pointer
                              ${isReady 
                                ? 'bg-blue-500 text-white border-blue-600 hover:bg-blue-600' 
                                : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
                              }
                            `}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {slideNumber}
                          </motion.div>
                        </Link>
                      </SlideTooltip>
                    )
                  })}
                </div>
                <div className="mt-6 flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500 rounded border"></div>
                    <span>Completadas (45 diapositivas)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded border"></div>
                    <span>Con tooltips informativos</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Progress Stats */}
          <motion.div 
            variants={fadeInUp}
            className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            <Card variant="glass">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">45</div>
                <div className="text-gray-600">Total Diapositivas</div>
              </CardContent>
            </Card>
            <Card variant="glass">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">45</div>
                <div className="text-gray-600">Completadas</div>
              </CardContent>
            </Card>
            <Card variant="glass">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-500 mb-2">112+</div>
                <div className="text-gray-600">KPIs Integrados</div>
              </CardContent>
            </Card>
            <Card variant="glass">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
                <div className="text-gray-600">Progreso</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
