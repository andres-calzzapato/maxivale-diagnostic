"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Eye, FileCheck, Lock, Shield, ShieldCheck, Users, Zap } from 'lucide-react'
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

export const Slide13SecurityCompliance: React.FC = () => {
  const securityComponents = [
    {
      title: "Ory Stack",
      icon: Users,
      category: "Identity & Access Management",
      color: "bg-blue-500",
      current: "JWT + RBAC parcial",
      proposed: "Ory Kratos + Hydra + Oathkeeper",
      capabilities: [
        "Kratos: Gestión de identidad y autenticación",
        "Hydra: OAuth2 y OpenID Connect server",
        "Oathkeeper: API Gateway y proxy de autorización",
        "Multi-factor authentication (MFA)",
        "Social login y passwordless auth"
      ],
      compliance: ["GDPR", "SOC 2", "ISO 27001", "NIST"]
    },
    {
      title: "Cerbos",
      icon: Shield,
      category: "Authorization Engine",
      color: "bg-green-500",
      current: "RBAC básico hardcoded",
      proposed: "ABAC (Attribute-Based Access Control)",
      capabilities: [
        "Motor de autorización ABAC granular",
        "Policies as Code con testing",
        "Real-time policy evaluation",
        "Audit logs completos",
        "Fine-grained access control"
      ],
      compliance: ["PCI DSS", "SOX", "HIPAA", "GDPR"]
    },
    {
      title: "Cert-manager",
      icon: Lock,
      category: "Certificate Management",
      color: "bg-purple-500",
      current: "Certificados manuales",
      proposed: "Gestión automática de certificados TLS/SSL",
      capabilities: [
        "Gestión automática de certificados TLS/SSL",
        "Let's Encrypt integration",
        "Certificate rotation automática",
        "Kubernetes native",
        "Multi-CA support"
      ],
      compliance: ["TLS 1.3", "FIPS 140-2", "Common Criteria"]
    },
    {
      title: "Zero Trust Architecture",
      icon: ShieldCheck,
      category: "Security Model",
      color: "bg-red-500",
      current: "Perimeter security tradicional",
      proposed: "Zero Trust con verificación continua",
      capabilities: [
        "Never trust, always verify",
        "Least privilege access",
        "Micro-segmentation",
        "Continuous monitoring",
        "Device trust verification"
      ],
      compliance: ["NIST Zero Trust", "CISA Guidelines", "ISO 27001"]
    }
  ]

  const complianceFrameworks = [
    {
      framework: "CNBV (Comisión Nacional Bancaria)",
      requirements: [
        "Circular Única de Bancos (CUB)",
        "Disposiciones de carácter general sobre ciberseguridad",
        "Gestión de riesgos operacionales",
        "Continuidad de negocio y recuperación"
      ],
      implementation: "RegTech automatizado con monitoring continuo",
      status: "Compliance total"
    },
    {
      framework: "UIF (Unidad de Inteligencia Financiera)",
      requirements: [
        "Prevención de lavado de dinero (PLD)",
        "Financiamiento al terrorismo (FT)",
        "Reportes de operaciones sospechosas",
        "Know Your Customer (KYC) robusto"
      ],
      implementation: "AML/KYC automático con IA monitoring",
      status: "Compliance proactivo"
    },
    {
      framework: "Ley Fintech",
      requirements: [
        "Instituciones de Tecnología Financiera (ITF)",
        "Protección de datos financieros",
        "APIs abiertas y interoperabilidad",
        "Gobierno corporativo especializado"
      ],
      implementation: "APIs seguras con OAuth2, data governance",
      status: "Compliance by design"
    },
    {
      framework: "CONDUSEF",
      requirements: [
        "Transparencia en productos financieros",
        "Protección al usuario de servicios financieros",
        "Resolución de controversias",
        "Educación financiera"
      ],
      implementation: "Customer protection automation",
      status: "Compliance automático"
    }
  ]

  const zeroTrustPrinciples = [
    {
      principle: "Verify Identity",
      description: "Autenticación multifactor para todos los usuarios",
      implementation: "Ory Kratos + MFA",
      icon: Users
    },
    {
      principle: "Validate Device",
      description: "Verificación continua de dispositivos",
      implementation: "Device fingerprinting + compliance checks",
      icon: Shield
    },
    {
      principle: "Limit Access",
      description: "Least privilege access con ABAC",
      implementation: "Cerbos policies + context-aware authorization",
      icon: Lock
    },
    {
      principle: "Secure Communications",
      description: "Encryption en tránsito y reposo",
      implementation: "TLS 1.3 + cert-manager + encryption at rest",
      icon: ShieldCheck
    },
    {
      principle: "Monitor Everything", 
      description: "Observabilidad y auditoría completa",
      implementation: "Security logs + SIEM + behavioral analytics",
      icon: Eye
    },
    {
      principle: "Assume Breach",
      description: "Respuesta a incidentes automatizada",
      implementation: "Incident response automation + forensics",
      icon: Zap
    }
  ]

  const regTechFeatures = [
    {
      category: "AML/KYC Automatizado",
      features: [
        "Verificación de identidad biométrica (Metamap + expansión)",
        "Screening contra listas de sanciones",
        "Monitoreo de transacciones en tiempo real",
        "Generación automática de reportes UIF"
      ],
      benefit: "100% compliance con regulaciones AML"
    },
    {
      category: "Risk Management",
      features: [
        "Real-time risk scoring",
        "Stress testing automatizado",
        "Operational risk monitoring",
        "Regulatory capital calculation"
      ],
      benefit: "Gestión proactiva de riesgos"
    },
    {
      category: "Data Governance",
      features: [
        "Data lineage y quality monitoring",
        "Privacy by design implementation",
        "Consent management automation",
        "Data retention policy enforcement"
      ],
      benefit: "GDPR y privacy compliance total"
    },
    {
      category: "Regulatory Reporting",
      features: [
        "Automated regulatory reports",
        "Real-time compliance dashboards",
        "Exception monitoring y alertas",
        "Audit trail completo"
      ],
      benefit: "Reportes regulatorios automáticos"
    }
  ]

  const securityMetrics = [
    {
      metric: "Security Incidents",
      current: "Sin monitoreo proactivo",
      target: "0 incidentes críticos",
      improvement: "Detection en <15 min",
      implementation: "SIEM + behavioral analytics"
    },
    {
      metric: "Access Control",
      current: "RBAC básico, permisos amplios",
      target: "ABAC granular, least privilege",
      improvement: "99.9% accuracy en authorization",
      implementation: "Cerbos + context-aware policies"
    },
    {
      metric: "Compliance Score",
      current: "60/100 (compliance reactivo)",
      target: "95/100 (compliance proactivo)",
      improvement: "Automated compliance reporting",
      implementation: "RegTech + continuous monitoring"
    },
    {
      metric: "Mean Time to Recovery",
      current: "4-8 horas",
      target: "<30 minutos",
      improvement: "95% reducción MTTR",
      implementation: "Automated incident response"
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center"
        {...fadeInUp}
      >
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-purple-500 text-white px-6 py-2 rounded-full mb-6">
          <ShieldCheck className="h-5 w-5" />
          Seguridad y Compliance Regulatorio
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Zero Trust Security & RegTech Automatizado
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Arquitectura de seguridad <span className="font-semibold text-red-600">Zero Trust</span> con 
          <span className="font-semibold text-blue-600"> Ory Stack</span>, 
          <span className="font-semibold text-green-600"> Cerbos ABAC</span> y 
          <span className="font-semibold text-purple-600"> RegTech automatizado</span> para 
          cumplimiento total con <span className="font-semibold text-orange-600">CNBV, UIF, Ley Fintech</span>.
        </p>
      </motion.div>

      {/* Security Components */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {securityComponents.map((component, index) => {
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
                        <div className="text-sm font-medium text-gray-700 mb-1">Zero Trust:</div>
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

                    {/* Compliance */}
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Compliance:</div>
                      <div className="flex flex-wrap gap-1">
                        {component.compliance.map((standard) => (
                          <Badge key={standard} variant="secondary" className="text-xs">
                            {standard}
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

      {/* Zero Trust Principles */}
      <motion.div 
        className="bg-gradient-to-r from-red-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 rounded-xl p-3">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Principios de Zero Trust Architecture</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {zeroTrustPrinciples.map((principle, index) => {
            const IconComponent = principle.icon
            return (
              <motion.div
                key={principle.principle}
                className="bg-white rounded-xl p-6 border"
                variants={fadeInUp}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-primary rounded-lg p-2">
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{principle.principle}</h3>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{principle.description}</p>
                
                <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded">
                  {principle.implementation}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Compliance Frameworks */}
      <motion.div 
        className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 rounded-xl p-3">
            <FileCheck className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Compliance Regulatorio México</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {complianceFrameworks.map((framework, index) => (
            <motion.div
              key={framework.framework}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{framework.framework}</h3>
                <Badge variant="secondary">{framework.status}</Badge>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-2">Requerimientos:</div>
                  <ul className="space-y-1">
                    {framework.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-1">Implementación:</div>
                  <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded">{framework.implementation}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* RegTech Features */}
      <motion.div 
        className="bg-gradient-to-r from-green-50 to-purple-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 0.9 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 rounded-xl p-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">RegTech: Compliance Automatizado</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {regTechFeatures.map((category, index) => (
            <motion.div
              key={category.category}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 1 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4">{category.category}</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-2">Características:</div>
                  <ul className="space-y-1">
                    {category.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-2 border-t">
                  <div className="text-sm font-medium text-gray-700 mb-1">Beneficio:</div>
                  <div className="text-sm text-orange-600 bg-orange-50 p-2 rounded">{category.benefit}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Security Metrics */}
      <motion.div 
        className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8"
        {...fadeInUp}
        transition={{ delay: 1.1 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Métricas de Seguridad: Antes vs Después</h2>
          <p className="text-gray-600">Mejoras medibles en postura de seguridad</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {securityMetrics.map((metric, index) => (
            <motion.div
              key={metric.metric}
              className="bg-white rounded-xl p-6 border"
              variants={fadeInUp}
              transition={{ delay: 1.2 + index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-900 mb-3">{metric.metric}</h3>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Actual:</div>
                  <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{metric.current}</div>
                </div>
                
                <div className="flex justify-center">
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
                
                <div>
                  <div className="text-sm text-gray-600 mb-1">Zero Trust:</div>
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded font-medium">{metric.target}</div>
                </div>
                
                <div className="grid grid-cols-1 gap-2 pt-2 border-t">
                  <Badge variant="secondary" className="text-xs">
                    {metric.improvement}
                  </Badge>
                  <div className="text-xs text-blue-600 bg-blue-50 p-1 rounded text-center">
                    {metric.implementation}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Summary */}
      <motion.div 
        className="text-center bg-red-50 rounded-2xl p-6 border border-red-200"
        {...fadeInUp}
        transition={{ delay: 1.4 }}
      >
        <h3 className="text-lg font-semibold text-red-800 mb-2">🛡️ Seguridad Zero Trust: Protección Total</h3>
        <p className="text-red-700 max-w-4xl mx-auto">
          La arquitectura Zero Trust propuesta establece <span className="font-semibold">seguridad enterprise-grade</span> con 
          <span className="font-semibold"> compliance regulatorio automatizado</span>. Con <span className="font-semibold">Ory Stack</span>, 
          <span className="font-semibold"> Cerbos ABAC</span> y <span className="font-semibold">RegTech inteligente</span>, 
          MaxiVale alcanzará <span className="font-semibold">0 incidentes críticos</span>, 
          <span className="font-semibold"> 95/100 compliance score</span> y <span className="font-semibold">cumplimiento total</span> 
          con regulaciones CNBV, UIF y Ley Fintech.
        </p>
      </motion.div>
    </div>
  )
}
