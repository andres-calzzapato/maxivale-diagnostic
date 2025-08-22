"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Brain, CheckCircle, Database, GitBranch, LineChart, Shield, Target, TrendingUp, Users, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export const Slide12MLDataScience: React.FC = () => {
  const mlComponents = [
    {
      title: "Apache Airflow",
      icon: GitBranch,
      category: "Data Orchestration",
      color: "bg-blue-500",
      current: "ETL manual, procesos ad-hoc",
      proposed: "Orquestación automatizada de workflows",
      capabilities: [
        "Orquestación workflows scoring crediticio",
        "Pipelines automatizados de datos",
        "Scheduling inteligente de procesos",
        "Monitoring y alertas automáticas",
        "Integration con APIs bancarias (BBVA, STP)"
      ],
      useCases: [
        "Conciliación automática diaria",
        "Actualización scoring crediticio",
        "Reportes regulatorios automáticos",
        "Data quality monitoring"
      ]
    },
    {
      title: "MLflow",
      icon: Target,
      category: "MLOps Platform",
      color: "bg-green-500",
      current: "Sin pipeline ML, modelos ad-hoc",
      proposed: "MLOps completo para gestión de modelos",
      capabilities: [
        "Gestión del ciclo de vida de modelos ML",
        "Deployment continuo de modelos",
        "Versionado y tracking de experimentos",
        "Model registry centralizado",
        "A/B testing de modelos"
      ],
      useCases: [
        "Modelos de scoring alternativo",
        "Detección de fraude en tiempo real",
        "Predicción de morosidad",
        "Optimización de cobranza"
      ]
    },
    {
      title: "Scikit-learn + Bun + TypeScript",
      icon: Brain,
      category: "ML Engine",
      color: "bg-purple-500",
      current: "Sin modelos ML, decisiones manuales",
      proposed: "Algoritmos ML para scoring y clasificación",
      capabilities: [
        "Algoritmos ML para scoring alternativo",
        "Clasificación y modelos de fraude",
        "APIs ultra-rápidas con Bun + TypeScript",
        "Real-time inference",
        "Model explainability"
      ],
      useCases: [
        "Scoring crediticio alternativo",
        "Detección transacciones sospechosas",
        "Segmentación de clientes",
        "Predicción de churn"
      ]
    },
    {
      title: "Jupyter Hub",
      icon: BarChart3,
      category: "Data Science Platform",
      color: "bg-orange-500",
      current: "Análisis manual en Excel",
      proposed: "Plataforma colaborativa para desarrollo de modelos",
      capabilities: [
        "Plataforma colaborativa para DS team",
        "Experimentación y desarrollo de modelos",
        "Data exploration y visualization",
        "Prototype to production pipeline",
        "Shared compute resources"
      ],
      useCases: [
        "Desarrollo de modelos scoring",
        "Análisis exploratorio de datos",
        "Investigación de patrones fraude",
        "Optimización de portfolios"
      ]
    }
  ]

  const dataFlow = [
    {
      step: "1",
      title: "Data Ingestion",
      description: "Apache Airflow ingiere datos de múltiples fuentes",
      icon: Database,
      color: "bg-blue-500",
      sources: ["BBVA APIs", "STP", "Buró de Crédito", "Apps móviles"]
    },
    {
      step: "2",
      title: "Data Processing",
      description: "ETL automático con calidad y transformación",
      icon: GitBranch,
      color: "bg-green-500",
      sources: ["Data cleaning", "Feature engineering", "Validation"]
    },
    {
      step: "3",
      title: "Model Training",
      description: "MLflow gestiona training y experimentos",
      icon: Brain,
      color: "bg-purple-500",
      sources: ["Scikit-learn", "AutoML", "Hyperparameter tuning"]
    },
    {
      step: "4",
      title: "Model Deployment",
      description: "Bun + TypeScript APIs en producción",
      icon: Target,
      color: "bg-orange-500",
      sources: ["Real-time scoring", "Batch prediction", "A/B testing"]
    },
    {
      step: "5",
      title: "Monitoring",
      description: "Observabilidad completa de modelos",
      icon: LineChart,
      color: "bg-cyan-500",
      sources: ["Model drift", "Performance metrics", "Business impact"]
    }
  ]

  const mlUseCases = [
    {
      title: "Scoring Crediticio Alternativo",
      icon: TrendingUp,
      priority: "High",
      timeline: "3-4 meses",
      impact: "25% mejora en aprobaciones",
      description: "Modelos ML para evaluar riesgo crediticio usando datos alternativos",
      features: [
        "Análisis de comportamiento transaccional",
        "Scoring basado en datos de geolocalización",
        "Evaluación de patrones de pago históricos",
        "Integration con buró de crédito digital"
      ],
      businessValue: "Incremento de cartera con menor riesgo"
    },
    {
      title: "Incrementos Inteligentes de Línea",
      icon: Target,
      priority: "High", 
      timeline: "2-3 meses",
      impact: "30% incremento en utilización",
      description: "Sistema automático para incrementar líneas de crédito basado en comportamiento",
      features: [
        "Análisis predictivo de capacidad de pago",
        "Scoring dinámico en tiempo real",
        "Automatización de proceso de aprobación",
        "Optimización de timing de oferta"
      ],
      businessValue: "Mayor penetración y retención de clientes"
    },
    {
      title: "Detección de Fraude en Tiempo Real",
      icon: Shield,
      priority: "Critical",
      timeline: "2-3 meses", 
      impact: "90% reducción fraude",
      description: "Sistema de detección de transacciones sospechosas y prevención de fraude",
      features: [
        "Análisis de patrones transaccionales anómalos",
        "Geolocation fraud detection",
        "Behavioral biometrics",
        "Real-time risk scoring"
      ],
      businessValue: "Protección de activos y cumplimiento regulatorio"
    },
    {
      title: "Cobranza Inteligente",
      icon: Users,
      priority: "Medium",
      timeline: "4-6 meses",
      impact: "35% mejora recuperación",
      description: "Optimización de estrategias de cobranza usando analytics predictivos",
      features: [
        "Predicción de propensity to pay",
        "Optimización de canales de contacto",
        "Timing óptimo para gestiones",
        "Personalización de estrategias"
      ],
      businessValue: "Mejora en recuperación de cartera vencida"
    }
  ]

  const implementationRoadmap = [
    {
      phase: "Fase 1: Data Foundation (Meses 1-2)",
      items: [
        "Setup de Apache Airflow para data pipelines",
        "Implementación de data warehouse con MariaDB",
        "Establecimiento de data quality frameworks",
        "Integration inicial con APIs bancarias",
        "Setup de Jupyter Hub para data science team"
      ]
    },
    {
      phase: "Fase 2: ML Platform (Meses 3-4)",
      items: [
        "Implementación de MLflow para model management",
        "Desarrollo de primeros modelos de scoring",
        "Setup de Bun + TypeScript para model serving",
        "Implementación de fraud detection básico",
        "A/B testing framework para modelos"
      ]
    },
    {
      phase: "Fase 3: Advanced Analytics (Meses 5-6)",
      items: [
        "Modelos avanzados de scoring alternativo",
        "Sistema de incrementos inteligentes",
        "Advanced fraud detection con deep learning",
        "Predictive analytics para cobranza",
        "Real-time decision engine"
      ]
    }
  ]

  const businessImpact = [
    {
      metric: "Aprobación de Créditos",
      current: "Scoring tradicional limitado",
      target: "Scoring alternativo AI",
      improvement: "25% más aprobaciones",
      roi: "3.5x incremento revenue"
    },
    {
      metric: "Detección de Fraude",
      current: "Manual, reactive",
      target: "Real-time AI detection",
      improvement: "90% reducción fraude",
      roi: "5x reducción pérdidas"
    },
    {
      metric: "Eficiencia Cobranza",
      current: "Estrategias genéricas",
      target: "Cobranza personalizada AI",
      improvement: "35% mejor recuperación",
      roi: "2.8x mejora en recuperación"
    },
    {
      metric: "Time-to-Decision",
      current: "2-3 días promedio",
      target: "Real-time decisioning",
      improvement: "95% reducción tiempo",
      roi: "Mejora experiencia cliente"
    }
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-full mb-6">
          <Brain className="h-5 w-5" />
          Machine Learning y Data Science
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Plataforma ML para Scoring Crediticio e Inteligencia de Negocio
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Stack completo de ML y Data Science: 
          <span className="font-semibold text-blue-600"> Apache Airflow</span>, 
          <span className="font-semibold text-green-600"> MLflow</span>, 
          <span className="font-semibold text-purple-600"> Scikit-learn</span> y 
          <span className="font-semibold text-orange-600"> Jupyter Hub</span> para 
          <span className="font-semibold text-red-600"> scoring alternativo</span> y 
          <span className="font-semibold text-blue-600"> detección de fraude</span>.
        </p>
      </motion.div>

      {/* ML Components Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {mlComponents.map((component, index) => {
          const IconComponent = component.icon
          return (
            <motion.div
              key={component.title}
              variants={fadeInUp}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${component.color} rounded-xl p-3`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{component.title}</CardTitle>
                      <Badge variant="outline" className="mt-1">{component.category}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Current vs Proposed */}
                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Actual:</div>
                        <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{component.current}</div>
                      </div>
                      
                      <div className="flex justify-center">
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Con ML:</div>
                        <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{component.proposed}</div>
                      </div>
                    </div>

                    {/* Capabilities */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Capacidades:</div>
                      <ul className="space-y-1">
                        {component.capabilities.slice(0, 3).map((capability, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                            {capability}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Use Cases */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Casos de Uso:</div>
                      <div className="flex flex-wrap gap-1">
                        {component.useCases.map((useCase) => (
                          <Badge key={useCase} variant="secondary" className="text-xs">
                            {useCase}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Data Flow Pipeline */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Database className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Pipeline ML: Data → Model → Production</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {dataFlow.map((flow, index) => {
            const IconComponent = flow.icon
            return (
              <motion.div
                key={flow.step}
                className="text-center"
                variants={fadeInUp}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div className="relative">
                  <div className={`${flow.color} rounded-2xl p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-white border-2 border-gray-200 rounded-full w-8 h-8 flex items-center justify-center">
                    <span className="text-sm font-bold text-gray-700">{flow.step}</span>
                  </div>
                  {index < dataFlow.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full">
                      <ArrowRight className="h-6 w-6 text-gray-400 mx-auto" />
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{flow.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{flow.description}</p>
                <div className="space-y-1">
                  {flow.sources.map((source) => (
                    <div key={source} className="text-xs text-blue-600 bg-blue-50 p-1 rounded">
                      {source}
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* ML Use Cases */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {mlUseCases.map((useCase, index) => {
          const IconComponent = useCase.icon
          return (
            <motion.div
              key={useCase.title}
              variants={fadeInUp}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-gradient-primary rounded-xl p-3">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-lg">{useCase.title}</CardTitle>
                    </div>
                    <Badge className={getPriorityColor(useCase.priority)}>
                      {useCase.priority}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600">{useCase.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Timeline:</div>
                        <div className="text-sm text-blue-600 bg-blue-50 p-1 rounded">{useCase.timeline}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-1">Impacto:</div>
                        <div className="text-sm text-green-600 bg-green-50 p-1 rounded">{useCase.impact}</div>
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Características:</div>
                      <ul className="space-y-1">
                        {useCase.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <Zap className="h-3 w-3 text-purple-500 mt-1 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t">
                      <div className="text-sm font-medium text-gray-700 mb-1">Valor de Negocio:</div>
                      <div className="text-sm text-orange-600 bg-orange-50 p-2 rounded">{useCase.businessValue}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Implementation Roadmap */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.9 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <GitBranch className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Roadmap de Implementación ML</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {implementationRoadmap.map((phase, index) => (
            <motion.div
              key={phase.phase}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 1 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{phase.phase}</h3>
              <ul className="space-y-2">
                {phase.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Business Impact */}
      <motion.div 
        className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1.1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Impacto en el Negocio</h2>
          <p className="text-gray-600">ROI medible con modelos ML en producción</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {businessImpact.map((impact, index) => (
            <motion.div
              key={impact.metric}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 1.2 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-3">{impact.metric}</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Actual:</div>
                  <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{impact.current}</div>
                </div>
                
                <div className="flex justify-center">
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 mb-1">Con ML:</div>
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{impact.target}</div>
                </div>
                
                <div className="grid grid-cols-1 gap-2 pt-2 border-t">
                  <Badge variant="secondary" className="text-xs">
                    {impact.improvement}
                  </Badge>
                  <div className="text-sm text-blue-600 bg-blue-50 p-1 rounded text-center">
                    {impact.roi}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-green-50 rounded-2xl p-6 border border-green-200"
        {...fadeInUp}
        transition={{ delay: 1.4 }}
      >
        <h3 className="text-lg font-semibold text-green-800 mb-2">🧠 ML & Data Science: Inteligencia Competitiva</h3>
        <p className="text-green-700 max-w-4xl mx-auto">
          La plataforma ML propuesta transformará a MaxiVale en una <span className="font-semibold">fintech data-driven</span> con 
          <span className="font-semibold"> scoring alternativo avanzado</span>, <span className="font-semibold">detección de fraude en tiempo real</span> y 
          <span className="font-semibold"> cobranza inteligente</span>. Con <span className="font-semibold">25% más aprobaciones</span>, 
          <span className="font-semibold"> 90% reducción en fraude</span> y <span className="font-semibold">35% mejor recuperación</span>, 
          MaxiVale alcanzará <span className="font-semibold">liderazgo tecnológico</span> en el mercado fintech mexicano.
        </p>
      </motion.div>
    </div>
  )
}
