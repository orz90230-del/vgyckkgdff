"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mic, MicOff, Volume2, VolumeX, Radio, ChevronDown, ChevronUp } from "lucide-react"
import type { User } from "@/app/page"

interface VoiceChatProps {
  selectedUser: User | null
}

export function VoiceChat({ selectedUser }: VoiceChatProps) {
  const [isMicActive, setIsMicActive] = useState(false)
  const [isSpeakerActive, setIsSpeakerActive] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  const toggleMic = () => {
    setIsMicActive(!isMicActive)
    if (!isMicActive) {
      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          console.log("[v0] Микрофон активирован")
        })
        .catch((err) => {
          console.error("[v0] Ошибка доступа к микрофону:", err)
          setIsMicActive(false)
        })
    }
  }

  const toggleSpeaker = () => {
    setIsSpeakerActive(!isSpeakerActive)
  }

  const toggleConnection = () => {
    setIsConnected(!isConnected)
  }

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed)
  }

  if (!selectedUser) return null

  return (
    <Card className="fixed bottom-6 right-6 bg-card shadow-2xl border-2 border-primary/30 w-80 transition-all duration-300">
      <div className="p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Radio className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-sm">Голосовой чат</h3>
            <p className="text-xs text-muted-foreground">{selectedUser.name}</p>
          </div>
          <div className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-muted"}`} />
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={toggleCollapse}>
            {isCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
        </div>

        {!isCollapsed && (
          <div className="space-y-2">
            <Button
              onClick={toggleConnection}
              variant={isConnected ? "default" : "outline"}
              className="w-full"
              size="sm"
            >
              {isConnected ? "Отключить голосовой чат" : "Подключить голосовой чат"}
            </Button>

            {isConnected && (
              <div className="flex gap-2">
                <Button onClick={toggleMic} variant={isMicActive ? "default" : "outline"} className="flex-1" size="sm">
                  {isMicActive ? <Mic className="w-4 h-4 mr-1" /> : <MicOff className="w-4 h-4 mr-1" />}
                  {isMicActive ? "Выкл. микрофон" : "Вкл. микрофон"}
                </Button>

                <Button
                  onClick={toggleSpeaker}
                  variant={isSpeakerActive ? "default" : "outline"}
                  className="flex-1"
                  size="sm"
                >
                  {isSpeakerActive ? <Volume2 className="w-4 h-4 mr-1" /> : <VolumeX className="w-4 h-4 mr-1" />}
                  {isSpeakerActive ? "Выкл. звук" : "Вкл. звук"}
                </Button>
              </div>
            )}
          </div>
        )}

        {!isCollapsed && isConnected && (
          <div className="mt-3 p-2 bg-secondary/40 rounded text-xs text-muted-foreground text-center">
            {isMicActive && "Микрофон активен • "}
            {isSpeakerActive && "Динамик активен"}
          </div>
        )}
      </div>
    </Card>
  )
}
