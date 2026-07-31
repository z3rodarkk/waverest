"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

interface InteractiveGridProps {
  lineColor?: string
  opacity?: number
  lineWidth?: number
  cellSize?: number
  revealRadius?: number
  mode?: "follow" | "visible"
  width?: number | string
  height?: number | string
}

export default function InteractiveGrid({
  lineColor = "#ffffff",
  opacity = 0.10,
  lineWidth = 1,
  cellSize = 40,
  revealRadius = 200,
  mode = "follow",
  width = "100%",
  height = "100%",
}: InteractiveGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  // @ts-expect-error
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const updateDimensions = () => {
      const rect = canvas.getBoundingClientRect()
      setDimensions({ width: rect.width, height: rect.height })
      canvas.width = rect.width
      canvas.height = rect.height
    }

    updateDimensions()
    const resizeObserver = new ResizeObserver(updateDimensions)
    resizeObserver.observe(canvas)

    return () => resizeObserver.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    const handleMouseLeave = () => {
      setMousePos({ x: -1000, y: -1000 })
    }

    if (mode === "follow") {
      window.addEventListener("mousemove", handleMouseMove)
      document.body.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        document.body.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [mode])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const draw = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height)

      const cols = Math.ceil(dimensions.width / cellSize)
      const rows = Math.ceil(dimensions.height / cellSize)

      ctx.strokeStyle = lineColor
      ctx.lineWidth = lineWidth

      for (let i = 0; i <= cols; i++) {
        const x = i * cellSize

        for (let j = 0; j <= rows; j++) {
          const y = j * cellSize

          let alpha = opacity

          if (mode === "follow") {
            const dx = mousePos.x - x
            const dy = mousePos.y - y
            const distance = Math.sqrt(dx * dx + dy * dy)
            const normalizedDistance = Math.min(distance / revealRadius, 1)
            const brightnessBoost = opacity * 2 * (1 - normalizedDistance)
            alpha = opacity + brightnessBoost
          }

          ctx.globalAlpha = alpha

          if (i < cols) {
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(x + cellSize, y)
            ctx.stroke()
          }

          if (j < rows) {
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(x, y + cellSize)
            ctx.stroke()
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [
    dimensions,
    mousePos,
    lineColor,
    opacity,
    lineWidth,
    cellSize,
    revealRadius,
    mode,
  ])

  return (
    <motion.canvas
      ref={canvasRef}
      style={{
        width,
        height,
        display: "block",
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: mode === "follow" ? "auto" : "none",
        zIndex: 0,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    />
  )
}
