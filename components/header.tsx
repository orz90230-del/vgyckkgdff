"use client"

import { Monitor, Maximize2, Settings, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { User, TabType } from "@/app/page"
import { cn } from "@/lib/utils"

interface HeaderProps {
  selectedUser: User | null
  activeTab: TabType
  setActiveTab: (tab: TabType) => void
}

export function Header({ selectedUser, activeTab, setActiveTab }: HeaderProps) {
  const tabs = [
    { id: "desktop" as TabType, label: "Рабочий стол", icon: Monitor, requiresUser: true },
    { id: "fun" as TabType, label: "Fun", icon: "🎮", requiresUser: true },
    { id: "files" as TabType, label: "Файлы", icon: "📁", requiresUser: true },
    { id: "builder" as TabType, label: "Билдер", icon: Wrench, requiresUser: false },
    { id: "design" as TabType, label: "Дизайн", icon: Settings, requiresUser: false },
  ]

  return (
    <div className="border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          {selectedUser ? (
            <>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Monitor className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-semibold text-sm">{selectedUser.name}</h2>
                <p className="text-xs text-muted-foreground">
                  {selectedUser.os} • {selectedUser.ip}
                </p>
              </div>
            </>
          ) : (
            <div>
              <h2 className="font-semibold text-sm text-muted-foreground">Устройство не выбрано</h2>
              <p className="text-xs text-muted-foreground">Выберите устройство из списка слева</p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hover:bg-secondary">
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 px-6 pb-3">
        {tabs.map((tab) => {
          const isDisabled = tab.requiresUser && !selectedUser
          const Icon = typeof tab.icon === "string" ? null : tab.icon

          return (
            <button
              key={tab.id}
              onClick={() => !isDisabled && setActiveTab(tab.id)}
              disabled={isDisabled}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
                activeTab === tab.id
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg"
                  : "bg-secondary/40 text-muted-foreground hover:bg-secondary",
                isDisabled && "opacity-50 cursor-not-allowed",
              )}
            >
              {Icon ? <Icon className="w-4 h-4" /> : <span>{tab.icon}</span>}
              {tab.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
