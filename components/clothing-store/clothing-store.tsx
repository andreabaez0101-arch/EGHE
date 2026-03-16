"use client"

import { useState, useEffect } from "react"
import { SectionContent } from "./section-content"
import { HexButton } from "./hex-button"
import { ConfirmModal } from "./confirm-modal"
import {
  Shirt,
  ShieldIcon as Vest,
  Hand,
  Footprints,
  X,
  Save,
  Clock,
  Wallet,
  User,
} from "lucide-react"

export function ClothingStore() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [activeHex, setActiveHex] = useState(0)
  const [sectionKey, setSectionKey] = useState(0)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [currentTime, setCurrentTime] = useState("17:29")

  // Update time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Handle ESC key for modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowSaveModal(false)
        setShowCancelModal(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleSectionChange = (index: number) => {
    setActiveHex(index)
    setActiveCategory(0)
    setSectionKey(prev => prev + 1) // Force re-render for animation
  }

  const handleSave = () => {
    setShowSaveModal(false)
    // Add save logic here
  }

  const handleCancel = () => {
    setShowCancelModal(false)
    // Add cancel logic here
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#0c0c0c] to-[#080808] no-select">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#c0c0c0]/5 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#c0c0c0]/3 blur-[80px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#c0c0c0]/2 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 p-6 animate-slide-in-left" style={{ animationDelay: "50ms" }}>
        <div className="flex items-center gap-4">
          <div className="glass-panel rounded-xl p-3">
            <Shirt className="w-6 h-6 text-[#c0c0c0]" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">ROPA</h1>
            <p className="text-xs text-[#c0c0c0] tracking-widest uppercase">Personalizacion</p>
          </div>
        </div>
      </header>

      {/* Top Right Info */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-3 animate-slide-in-right" style={{ animationDelay: "100ms" }}>
        <div className="glass-panel rounded-xl px-4 py-2 flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#c0c0c0]" />
          <span className="text-sm text-white font-medium">{currentTime}</span>
        </div>
        <div className="glass-panel rounded-xl px-4 py-2 flex items-center gap-2">
          <Wallet className="w-4 h-4 text-[#c0c0c0]" />
          <span className="text-sm text-white font-medium">$128</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex h-screen">
        {/* Left Panel - Clothing Categories */}
        <div className="w-full max-w-sm h-full pt-24 pb-6 pl-6 pr-3 animate-slide-in-left">
          <div key={sectionKey}>
            <SectionContent
              activeSection={activeHex}
              activeCategory={activeCategory}
              onCategorySelect={setActiveCategory}
            />
          </div>
        </div>

        {/* Center - Character Preview Area */}
        <div className="flex-1 flex items-center justify-center relative">
          {/* Character Placeholder */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: "150ms" }}>
            <div className="w-64 h-[500px] glass-panel rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <User className="w-20 h-20 text-[#c0c0c0]/30 mx-auto mb-4" />
                <p className="text-white/30 text-sm">Vista previa del personaje</p>
              </div>
            </div>
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-[#c0c0c0]/5 rounded-3xl blur-2xl -z-10" />
          </div>
        </div>

        {/* Right Panel - Hex Buttons */}
        <div className="w-24 h-full flex flex-col items-center justify-center gap-3 pr-6">
          <HexButton
            icon={<Shirt className="w-full h-full" />}
            label="Torso"
            isActive={activeHex === 0}
            onClick={() => handleSectionChange(0)}
            delay={30}
          />
          <HexButton
            icon={<Vest className="w-full h-full" />}
            label="Accesorios"
            isActive={activeHex === 1}
            onClick={() => handleSectionChange(1)}
            delay={60}
          />
          <HexButton
            icon={<Hand className="w-full h-full" />}
            label="Manos"
            isActive={activeHex === 2}
            onClick={() => handleSectionChange(2)}
            delay={90}
          />
          <HexButton
            icon={<Footprints className="w-full h-full" />}
            label="Piernas"
            isActive={activeHex === 3}
            onClick={() => handleSectionChange(3)}
            delay={120}
          />

          {/* Separator */}
          <div className="w-8 h-px bg-[#c0c0c0]/20 my-2" />

          {/* Action Buttons */}
          <HexButton
            icon={<Save className="w-full h-full" />}
            label="Guardar"
            variant="success"
            onClick={() => setShowSaveModal(true)}
            delay={150}
          />
          <HexButton
            icon={<X className="w-full h-full" />}
            label="Cerrar"
            variant="danger"
            onClick={() => setShowCancelModal(true)}
            delay={180}
          />
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
        <div className="glass-panel rounded-full px-6 py-2 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">R1</span>
            <span className="text-xs text-white/60">Tienda Ropa</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">ESC</span>
            <span className="text-xs text-white/60">Salir</span>
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">ENTER</span>
            <span className="text-xs text-white/60">Comprar</span>
          </div>
        </div>
      </div>

      {/* FiveM Watermark */}
      <div className="absolute bottom-6 right-6 text-xs text-white/20 animate-fade-in-up" style={{ animationDelay: "250ms" }}>
        FiveM (b3258)
      </div>

      {/* Confirmation Modals */}
      <ConfirmModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onConfirm={handleSave}
        type="save"
      />
      <ConfirmModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={handleCancel}
        type="cancel"
      />
    </div>
  )
}
