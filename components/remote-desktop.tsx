"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { WifiOff, Maximize2, X, Play, Square } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { User } from "@/app/page"

interface RemoteDesktopProps {
  selectedUser: User | null
}

export function RemoteDesktop({ selectedUser }: RemoteDesktopProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const floatingRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()
  const [isLoading, setIsLoading] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [isStreaming, setIsStreaming] = useState(false)
  const [fps, setFps] = useState("60")
  const [isFloating, setIsFloating] = useState(false)
  const [position, setPosition] = useState({ x: 50, y: 50 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (selectedUser?.status === "online") {
      setIsLoading(true)
      const timer = setTimeout(() => {
        setIsLoading(false)
        setIsConnected(true)
      }, 1500)

      return () => clearTimeout(timer)
    } else {
      setIsConnected(false)
      setIsStreaming(false)
    }
  }, [selectedUser])

  useEffect(() => {
    if (isStreaming && isConnected) {
      const frameDelay = 1000 / Number.parseInt(fps)
      let lastTime = performance.now()

      const animate = (currentTime: number) => {
        if (currentTime - lastTime >= frameDelay) {
          drawDemoScreen()
          lastTime = currentTime
        }
        animationRef.current = requestAnimationFrame(animate)
      }

      animationRef.current = requestAnimationFrame(animate)

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current)
        }
      }
    }
  }, [isStreaming, isConnected, fps])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isFloating) return
    setIsDragging(true)
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [isDragging, dragStart])

  const toggleFloating = () => {
    setIsFloating(!isFloating)
  }

  const toggleStreaming = () => {
    setIsStreaming(!isStreaming)
    if (!isStreaming) {
      drawDemoScreen()
    }
  }

  const drawDemoScreen = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const time = Date.now() / 1000
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, "#1e3a8a")
    gradient.addColorStop(0.5, "#0c4a6e")
    gradient.addColorStop(1, "#1e3a8a")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    for (let i = 0; i < 3; i++) {
      const offset = Math.sin(time + i) * 10
      ctx.fillStyle = `rgba(255, 255, 255, ${0.1 + Math.sin(time + i) * 0.05})`
      ctx.fillRect(20 + i * 140, 20 + offset, 120, 140)
    }

    ctx.fillStyle = "white"
    ctx.font = "bold 24px sans-serif"
    ctx.fillText("Удаленный рабочий стол", 20, canvas.height - 100)
    ctx.font = "16px sans-serif"
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)"
    ctx.fillText(selectedUser?.hostname || "", 20, canvas.height - 70)
    ctx.fillText(`Трансляция • ${fps} FPS`, 20, canvas.height - 40)
  }

  const desktopContent = (
    <div className="relative rounded-xl overflow-hidden border-2 border-primary/50 shadow-2xl shadow-primary/20">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary animate-pulse" />
      <div className="absolute top-3 left-3 z-10 flex gap-2">
        <Button
          size="sm"
          variant="secondary"
          className={`bg-black/60 backdrop-blur-sm hover:bg-black/80 gap-2 ${
            isStreaming ? "text-red-400" : "text-green-400"
          }`}
          onClick={toggleStreaming}
        >
          {isStreaming ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              Stop
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              Start
            </>
          )}
        </Button>
        <Select value={fps} onValueChange={setFps}>
          <SelectTrigger className="w-[110px] h-9 bg-black/60 backdrop-blur-sm border-white/10 text-white">
            <SelectValue placeholder="FPS" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="15">15 FPS</SelectItem>
            <SelectItem value="30">30 FPS</SelectItem>
            <SelectItem value="60">60 FPS</SelectItem>
            <SelectItem value="120">120 FPS</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="absolute top-3 right-3 z-10 flex gap-2">
        <Button
          size="icon"
          variant="secondary"
          className="h-8 w-8 bg-black/60 backdrop-blur-sm hover:bg-black/80"
          onClick={toggleFloating}
        >
          {isFloating ? <X className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </Button>
      </div>
      <canvas ref={canvasRef} width={1200} height={700} className="w-full h-auto" />
      <div className="absolute bottom-4 right-4 px-4 py-2 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10">
        <p className="text-xs text-white font-mono">
          {isStreaming ? "🟢" : "⚪"} {isStreaming ? "Трансляция" : "Остановлено"} • {selectedUser?.ip || "N/A"} • {fps}{" "}
          FPS
        </p>
      </div>
    </div>
  )

  if (isFloating && isConnected && selectedUser?.status === "online") {
    return (
      <>
        <div className="flex-1 flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
              <Maximize2 className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Плавающий режим активен</h3>
            <p className="text-muted-foreground">Рабочий стол отображается в плавающем окне</p>
          </div>
        </div>
        <div
          ref={floatingRef}
          className="fixed z-50 bg-background rounded-xl shadow-2xl"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            width: "600px",
            cursor: isDragging ? "grabbing" : "grab",
          }}
        >
          <div
            className="p-2 bg-gradient-to-r from-primary to-accent rounded-t-xl cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
          >
            <p className="text-xs text-white font-semibold text-center">
              {selectedUser.name} - Плавающий режим (перетащите для перемещения)
            </p>
          </div>
          {desktopContent}
        </div>
      </>
    )
  }

  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
            <WifiOff className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Нет подключения</h3>
          <p className="text-muted-foreground">Выберите устройство из списка для начала удаленного сеанса</p>
        </div>
      </div>
    )
  }

  if (selectedUser.status !== "online") {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-destructive/20 to-destructive/10 flex items-center justify-center mx-auto mb-6">
            <WifiOff className="w-12 h-12 text-destructive" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Устройство недоступно</h3>
          <p className="text-muted-foreground">
            {selectedUser.name} в данный момент {selectedUser.status === "offline" ? "отключено" : "неактивно"}
          </p>
          <p className="text-sm text-muted-foreground mt-2">Последняя активность: {selectedUser.lastSeen}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-background p-6 overflow-auto">
      <div className="max-w-7xl mx-auto">{desktopContent}</div>
    </div>
  )
}
