"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Download, Server, Shield, Package } from "lucide-react"

export function BuilderTab() {
  const [config, setConfig] = useState({
    serverIp: "127.0.0.1",
    serverPort: "8080",
    reconnectInterval: "5",
    quality: "high",
    addToStartup: false,
    hideWindow: false,
  })

  const handleBuild = () => {
    alert(
      `Билд создан!\nСервер: ${config.serverIp}:${config.serverPort}\nАвтозагрузка: ${config.addToStartup ? "Да" : "Нет"}\nСкрытый режим: ${config.hideWindow ? "Да" : "Нет"}\nФайл: grob-client.exe`,
    )
  }

  return (
    <div className="flex-1 bg-background p-6 overflow-auto">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Билдер клиента GROB
          </h2>
          <p className="text-muted-foreground">Создайте исполняемый файл для подключения к серверу</p>
        </div>

        <Card className="p-6 bg-card">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Package className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Конфигурация клиента</h3>
              <p className="text-sm text-muted-foreground">Настройте параметры подключения</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">IP адрес сервера</label>
              <div className="relative">
                <Server className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="127.0.0.1"
                  value={config.serverIp}
                  onChange={(e) => setConfig({ ...config, serverIp: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Порт сервера</label>
              <Input
                placeholder="8080"
                value={config.serverPort}
                onChange={(e) => setConfig({ ...config, serverPort: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Интервал переподключения (сек)</label>
              <Input
                placeholder="5"
                value={config.reconnectInterval}
                onChange={(e) => setConfig({ ...config, reconnectInterval: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Качество потока</label>
              <select
                value={config.quality}
                onChange={(e) => setConfig({ ...config, quality: e.target.value })}
                className="w-full px-3 py-2 bg-secondary rounded-lg border border-border"
              >
                <option value="low">Низкое (быстрее)</option>
                <option value="medium">Среднее</option>
                <option value="high">Высокое (медленнее)</option>
              </select>
            </div>

            <div className="pt-4 border-t border-border space-y-4">
              <h4 className="font-semibold text-sm">Скрытый режим</h4>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.addToStartup}
                  onChange={(e) => setConfig({ ...config, addToStartup: e.target.checked })}
                  className="w-4 h-4 rounded border-border bg-secondary"
                />
                <div>
                  <div className="text-sm font-medium">Добавить в автозагрузку</div>
                  <div className="text-xs text-muted-foreground">Запускать клиент при старте Windows</div>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.hideWindow}
                  onChange={(e) => setConfig({ ...config, hideWindow: e.target.checked })}
                  className="w-4 h-4 rounded border-border bg-secondary"
                />
                <div>
                  <div className="text-sm font-medium">Скрыть окно</div>
                  <div className="text-xs text-muted-foreground">Клиент работает в фоновом режиме без окна</div>
                </div>
              </label>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="w-6 h-6 text-primary" />
            <div>
              <h3 className="font-semibold">Информация о безопасности</h3>
              <p className="text-sm text-muted-foreground">Клиент будет подключаться к указанному серверу</p>
            </div>
          </div>
          <div className="bg-secondary/40 rounded-lg p-4 font-mono text-xs space-y-1">
            <div>
              <span className="text-muted-foreground">Сервер:</span> {config.serverIp}:{config.serverPort}
            </div>
            <div>
              <span className="text-muted-foreground">Протокол:</span> WebSocket + Canvas Stream
            </div>
            <div>
              <span className="text-muted-foreground">Переподключение:</span> Каждые {config.reconnectInterval} сек
            </div>
            <div>
              <span className="text-muted-foreground">Качество:</span> {config.quality}
            </div>
            <div>
              <span className="text-muted-foreground">Автозагрузка:</span>{" "}
              {config.addToStartup ? "Включена" : "Отключена"}
            </div>
            <div>
              <span className="text-muted-foreground">Режим:</span> {config.hideWindow ? "Скрытый" : "Обычный"}
            </div>
          </div>
        </Card>

        <Button onClick={handleBuild} className="w-full h-12 text-base" size="lg">
          <Download className="w-5 h-5 mr-2" />
          Создать EXE файл
        </Button>

        <Card className="p-4 bg-secondary/20 border-primary/20">
          <p className="text-xs text-muted-foreground">
            Примечание: Для реального билда требуется серверная часть на Python/Node.js с библиотеками для захвата
            экрана (mss, PIL, socket) и WebSocket сервер. Клиент будет передавать изображения экрана на указанный порт.
          </p>
        </Card>
      </div>
    </div>
  )
}
