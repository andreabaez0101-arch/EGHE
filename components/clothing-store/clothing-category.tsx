"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react"

interface ClothingCategoryProps {
  name: string
  icon: React.ReactNode
  designValue: number
  designTotal: number
  textureValue: number
  textureTotal: number
  delay?: number
  isActive?: boolean
  onSelect?: () => void
}

export function ClothingCategory({
  name,
  icon,
  designValue,
  designTotal,
  textureValue,
  textureTotal,
  delay = 0,
  isActive = false,
  onSelect,
}: ClothingCategoryProps) {
  const [design, setDesign] = useState(designValue)
  const [texture, setTexture] = useState(textureValue)
  const [isMuted, setIsMuted] = useState(true)

  const handleDesignChange = (delta: number) => {
    setDesign((prev) => {
      const newVal = prev + delta
      if (newVal < 0) return designTotal - 1
      if (newVal >= designTotal) return 0
      return newVal
    })
  }

  const handleTextureChange = (delta: number) => {
    setTexture((prev) => {
      const newVal = prev + delta
      if (newVal < 0) return textureTotal - 1
      if (newVal >= textureTotal) return 0
      return newVal
    })
  }

  return (
    <div
      className={`glass-panel rounded-xl p-3 animate-fade-in-up cursor-pointer ${
        isActive ? "border-[#c0c0c0]/50 shadow-[0_0_20px_rgba(192,192,192,0.2)]" : ""
      }`}
      style={{ animationDelay: `${delay}ms` }}
      onClick={onSelect}
    >
      {/* Category Header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 text-[#c0c0c0]">{icon}</div>
        <span className="text-sm font-medium text-[#c0c0c0] tracking-wide">{name}</span>
      </div>

      {/* Controls Row */}
      <div className="flex items-center gap-3">
        {/* Design Control */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-white/40 uppercase tracking-wider">Diseño</span>
            <span className="text-[10px] text-white/40">
              Total: {designTotal}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleDesignChange(-1)
              }}
              className="glass-button w-6 h-6 rounded-lg flex items-center justify-center text-white/60 hover:text-white"
            >
              <ChevronLeft className="w-3 h-3" />
            </button>
            <div className="flex-1 glass-button rounded-lg px-2 py-1.5 text-center">
              <span className="text-sm font-medium text-white">{design}</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleDesignChange(1)
              }}
              className="glass-button w-6 h-6 rounded-lg flex items-center justify-center text-white/60 hover:text-white"
            >
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Texture Control */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-white/40 uppercase tracking-wider">Textura</span>
            <span className="text-[10px] text-white/40">
              Total: {textureTotal}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsMuted(!isMuted)
              }}
              className="glass-button w-6 h-6 rounded-lg flex items-center justify-center text-white/60 hover:text-white"
            >
              {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
            </button>
            <div className="flex-1 glass-button rounded-lg px-2 py-1.5 text-center">
              <span className="text-sm font-medium text-white">{texture}</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleTextureChange(1)
              }}
              className="glass-button w-6 h-6 rounded-lg flex items-center justify-center text-white/60 hover:text-white"
            >
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
