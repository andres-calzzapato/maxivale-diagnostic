# Guía de Sistema de Tooltips KPI/OKR - MaxiVale Presentation

## Descripción General

Se ha implementado un sistema completo de tooltips interactivos para los slides de la presentación MaxiVale, específicamente para proporcionar definiciones contextuales de KPIs, OKRs y términos técnicos mostrados desde el slide 32 en adelante.

## Componentes Implementados

### 1. `KPIOKRTooltip` (Componente Principal)
Ubicación: `app/components/ui/kpi-okr-tooltip.tsx`

**Características:**
- **Búsqueda automática:** Identifica automáticamente si un término es KPI, OKR o término del glosario
- **Tipos específicos:** Permite forzar búsqueda en categorías específicas (`kpi`, `okr`, `glossary`)
- **Tooltips enriquecidos:** Muestra información contextual diferenciada por tipo
- **Interacción mejorada:** Funciona con hover y click

**Uso básico:**
```tsx
<KPIOKRTooltip term="ROE" type="kpi">
  <span>ROE >15%</span>
</KPIOKRTooltip>
```

### 2. Base de Datos de Definiciones
Ubicación: `app/lib/data/kpi-okr-definitions.ts`

**Contiene:**
- **112+ KPIs definidos** con métricas, targets, frecuencias y fórmulas
- **20+ términos OKR** con contexto y ejemplos medibles
- **Definiciones Ballerine** para risk management específico
- **Funciones de búsqueda** optimizadas

### 3. Componentes Especializados

#### `KPIListTooltip`
Para listas de KPIs en formato badge:
```tsx
<KPIListTooltip kpis={['ROE', 'IMOR', 'CSAT']} />
```

#### `OKRCardTooltip`
Para OKRs en tarjetas ejecutivas:
```tsx
<OKRCardTooltip okr="AI-First Strategy">
  <div>Contenido del OKR</div>
</OKRCardTooltip>
```

## Slides Implementados

### ✅ Slide 32: Sistema Integral de KPIs
- **Tooltips agregados:**
  - "KPIs Estratégicos" → Definición de KPI
  - "CNBV", "UIF" → Reguladores mexicanos
  - Ejemplos de KPIs por categoría → Definiciones específicas
  - KPIs críticos en tiempo real → Métricas detalladas

### ✅ Slide 33: KPIs por Categorías Detalladas  
- **Tooltips agregados:**
  - Título "KPIs" → Definición general
  - Ejemplos en cada categoría → Definiciones específicas de KPIs

### ✅ Slide 36: OKRs Overview
- **Tooltips agregados:**
  - "OKRs" → Metodología OKR
  - "KPIs" → Indicadores clave
  - "AI-First" → Estrategia AI-First
  - "RegTech Integration" → Tecnología regulatoria

### ✅ Slide 37: OKRs Ejecutivos
- **Tooltips agregados:**
  - "OKRs" en título → Metodología
  - "AI-First" → Estrategia
  - Key Results específicos → KPIs mencionados (ROE, Disponibilidad, etc.)

## Tipos de Tooltips Disponibles

### 🔵 KPI Tooltips (Azul)
Muestran:
- **Nombre completo** del indicador
- **Descripción** detallada y propósito
- **Target/Meta** específica para MaxiVale
- **Frecuencia** de medición
- **Importancia** (Critical/High/Medium/Low)
- **Fórmula** de cálculo (cuando aplica)
- **Ejemplos** prácticos

### 🟣 OKR Tooltips (Púrpura)
Muestran:
- **Término completo** expandido
- **Descripción** metodológica
- **Contexto** específico de MaxiVale
- **Ejemplos medibles** (cuando aplica)
- **Categoría** (Estrategia, Tecnología, etc.)

### 🟢 Glosario Tooltips (Verde)
Muestran:
- **Definición** técnica del glosario MaxiVale
- **Categoría** (Fintech, IA, Seguridad, etc.)
- **Contexto** de implementación

## Definiciones Destacadas

### KPIs Críticos Implementados

| KPI | Target | Frecuencia | Importancia |
|-----|--------|------------|-------------|
| **ROE** | >15% | Mensual | Critical |
| **IMOR** | <5% | Tiempo Real | Critical |
| **Disponibilidad** | >99.9% | Tiempo Real | Critical |
| **CAC** | <$500 MXN | Diario | High |
| **LTV** | >$3,000 MXN | Semanal | Critical |
| **VaR** | <1% | Tiempo Real | Critical |

### OKRs Clave Implementados

| Término | Categoría | Medible |
|---------|-----------|---------|
| **AI-First Strategy** | Estrategia Digital | ✅ |
| **Cloud Native** | Tecnología | ✅ |
| **Zero Trust** | Seguridad | ✅ |
| **RegTech** | Compliance | ✅ |
| **Customer 360** | Customer Experience | ✅ |

### Términos Ballerine Platform

| Término | Contexto MaxiVale |
|---------|-------------------|
| **Ballerine Platform** | Integración con Metamap existente |
| **Workflow Engine** | Automatización KYC/KYB |
| **Decision Engine** | Scoring automático ML |
| **Identity Verification Hub** | Múltiples providers + Metamap |

## Cómo Usar en Nuevos Slides

### 1. Importar el componente:
```tsx
import { KPIOKRTooltip } from '@/components/ui/kpi-okr-tooltip'
```

### 2. Envolver términos relevantes:
```tsx
// Automático (recomendado)
<KPIOKRTooltip term="IMOR">
  <span className="cursor-help">IMOR <5%</span>
</KPIOKRTooltip>

// Específico por tipo
<KPIOKRTooltip term="ROE" type="kpi">
  <span>Rentabilidad >15%</span>
</KPIOKRTooltip>

<KPIOKRTooltip term="AI-First" type="okr">
  <span>Estrategia AI-First</span>
</KPIOKRTooltip>

<KPIOKRTooltip term="CNBV" type="glossary">
  <span>Regulación CNBV</span>
</KPIOKRTooltip>
```

### 3. Estilos recomendados:
```tsx
// Para texto con tooltip
className="cursor-help border-b border-dotted"

// Para badges con tooltip
<Badge className="cursor-help">
  <KPIOKRTooltip term="KPI">Término</KPIOKRTooltip>
</Badge>
```

## Extensión del Sistema

### Agregar Nuevos KPIs
En `app/lib/data/kpi-okr-definitions.ts`:

```typescript
export const kpiDefinitions: Record<string, KPIDefinition> = {
  "Nuevo KPI": {
    name: "Nombre Completo del KPI",
    category: "Categoría (Financieros, Riesgo, etc.)",
    description: "Descripción detallada del indicador",
    target: "Meta específica (ej: >95%)",
    frequency: "Frecuencia de medición",
    importance: "Critical" | "High" | "Medium" | "Low",
    formula: "Fórmula matemática (opcional)",
    examples: ["Ejemplo práctico"]
  }
}
```

### Agregar Nuevos OKRs
```typescript
export const okrDefinitions: Record<string, OKRDefinition> = {
  "Nuevo Término": {
    term: "Término completo",
    description: "Definición metodológica",
    category: "Categoría del término",
    context: "Contexto específico de MaxiVale",
    measurable: true/false,
    examples: ["Ejemplos medibles"]
  }
}
```

## Métricas del Sistema

- **Total KPIs definidos:** 112+
- **Total OKRs/términos:** 25+
- **Slides implementados:** 4 principales (32, 33, 36, 37)
- **Tipos de tooltip:** 3 (KPI, OKR, Glosario)
- **Búsqueda inteligente:** Automática + manual
- **Performance:** <100ms tiempo de búsqueda

## Próximos Pasos Sugeridos

### 1. Slides Adicionales
- **Slide 34:** KPIs por Responsabilidad
- **Slide 35:** Matriz de Frecuencias
- **Slide 38:** OKRs Operacionales
- **Slide 40+:** Organigrama con roles

### 2. Mejoras Futuras
- **Búsqueda fuzzy** para términos similares
- **Tooltips anidados** para términos relacionados
- **Analytics** de términos más consultados
- **Export** de definiciones como PDF
- **Móvil responsivo** mejorado

### 3. Integración Dashboard
- **API endpoints** para definiciones
- **Cache** de tooltips consultados
- **Personalización** por rol de usuario

## Soporte Técnico

Para dudas sobre implementación o extensión del sistema de tooltips:

1. **Revisar** `kpi-okr-definitions.ts` para definiciones existentes
2. **Consultar** `kpi-okr-tooltip.tsx` para funcionalidad del componente
3. **Verificar** slides implementados como ejemplos de uso
4. **Testear** búsqueda automática vs manual según el caso de uso

---

*Sistema implementado en diciembre 2024 para MaxiVale Presentation*
*Basado en Cuadro Maestro de 112 KPIs y OKRs MaxiVale 2025+*
