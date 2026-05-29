"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { RemoteDesktop } from "@/components/remote-desktop"
import { Header } from "@/components/header"
import { FunTab } from "@/components/fun-tab"
import { FilesTab } from "@/components/files-tab"
import { BuilderTab } from "@/components/builder-tab"
import { DesignSettings } from "@/components/design-settings"
import { VoiceChat } from "@/components/voice-chat"
import { Console } from "@/components/console"

export type User = {
  id: string
  name: string
  hostname: string
  status: "online" | "offline" | "away"
  ip: string
  os: string
  lastSeen: string
}

export type TabType = "desktop" | "fun" | "files" | "builder" | "design"

export default function Home() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState<TabType>("desktop")
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "PC-Office-01",
      hostname: "DESKTOP-A1B2C3",
      status: "online",
      ip: "192.168.1.101",
      os: "Windows 11 Pro",
      lastSeen: "Сейчас",
    },
    {
      id: "2",
      name: "PC-Home-Main",
      hostname: "HOME-PC-MAIN",
      status: "online",
      ip: "192.168.1.102",
      os: "Windows 10 Pro",
      lastSeen: "Сейчас",
    },
    {
      id: "3",
      name: "Laptop-Work",
      hostname: "LAPTOP-X9Y8Z7",
      status: "away",
      ip: "192.168.1.103",
      os: "Windows 11 Home",
      lastSeen: "5 минут назад",
    },
    {
      id: "4",
      name: "PC-Server-01",
      hostname: "SERVER-MAIN",
      status: "offline",
      ip: "192.168.1.104",
      os: "Windows Server 2022",
      lastSeen: "2 часа назад",
    },
  ])

  const renderContent = () => {
    switch (activeTab) {
      case "desktop":
        return <RemoteDesktop selectedUser={selectedUser} />
      case "fun":
        return <FunTab selectedUser={selectedUser} />
      case "files":
        return <FilesTab selectedUser={selectedUser} />
      case "builder":
        return <BuilderTab />
      case "design":
        return <DesignSettings />
      default:
        return <RemoteDesktop selectedUser={selectedUser} />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar users={users} selectedUser={selectedUser} onSelectUser={setSelectedUser} />
      <div className="flex-1 flex flex-col">
        <Header selectedUser={selectedUser} activeTab={activeTab} setActiveTab={setActiveTab} />
        {renderContent()}
      </div>
      <VoiceChat selectedUser={selectedUser} />
      <Console />
    </div>
  )
}
