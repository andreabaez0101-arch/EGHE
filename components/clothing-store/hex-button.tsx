"use client"

import { useState } from "react"

interface HexButtonProps {
  icon: React.ReactNode
  label: string
  isActive?: boolean
  onClick?: () => void
  delay?: number
  variant?: "default" | "success" | "danger"
}

export function HexButton({
  icon,
  label,
  isActive = false,
  onClick,
  delay = 0,
  variant = "default",
}: HexButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return {
          bg: "rgba(34, 197, 94, 0.2)",
          border: "rgba(34, 197, 94, 0.5)",
          glow: "rgba(34, 197, 94, 0.3)",
          text: "#22c55e",
        }
      case "danger":
        return {
          bg: "rgba(239, 68, 68, 0.2)",
          border: "rgba(239, 68, 68, 0.5)",
          glow: "rgba(239, 68, 68, 0.3)",
          text: "#ef4444",
        }
      default:
        return {
          bg: isActive ? "rgba(192, 192, 192, 0.15)" : "rgba(12, 12, 12, 0.4)",
          border: isActive ? "rgba(192, 192, 192, 0.5)" : "rgba(192, 192, 192, 0.15)",
          glow: "rgba(192, 192, 192, 0.3)",
          text: "#c0c0c0",
        }
    }
  }

  const styles = getVariantStyles()

  return (
    <div
      className="relative group animate-scale-in"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hex Shape */}
      <button
        onClick={onClick}
        className="hexagon w-16 h-[70px] flex items-center justify-center transition-all duration-300 ease-out backdrop-blur-xl"
        style={{
          background: isHovered ? styles.border : styles.bg,
          boxShadow: isHovered || isActive ? `0 0 30px ${styles.glow}` : "none",
        }}
      >
        <div
          className="w-7 h-7 transition-all duration-300"
          style={{ color: styles.text }}
        >
          {icon}
        </div>
      </button>

      {/* Label Tooltip */}
      <div
        className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg whitespace-nowrap text-xs font-medium transition-all duration-200 ${
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
        }`}
        style={{
          background: "rgba(12, 12, 12, 0.8)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(192, 192, 192, 0.2)",
          color: styles.text,
        }}
      >
        {label}
      </div>
    </div>
  )
}
