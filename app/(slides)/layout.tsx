"use client"

import React from 'react'

export default function SlidesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="slides-layout">
      {children}
    </div>
  )
}
