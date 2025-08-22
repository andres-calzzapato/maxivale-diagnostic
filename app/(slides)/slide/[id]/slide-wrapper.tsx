"use client"

import { SlideLayout, useKeyboardNavigation } from '@/components/layout/slide-layout'
import React from 'react'

interface SlideWrapperProps {
  slideNumber: number
  title: string
  subtitle?: string
  variant?: 'hero' | 'content' | 'visual' | 'comparison'
  children: React.ReactNode
}

export function SlideWrapper({ 
  slideNumber, 
  title, 
  subtitle, 
  variant = 'content',
  children 
}: SlideWrapperProps) {
  // Enable keyboard navigation
  useKeyboardNavigation(slideNumber)

  return (
    <SlideLayout
      slideNumber={slideNumber}
      title={title}
      subtitle={subtitle}
      variant={variant}
    >
      {children}
    </SlideLayout>
  )
}
