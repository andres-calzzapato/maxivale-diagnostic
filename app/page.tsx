'use client'

import { motion } from 'framer-motion'
import { BarChart3, ChevronRight, Eye, FileText, Play, Shield, TrendingUp, Users, Zap } from 'lucide-react'
import Link from 'next/link'

const sections = [
  {
    id: 'executive-summary',
    title: 'Resumen Ejecutivo',
    description: 'Hallazgos clave y visión estratégica',
    slides: '1-3',
    icon: BarChart3,
    color: 'from-blue-500 to-purple-600',
  },
  {
    id: 'current-state',
    title: 'Análisis del Estado Actual',
    description: 'Evaluación organizacional y técnica',
    slides: '4-8',
    icon: Eye,
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 'technology-stack',
    title: 'Stack Tecnológico Propuesto',
    description: 'Arquitectura moderna cloud-native',
    slides: '9-13',
    icon: Zap,
    color: 'from-green-500 to-blue-500',
  },
  {
    id: 'evaluation-matrix',
    title: 'Matriz de Evaluación',
    description: 'Evaluación de competencias por áreas',
    slides: '14-18',
    icon: Users,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'swot-analysis',
    title: 'Análisis FODA',
    description: 'Fortalezas, debilidades, oportunidades, amenazas',
    slides: '19-20',
    icon: Shield,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'critical-areas',
    title: '11 Áreas Críticas de Oportunidad',
    description: 'Hoja de ruta de implementación prioritaria',
    slides: '21-26',
    icon: TrendingUp,
    color: 'from-red-500 to-orange-500',
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <motion.div 
        className="relative px-6 pt-14 lg:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto max-w-7xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <motion.div
              className="mb-8"
              {...fadeInUp}
            >
              <div className="inline-flex items-center rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-lg">
                <Zap className="mr-2 h-4 w-4" />
                Transformación AI-First
              </div>
            </motion.div>
            
            <motion.h1 
              className="heading-xl mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent"
              {...fadeInUp}
              transition={{ delay: 0.1 }}
            >
              Diagnóstico MaxiVale 2025
            </motion.h1>
            
            <motion.p 
              className="body-l mx-auto max-w-3xl text-gray-600 mb-10"
              {...fadeInUp}
              transition={{ delay: 0.2 }}
            >
              Evaluación tecnológica integral y hoja de ruta de transformación para la empresa fintech líder de México. 
              De sistemas legacy a arquitectura AI-first en 5-7 meses.
            </motion.p>
            
            <motion.div 
              className="flex items-center justify-center gap-6 mb-16"
              {...fadeInUp}
              transition={{ delay: 0.3 }}
            >
              <Link 
                href="/slide/1"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Play className="h-5 w-5" />
                Iniciar Presentación
                <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              
              <Link 
                href="/overview"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-8 py-4 text-lg font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
              >
                <Eye className="h-5 w-5" />
                Ver Resumen
              </Link>
              
              <Link 
                href="/print"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-8 py-4 text-lg font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
              >
                <FileText className="h-5 w-5" />
                Versión Impresa
              </Link>
            </motion.div>
            
            {/* Key Metrics */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-20"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {[
                { label: 'Total Diapositivas', value: '45', color: 'text-blue-600' },
                { label: 'KPIs Analizados', value: '112+', color: 'text-green-600' },
                { label: 'Áreas Críticas', value: '11', color: 'text-orange-600' },
                { label: 'Cronograma', value: '5-7M', color: 'text-purple-600' },
              ].map((metric, index) => (
                <motion.div 
                  key={metric.label}
                  className="glass-card p-6 text-center"
                  variants={fadeInUp}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className={`text-3xl font-bold ${metric.color} mb-2`}>
                    {metric.value}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {metric.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Sections Grid */}
      <motion.div 
        className="mx-auto max-w-7xl px-6 pb-32 lg:px-8"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.div 
          className="text-center mb-16"
          variants={fadeInUp}
        >
          <h2 className="heading-l mb-4">Secciones de la Presentación</h2>
          <p className="body-l text-gray-600 max-w-2xl mx-auto">
            Navega directamente a secciones específicas o sigue el viaje completo de transformación
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, index) => {
            const IconComponent = section.icon
            return (
              <motion.div
                key={section.id}
                variants={fadeInUp}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Link href={`/slide/${section.slides.split('-')[0]}`}>
                  <div className="group glass-card p-8 h-full hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${section.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="heading-m mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
                      {section.title}
                    </h3>
                    
                    <p className="body-m text-gray-600 mb-4">
                      {section.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="caption font-semibold text-gray-500">
                        Diapositivas {section.slides}
                      </span>
                      <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer 
        className="border-t border-gray-200 bg-white/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Proyecto de Transformación MaxiVale
            </h3>
            <p className="text-gray-600">
              Estrategia AI-First • Modernización Tecnológica • Excelencia Organizacional
            </p>
            <div className="mt-6 text-sm text-gray-500">
              Generado por el Equipo de Diagnóstico MaxiVale • {new Date().getFullYear()}
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
