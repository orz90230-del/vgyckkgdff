"use client"

import { Monitor, Circle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { User } from "@/app/page"

interface SidebarProps {
  users: User[]
  selectedUser: User | null
  onSelectUser: (user: User) => void
}

export function Sidebar({ users, selectedUser, onSelectUser }: SidebarProps) {
  const getStatusColor = (status: User["status"]) => {
    switch (status) {
      case "online":
        return "text-green-500"
      case "away":
        return "text-yellow-500"
      case "offline":
        return "text-muted-foreground"
    }
  }

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Monitor className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              GROB
            </h1>
            <p className="text-xs text-muted-foreground">Remote Access</p>
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground px-3 mb-3">
            Доступные устройства ({users.filter((u) => u.status === "online").length})
          </h2>
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => onSelectUser(user)}
              className={cn(
                "w-full text-left p-3 rounded-lg transition-all hover:bg-secondary/80",
                selectedUser?.id === user.id
                  ? "bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/50"
                  : "bg-secondary/40",
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
                    user.status === "online" ? "bg-gradient-to-br from-primary/20 to-accent/20" : "bg-muted",
                  )}
                >
                  <Monitor
                    className={cn("w-5 h-5", user.status === "online" ? "text-primary" : "text-muted-foreground")}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Circle className={cn("w-2 h-2 fill-current", getStatusColor(user.status))} />
                    <span className="font-semibold text-sm truncate">{user.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{user.hostname}</p>
                  <p className="text-xs text-muted-foreground mt-1">{user.ip}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Версия 1.0.0</span>
          <span className="flex items-center gap-1">
            <Circle className="w-2 h-2 fill-green-500 text-green-500" />
            Подключено
          </span>
        </div>
      </div>
    </div>
  )
}
