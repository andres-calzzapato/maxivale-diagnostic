"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { maxivaleData } from '@/lib/data/maxivale-data'
import { motion } from 'framer-motion'
import { Award, CheckCircle, Crown, Rocket, Shield, Star, Target, TrendingUp, Zap } from 'lucide-react'
import React from 'react'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const Slide45FinalConclusions: React.FC = () => {
  const keyAchievements = [
    {
      title: "AI-First PRD Methodology",
      icon: Target,
      color: "bg-amber-500",
      achievements: [
        "Key Business Users empoderados con AI tools",
        "Product Owner con Perplexity/Cursor/GitHub/Mermaid/Plane",
        "90% accuracy en documentation con AI assistance",
        "Tempo/Cursor workflow para diseño basado en PRD"
      ]
    },
    {
      title: "Transformación Tecnológica",
      icon: Rocket,
      color: "bg-blue-500",
      achievements: [
        "De arquitectura monolítica legacy a cloud-native AI-First",
        "Stack moderno: Kubernetes + MariaDB + GraphQL + AI tools",
        "3-5x aceleración en desarrollo con AI Cursor + Task Master AI",
        "99.9% disponibilidad y <50ms latencia en APIs"
      ]
    },
    {
      title: "Escalabilidad de Negocio",
      icon: TrendingUp,
      color: "bg-green-500",
      achievements: [
        "Capacidad de crecimiento: 2,156 → 50,000+ mayoristas",
        "Scoring crediticio alternativo con 25% más aprobaciones",
        "Detección de fraude en tiempo real con 90% efectividad",
        "Conciliación automática con 70% reducción errores"
      ]
    },
    {
      title: "Compliance y Seguridad",
      icon: Shield,
      color: "bg-red-500",
      achievements: [
        "Cumplimiento 100% con CNBV, UIF, Ley Fintech",
        "Zero Trust Architecture con Ory Stack + Cerbos",
        "RegTech automatizado con 90% reducción riesgo",
        "112 KPIs estratégicos con 62 en tiempo real"
      ]
    },
    {
      title: "Excelencia Operativa",
      icon: Award,
      color: "bg-purple-500",
      achievements: [
        "Testing automatizado completo con 90% cobertura",
        "CI/CD con deployments automáticos y sin riesgo",
        "Monitoreo completo con Prometheus + Grafana",
        "Infrastructure as Code con Pulumi + TypeScript"
      ]
    }
  ]

  const finalClassification = [
    {
      criterion: "Potencial General",
      current: "Moderado",
      target: "Muy Alto",
      rationale: "Base sólida + transformación AI-First = líder fintech"
    },
    {
      criterion: "Riesgo Actual",
      current: "Alto",
      target: "Muy Bajo",
      rationale: "Modernización + testing + monitoring = bajo riesgo"
    },
    {
      criterion: "AI-First Readiness",
      current: "Muy Baja",
      target: "Muy Alta",
      rationale: "Stack moderno + AI tools + equipo capacitado"
    },
    {
      criterion: "Compliance Readiness",
      current: "Media",
      target: "Excelente",
      rationale: "RegTech automatizado + 112 KPIs + Zero Trust"
    }
  ]

  const competitiveAdvantages = [
    {
      advantage: "Líder Tecnológico",
      description: "Primera fintech mexicana con stack 100% AI-First",
      impact: "Ventaja competitiva sostenible 3-5 años"
    },
    {
      advantage: "Compliance Automatizado",
      description: "RegTech avanzado con 112 KPIs y monitoreo tiempo real",
      impact: "Reducción 90% riesgo regulatorio vs competencia"
    },
    {
      advantage: "Escalabilidad Ilimitada",
      description: "Arquitectura cloud-native preparada para crecimiento exponencial",
      impact: "Capacidad 20x crecimiento sin reestructuración"
    },
    {
      advantage: "Developer Experience",
      description: "Equipo con herramientas AI de clase mundial",
      impact: "Atracción y retención del mejor talento tech"
    }
  ]

  const nextSteps = [
    {
      priority: "Inmediato (0-30 días)",
      actions: [
        "Aprobación ejecutiva del plan de transformación",
        "Contratación de CTO/CPO, Product Owner, CISO",
        "Setup inicial de AI Cursor y Task Master AI",
        "Auditoría de seguridad y assessment baseline"
      ]
    },
    {
      priority: "Corto Plazo (1-3 meses)",
      actions: [
        "Implementación de Kubernetes + Pulumi IaC",
        "Migración crítica a MariaDB + DragonflyDB",
        "Setup de testing automatizado y CI/CD",
        "Establecimiento de 62 KPIs en tiempo real"
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div className="text-center" {...fadeInUp}>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-yellow-500 text-white px-6 py-2 rounded-full mb-6">
          <Crown className="h-5 w-5" />
          Conclusiones Finales
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          MaxiVale 2025+: Líder Fintech AI-First en México
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Transformación completa de <span className="font-semibold text-orange-600">estado moderado con riesgo alto</span> 
          a <span className="font-semibold text-green-600">líder fintech AI-First</span> con 
          <span className="font-semibold text-amber-600">workflow PRD AI-optimizado</span>,
          <span className="font-semibold text-blue-600">ventaja competitiva sostenible</span> y 
          <span className="font-semibold text-purple-600">escalabilidad ilimitada</span>.
        </p>
      </motion.div>

      {/* Key Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {keyAchievements.map((achievement, index) => {
          const IconComponent = achievement.icon
          return (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.2 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${achievement.color} rounded-xl p-3`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {achievement.achievements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <Star className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Final Classification */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <Target className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Clasificación Final: Transformación Completa</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {finalClassification.map((item, index) => (
            <motion.div
              key={item.criterion}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-3">{item.criterion}</h3>
              <div className="flex items-center gap-4 mb-3">
                <Badge variant="destructive">{item.current}</Badge>
                <span className="text-gray-400">→</span>
                <Badge variant="default" className="bg-green-600">{item.target}</Badge>
              </div>
              <p className="text-sm text-gray-600">{item.rationale}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Competitive Advantages */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Ventajas Competitivas Sostenibles</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {competitiveAdvantages.map((advantage, index) => (
            <motion.div
              key={advantage.advantage}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <h3 className="font-semibold text-blue-700 mb-2">{advantage.advantage}</h3>
              <p className="text-sm text-gray-600 mb-3">{advantage.description}</p>
              <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">
                {advantage.impact}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Investment Summary */}
      <motion.div 
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Resumen de Inversión y ROI</h2>
          <p className="text-gray-600">Retorno excepcional garantizado</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-purple-600 mb-2">{maxivaleData.investment.totalRange}</div>
            <div className="text-gray-700 font-medium">Inversión Total</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-green-600 mb-2">{maxivaleData.investment.expectedROI}</div>
            <div className="text-gray-700 font-medium">ROI Esperado</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-blue-600 mb-2">{maxivaleData.investment.timeline}</div>
            <div className="text-gray-700 font-medium">Timeline</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-orange-600 mb-2">50K+</div>
            <div className="text-gray-700 font-medium">Mayoristas Target</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center border">
            <div className="text-3xl font-bold text-red-600 mb-2">#1</div>
            <div className="text-gray-700 font-medium">Posición Mercado</div>
          </div>
        </div>
      </motion.div>

      {/* Next Steps */}
      <motion.div 
        className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-orange-500 rounded-xl p-3">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Próximos Pasos Críticos</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {nextSteps.map((step, index) => (
            <motion.div
              key={step.priority}
              className="bg-white rounded-xl p-6 border"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 + index * 0.2 }}
            >
              <h3 className="font-semibold text-red-700 mb-4">{step.priority}</h3>
              <ul className="space-y-2">
                {step.actions.map((action, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {action}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Final Message */}
      <motion.div 
        className="text-center bg-gradient-to-r from-gold via-yellow-400 to-gold rounded-2xl p-8 border-2 border-yellow-300"
        {...fadeInUp}
        transition={{ delay: 1.4 }}
      >
        <Crown className="h-16 w-16 text-yellow-700 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-yellow-800 mb-4">MaxiVale 2025+: El Futuro del Fintech Mexicano</h3>
        <p className="text-yellow-700 max-w-4xl mx-auto text-lg">
          Con esta transformación integral, MaxiVale no solo resolverá sus desafíos actuales, sino que se posicionará como el 
          <span className="font-bold"> líder indiscutible del sector fintech mexicano</span>. La combinación de 
          <span className="font-bold"> tecnología AI-First</span>, <span className="font-bold">compliance automatizado</span>, 
          <span className="font-bold"> escalabilidad ilimitada</span> y <span className="font-bold">equipo de clase mundial</span> 
          garantiza un futuro de <span className="font-bold">crecimiento exponencial</span> y 
          <span className="font-bold"> liderazgo sostenible</span>.
        </p>
        
        <div className="mt-6">
          <Badge className="bg-yellow-600 text-yellow-100 text-lg px-6 py-2">
            ¡El momento de actuar es ahora!
          </Badge>
        </div>
      </motion.div>
    </div>
  )
}
