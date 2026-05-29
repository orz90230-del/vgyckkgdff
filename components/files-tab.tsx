"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Folder, File, Download, Upload, Trash2, Search, Home, HardDrive, WifiOff } from "lucide-react"
import type { User } from "@/app/page"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface FileItem {
  id: string
  name: string
  type: "folder" | "file"
  size?: string
  modified: string
}

interface FilesTabProps {
  selectedUser: User | null
}

export function FilesTab({ selectedUser }: FilesTabProps) {
  const [currentPath, setCurrentPath] = useState("C:\\Users\\Admin")
  const [searchQuery, setSearchQuery] = useState("")
  const [files, setFiles] = useState<FileItem[]>([
    { id: "1", name: "Documents", type: "folder", modified: "2024-01-15" },
    { id: "2", name: "Downloads", type: "folder", modified: "2024-01-20" },
    { id: "3", name: "Pictures", type: "folder", modified: "2024-01-18" },
    { id: "4", name: "project.pdf", type: "file", size: "2.5 MB", modified: "2024-01-22" },
    { id: "5", name: "report.docx", type: "file", size: "1.2 MB", modified: "2024-01-21" },
    { id: "6", name: "presentation.pptx", type: "file", size: "5.8 MB", modified: "2024-01-19" },
  ])

  const filteredFiles = files.filter((file) => file.name.toLowerCase().includes(searchQuery.toLowerCase()))

  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
            <WifiOff className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Нет подключения</h3>
          <p className="text-muted-foreground">Выберите устройство для доступа к файлам</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-background p-6 overflow-auto">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Файловый менеджер
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Управление файлами на удаленном ПК</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              Загрузить
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Скачать
            </Button>
          </div>
        </div>

        {/* Path and Search */}
        <Card className="p-4 bg-card">
          <div className="flex items-center gap-3 mb-3">
            <Button variant="ghost" size="icon" className="flex-shrink-0">
              <Home className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="flex-shrink-0">
              <HardDrive className="w-4 h-4" />
            </Button>
            <div className="flex-1 px-3 py-2 bg-secondary/40 rounded-lg font-mono text-sm">{currentPath}</div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Поиск файлов..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        {/* Files List */}
        <Card className="p-4 bg-card">
          <div className="space-y-1">
            {filteredFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {file.type === "folder" ? (
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Folder className="w-5 h-5 text-primary" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <File className="w-5 h-5 text-muted-foreground" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-sm">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {file.type === "folder" ? "Папка" : file.size} • {file.modified}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
