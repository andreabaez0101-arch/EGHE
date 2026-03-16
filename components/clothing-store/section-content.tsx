"use client"

import { ClothingCategory } from "./clothing-category"
import {
  Shirt,
  BadgeIcon as Jacket,
  Hand,
  ShieldIcon as Vest,
  PenIcon as Pants,
  Footprints,
  Backpack,
  Gem,
  Sparkles,
  Watch,
  Glasses,
  Crown,
  HeartPulse,
} from "lucide-react"

interface SectionContentProps {
  activeSection: number
  activeCategory: number
  onCategorySelect: (index: number) => void
}

const sectionData: Record<number, { title: string; subtitle: string; categories: Array<{
  name: string
  icon: React.ReactNode
  designValue: number
  designTotal: number
  textureValue: number
  textureTotal: number
}> }> = {
  0: {
    title: "TORSO",
    subtitle: "Ropa Superior",
    categories: [
      { name: "CHAQUETA", icon: <Jacket className="w-full h-full" />, designValue: 1914, designTotal: 1523, textureValue: 0, textureTotal: 4 },
      { name: "CAMISA", icon: <Shirt className="w-full h-full" />, designValue: 508, designTotal: 1089, textureValue: 0, textureTotal: 2 },
      { name: "CHALECO", icon: <Vest className="w-full h-full" />, designValue: 329, designTotal: 337, textureValue: 2, textureTotal: 10 },
    ],
  },
  1: {
    title: "ACCESORIOS",
    subtitle: "Complementos",
    categories: [
      { name: "COLLARES", icon: <Gem className="w-full h-full" />, designValue: 439, designTotal: 457, textureValue: 0, textureTotal: 1 },
      { name: "RELOJES", icon: <Watch className="w-full h-full" />, designValue: 156, designTotal: 200, textureValue: 0, textureTotal: 3 },
      { name: "GAFAS", icon: <Glasses className="w-full h-full" />, designValue: 89, designTotal: 150, textureValue: 0, textureTotal: 2 },
      { name: "SOMBREROS", icon: <Crown className="w-full h-full" />, designValue: 234, designTotal: 300, textureValue: 0, textureTotal: 5 },
      { name: "MÁSCARAS", icon: <HeartPulse className="w-full h-full" />, designValue: 67, designTotal: 120, textureValue: 0, textureTotal: 1 },
    ],
  },
  2: {
    title: "MANOS",
    subtitle: "Brazos y Guantes",
    categories: [
      { name: "BRAZOS/GUANTES", icon: <Hand className="w-full h-full" />, designValue: 180, designTotal: 295, textureValue: 0, textureTotal: 3 },
      { name: "CALCOMANÍAS", icon: <Sparkles className="w-full h-full" />, designValue: 0, designTotal: 353, textureValue: 0, textureTotal: 1 },
    ],
  },
  3: {
    title: "PIERNAS",
    subtitle: "Ropa Inferior",
    categories: [
      { name: "PANTALONES", icon: <Pants className="w-full h-full" />, designValue: 320, designTotal: 322, textureValue: 0, textureTotal: 1 },
      { name: "ZAPATOS", icon: <Footprints className="w-full h-full" />, designValue: 317, designTotal: 341, textureValue: 4, textureTotal: 5 },
      { name: "MOCHILAS", icon: <Backpack className="w-full h-full" />, designValue: 234, designTotal: 261, textureValue: 0, textureTotal: 1 },
    ],
  },
}

export function SectionContent({ activeSection, activeCategory, onCategorySelect }: SectionContentProps) {
  const section = sectionData[activeSection] || sectionData[0]

  return (
    <div className="h-full glass-panel rounded-2xl p-4 overflow-hidden flex flex-col animate-fade-in-up">
      {/* Panel Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[#c0c0c0] animate-pulse" />
          <div>
            <span className="text-sm text-white font-semibold uppercase tracking-wider">{section.title}</span>
            <p className="text-xs text-white/40">{section.subtitle}</p>
          </div>
        </div>
        <span className="text-xs text-[#c0c0c0] px-2 py-1 rounded-full" style={{ background: "rgba(192, 192, 192, 0.1)" }}>
          {section.categories.length} items
        </span>
      </div>

      {/* Scrollable Categories */}
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1">
        {section.categories.map((category, index) => (
          <ClothingCategory
            key={`${activeSection}-${category.name}`}
            {...category}
            delay={index * 80}
            isActive={activeCategory === index}
            onSelect={() => onCategorySelect(index)}
          />
        ))}
      </div>
    </div>
  )
}
