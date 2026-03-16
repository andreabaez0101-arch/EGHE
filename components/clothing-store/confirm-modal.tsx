"use client"

import { useEffect, useState } from "react"
import { AlertTriangle, CheckCircle, X, ShoppingCart } from "lucide-react"

interface ConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  type: "save" | "cancel"
}

export function ConfirmModal({ isOpen, onClose, onConfirm, type }: ConfirmModalProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true)
    }
  }, [isOpen])

  const handleClose = () => {
    setIsAnimating(false)
    setTimeout(onClose, 100)
  }

  const handleConfirm = () => {
    setIsAnimating(false)
    setTimeout(onConfirm, 100)
  }

  if (!isOpen) return null

  const isSave = type === "save"

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-150 ease-out ${
        isAnimating ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div 
        className={`relative w-full max-w-xs mx-4 transition-transform duration-150 ease-out ${
          isAnimating ? "scale-100" : "scale-95"
        }`}
      >
        <div 
          className="rounded-2xl p-5"
          style={{
            background: "rgba(12, 12, 12, 0.85)",
            border: "1px solid rgba(192, 192, 192, 0.2)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5)",
          }}
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-white/10"
            style={{ color: "rgba(192, 192, 192, 0.6)" }}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Icon - Más pequeño */}
          <div className="flex justify-center mb-4">
            <div 
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(192, 192, 192, 0.1)",
                border: "1px solid rgba(192, 192, 192, 0.25)",
                boxShadow: "0 0 20px rgba(192, 192, 192, 0.1)",
              }}
            >
              {isSave ? (
                <ShoppingCart className="w-7 h-7" style={{ color: "#c0c0c0" }} />
              ) : (
                <AlertTriangle className="w-7 h-7" style={{ color: "#c0c0c0" }} />
              )}
            </div>
          </div>

          {/* Content - Más compacto */}
          <div className="text-center mb-5">
            <h3 className="text-base font-semibold text-white mb-1.5">
              {isSave ? "Confirmar Compra" : "Cancelar Cambios"}
            </h3>
            <p className="text-white/50 text-xs leading-relaxed">
              {isSave 
                ? "Comprar los articulos seleccionados?"
                : "Perderas todos los cambios realizados."
              }
            </p>
            {isSave && (
              <div 
                className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{
                  background: "rgba(192, 192, 192, 0.1)",
                  border: "1px solid rgba(192, 192, 192, 0.2)",
                }}
              >
                <span className="text-white/50 text-xs">Total:</span>
                <span className="font-bold text-sm" style={{ color: "#c0c0c0" }}>$2,450</span>
              </div>
            )}
          </div>

          {/* Buttons - Más compactos */}
          <div className="flex gap-2">
            <button
              onClick={handleClose}
              className="flex-1 py-2 px-3 rounded-xl text-xs font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                color: "rgba(255, 255, 255, 0.6)",
              }}
            >
              Volver
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5"
              style={{
                background: "linear-gradient(135deg, rgba(192, 192, 192, 0.3), rgba(192, 192, 192, 0.15))",
                border: "1px solid rgba(192, 192, 192, 0.3)",
                color: "#fff",
                boxShadow: "0 4px 15px rgba(192, 192, 192, 0.15)",
              }}
            >
              {isSave ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  Comprar
                </>
              ) : (
                <>
                  <X className="w-3.5 h-3.5" />
                  Salir
                </>
              )}
            </button>
          </div>

          {/* Bottom hint */}
          <div className="mt-3 text-center">
            <span className="text-[10px] text-white/25">
              ESC para volver
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
