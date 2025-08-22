import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value / 100)
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'crítico':
    case 'critico':
      return 'bg-red-100 text-red-800 border-red-200'
    case 'alto':
      return 'bg-orange-100 text-orange-800 border-orange-200'
    case 'medio':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    case 'bajo':
      return 'bg-green-100 text-green-800 border-green-200'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

export function getPriorityColor(priority: number): string {
  if (priority <= 3) return 'bg-red-500'
  if (priority <= 6) return 'bg-orange-500'
  if (priority <= 9) return 'bg-yellow-500'
  return 'bg-green-500'
}

export function getLevelColor(level: number): string {
  if (level <= 1) return 'text-red-600'
  if (level <= 2) return 'text-orange-600'
  if (level <= 3) return 'text-yellow-600'
  if (level <= 4) return 'text-blue-600'
  return 'text-green-600'
}

export function getReadinessLevel(readiness: string): {
  level: number
  color: string
  description: string
} {
  switch (readiness.toLowerCase()) {
    case 'muy alta':
      return { level: 5, color: 'text-green-600', description: 'Excellent readiness' }
    case 'alta':
      return { level: 4, color: 'text-blue-600', description: 'High readiness' }
    case 'media':
      return { level: 3, color: 'text-yellow-600', description: 'Medium readiness' }
    case 'baja':
      return { level: 2, color: 'text-orange-600', description: 'Low readiness' }
    case 'muy baja':
      return { level: 1, color: 'text-red-600', description: 'Very low readiness' }
    default:
      return { level: 0, color: 'text-gray-600', description: 'Unknown' }
  }
}

export function calculateProgress(current: number, target: number): number {
  return Math.min((current / target) * 100, 100)
}

export function getGradientClass(index: number): string {
  const gradients = [
    'from-blue-500 to-purple-600',
    'from-purple-500 to-pink-600',
    'from-pink-500 to-red-600',
    'from-red-500 to-orange-600',
    'from-orange-500 to-yellow-600',
    'from-yellow-500 to-green-600',
    'from-green-500 to-teal-600',
    'from-teal-500 to-cyan-600',
    'from-cyan-500 to-blue-600',
  ]
  return gradients[index % gradients.length]
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function generateStaggerDelay(index: number, baseDelay: number = 100): number {
  return index * baseDelay
}

export function formatTimeline(timeline: string): string {
  return timeline.replace(/meses?/g, 'months').replace(/mes/g, 'month')
}

export function parseInvestmentRange(range: string): { min: number; max: number } {
  const matches = range.match(/\$?([\d,]+)-?([\d,]+)/g)
  if (!matches) return { min: 0, max: 0 }
  
  const numbers = matches[0].replace(/[$,]/g, '').split('-')
  return {
    min: parseInt(numbers[0] || '0'),
    max: parseInt(numbers[1] || numbers[0] || '0')
  }
}

export function getKpiFrequencyColor(frequency: string): string {
  switch (frequency.toLowerCase()) {
    case 'tiempo real':
      return 'bg-red-100 text-red-800'
    case 'diario':
      return 'bg-orange-100 text-orange-800'
    case 'semanal':
      return 'bg-yellow-100 text-yellow-800'
    case 'mensual':
      return 'bg-blue-100 text-blue-800'
    case 'trimestral':
      return 'bg-green-100 text-green-800'
    case 'semestral':
      return 'bg-purple-100 text-purple-800'
    case 'anual':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function generateSlideId(slideNumber: number): string {
  return slideNumber.toString().padStart(2, '0')
}

export function parseSlideRange(range: string): number[] {
  if (range.includes('-')) {
    const [start, end] = range.split('-').map(Number)
    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }
  return [Number(range)]
}

export const SLIDE_TRANSITIONS = {
  duration: 0.3,
  ease: [0.25, 0.1, 0.25, 1],
} as const

export const ANIMATION_VARIANTS = {
  slideIn: {
    initial: { x: '100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '-100%', opacity: 0 },
  },
  fadeIn: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  scaleIn: {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.9, opacity: 0 },
  },
  stagger: {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
} as const
