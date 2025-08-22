"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import React from 'react'

export interface BaseChartProps {
  title?: string
  description?: string
  className?: string
  children: React.ReactNode
  height?: number
  animate?: boolean
  delay?: number
}

export const BaseChart: React.FC<BaseChartProps> = ({
  title,
  description,
  className,
  children,
  height = 400,
  animate = true,
  delay = 0,
}) => {
  const content = (
    <Card className={cn("w-full", className)} variant="default">
      {(title || description) && (
        <CardHeader>
          {title && <CardTitle className="text-xl">{title}</CardTitle>}
          {description && (
            <p className="text-sm text-gray-600 mt-2">{description}</p>
          )}
        </CardHeader>
      )}
      <CardContent>
        <div style={{ width: '100%', height }} className="flex items-center justify-center">
          {children}
        </div>
      </CardContent>
    </Card>
  )

  if (!animate) {
    return content
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.5,
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      {content}
    </motion.div>
  )
}

// Chart wrapper for consistent spacing and styling
export interface ChartContainerProps {
  className?: string
  children: React.ReactNode
}

export const ChartContainer: React.FC<ChartContainerProps> = ({
  className,
  children,
}) => {
  return (
    <div className={cn(
      "w-full h-full flex items-center justify-center p-4",
      className
    )}>
      {children}
    </div>
  )
}

// Loading placeholder for charts
export const ChartLoading: React.FC<{ height?: number }> = ({ height = 400 }) => {
  return (
    <div 
      className="w-full flex items-center justify-center bg-gray-50 rounded-lg"
      style={{ height }}
    >
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-500">Loading chart...</p>
      </div>
    </div>
  )
}

// Error state for charts
export interface ChartErrorProps {
  height?: number
  message?: string
}

export const ChartError: React.FC<ChartErrorProps> = ({ 
  height = 400, 
  message = "Failed to load chart data" 
}) => {
  return (
    <div 
      className="w-full flex items-center justify-center bg-red-50 rounded-lg border border-red-200"
      style={{ height }}
    >
      <div className="text-center text-red-600">
        <div className="text-xl mb-2">⚠️</div>
        <p>{message}</p>
      </div>
    </div>
  )
}

// Chart legend component
export interface LegendItem {
  label: string
  color: string
  value?: string | number
}

export interface ChartLegendProps {
  items: LegendItem[]
  className?: string
  horizontal?: boolean
}

export const ChartLegend: React.FC<ChartLegendProps> = ({
  items,
  className,
  horizontal = false,
}) => {
  return (
    <div className={cn(
      "flex gap-4 mt-4",
      horizontal ? "flex-row flex-wrap" : "flex-col",
      className
    )}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm text-gray-600">{item.label}</span>
          {item.value && (
            <span className="text-sm font-semibold text-gray-900 ml-auto">
              {item.value}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

// Chart tooltip wrapper
export interface TooltipContentProps {
  label?: string
  payload?: any[]
  active?: boolean
}

export const CustomTooltip: React.FC<TooltipContentProps> = ({
  label,
  payload,
  active,
}) => {
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
      {label && (
        <p className="font-semibold text-gray-900 mb-2">{label}</p>
      )}
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-sm text-gray-600">{entry.name}:</span>
          <span className="text-sm font-semibold text-gray-900">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  )
}
