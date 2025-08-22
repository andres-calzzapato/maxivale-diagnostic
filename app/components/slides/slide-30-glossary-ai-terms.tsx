"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { Book, Brain, Cloud, Code, Database, Lock, Search, Zap } from 'lucide-react'
import React, { useState } from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide30GlossaryAITerms: React.FC = () => {
  const { glosarioIntegral } = maxivaleData
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  
  const categories = [
    { 
      key: 'ai', 
      title: 'Inteligencia Artificial', 
      icon: Brain, 
      color: 'bg-purple-500',
      count: Object.keys(glosarioIntegral.categories.ai?.definitions || {}).length 
    },
    { 
      key: 'tecnologia', 
      title: 'Tecnología Cloud-Native', 
      icon: Cloud, 
      color: 'bg-blue-500',
      count: Object.keys(glosarioIntegral.categories.tecnologia?.definitions || {}).length 
    },
    { 
      key: 'arquitectura', 
      title: 'Arquitectura y DevOps', 
      icon: Code, 
      color: 'bg-green-500',
      count: Object.keys(glosarioIntegral.categories.arquitectura?.definitions || {}).length 
    },
    { 
      key: 'seguridad', 
      title: 'Seguridad y Compliance', 
      icon: Lock, 
      color: 'bg-red-500',
      count: Object.keys(glosarioIntegral.categories.seguridad?.definitions || {}).length 
    },
    { 
      key: 'operaciones', 
      title: 'Operaciones Fintech', 
      icon: Zap, 
      color: 'bg-orange-500',
      count: Object.keys(glosarioIntegral.categories.operaciones?.definitions || {}).length 
    },
    { 
      key: 'kpis', 
      title: 'KPIs y Métricas', 
      icon: Database, 
      color: 'bg-cyan-500',
      count: Object.keys(glosarioIntegral.categories.kpis?.definitions || {}).length 
    },
    { 
      key: 'riskManagementBallerine', 
      title: 'Risk Management & Ballerine', 
      icon: Lock, 
      color: 'bg-pink-500',
      count: Object.keys(glosarioIntegral.riskManagementBallerine || {}).length 
    }
  ]

  const getAllDefinitions = () => {
    const allDefs: Array<{term: string, definition: string, category: string}> = []
    
    // Add definitions from all categories
    Object.entries(glosarioIntegral.categories).forEach(([categoryKey, category]) => {
      if (typeof category === 'object' && category !== null && 'definitions' in category) {
        const definitions = category.definitions as Record<string, string>
        Object.entries(definitions).forEach(([term, definition]) => {
          allDefs.push({
            term,
            definition,
            category: category.title as string || categoryKey
          })
        })
      }
    })
    
    // Add MaxiVale specific terms
    Object.entries(glosarioIntegral.maxivaleSpecific).forEach(([term, definition]) => {
      allDefs.push({
        term,
        definition,
        category: 'MaxiVale Específico'
      })
    })
    
    // Add Risk Management & Ballerine Platform terms
    Object.entries(glosarioIntegral.riskManagementBallerine).forEach(([term, definition]) => {
      allDefs.push({
        term,
        definition,
        category: 'Risk Management & Ballerine'
      })
    })
    
    // Add acronyms
    Object.entries(glosarioIntegral.acronyms).forEach(([term, definition]) => {
      allDefs.push({
        term,
        definition,
        category: 'Acrónimos'
      })
    })
    
    return allDefs
  }

  const filteredDefinitions = getAllDefinitions().filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || 
      item.category.toLowerCase().includes(selectedCategory.toLowerCase())
    
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full mb-6">
          <Book className="h-5 w-5" />
          Glosario Tecnológico MaxiVale
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {Object.keys(glosarioIntegral.categories).length + Object.keys(glosarioIntegral.maxivaleSpecific).length + Object.keys(glosarioIntegral.acronyms).length}+ Definiciones Técnicas
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Glosario integral de <span className="font-semibold text-purple-600">tecnologías emergentes</span>, 
          <span className="font-semibold text-blue-600"> arquitectura AI-First</span>, 
          <span className="font-semibold text-green-600"> frameworks de desarrollo</span> y 
          <span className="font-semibold text-orange-600"> terminología MaxiVale específica</span>.
        </p>
      </motion.div>

      {/* Search and Filter */}
      <motion.div 
        className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6"
        {...fadeInUp}
        transition={{ delay: 0.2 }}
      >
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Buscar términos técnicos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === 'all' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Todas ({getAllDefinitions().length})
            </button>
            {categories.map((category) => {
              const IconComponent = category.icon
              return (
                <button
                  key={category.key}
                  onClick={() => setSelectedCategory(category.key)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
                    selectedCategory === category.key 
                      ? `${category.color} text-white` 
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  {category.title} ({category.count})
                </button>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Categories Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {categories.map((category, index) => {
          const IconComponent = category.icon
          return (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card 
                className={`h-full hover:shadow-lg transition-all duration-300 cursor-pointer ${
                  selectedCategory === category.key ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedCategory(category.key)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`${category.color} rounded-xl p-3`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                      <Badge variant="outline">{category.count} términos</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {Object.entries(glosarioIntegral.categories[category.key as keyof typeof glosarioIntegral.categories]?.definitions || {})
                      .slice(0, 3)
                      .map(([term, definition], termIndex) => (
                        <div key={termIndex} className="text-sm">
                          <div className="font-medium text-gray-900">{term}</div>
                          <div className="text-gray-600 truncate">
                            {String(definition).substring(0, 60)}...
                          </div>
                        </div>
                      ))
                    }
                    {Object.keys(glosarioIntegral.categories[category.key as keyof typeof glosarioIntegral.categories]?.definitions || {}).length > 3 && (
                      <div className="text-xs text-gray-500 italic">
                        +{Object.keys(glosarioIntegral.categories[category.key as keyof typeof glosarioIntegral.categories]?.definitions || {}).length - 3} términos más
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Filtered Results */}
      <motion.div 
        className="bg-white rounded-2xl p-6 border"
        {...fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Search className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            Resultados de Búsqueda
          </h2>
          <Badge variant="outline">
            {filteredDefinitions.length} términos encontrados
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
          {filteredDefinitions.slice(0, 20).map((item, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.02 }}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{item.term}</h3>
                <Badge className="text-xs" variant="outline">
                  {item.category}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.definition}
              </p>
            </motion.div>
          ))}
        </div>
        
        {filteredDefinitions.length > 20 && (
          <div className="mt-4 text-center">
            <div className="text-sm text-gray-500">
              Mostrando primeros 20 de {filteredDefinitions.length} resultados
            </div>
          </div>
        )}
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-purple-50 rounded-2xl p-6 border border-purple-200"
        {...fadeInUp}
        transition={{ delay: 0.7 }}
      >
        <h3 className="text-lg font-semibold text-purple-800 mb-2">📚 Glosario Integral: Fundamento del Conocimiento</h3>
        <p className="text-purple-700 max-w-4xl mx-auto">
          El <span className="font-semibold">glosario tecnológico integral</span> con 
          <span className="font-semibold"> {getAllDefinitions().length}+ definiciones</span> garantiza 
          <span className="font-semibold"> comprensión uniforme</span> de terminología técnica, 
          <span className="font-semibold"> conceptos AI-First</span> y 
          <span className="font-semibold"> frameworks específicos MaxiVale</span>. 
          Base fundamental para <span className="font-semibold">comunicación efectiva</span> durante la transformación digital.
        </p>
      </motion.div>
    </div>
  )
}
