"use client"

import { maxivaleData } from '@/lib/data/maxivale-data'
import React, { useState } from 'react'

interface GlossaryTooltipProps {
  term: string
  children: React.ReactNode
  className?: string
}

export const GlossaryTooltip: React.FC<GlossaryTooltipProps> = ({ 
  term, 
  children, 
  className = "" 
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const { glosarioIntegral } = maxivaleData
  
  // Search for the term in all glossary categories
  const findDefinition = (searchTerm: string): { definition: string; category: string } | null => {
    const normalizedTerm = searchTerm.toLowerCase().trim()
    
    // Search in all categories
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
    
    // Search in MaxiVale specific terms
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
    
    // Search in acronyms
    for (const [key, definition] of Object.entries(glosarioIntegral.acronyms)) {
      if (key.toLowerCase() === normalizedTerm) {
        return { 
          definition, 
          category: 'Acrónimos' 
        }
      }
    }
    
    return null
  }
  
  const result = findDefinition(term)
  
  // If no definition found, render children without tooltip
  if (!result) {
    return <span className={className}>{children}</span>
  }
  
  return (
    <div className="relative inline-block">
      <span
        className={`cursor-help border-b border-dotted border-blue-500 text-blue-600 hover:text-blue-800 transition-colors ${className}`}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onClick={() => setIsVisible(!isVisible)}
      >
        {children}
      </span>
      
      {isVisible && (
        <div className="absolute z-50 w-80 p-4 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="font-semibold text-gray-900">{term}</div>
            <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {result.category}
            </div>
          </div>
          <div className="text-sm text-gray-700 leading-relaxed">
            {result.definition}
          </div>
          <div className="mt-3 pt-2 border-t border-gray-100">
            <div className="text-xs text-gray-500">
              💡 Haz clic o pasa el cursor sobre términos técnicos para ver definiciones
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Hook para buscar múltiples términos en el glosario
export const useGlossarySearch = (terms: string[]) => {
  const { glosarioIntegral } = maxivaleData
  
  const searchMultipleTerms = (searchTerms: string[]) => {
    const results: Record<string, { definition: string; category: string }> = {}
    
    searchTerms.forEach(term => {
      const normalizedTerm = term.toLowerCase().trim()
      
      // Search in all categories
      for (const [categoryKey, category] of Object.entries(glosarioIntegral.categories)) {
        if (typeof category === 'object' && category !== null && 'definitions' in category) {
          const definitions = category.definitions as Record<string, string>
          for (const [key, definition] of Object.entries(definitions)) {
            if (key.toLowerCase() === normalizedTerm || 
                key.toLowerCase().includes(normalizedTerm) ||
                normalizedTerm.includes(key.toLowerCase())) {
              results[term] = { 
                definition, 
                category: category.title as string || categoryKey 
              }
              break
            }
          }
        }
        if (results[term]) break
      }
      
      // Search in MaxiVale specific terms if not found
      if (!results[term]) {
        for (const [key, definition] of Object.entries(glosarioIntegral.maxivaleSpecific)) {
          if (key.toLowerCase() === normalizedTerm || 
              key.toLowerCase().includes(normalizedTerm) ||
              normalizedTerm.includes(key.toLowerCase())) {
            results[term] = { 
              definition, 
              category: 'MaxiVale Específico' 
            }
            break
          }
        }
      }
      
      // Search in acronyms if not found
      if (!results[term]) {
        for (const [key, definition] of Object.entries(glosarioIntegral.acronyms)) {
          if (key.toLowerCase() === normalizedTerm) {
            results[term] = { 
              definition, 
              category: 'Acrónimos' 
            }
            break
          }
        }
      }
    })
    
    return results
  }
  
  return { searchMultipleTerms, totalDefinitions: Object.keys(glosarioIntegral.categories).length + Object.keys(glosarioIntegral.maxivaleSpecific).length + Object.keys(glosarioIntegral.acronyms).length }
}
