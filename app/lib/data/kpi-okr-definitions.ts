// Definiciones específicas de KPIs y OKRs para tooltips MaxiVale 2025+
// Basado en el Cuadro Maestro de KPIs y documentos OKRs MaxiVale

export interface KPIDefinition {
  name: string
  category: string
  description: string
  target: string
  frequency: string
  importance: 'Critical' | 'High' | 'Medium' | 'Low'
  formula?: string
  examples?: string[]
}

export interface OKRDefinition {
  term: string
  description: string
  category: string
  context: string
  measurable: boolean
  examples?: string[]
}

// Definiciones de KPIs por categoría
export const kpiDefinitions: Record<string, KPIDefinition> = {
  // KPIs Financieros
  "ROE": {
    name: "Rentabilidad sobre Patrimonio",
    category: "Financieros",
    description: "Mide la eficiencia de la empresa para generar beneficios con el capital de accionistas. Indicador clave de rentabilidad y gestión eficiente del patrimonio.",
    target: ">15%",
    frequency: "Mensual",
    importance: "Critical",
    formula: "Utilidad Neta / Patrimonio Promedio * 100",
    examples: ["Si MaxiVale tiene $1M utilidad y $6M patrimonio, ROE = 16.7%"]
  },
  "ROI": {
    name: "Retorno sobre la Inversión",
    category: "Financieros", 
    description: "Mide la rentabilidad de las inversiones realizadas. Fundamental para evaluar la eficiencia del capital invertido en tecnología y crecimiento.",
    target: ">20%",
    frequency: "Trimestral",
    importance: "High",
    formula: "(Ganancia de Inversión - Costo de Inversión) / Costo de Inversión * 100"
  },
  "ROA": {
    name: "Rentabilidad sobre Activos",
    category: "Financieros",
    description: "Evalúa qué tan eficientemente una empresa utiliza sus activos para generar ganancias. Indicador de eficiencia operativa.",
    target: ">3%",
    frequency: "Mensual", 
    importance: "High",
    formula: "Utilidad Neta / Activos Totales Promedio * 100"
  },
  "EBITDA": {
    name: "Earnings Before Interest, Taxes, Depreciation, and Amortization",
    category: "Financieros",
    description: "Mide la rentabilidad operativa antes de gastos financieros y no operacionales. Indicador de generación de efectivo operativo.",
    target: ">$10M MXN",
    frequency: "Mensual",
    importance: "Critical",
    examples: ["EBITDA = Utilidad Operativa + Depreciación + Amortización"]
  },
  "Ratio de Liquidez": {
    name: "Ratio de Liquidez",
    category: "Financieros",
    description: "Mide la capacidad de la empresa para cumplir con sus obligaciones a corto plazo. Crítico para estabilidad financiera en fintech.",
    target: ">1.5",
    frequency: "Tiempo Real / Diario",
    importance: "Critical",
    formula: "Activos Corrientes / Pasivos Corrientes",
    examples: ["Ratio 1.5 significa $1.50 en activos por cada $1.00 de deuda a corto plazo"]
  },

  // KPIs de Riesgo
  "IMOR": {
    name: "Índice de Morosidad",
    category: "Riesgo",
    description: "Porcentaje de créditos vencidos respecto al total de cartera. Indicador crítico de salud crediticia y gestión de riesgos en microcréditos.",
    target: "<5%",
    frequency: "Tiempo Real / Diario",
    importance: "Critical", 
    formula: "Cartera Vencida / Cartera Total * 100",
    examples: ["Si $100K están vencidos de $2M total, IMOR = 5%"]
  },
  "IMORA": {
    name: "Índice de Morosidad Ajustado",
    category: "Riesgo",
    description: "IMOR ajustado por factores estacionales y extraordinarios. Proporciona una vista más precisa del riesgo crediticio real.",
    target: "<8%",
    frequency: "Diario / Mensual",
    importance: "High",
    formula: "IMOR + Ajustes por Estacionalidad + Provisiones Extraordinarias"
  },
  "Cartera Vencida": {
    name: "Cartera Vencida",
    category: "Riesgo", 
    description: "Proporción de créditos que han superado el plazo de pago sin ser liquidados. Indicador directo de calidad crediticia y eficacia de políticas de cobranza.",
    target: "<3%",
    frequency: "Tiempo Real / Diario",
    importance: "Critical",
    examples: ["Créditos >90 días vencidos / Total de cartera"]
  },
  "VaR": {
    name: "Value at Risk",
    category: "Riesgo",
    description: "Medida estadística del riesgo financiero que estima la pérdida máxima esperada en un período con cierto nivel de confianza (95% o 99%).",
    target: "<1%",
    frequency: "Tiempo Real / Diario",
    importance: "Critical",
    formula: "Pérdida máxima con 95% de confianza en período determinado"
  },
  "Riesgo de Fraude": {
    name: "Riesgo de Fraude",
    category: "Riesgo",
    description: "Porcentaje de transacciones identificadas como fraudulentas mediante analytics de comportamiento y ML. Crítico para protección de activos.",
    target: "<0.5%",
    frequency: "Tiempo Real / Diario",
    importance: "Critical",
    examples: ["Transacciones flagged por IA / Total transacciones * 100"]
  },

  // KPIs Operativos 
  "Tiempo de Procesamiento": {
    name: "Tiempo de Procesamiento de Créditos",
    category: "Operativos",
    description: "Tiempo promedio desde solicitud hasta aprobación/desembolso del crédito. KPI crítico para competitividad en microcréditos digitales.",
    target: "<24 horas",
    frequency: "Tiempo Real / Diario", 
    importance: "Critical",
    examples: ["Tiempo promedio de 18h vs meta <24h indica excelencia operativa"]
  },
  "SLA Cumplimiento": {
    name: "Service Level Agreement Cumplimiento",
    category: "Operativos",
    description: "Porcentaje de servicios entregados dentro de los niveles acordados. Fundamental para satisfacción del cliente y operaciones eficientes.",
    target: ">98%",
    frequency: "Tiempo Real / Diario",
    importance: "Critical",
    formula: "Servicios dentro SLA / Total servicios * 100"
  },
  "Automatización de Procesos": {
    name: "Automatización de Procesos",
    category: "Operativos",
    description: "Porcentaje de procesos empresariales automatizados mediante IA y RPA. Indicador de madurez digital y eficiencia operativa.",
    target: ">80%",
    frequency: "Semanal / Mensual",
    importance: "High",
    examples: ["Procesos automatizados: scoring, cobranza, KYC, reportes regulatorios"]
  },
  "Calidad de Datos": {
    name: "Calidad de Datos",
    category: "Operativos",
    description: "Porcentaje de datos que cumplen con estándares de exactitud, completitud y consistencia. Base para decisiones AI-driven confiables.",
    target: ">95%",
    frequency: "Tiempo Real / Diario",
    importance: "Critical",
    formula: "Registros válidos / Total registros * 100"
  },

  // KPIs Comerciales
  "CAC": {
    name: "Customer Acquisition Cost",
    category: "Comerciales",
    description: "Costo total para adquirir un nuevo cliente, incluyendo marketing digital, ventas y onboarding. Crítico para crecimiento rentable.",
    target: "<$500 MXN",
    frequency: "Diario / Mensual",
    importance: "High",
    formula: "Gastos de Marketing + Ventas / Nuevos Clientes Adquiridos",
    examples: ["$50K gastos marketing/mes ÷ 200 nuevos clientes = $250 CAC"]
  },
  "LTV": {
    name: "Lifetime Value",
    category: "Comerciales",
    description: "Valor total que un cliente aporta durante toda su relación con MaxiVale. Fundamental para determinar inversión sostenible en adquisición.",
    target: ">$3,000 MXN",
    frequency: "Semanal / Trimestral",
    importance: "Critical",
    formula: "Ingreso Promedio por Cliente * Duración Promedio Relación"
  },
  "LTV/CAC": {
    name: "Ratio LTV/CAC",
    category: "Comerciales", 
    description: "Relación entre valor de vida del cliente y costo de adquisición. Indica sostenibilidad del modelo de crecimiento. Ratio >3:1 es saludable.",
    target: ">6:1",
    frequency: "Diario / Mensual",
    importance: "Critical",
    formula: "LTV / CAC",
    examples: ["LTV $3,000 ÷ CAC $500 = 6:1 (excelente rentabilidad)"]
  },
  "Tasa de Conversión": {
    name: "Tasa de Conversión",
    category: "Comerciales",
    description: "Porcentaje de prospects que se convierten en clientes activos. Indicador de eficacia del funnel de ventas y producto-mercado fit.",
    target: ">15%",
    frequency: "Tiempo Real / Diario / Semanal",
    importance: "High",
    formula: "Clientes Convertidos / Total Prospects * 100"
  },

  // KPIs Tecnología
  "Disponibilidad del Sistema": {
    name: "Disponibilidad del Sistema",
    category: "Tecnología",
    description: "Porcentaje de tiempo que el sistema está operativo y accesible. Crítico para confianza del cliente y operaciones 24/7 en fintech.",
    target: ">99.9%",
    frequency: "Tiempo Real",
    importance: "Critical",
    formula: "(Tiempo Total - Tiempo Inactivo) / Tiempo Total * 100",
    examples: ["99.9% = máximo 8.77 horas downtime por año"]
  },
  "API Success Rate": {
    name: "API Success Rate",
    category: "Tecnología",
    description: "Porcentaje de llamadas API exitosas respecto al total. Métrica de confiabilidad del sistema y calidad de integración de microservicios.",
    target: ">99%",
    frequency: "Tiempo Real",
    importance: "Critical",
    formula: "APIs Exitosas / Total APIs * 100"
  },
  "Tiempo de Respuesta API": {
    name: "Tiempo de Respuesta API",
    category: "Tecnología",
    description: "Tiempo promedio de respuesta de APIs críticas del sistema. Impacta directamente la experiencia del usuario y eficiencia operativa.",
    target: "<200ms",
    frequency: "Tiempo Real",
    importance: "High",
    examples: ["<200ms para APIs críticas, <500ms para APIs no críticas"]
  },

  // KPIs Cliente
  "CSAT": {
    name: "Customer Satisfaction Score",
    category: "Cliente",
    description: "Métrica de satisfacción del cliente basada en encuestas post-interacción. Indicador directo de calidad del servicio y retención.",
    target: ">4.5/5.0",
    frequency: "Semanal",
    importance: "High",
    formula: "Promedio calificaciones de satisfacción en escala 1-5"
  },
  "NPS": {
    name: "Net Promoter Score",
    category: "Cliente",
    description: "Métrica que mide la probabilidad de que clientes recomienden MaxiVale. Indicador de lealtad y crecimiento orgánico potencial.",
    target: ">50",
    frequency: "Semanal",
    importance: "High",
    formula: "% Promotores (9-10) - % Detractores (0-6)"
  },
  "Churn Rate": {
    name: "Tasa de Abandono",
    category: "Cliente",
    description: "Porcentaje de clientes que dejan de usar los servicios en un período específico. Indicador crítico de retención y sostenibilidad.",
    target: "<5%",
    frequency: "Semanal",
    importance: "Critical",
    formula: "Clientes Perdidos / Total Clientes Inicio Período * 100"
  },
  "FCR": {
    name: "First Call Resolution",
    category: "Cliente",
    description: "Porcentaje de casos resueltos en el primer contacto con soporte. Indicador de eficiencia del servicio al cliente y calidad de procesos.",
    target: ">80%",
    frequency: "Diario",
    importance: "High",
    formula: "Casos Resueltos Primer Contacto / Total Casos * 100"
  }
}

// Definiciones de términos OKR específicos
export const okrDefinitions: Record<string, OKRDefinition> = {
  "OKR": {
    term: "Objectives and Key Results",
    description: "Metodología de gestión de objetivos que define objetivos claros y resultados clave medibles. Framework para alinear equipos y medir progreso hacia metas estratégicas.",
    category: "Metodología",
    context: "Sistema de gestión adoptado por Google, Intel y empresas tech líderes",
    measurable: true,
    examples: ["Objetivo: 'Liderar fintech AI-First' + 3-5 Key Results medibles"]
  },
  "Key Results": {
    term: "Resultados Clave",
    description: "Métricas específicas y medibles que indican el logro de un objetivo. Deben ser cuantificables, alcanzables y con timeline definido.",
    category: "Metodología",
    context: "Cada objetivo debe tener 2-5 Key Results que lo definan completamente",
    measurable: true,
    examples: ["ROE >15%", "IMOR <5%", "Disponibilidad >99.9%"]
  },
  "AI-First Strategy": {
    term: "Estrategia AI-First",
    description: "Enfoque empresarial donde la inteligencia artificial está integrada en todos los procesos desde el diseño inicial, no como complemento posterior.",
    category: "Estrategia Digital",
    context: "Transformación de MaxiVale hacia liderazgo fintech con IA nativa",
    measurable: true,
    examples: [">95% accuracy en modelos ML", ">80% automatización procesos"]
  },
  "Cloud Native": {
    term: "Cloud Native Architecture",
    description: "Arquitectura diseñada específicamente para la nube con microservicios, contenedores y CI/CD. Permite escalabilidad automática y resilencia.",
    category: "Tecnología",
    context: "Migración desde monolito Loopback 3 hacia microservicios GCP",
    measurable: true,
    examples: [">10 deployments/día", "<5% change failure rate"]
  },
  "Zero Trust": {
    term: "Arquitectura Zero Trust",
    description: "Modelo de seguridad que no confía en ningún usuario o dispositivo por defecto, requiriendo verificación continua para todos los accesos.",
    category: "Seguridad",
    context: "Implementación con Ory Stack para MaxiVale compliance",
    measurable: true,
    examples: ["0 incidentes críticos", ">95% MFA adoption"]
  },
  "RegTech": {
    term: "Regulatory Technology",
    description: "Tecnología que automatiza procesos de compliance, reportes regulatorios y monitoreo de riesgos para cumplir con CNBV, UIF y PLD/FT.",
    category: "Compliance",
    context: "Automatización compliance MaxiVale con Ballerine Platform",
    measurable: true,
    examples: ["100% reportes automatizados", "0 multas regulatorias"]
  },
  "Customer 360": {
    term: "Vista 360 del Cliente",
    description: "Vista unificada y completa del cliente con IA predictiva para personalización, retención, cobranza y soporte proactivo.",
    category: "Customer Experience",
    context: "Implementación con analytics predictivo en MaxiVale",
    measurable: true,
    examples: ["CSAT >4.5", "Churn <5%", "NPS >50"]
  },
  "Scoring Alternativo": {
    term: "Scoring Crediticio Alternativo",
    description: "Evaluación de riesgo crediticio usando datos no tradicionales (comportamiento digital, redes sociales) procesados con algoritmos ML.",
    category: "Risk Management",
    context: "Core del modelo de negocio MaxiVale para microcréditos",
    measurable: true,
    examples: [">95% accuracy modelos", "<5% IMOR", "Tiempo procesamiento <24h"]
  },
  "Microservicios": {
    term: "Arquitectura de Microservicios",
    description: "Patrón arquitectónico donde aplicaciones se construyen como servicios independientes que se comunican via APIs RESTful/GraphQL.",
    category: "Arquitectura",
    context: "Migración desde monolito a microservicios cloud-native",
    measurable: true,
    examples: [">99% API success rate", "<200ms respuesta", ">99.9% disponibilidad"]
  },
  "MLOps": {
    term: "Machine Learning Operations",
    description: "Práctica que combina ML, DevOps y data engineering para automatizar el ciclo de vida de modelos ML con monitoreo continuo.",
    category: "AI/ML",
    context: "Operación de modelos ML en producción para MaxiVale",
    measurable: true,
    examples: [">95% model accuracy", ">99% pipeline reliability"]
  },
  "FinOps": {
    term: "Financial Operations",
    description: "Práctica de gestión financiera para operaciones cloud que optimiza costos mediante monitoreo, allocation y governance automatizados.",
    category: "Cloud Management",
    context: "Optimización costos cloud GCP para MaxiVale",
    measurable: true,
    examples: ["<40% cloud costs vs revenue", ">85% capacity utilization"]
  }
}

// Términos específicos de Risk Management con Ballerine
export const ballerineDefinitions: Record<string, OKRDefinition> = {
  "Ballerine Platform": {
    term: "Ballerine Risk Management Platform",
    description: "Plataforma open-source para gestión de riesgos con workflow engine y case management que automatiza procesos KYC/KYB complejos integrando con Metamap.",
    category: "Risk Platform",
    context: "Integración con Metamap existente de MaxiVale para automatización total",
    measurable: true,
    examples: ["<4h KYC processing", ">85% automated decisions", ">95% accuracy"]
  },
  "Workflow Engine": {
    term: "Motor de Workflows",
    description: "Motor de orquestación Ballerine para automatización de procesos complejos de verificación con diseño visual y ejecución condicional.",
    category: "Process Automation",
    context: "Automatización workflows KYC/KYB en MaxiVale",
    measurable: true,
    examples: ["100% workflows automatizados", ">98% SLA compliance"]
  },
  "Decision Engine": {
    term: "Motor de Decisiones",
    description: "Motor automatizado con ML integrado para evaluación de riesgos crediticios usando scoring alternativo y datos Metamap.",
    category: "AI Decision Making",
    context: "Decisiones automatizadas de crédito en MaxiVale",
    measurable: true,
    examples: [">85% automated decisions", ">95% accuracy", "<15% manual review"]
  },
  "Identity Verification Hub": {
    term: "Hub de Verificación de Identidad",
    description: "Centro unificado integrando Metamap + múltiples providers (Jumio, Onfido) con fallback automático para maximizar success rate.",
    category: "Identity Verification",
    context: "Mejora del sistema Metamap actual de MaxiVale",
    measurable: true,
    examples: [">95% verification success", "<4h processing time"]
  }
}

// Función para buscar definiciones
export const findKPIDefinition = (term: string): KPIDefinition | null => {
  const normalizedTerm = term.toLowerCase().trim()
  
  for (const [key, definition] of Object.entries(kpiDefinitions)) {
    if (key.toLowerCase() === normalizedTerm || 
        key.toLowerCase().includes(normalizedTerm) ||
        normalizedTerm.includes(key.toLowerCase()) ||
        definition.name.toLowerCase().includes(normalizedTerm)) {
      return definition
    }
  }
  
  return null
}

export const findOKRDefinition = (term: string): OKRDefinition | null => {
  const normalizedTerm = term.toLowerCase().trim()
  
  // Buscar en definiciones OKR generales
  for (const [key, definition] of Object.entries(okrDefinitions)) {
    if (key.toLowerCase() === normalizedTerm || 
        key.toLowerCase().includes(normalizedTerm) ||
        normalizedTerm.includes(key.toLowerCase()) ||
        definition.term.toLowerCase().includes(normalizedTerm)) {
      return definition
    }
  }
  
  // Buscar en definiciones específicas de Ballerine
  for (const [key, definition] of Object.entries(ballerineDefinitions)) {
    if (key.toLowerCase() === normalizedTerm || 
        key.toLowerCase().includes(normalizedTerm) ||
        normalizedTerm.includes(key.toLowerCase()) ||
        definition.term.toLowerCase().includes(normalizedTerm)) {
      return definition
    }
  }
  
  return null
}

// Export combinado para uso fácil
export const allDefinitions = {
  kpis: kpiDefinitions,
  okrs: okrDefinitions,
  ballerine: ballerineDefinitions
}
