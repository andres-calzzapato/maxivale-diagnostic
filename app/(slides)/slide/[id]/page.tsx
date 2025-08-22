import { notFound } from 'next/navigation'
import React from 'react'
import { SlideWrapper } from './slide-wrapper'

// Import slide components
import { Slide01Hero } from '@/components/slides/slide-01-hero'
import { Slide02ExecutiveSummary } from '@/components/slides/slide-02-executive-summary'
import { Slide03Classifications } from '@/components/slides/slide-03-classifications'
import { Slide04CurrentStateOverview } from '@/components/slides/slide-04-current-state-overview'
import { Slide05CurrentTechStack } from '@/components/slides/slide-05-current-tech-stack'
import { Slide06OrganizationalTeam } from '@/components/slides/slide-06-organizational-team'
import { Slide07CurrentLimitations } from '@/components/slides/slide-07-current-limitations'
import { Slide08AiReadinessGaps } from '@/components/slides/slide-08-ai-readiness-gaps'
import { Slide09ProposedStackOverview } from '@/components/slides/slide-09-proposed-stack-overview'
import { Slide10CoreArchitecture } from '@/components/slides/slide-10-core-architecture'
import { Slide11AiFirstDevelopment } from '@/components/slides/slide-11-ai-first-development'
import { Slide12MLDataScience } from '@/components/slides/slide-12-ml-data-science'
import { Slide13SecurityCompliance } from '@/components/slides/slide-13-security-compliance'
import { Slide14TechnicalFundamentals } from '@/components/slides/slide-14-technical-fundamentals'
import { Slide15DevOpsCICD } from '@/components/slides/slide-15-devops-cicd'
import { Slide16TechnicalFundamentalsEvaluation } from '@/components/slides/slide-16-technical-fundamentals-evaluation'
import { Slide17DevOpsCICDEvaluation } from '@/components/slides/slide-17-devops-cicd-evaluation'
import { Slide18SecurityAIEvaluation } from '@/components/slides/slide-18-security-ai-evaluation'
import { Slide19SwotAnalysis } from '@/components/slides/slide-19-swot-analysis'
import { Slide20SWOTDetailed } from '@/components/slides/slide-20-swot-detailed'
import { Slide21CriticalAreasOverview } from '@/components/slides/slide-21-critical-areas-overview'
import { Slide22CriticalAreasOverview } from '@/components/slides/slide-22-critical-areas-overview'
import { Slide23CriticalAreasImmediate } from '@/components/slides/slide-23-critical-areas-immediate'
import { Slide24CriticalAreasTechnology } from '@/components/slides/slide-24-critical-areas-technology'
import { Slide25CriticalAreasPersonnel } from '@/components/slides/slide-25-critical-areas-personnel'
import { Slide26CriticalAreasAICompliance } from '@/components/slides/slide-26-critical-areas-ai-compliance'
import { Slide32KPIsSystem } from '@/components/slides/slide-32-kpis-system'
import { Slide33KPIsSystemOverview } from '@/components/slides/slide-33-kpis-system-overview'
import { Slide34KPIsByResponsibility } from '@/components/slides/slide-34-kpis-by-responsibility'
import { Slide35KPIsImplementation } from '@/components/slides/slide-35-kpis-implementation'
import Slide36OkrsOverview from '@/components/slides/slide-36-okrs-overview'
import Slide37ExecutiveOkrs from '@/components/slides/slide-37-executive-okrs'
import Slide38OperationalOkrs from '@/components/slides/slide-38-operational-okrs'
import Slide39OrganigramaOverview from '@/components/slides/slide-39-organigrama-overview'
import Slide40CLevelStructure from '@/components/slides/slide-40-clevel-structure'
import Slide41FunctionalTeams from '@/components/slides/slide-41-functional-teams'
import { Slide42ImplementationRoadmap } from '@/components/slides/slide-42-implementation-roadmap'
import { Slide43ImplementationRoadmapPhases } from '@/components/slides/slide-43-implementation-roadmap-phases'
import { Slide44ImplementationROISuccess } from '@/components/slides/slide-44-implementation-roi-success'
import { Slide45FinalConclusions } from '@/components/slides/slide-45-final-conclusions'

// Import new slides (27-31)
import { Slide27CriticalAreasOverview } from '@/components/slides/slide-27-critical-areas-overview'
import { Slide28CriticalAreasImmediate } from '@/components/slides/slide-28-critical-areas-immediate'
import { Slide29PlatformsProducts } from '@/components/slides/slide-29-platforms-products'
import { Slide30GlossaryAITerms } from '@/components/slides/slide-30-glossary-ai-terms'
import { Slide31TransformationTimeline } from '@/components/slides/slide-31-transformation-timeline'

// Import missing slides
import { Slide31GlossaryExpanded } from '@/components/slides/slide-31-glossary-expanded'
import { Slide33KPIsDetailedCategories } from '@/components/slides/slide-33-kpis-detailed-categories'
import { Slide34KPIsFrequencyMatrix } from '@/components/slides/slide-34-kpis-frequency-matrix'
import { Slide37OKRsByRoleDetailed } from '@/components/slides/slide-37-okrs-by-role-detailed'
import { Slide40PersonalAssessment } from '@/components/slides/slide-40-personal-assessment'
import { Slide41ROICalculator } from '@/components/slides/slide-41-roi-calculator'

// Components for slides 46-51 are already imported above

interface SlidePageProps {
  params: {
    id: string
  }
}

const slideComponents: Record<number, React.ComponentType> = {
  1: Slide01Hero,
  2: Slide02ExecutiveSummary,
  3: Slide03Classifications,
  4: Slide04CurrentStateOverview,
  5: Slide05CurrentTechStack,
  6: Slide06OrganizationalTeam,
  7: Slide07CurrentLimitations,
  8: Slide08AiReadinessGaps,
  9: Slide09ProposedStackOverview,
  10: Slide10CoreArchitecture,
  11: Slide11AiFirstDevelopment,
  12: Slide12MLDataScience,
  13: Slide13SecurityCompliance,
  14: Slide14TechnicalFundamentals,
  15: Slide15DevOpsCICD,
  16: Slide16TechnicalFundamentalsEvaluation,
  17: Slide17DevOpsCICDEvaluation,
  18: Slide18SecurityAIEvaluation,
  19: Slide19SwotAnalysis,
  20: Slide20SWOTDetailed,
  21: Slide21CriticalAreasOverview,
  22: Slide22CriticalAreasOverview,
  23: Slide23CriticalAreasImmediate,
  24: Slide24CriticalAreasTechnology,
  25: Slide25CriticalAreasPersonnel,
  26: Slide26CriticalAreasAICompliance,
  27: Slide27CriticalAreasOverview,
  28: Slide28CriticalAreasImmediate,
  29: Slide29PlatformsProducts,
  30: Slide30GlossaryAITerms,
  31: Slide31GlossaryExpanded,
  32: Slide32KPIsSystem,
  33: Slide33KPIsDetailedCategories,
  34: Slide34KPIsFrequencyMatrix,
  35: Slide35KPIsImplementation,
  36: Slide36OkrsOverview,
  37: Slide37OKRsByRoleDetailed,
  38: Slide38OperationalOkrs,
  39: Slide39OrganigramaOverview,
  40: Slide40PersonalAssessment,
  41: Slide41ROICalculator,
  42: Slide42ImplementationRoadmap,
  43: Slide43ImplementationRoadmapPhases,
  44: Slide44ImplementationROISuccess,
  45: Slide45FinalConclusions,
  // Old slides mapped to new structure  
  46: Slide31TransformationTimeline, // Timeline moved
  47: Slide33KPIsSystemOverview, // Original KPI overview
  48: Slide34KPIsByResponsibility, // Original responsibility mapping
  49: Slide37ExecutiveOkrs, // Original executive OKRs
  50: Slide40CLevelStructure, // Original C-level structure
  51: Slide41FunctionalTeams, // Original functional teams
}

const slideTitles: Record<number, { title: string; subtitle?: string; variant?: 'hero' | 'content' | 'visual' | 'comparison' }> = {
  1: { 
    title: "MaxiVale Diagnostic 2025", 
    subtitle: "Comprehensive Technology Assessment and AI-First Transformation Roadmap",
    variant: 'hero'
  },
  2: { 
    title: "Executive Summary", 
    subtitle: "Key findings and strategic overview of MaxiVale's current state and transformation opportunities",
    variant: 'content'
  },
  3: { 
    title: "Key Classifications", 
    subtitle: "Risk assessment, timeline estimation, and AI-readiness evaluation",
    variant: 'visual'
  },
  4: {
    title: "Current State Overview",
    subtitle: "Assessment of existing systems, team composition and maturity levels",
    variant: 'content'
  },
  5: {
    title: "Current Technology Stack",
    subtitle: "Analysis of existing technology infrastructure and limitations",
    variant: 'visual'
  },
  6: {
    title: "Organizational Team Assessment",
    subtitle: "Current team structure, roles and competency evaluation",
    variant: 'content'
  },
  7: {
    title: "Current Limitations",
    subtitle: "Critical gaps and constraints in existing systems and processes",
    variant: 'visual'
  },
  8: {
    title: "AI Readiness Gaps",
    subtitle: "Analysis of gaps preventing AI-first development adoption",
    variant: 'content'
  },
  9: {
    title: "Proposed Technology Stack Overview",
    subtitle: "Comprehensive view of the recommended AI-first technology architecture",
    variant: 'visual'
  },
  10: {
    title: "Core Architecture & Platform",
    subtitle: "Foundation technologies: GCP, Kubernetes, and infrastructure components",
    variant: 'visual'
  },
  11: {
    title: "AI-First Development Framework",
    subtitle: "Modern development tools and AI-integrated workflows",
    variant: 'content'
  },
  12: {
    title: "Machine Learning & Data Science",
    subtitle: "MLOps platform and data science infrastructure",
    variant: 'visual'
  },
  13: {
    title: "Security & Compliance",
    subtitle: "Zero Trust architecture and regulatory compliance framework",
    variant: 'content'
  },
  14: {
    title: "Technical Fundamentals",
    subtitle: "Development frameworks, databases, and core technologies",
    variant: 'visual'
  },
  15: {
    title: "DevOps & CI/CD",
    subtitle: "Automation, deployment, and operational excellence",
    variant: 'content'
  },
  16: {
    title: "Technical Fundamentals - Detailed Evaluation",
    subtitle: "In-depth assessment of development and database capabilities",
    variant: 'content'
  },
  17: {
    title: "DevOps & CI/CD - Detailed Evaluation",
    subtitle: "Infrastructure, automation, and operational maturity assessment",
    variant: 'content'
  },
  18: {
    title: "Security & AI - Detailed Evaluation",
    subtitle: "Security posture and AI-readiness detailed analysis",
    variant: 'content'
  },
  19: {
    title: "SWOT Analysis",
    subtitle: "Strengths, Weaknesses, Opportunities, and Threats assessment",
    variant: 'visual'
  },
  20: {
    title: "SWOT Analysis - Detailed",
    subtitle: "In-depth analysis of strategic position and market opportunities",
    variant: 'content'
  },
  21: {
    title: "Critical Opportunity Areas",
    subtitle: "Priority areas for immediate transformation and improvement",
    variant: 'visual'
  },
  22: {
    title: "Critical Areas Overview",
    subtitle: "Strategic view of transformation opportunities and challenges",
    variant: 'content'
  },
  23: {
    title: "Critical Areas - Immediate Actions",
    subtitle: "Urgent interventions required for operational stability",
    variant: 'content'
  },
  24: {
    title: "Critical Areas - Technology",
    subtitle: "Technology infrastructure improvements and modernization",
    variant: 'content'
  },
  25: {
    title: "Critical Areas - Personnel",
    subtitle: "Human capital development and capacity building",
    variant: 'content'
  },
  26: {
    title: "Critical Areas - AI & Compliance",
    subtitle: "AI adoption strategies and regulatory compliance requirements",
    variant: 'content'
  },
  27: {
    title: "Critical Areas Overview",
    subtitle: "11 critical opportunity areas requiring immediate attention",
    variant: 'visual'
  },
  28: {
    title: "Critical Areas - Immediate Actions",
    subtitle: "90-day action plan for critical interventions and risk mitigation",
    variant: 'content'
  },
  29: {
    title: "Platforms, Products & Modules",
    subtitle: "Complete ecosystem transformation from legacy to AI-driven architecture",
    variant: 'content'
  },
  30: {
    title: "Glossary & AI Technical Terms",
    subtitle: "Core technical terms for understanding AI-First transformation",
    variant: 'content'
  },
  31: {
    title: "Glosario Integral MaxiVale AI-First",
    subtitle: "Comprehensive technical dictionary with 50+ terms across 8 categories",
    variant: 'content'
  },
  32: {
    title: "KPIs System",
    subtitle: "Key Performance Indicators framework and measurement strategy",
    variant: 'visual'
  },
  33: {
    title: "Sistema de KPIs MaxiVale 2025+",
    subtitle: "112 KPIs distribuidos en 8 categorías estratégicas con datos reales",
    variant: 'visual'
  },
  34: {
    title: "Matriz de Frecuencias KPI MaxiVale",
    subtitle: "Distribución de KPIs por periodicidad de medición y categoría",
    variant: 'visual'
  },
  35: {
    title: "KPIs Implementation Roadmap",
    subtitle: "Phased approach for implementing the performance measurement system",
    variant: 'content'
  },
  36: {
    title: "OKRs Overview",
    subtitle: "Objectives and Key Results framework for strategic alignment",
    variant: 'visual'
  },
  37: {
    title: "OKRs MaxiVale 2025+ por Rol",
    subtitle: "OKRs estratégicos detallados por nivel organizacional con KPIs críticos",
    variant: 'content'
  },
  38: {
    title: "Operational OKRs",
    subtitle: "Operational objectives for department heads and team leaders",
    variant: 'content'
  },
  39: {
    title: "Proposed Organizational Structure",
    subtitle: "New organizational design to support AI-first transformation",
    variant: 'visual'
  },
  40: {
    title: "Evaluación de Personal MaxiVale",
    subtitle: "Estado actual del equipo y plan de contrataciones críticas",
    variant: 'content'
  },
  41: {
    title: "Calculadora ROI - Transformación MaxiVale",
    subtitle: "Análisis financiero de retorno sobre inversión de la modernización",
    variant: 'visual'
  },
  42: {
    title: "Implementation Roadmap",
    subtitle: "Comprehensive timeline for digital transformation execution",
    variant: 'visual'
  },
  43: {
    title: "Implementation Phases",
    subtitle: "Detailed breakdown of transformation phases and milestones",
    variant: 'content'
  },
  44: {
    title: "ROI & Success Metrics",
    subtitle: "Expected returns and success measurements for the transformation",
    variant: 'visual'
  },
  45: {
    title: "Final Conclusions",
    subtitle: "Executive recommendations and next steps for MaxiVale's transformation",
    variant: 'content'
  },
  46: {
    title: "Transformation Timeline",
    subtitle: "8-month roadmap from critical areas to AI-First leadership",
    variant: 'visual'
  },
  47: {
    title: "KPIs System Overview",
    subtitle: "Comprehensive performance measurement framework across 8 strategic categories",
    variant: 'content'
  },
  48: {
    title: "KPIs by Organizational Responsibility", 
    subtitle: "Performance indicators aligned with roles and governance structure",
    variant: 'visual'
  },
  49: {
    title: "Executive OKRs",
    subtitle: "Strategic objectives for C-level leadership and key executives",
    variant: 'content'
  },
  50: {
    title: "C-Level Structure",
    subtitle: "Executive leadership roles and responsibilities in the new organization", 
    variant: 'content'
  },
  51: {
    title: "Functional Teams",
    subtitle: "Specialized teams and departments supporting business objectives",
    variant: 'content'
  },
}

export default function SlidePage({ params }: SlidePageProps) {
  const slideNumber = parseInt(params.id, 10)
  
  // Validate slide number
  if (isNaN(slideNumber) || slideNumber < 1 || slideNumber > 51) {
    notFound()
  }

  // Get slide component
  const SlideComponent = slideComponents[slideNumber]
  
  // Get slide metadata
  const slideData = slideTitles[slideNumber] || {
    title: `Slide ${slideNumber}`,
    subtitle: "Content in development",
    variant: 'content' as const
  }

  return (
    <SlideWrapper
      slideNumber={slideNumber}
      title={slideData.title}
      subtitle={slideData.subtitle}
      variant={slideData.variant}
    >
      {SlideComponent ? (
        <SlideComponent />
      ) : (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="text-6xl mb-4">🚧</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Slide {slideNumber} In Development
            </h2>
            <p className="text-gray-600">
              This slide is being created. Please check back soon.
            </p>
          </div>
        </div>
      )}
    </SlideWrapper>
  )
}

// Generate static params for all slides
export async function generateStaticParams() {
  const slides = Array.from({ length: 51 }, (_, i) => ({
    id: (i + 1).toString()
  }))
  
  return slides
}

// Metadata for each slide
export async function generateMetadata({ params }: SlidePageProps) {
  const slideNumber = parseInt(params.id, 10)
  const slideData = slideTitles[slideNumber]
  
  if (!slideData) {
    return {
      title: `Slide ${slideNumber} - MaxiVale Diagnostic 2025`,
      description: "MaxiVale diagnostic presentation slide"
    }
  }

  return {
    title: `${slideData.title} - MaxiVale Diagnostic 2025`,
    description: slideData.subtitle || "MaxiVale diagnostic presentation slide"
  }
}
