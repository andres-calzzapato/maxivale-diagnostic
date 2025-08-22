"use client"

import { findKPIDefinition, findOKRDefinition, KPIDefinition, OKRDefinition } from '@/lib/data/kpi-okr-definitions'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { BarChart3, Clock, Info, Target, TrendingUp } from 'lucide-react'
import React, { useState } from 'react'
import { Badge } from './badge'

interface KPIOKRTooltipProps {
  term: string
  children: React.ReactNode
  className?: string
  type?: 'auto' | 'kpi' | 'okr' | 'glossary'
}

interface DefinitionResult {
  type: 'kpi' | 'okr' | 'glossary'
  data: KPIDefinition | OKRDefinition | { definition: string; category: string }
}

export const KPIOKRTooltip: React.FC<KPIOKRTooltipProps> = ({ 
  term, 
  children, 
  className = "",
  type = 'auto'
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const { glosarioIntegral } = maxivaleData
  
  // Función para buscar en el glosario general (código existente mejorado)
  const findGlossaryDefinition = (searchTerm: string): { definition: string; category: string } | null => {
    const normalizedTerm = searchTerm.toLowerCase().trim()
    
    // Buscar en todas las categorías del glosario
    for (const [categoryKey, category] of Object.entries(glosarioIntegral.categories)) {
      if (typeof category === 'object' && category !== null && 'definitions' in category) {
        const definitions = category.definitions as Record<string, string>
        for (const [key, definition] of Object.entries(definitions)) {
          if (key.toLowerCase() === normalizedTerm || 
              key.toLowerCase().includes(normalizedTerm) ||
              normalizedTerm.includes(key.toLowerCase())) {
            return { 
              definition, 
              category: category.title as string || categoryKey 
            }
          }
        }
      }
    }
    
    // Buscar en términos específicos de MaxiVale
    for (const [key, definition] of Object.entries(glosarioIntegral.maxivaleSpecific)) {
      if (key.toLowerCase() === normalizedTerm || 
          key.toLowerCase().includes(normalizedTerm) ||
          normalizedTerm.includes(key.toLowerCase())) {
        return { 
          definition, 
          category: 'MaxiVale Específico' 
        }
      }
    }
    
    // Buscar en acrónimos
    for (const [key, definition] of Object.entries(glosarioIntegral.acronyms)) {
      if (key.toLowerCase() === normalizedTerm) {
        return { 
          definition, 
          category: 'Acrónimos' 
        }
      }
    }
    
    // Buscar en risk management Ballerine
    for (const [key, definition] of Object.entries(glosarioIntegral.riskManagementBallerine)) {
      if (key.toLowerCase() === normalizedTerm || 
          key.toLowerCase().includes(normalizedTerm) ||
          normalizedTerm.includes(key.toLowerCase())) {
        return { 
          definition, 
          category: 'Risk Management & Ballerine' 
        }
      }
    }
    
    return null
  }
  
  // Función principal para encontrar cualquier definición
  const findDefinition = (searchTerm: string): DefinitionResult | null => {
    // Si se especifica un tipo, buscar solo en ese tipo
    if (type === 'kpi') {
      const kpiDef = findKPIDefinition(searchTerm)
      return kpiDef ? { type: 'kpi', data: kpiDef } : null
    }
    
    if (type === 'okr') {
      const okrDef = findOKRDefinition(searchTerm)
      return okrDef ? { type: 'okr', data: okrDef } : null
    }
    
    if (type === 'glossary') {
      const glossaryDef = findGlossaryDefinition(searchTerm)
      return glossaryDef ? { type: 'glossary', data: glossaryDef } : null
    }
    
    // Búsqueda automática: intentar en orden de prioridad
    // 1. Primero buscar en KPIs (más específico)
    const kpiDef = findKPIDefinition(searchTerm)
    if (kpiDef) return { type: 'kpi', data: kpiDef }
    
    // 2. Luego en OKRs
    const okrDef = findOKRDefinition(searchTerm)
    if (okrDef) return { type: 'okr', data: okrDef }
    
    // 3. Finalmente en glosario general
    const glossaryDef = findGlossaryDefinition(searchTerm)
    if (glossaryDef) return { type: 'glossary', data: glossaryDef }
    
    return null
  }
  
  const result = findDefinition(term)
  
  // Si no se encuentra definición, renderizar sin tooltip
  if (!result) {
    return <span className={className}>{children}</span>
  }
  
  // Función para renderizar el contenido según el tipo
  const renderTooltipContent = () => {
    switch (result.type) {
      case 'kpi':
        const kpiData = result.data as KPIDefinition
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <div className="font-semibold text-gray-900">{kpiData.name}</div>
              <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                KPI {kpiData.category}
              </Badge>
            </div>
            
            <div className="text-sm text-gray-700 leading-relaxed">
              {kpiData.description}
            </div>
            
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-100">
              <div>
                <div className="text-xs font-medium text-gray-600 mb-1">Target:</div>
                <div className="text-sm font-semibold text-green-700 bg-green-50 px-2 py-1 rounded">
                  {kpiData.target}
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-gray-600 mb-1">Frecuencia:</div>
                <div className="text-sm text-blue-700 bg-blue-50 px-2 py-1 rounded">
                  {kpiData.frequency}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-2">
              <Badge 
                variant={kpiData.importance === 'Critical' ? 'destructive' : 
                        kpiData.importance === 'High' ? 'default' : 'secondary'}
                className="text-xs"
              >
                {kpiData.importance}
              </Badge>
              <Clock className="h-4 w-4 text-gray-400" />
            </div>
            
            {kpiData.formula && (
              <div className="pt-2 border-t border-gray-100">
                <div className="text-xs font-medium text-gray-600 mb-1">Fórmula:</div>
                <div className="text-xs font-mono bg-gray-50 p-2 rounded text-gray-700">
                  {kpiData.formula}
                </div>
              </div>
            )}
            
            {kpiData.examples && kpiData.examples.length > 0 && (
              <div>
                <div className="text-xs font-medium text-gray-600 mb-1">Ejemplo:</div>
                <div className="text-xs text-gray-600 bg-yellow-50 p-2 rounded">
                  {kpiData.examples[0]}
                </div>
              </div>
            )}
          </div>
        )
        
      case 'okr':
        const okrData = result.data as OKRDefinition
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-3">
              <Target className="h-5 w-5 text-purple-600" />
              <div className="font-semibold text-gray-900">{okrData.term}</div>
              <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700">
                OKR {okrData.category}
              </Badge>
            </div>
            
            <div className="text-sm text-gray-700 leading-relaxed">
              {okrData.description}
            </div>
            
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-xs font-medium text-blue-800 mb-1">Contexto:</div>
              <div className="text-sm text-blue-700">
                {okrData.context}
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant={okrData.measurable ? 'default' : 'secondary'} className="text-xs">
                  {okrData.measurable ? '📊 Medible' : '📝 Cualitativo'}
                </Badge>
              </div>
              <TrendingUp className="h-4 w-4 text-gray-400" />
            </div>
            
            {okrData.examples && okrData.examples.length > 0 && (
              <div>
                <div className="text-xs font-medium text-gray-600 mb-1">Ejemplos:</div>
                <ul className="space-y-1">
                  {okrData.examples.slice(0, 2).map((example, idx) => (
                    <li key={idx} className="text-xs text-gray-600 bg-gray-50 p-1 rounded">
                      • {example}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )
        
      case 'glossary':
        const glossaryData = result.data as { definition: string; category: string }
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <Info className="h-5 w-5 text-green-600" />
              <div className="font-semibold text-gray-900">{term}</div>
              <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                {glossaryData.category}
              </Badge>
            </div>
            <div className="text-sm text-gray-700 leading-relaxed">
              {glossaryData.definition}
            </div>
          </div>
        )
        
      default:
        return null
    }
  }
  
  // Determinar el color del borde según el tipo
  const getBorderColor = () => {
    switch (result.type) {
      case 'kpi': return 'border-blue-500 text-blue-600 hover:text-blue-800'
      case 'okr': return 'border-purple-500 text-purple-600 hover:text-purple-800'
      case 'glossary': return 'border-green-500 text-green-600 hover:text-green-800'
      default: return 'border-gray-500 text-gray-600 hover:text-gray-800'
    }
  }
  
  return (
    <div className="relative inline-block">
      <span
        className={`cursor-help border-b border-dotted transition-colors ${getBorderColor()} ${className}`}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onClick={() => setIsVisible(!isVisible)}
      >
        {children}
      </span>
      
      {isVisible && (
        <div className="absolute z-50 w-96 p-4 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl">
          {renderTooltipContent()}
          
          <div className="mt-3 pt-2 border-t border-gray-100">
            <div className="text-xs text-gray-500 flex items-center gap-1">
              💡 Haz clic o pasa el cursor sobre términos para ver definiciones
              {result.type === 'kpi' && ' | KPI Dashboard MaxiVale'}
              {result.type === 'okr' && ' | OKR Framework MaxiVale'}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Hook mejorado para búsqueda múltiple
export const useKPIOKRSearch = (terms: string[]) => {
  const findMultipleDefinitions = (searchTerms: string[]) => {
    const results: Record<string, DefinitionResult> = {}
    
    searchTerms.forEach(term => {
      // Buscar KPI primero
      const kpiDef = findKPIDefinition(term)
      if (kpiDef) {
        results[term] = { type: 'kpi', data: kpiDef }
        return
      }
      
      // Luego OKR
      const okrDef = findOKRDefinition(term)
      if (okrDef) {
        results[term] = { type: 'okr', data: okrDef }
        return
      }
      
      // Finalmente glosario
      const { glosarioIntegral } = maxivaleData
      const normalizedTerm = term.toLowerCase().trim()
      
      for (const [categoryKey, category] of Object.entries(glosarioIntegral.categories)) {
        if (typeof category === 'object' && category !== null && 'definitions' in category) {
          const definitions = category.definitions as Record<string, string>
          for (const [key, definition] of Object.entries(definitions)) {
            if (key.toLowerCase() === normalizedTerm || 
                key.toLowerCase().includes(normalizedTerm) ||
                normalizedTerm.includes(key.toLowerCase())) {
              results[term] = { 
                type: 'glossary', 
                data: { 
                  definition, 
                  category: category.title as string || categoryKey 
                }
              }
              return
            }
          }
        }
      }
    })
    
    return results
  }
  
  return { 
    findMultipleDefinitions,
    totalKPIs: Object.keys(findKPIDefinition('') || {}).length,
    totalOKRs: Object.keys(findOKRDefinition('') || {}).length 
  }
}

// Componente especializado para mostrar múltiples KPIs en una tabla/lista
interface KPIListTooltipProps {
  kpis: string[]
  className?: string
}

export const KPIListTooltip: React.FC<KPIListTooltipProps> = ({ kpis, className = "" }) => {
  return (
    <div className={`space-y-1 ${className}`}>
      {kpis.map((kpi, index) => (
        <KPIOKRTooltip key={index} term={kpi} type="kpi">
          <span className="inline-block bg-blue-50 text-blue-800 px-2 py-1 rounded text-sm">
            {kpi}
          </span>
        </KPIOKRTooltip>
      ))}
    </div>
  )
}

// Componente especializado para OKRs en tarjetas
interface OKRCardTooltipProps {
  okr: string
  children: React.ReactNode
  className?: string
}

export const OKRCardTooltip: React.FC<OKRCardTooltipProps> = ({ okr, children, className = "" }) => {
  return (
    <KPIOKRTooltip term={okr} type="okr" className={className}>
      {children}
    </KPIOKRTooltip>
  )
}
