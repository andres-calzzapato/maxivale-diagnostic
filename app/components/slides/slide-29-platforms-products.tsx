"use client"

import { Badge } from '@/components/ui/badge'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Layers, Monitor, Server, Smartphone, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide29PlatformsProducts: React.FC = () => {
  const { platformsProductsModules } = maxivaleData
  
  const currentPlatformCategories = [
    {
      title: "Frontend Actual",
      icon: Monitor,
      color: "bg-blue-500",
      items: platformsProductsModules.platforms.current.frontend
    },
    {
      title: "Backend Actual", 
      icon: Server,
      color: "bg-red-500",
      items: platformsProductsModules.platforms.current.backend
    }
  ]

  const proposedPlatformCategories = [
    {
      title: "Frontend Propuesto",
      icon: Monitor,
      color: "bg-green-500", 
      items: platformsProductsModules.platforms.proposed.frontend
    },
    {
      title: "Backend Propuesto",
      icon: Server,
      color: "bg-purple-500",
      items: platformsProductsModules.platforms.proposed.backend
    }
  ]

  const moduleCategories = [
    {
      title: "Módulos Core de Negocio",
      icon: Building2,
      color: "bg-blue-500",
      items: platformsProductsModules.modules.coreBusinessModules
    },
    {
      title: "Risk Management & Ballerine Platform",
      icon: Server,
      color: "bg-pink-500",
      items: platformsProductsModules.modules.riskManagementBallerine
    },
    {
      title: "Inteligencia y Analytics",
      icon: Zap,
      color: "bg-orange-500", 
      items: platformsProductsModules.modules.intelligenceAnalytics
    },
    {
      title: "Experiencia Digital",
      icon: Smartphone,
      color: "bg-green-500",
      items: platformsProductsModules.modules.digitalExperience
    },
    {
      title: "Operaciones y Seguridad",
      icon: Layers,
      color: "bg-purple-500",
      items: platformsProductsModules.modules.operationsSecurity
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-full mb-6">
          <Building2 className="h-5 w-5" />
          Plataformas, Productos y Módulos
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Ecosistema Tecnológico MaxiVale 2025+
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          {platformsProductsModules.summary}. 
          Transformación de <span className="font-semibold text-red-600">plataforma legacy</span> a 
          <span className="font-semibold text-green-600"> ecosistema AI-driven</span> en 
          <span className="font-semibold text-blue-600"> {platformsProductsModules.transformationTimeline}</span>.
        </p>
      </motion.div>

      {/* Current State Overview */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <Monitor className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Estado Actual de Plataformas</h2>
          <Badge className="bg-red-100 text-red-800">
            {platformsProductsModules.currentStatus}
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentPlatformCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <motion.div
                key={category.title}
                className="bg-white rounded-xl p-6 border"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`${category.color} rounded-lg p-2`}>
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{category.title}</h3>
                </div>
                
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm text-gray-600 bg-red-50 p-2 rounded">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Platform Transformation */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Plataformas Propuestas 2025+</h2>
          <Badge className="bg-green-100 text-green-800">
            {platformsProductsModules.vision2025}
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {proposedPlatformCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <motion.div
                key={category.title}
                className="bg-white rounded-xl p-6 border"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`${category.color} rounded-lg p-2`}>
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{category.title}</h3>
                </div>
                
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm text-gray-600 bg-green-50 p-2 rounded">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Products Evolution */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-500 rounded-xl p-3">
            <ArrowRight className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Evolución de Productos</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-lg">Productos Actuales</h3>
            <div className="space-y-3">
              {platformsProductsModules.products.current.map((product, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-lg p-4 border-l-4 border-red-400"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                >
                  <div className="text-sm text-gray-700">{product}</div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-lg">Productos Propuestos 2025+</h3>
            <div className="space-y-3">
              {platformsProductsModules.products.proposed.map((product, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-lg p-4 border-l-4 border-green-400"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                >
                  <div className="text-sm text-gray-700 font-medium">{product}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Module Architecture */}
      <motion.div 
        className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gray-500 rounded-xl p-3">
            <Layers className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Arquitectura Modular Propuesta</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {moduleCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <motion.div
                key={category.title}
                className="bg-white rounded-xl p-6 border hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <div className="flex flex-col items-center text-center mb-4">
                  <div className={`${category.color} rounded-xl p-3 mb-3`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">{category.title}</h3>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {category.items.length} módulos
                  </Badge>
                </div>
                
                <ul className="space-y-2">
                  {category.items.slice(0, 3).map((item, itemIndex) => (
                    <li key={itemIndex} className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
                      {item.length > 40 ? `${item.substring(0, 40)}...` : item}
                    </li>
                  ))}
                  {category.items.length > 3 && (
                    <li className="text-xs text-gray-500 italic">
                      +{category.items.length - 3} módulos más
                    </li>
                  )}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Implementation Benefits */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Beneficios de la Transformación</h2>
          <p className="text-gray-600">Impacto directo en operaciones y escalabilidad</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
            <div className="text-gray-700 font-medium">Cloud-Native</div>
            <div className="text-sm text-gray-600 mt-1">Escalabilidad ilimitada</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">AI-First</div>
            <div className="text-gray-700 font-medium">Desarrollo</div>
            <div className="text-sm text-gray-600 mt-1">Automatización inteligente</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-purple-600 mb-2">3-5x</div>
            <div className="text-gray-700 font-medium">Velocidad</div>
            <div className="text-sm text-gray-600 mt-1">Time-to-market</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">50K+</div>
            <div className="text-gray-700 font-medium">Mayoristas</div>
            <div className="text-sm text-gray-600 mt-1">Capacidad objetivo</div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-blue-50 rounded-2xl p-6 border border-blue-200"
        {...fadeInUp}
        transition={{ delay: 1.2 }}
      >
        <h3 className="text-lg font-semibold text-blue-800 mb-2">🏗️ Ecosistema Integral: De Legacy a AI-First</h3>
        <p className="text-blue-700 max-w-4xl mx-auto">
          La transformación del <span className="font-semibold">ecosistema tecnológico MaxiVale</span> de 
          <span className="font-semibold"> plataforma legacy</span> a <span className="font-semibold">arquitectura AI-First</span> 
          garantiza <span className="font-semibold">escalabilidad para 50,000+ mayoristas</span>, 
          <span className="font-semibold"> automatización inteligente</span> y 
          <span className="font-semibold"> competitividad sostenible</span> en el mercado fintech mexicano.
        </p>
      </motion.div>
    </div>
  )
}
