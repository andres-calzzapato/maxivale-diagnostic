"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { maxivaleData } from '@/lib/data/maxivale-data'
import { BookOpen, Building2, Cpu, Database, Search, Shield, TrendingUp } from 'lucide-react'
import React, { useState } from 'react'

export const Slide31GlossaryExpanded = () => {
  const { glosarioIntegral } = maxivaleData
  const [selectedCategory, setSelectedCategory] = useState<string>('fintech')
  const [searchTerm, setSearchTerm] = useState('')

  const categoryIcons = {
    fintech: Building2,
    tecnologia: Database,
    ai: Cpu,
    seguridad: Shield,
    operaciones: TrendingUp,
    kpis: BookOpen,
    arquitectura: Database
  }

  const categoryColors = {
    fintech: 'bg-blue-600',
    tecnologia: 'bg-green-600',
    ai: 'bg-purple-600',
    seguridad: 'bg-red-600', 
    operaciones: 'bg-orange-600',
    kpis: 'bg-indigo-600',
    arquitectura: 'bg-gray-600'
  }

  // Filtrar términos basado en búsqueda
  const getFilteredTerms = () => {
    const category = glosarioIntegral.categories[selectedCategory as keyof typeof glosarioIntegral.categories]
    if (!category) return {}
    
    const definitions = category.definitions
    if (!searchTerm) return definitions

    return Object.entries(definitions).reduce((acc, [term, definition]) => {
      if (term.toLowerCase().includes(searchTerm.toLowerCase()) || 
          definition.toLowerCase().includes(searchTerm.toLowerCase())) {
        acc[term] = definition
      }
      return acc
    }, {} as Record<string, string>)
  }

  const renderTermsGrid = () => {
    const filteredTerms = getFilteredTerms()
    const terms = Object.entries(filteredTerms)
    
    if (terms.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          No se encontraron términos que coincidan con la búsqueda
        </div>
      )
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {terms.map(([term, definition], index) => (
          <Card key={term} className="h-fit">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Badge 
                  className={`${categoryColors[selectedCategory as keyof typeof categoryColors]} text-white`}
                >
                  {term}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 leading-relaxed">
                {definition}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const renderSpecificTerms = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Términos MaxiVale Específicos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            Términos MaxiVale Específicos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(glosarioIntegral.maxivaleSpecific).map(([term, definition]) => (
              <div key={term} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">{term}</h4>
                <p className="text-sm text-blue-700">{definition}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Acrónimos Técnicos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-gray-600" />
            Acrónimos Técnicos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {Object.entries(glosarioIntegral.acronyms).map(([acronym, definition]) => (
              <div key={acronym} className="flex justify-between items-start p-2 hover:bg-gray-50 rounded">
                <span className="font-mono text-sm font-semibold text-gray-800 min-w-0 flex-shrink-0">
                  {acronym}
                </span>
                <span className="text-sm text-gray-600 ml-3">
                  {definition}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 overflow-hidden">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Glosario Integral MaxiVale AI-First
          </h1>
          <p className="text-xl text-gray-600">
            {glosarioIntegral.summary}
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {Object.keys(glosarioIntegral.categories).length} Categorías
            </Badge>
            <Badge variant="default" className="text-lg px-4 py-2">
              50+ Términos Técnicos
            </Badge>
            <Badge variant="destructive" className="text-lg px-4 py-2">
              Transformación AI-First
            </Badge>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Buscar términos o definiciones..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Category Navigation */}
        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {Object.entries(glosarioIntegral.categories).map(([categoryKey, category]) => {
            const IconComponent = categoryIcons[categoryKey as keyof typeof categoryIcons] || BookOpen
            const isSelected = selectedCategory === categoryKey
            
            return (
              <Button
                key={categoryKey}
                variant={isSelected ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(categoryKey)}
                className="flex items-center gap-2"
              >
                <IconComponent className="h-4 w-4" />
                {category.title}
              </Button>
            )
          })}
          <Button
            variant={selectedCategory === 'specific' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory('specific')}
            className="flex items-center gap-2"
          >
            <Building2 className="h-4 w-4" />
            MaxiVale & Acrónimos
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {selectedCategory === 'specific' ? renderSpecificTerms() : (
            <div>
              <div className="mb-4">
                <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
                  {React.createElement(
                    categoryIcons[selectedCategory as keyof typeof categoryIcons] || BookOpen,
                    { className: "h-6 w-6" }
                  )}
                  {glosarioIntegral.categories[selectedCategory as keyof typeof glosarioIntegral.categories]?.title}
                </h2>
              </div>
              
              {renderTermsGrid()}
            </div>
          )}
        </div>

        {/* Stats Footer */}
        <div className="mt-6">
          <Card>
            <CardContent className="py-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {Object.keys(glosarioIntegral.categories).length}
                  </div>
                  <div className="text-sm text-gray-600">Categorías Técnicas</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {Object.keys(glosarioIntegral.maxivaleSpecific).length}
                  </div>
                  <div className="text-sm text-gray-600">Términos MaxiVale</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">
                    {Object.keys(glosarioIntegral.acronyms).length}
                  </div>
                  <div className="text-sm text-gray-600">Acrónimos Técnicos</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-4 text-sm text-gray-600">
          <p>Glosario basado en Glosario_Integral_Maxivale_2025_AI_First.md | Definiciones para transformación digital</p>
        </div>
      </div>
    </div>
  )
}
