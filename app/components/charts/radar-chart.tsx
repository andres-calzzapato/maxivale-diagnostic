"use client"

import { CHART_COLORS } from '@/lib/constants/design-tokens'
import React from 'react'
import { Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts'
import { BaseChart, CustomTooltip } from './base-chart'

export interface RadarDataPoint {
  area: string
  current: number
  target: number
  fullMark: number
}

export interface RadarChartComponentProps {
  data: RadarDataPoint[]
  title?: string
  description?: string
  className?: string
  height?: number
  animate?: boolean
  delay?: number
  showLegend?: boolean
}

export const RadarChartComponent: React.FC<RadarChartComponentProps> = ({
  data,
  title,
  description,
  className,
  height = 400,
  animate = true,
  delay = 0,
  showLegend = true,
}) => {
  return (
    <BaseChart
      title={title}
      description={description}
      className={className}
      height={height}
      animate={animate}
      delay={delay}
    >
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
          <PolarGrid stroke="#E5E7EB" />
          <PolarAngleAxis 
            dataKey="area" 
            tick={{ fontSize: 12, fill: '#6B7280' }}
            className="text-xs"
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 5]}
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
            tickCount={6}
          />
          <Radar
            name="Current Level"
            dataKey="current"
            stroke={CHART_COLORS[0]}
            fill={CHART_COLORS[0]}
            fillOpacity={0.2}
            strokeWidth={2}
            dot={{ fill: CHART_COLORS[0], strokeWidth: 2, r: 4 }}
          />
          <Radar
            name="Target Level"
            dataKey="target"
            stroke={CHART_COLORS[1]}
            fill={CHART_COLORS[1]}
            fillOpacity={0.1}
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: CHART_COLORS[1], strokeWidth: 2, r: 3 }}
          />
          <Tooltip content={<CustomTooltip />} />
          {showLegend && (
            <Legend 
              verticalAlign="top" 
              height={36}
              iconType="line"
              wrapperStyle={{ fontSize: '12px' }}
            />
          )}
        </RadarChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}

// Team Competency Radar Chart (specific implementation for MaxiVale)
export interface TeamCompetencyRadarProps {
  teamMembers: Record<string, { role: string; level: string }>
  competencyAreas: string[]
  currentLevels: number[]
  targetLevels: number[]
  title?: string
  className?: string
}

export const TeamCompetencyRadar: React.FC<TeamCompetencyRadarProps> = ({
  teamMembers,
  competencyAreas,
  currentLevels,
  targetLevels,
  title = "Team Competency Assessment",
  className,
}) => {
  const data: RadarDataPoint[] = competencyAreas.map((area, index) => ({
    area: area.replace(/y /g, '&\n'),
    current: currentLevels[index] || 0,
    target: targetLevels[index] || 5,
    fullMark: 5,
  }))

  return (
    <RadarChartComponent
      data={data}
      title={title}
      description={`Assessment across ${competencyAreas.length} key areas for ${Object.keys(teamMembers).length} team members`}
      className={className}
      height={450}
    />
  )
}

// AI Readiness Radar Chart
export interface AIReadinessRadarProps {
  readinessData: {
    aiCursor: number
    taskMaster: number
    mcpIntegration: number
    planeIntegration: number
    mlInfrastructure: number
    dataGovernance: number
  }
  title?: string
  className?: string
}

export const AIReadinessRadar: React.FC<AIReadinessRadarProps> = ({
  readinessData,
  title = "AI-First Readiness Assessment",
  className,
}) => {
  const data: RadarDataPoint[] = [
    { area: "AI Cursor", current: readinessData.aiCursor, target: 4, fullMark: 5 },
    { area: "Task Master AI", current: readinessData.taskMaster, target: 4, fullMark: 5 },
    { area: "MCP Integration", current: readinessData.mcpIntegration, target: 4, fullMark: 5 },
    { area: "Plane Integration", current: readinessData.planeIntegration, target: 4, fullMark: 5 },
    { area: "ML Infrastructure", current: readinessData.mlInfrastructure, target: 4, fullMark: 5 },
    { area: "Data Governance", current: readinessData.dataGovernance, target: 4, fullMark: 5 },
  ]

  return (
    <RadarChartComponent
      data={data}
      title={title}
      description="Current vs. target state for AI-First transformation"
      className={className}
      height={400}
    />
  )
}
