"use client"

import { useState } from "react"
import { Gamepad2, Volume2, AlertTriangle, Power, RotateCcw, WifiOff } from "lucide-react"
import type { User } from "@/app/page"
import { Card } from "@/components/ui/card"

interface FunTabProps {
  selectedUser: User | null
}

export function FunTab({ selectedUser }: FunTabProps) {
  const [isShaking, setIsShaking] = useState(false)
  const [isSoundPlaying, setIsSoundPlaying] = useState(false)

  const funActions = [
    {
      id: "shake",
      name: "Потрясти экран",
      icon: RotateCcw,
      color: "from-blue-500 to-cyan-500",
      action: () => {
        setIsShaking(true)
        setTimeout(() => setIsShaking(false), 2000)
      },
    },
    {
      id: "sound",
      name: "Проиграть звук",
      icon: Volume2,
      color: "from-purple-500 to-pink-500",
      action: () => setIsSoundPlaying(!isSoundPlaying),
    },
    {
      id: "message",
      name: "Показать сообщение",
      icon: AlertTriangle,
      color: "from-orange-500 to-red-500",
      action: () => alert("Сообщение отправлено на удаленный ПК!"),
    },
    {
      id: "restart",
      name: "Перезагрузить",
      icon: Power,
      color: "from-red-500 to-rose-500",
      action: () => {
        if (confirm("Вы уверены, что хотите перезагрузить удаленный ПК?")) {
          alert("Команда перезагрузки отправлена")
        }
      },
    },
  ]

  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
            <WifiOff className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Нет подключения</h3>
          <p className="text-muted-foreground">Выберите устройство для доступа к Fun функциям</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-background p-6 overflow-auto">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Fun панель управления
          </h2>
          <p className="text-muted-foreground">Дополнительные возможности управления удаленным ПК</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {funActions.map((action) => {
            const Icon = action.icon
            return (
              <Card
                key={action.id}
                className={`p-6 bg-card hover:shadow-xl transition-all cursor-pointer ${
                  isShaking && action.id === "shake" ? "animate-shake" : ""
                }`}
                onClick={action.action}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{action.name}</h3>
                    <p className="text-sm text-muted-foreground">Нажмите для активации</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <Card className="p-6 bg-card">
          <div className="flex items-start gap-4">
            <Gamepad2 className="w-8 h-8 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg mb-2">Системная информация</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Устройство:</span>
                  <span className="font-mono">{selectedUser.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IP адрес:</span>
                  <span className="font-mono">{selectedUser.ip}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ОС:</span>
                  <span className="font-mono">{selectedUser.os}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Статус:</span>
                  <span className="font-mono text-green-500">Активно</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
