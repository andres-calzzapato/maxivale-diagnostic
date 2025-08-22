"use client"

import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Grid3X3, Home, Printer } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export interface SlideLayoutProps {
  slideNumber: number
  totalSlides?: number
  title: string
  subtitle?: string
  children: React.ReactNode
  variant?: 'hero' | 'content' | 'visual' | 'comparison'
  className?: string
  showNavigation?: boolean
  showProgress?: boolean
}

const TOTAL_SLIDES = 45

export const SlideLayout: React.FC<SlideLayoutProps> = ({
  slideNumber,
  totalSlides = TOTAL_SLIDES,
  title,
  subtitle,
  children,
  variant = 'content',
  className,
  showNavigation = true,
  showProgress = true,
}) => {
  const progress = (slideNumber / totalSlides) * 100
  const prevSlide = slideNumber > 1 ? slideNumber - 1 : null
  const nextSlide = slideNumber < totalSlides ? slideNumber + 1 : null

  const getVariantClasses = () => {
    switch (variant) {
      case 'hero':
        return 'bg-gradient-to-br from-gray-50 via-white to-blue-50 text-center'
      case 'visual':
        return 'bg-gradient-to-br from-white to-gray-50'
      case 'comparison':
        return 'bg-gradient-to-br from-gray-50 to-white'
      default:
        return 'bg-gradient-to-br from-white via-gray-50 to-white'
    }
  }

  return (
    <div className={cn(
      "min-h-screen flex flex-col relative overflow-hidden",
      getVariantClasses(),
      className
    )}>
      {/* Progress Bar */}
      {showProgress && (
        <div className="fixed top-0 left-0 w-full z-50">
          <Progress value={progress} className="h-1 rounded-none" />
        </div>
      )}

      {/* Navigation */}
      {showNavigation && (
        <motion.nav 
          className="fixed top-4 right-4 z-40 flex items-center gap-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link href="/">
            <Button variant="glass" size="icon" className="shadow-lg">
              <Home className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/overview">
            <Button variant="glass" size="icon" className="shadow-lg">
              <Grid3X3 className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/print">
            <Button variant="glass" size="icon" className="shadow-lg">
              <Printer className="h-4 w-4" />
            </Button>
          </Link>
        </motion.nav>
      )}

      {/* Slide Header */}
      <motion.header 
        className={cn(
          "px-8 pt-12 pb-6",
          variant === 'hero' ? 'text-center' : ''
        )}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                {slideNumber.toString().padStart(2, '0')} / {totalSlides.toString().padStart(2, '0')}
              </div>
              <div className="text-sm text-gray-500">MaxiVale Diagnostic 2025</div>
            </div>
            
            {variant !== 'hero' && (
              <div className="text-sm text-gray-500">
                AI-First Transformation
              </div>
            )}
          </div>
          
          <h1 className={cn(
            "font-bold text-gray-900 leading-tight mb-4",
            variant === 'hero' ? 'text-5xl lg:text-6xl' : 'text-3xl lg:text-4xl'
          )}>
            {title}
          </h1>
          
          {subtitle && (
            <p className={cn(
              "text-gray-600 leading-relaxed",
              variant === 'hero' ? 'text-xl max-w-3xl mx-auto' : 'text-lg max-w-4xl'
            )}>
              {subtitle}
            </p>
          )}
        </div>
      </motion.header>

      {/* Slide Content */}
      <motion.main 
        className="flex-1 px-8 pb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="max-w-7xl mx-auto h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={slideNumber}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.main>

      {/* Navigation Controls */}
      {showNavigation && (
        <motion.div 
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center gap-4 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-white/20">
            {prevSlide ? (
              <Link href={`/slide/${prevSlide}`}>
                <Button variant="ghost" size="sm" className="rounded-full">
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
              </Link>
            ) : (
              <Button variant="ghost" size="sm" disabled className="rounded-full opacity-50">
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
            )}
            
            <div className="text-sm text-gray-600 px-4">
              {slideNumber} of {totalSlides}
            </div>
            
            {nextSlide ? (
              <Link href={`/slide/${nextSlide}`}>
                <Button variant="ghost" size="sm" className="rounded-full">
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            ) : (
              <Button variant="ghost" size="sm" disabled className="rounded-full opacity-50">
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            )}
          </div>
        </motion.div>
      )}

      {/* Keyboard Navigation */}
      <div className="sr-only">
        {prevSlide && (
          <Link href={`/slide/${prevSlide}`} aria-label="Previous slide">
            Previous
          </Link>
        )}
        {nextSlide && (
          <Link href={`/slide/${nextSlide}`} aria-label="Next slide">
            Next
          </Link>
        )}
      </div>
    </div>
  )
}

// Hook for keyboard navigation
export const useKeyboardNavigation = (slideNumber: number, totalSlides: number = TOTAL_SLIDES) => {
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          if (slideNumber > 1) {
            window.location.href = `/slide/${slideNumber - 1}`
          }
          break
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          event.preventDefault()
          if (slideNumber < totalSlides) {
            window.location.href = `/slide/${slideNumber + 1}`
          }
          break
        case 'Home':
          window.location.href = '/'
          break
        case 'Escape':
          window.location.href = '/'
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [slideNumber, totalSlides])
}
