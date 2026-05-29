"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Palette, Sparkles, Moon, Sun } from "lucide-react"

export function DesignSettings() {
  const [theme, setTheme] = useState("dark")

  const colorSchemes = [
    { name: "Синий", primary: "#3b82f6", accent: "#06b6d4" },
    { name: "Фиолетовый", primary: "#8b5cf6", accent: "#d946ef" },
    { name: "Зеленый", primary: "#10b981", accent: "#14b8a6" },
    { name: "Красный", primary: "#ef4444", accent: "#f97316" },
    { name: "Розовый", primary: "#ec4899", accent: "#f43f5e" },
  ]

  return (
    <div className="flex-1 bg-background p-6 overflow-auto">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Настройки дизайна
          </h2>
          <p className="text-muted-foreground">Измените внешний вид интерфейса GROB</p>
        </div>

        <Card className="p-6 bg-card">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Palette className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Цветовая схема</h3>
              <p className="text-sm text-muted-foreground">Выберите основные цвета интерфейса</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {colorSchemes.map((scheme) => (
              <button
                key={scheme.name}
                className="p-4 rounded-xl border-2 border-border hover:border-primary transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-8 h-8 rounded-lg"
                    style={{ background: `linear-gradient(135deg, ${scheme.primary}, ${scheme.accent})` }}
                  />
                  <span className="font-medium text-sm">{scheme.name}</span>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 h-2 rounded" style={{ backgroundColor: scheme.primary }} />
                  <div className="flex-1 h-2 rounded" style={{ backgroundColor: scheme.accent }} />
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-card">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Тема интерфейса</h3>
              <p className="text-sm text-muted-foreground">Переключение между светлой и темной темой</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              className="flex-1 h-16"
              onClick={() => setTheme("dark")}
            >
              <Moon className="w-5 h-5 mr-2" />
              Темная тема
            </Button>
            <Button
              variant={theme === "light" ? "default" : "outline"}
              className="flex-1 h-16"
              onClick={() => setTheme("light")}
            >
              <Sun className="w-5 h-5 mr-2" />
              Светлая тема
            </Button>
          </div>
        </Card>

        <Card className="p-4 bg-secondary/20 border-primary/20">
          <p className="text-xs text-muted-foreground">
            Примечание: Изменения дизайна сохраняются локально в браузере и применяются ко всем сессиям
          </p>
        </Card>
      </div>
    </div>
  )
}
