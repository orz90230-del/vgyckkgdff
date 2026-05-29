# GROB Remote Desktop - Серверные скрипты

## Описание

Эти скрипты обеспечивают функциональность удаленного доступа для GROB.

## Файлы

### grob-server.py
WebSocket сервер для захвата и трансляции экрана.

**Зависимости:**
```bash
pip install mss pillow websockets
```

**Запуск:**
```bash
python scripts/grob-server.py
```

**Параметры:**
- `HOST`: IP адрес сервера (по умолчанию: 0.0.0.0)
- `PORT`: Порт сервера (по умолчанию: 8080)
- `QUALITY`: Качество JPEG 1-100 (по умолчанию: 60)
- `FPS_TARGET`: Целевой FPS (по умолчанию: 30)

### grob-client-builder.py
Создает исполняемый файл клиента для подключения к серверу.

**Запуск:**
```bash
python scripts/grob-client-builder.py
```

Скрипт создаст файл `grob_client.py` с заданной конфигурацией.

**Создание EXE:**
```bash
pip install pyinstaller pillow websockets
pyinstaller --onefile --windowed --name GROB-Client grob_client.py
```

Исполняемый файл будет находиться в папке `dist/`.

## Архитектура

```
[GROB Client] <--WebSocket--> [GROB Server] --захват--> [Экран]
     (EXE)                      (Python)
```

1. **Сервер** захватывает экран с помощью `mss`
2. Конвертирует в JPEG с помощью `PIL`
3. Кодирует в base64
4. Отправляет через WebSocket
5. **Клиент** декодирует и отображает в Tkinter окне

## Интеграция с веб-интерфейсом

Для подключения веб-интерфейса к серверу, используйте WebSocket API:

```typescript
const ws = new WebSocket('ws://SERVER_IP:8080');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === 'screen_frame') {
    // Отобразить изображение
    const img = new Image();
    img.src = 'data:image/jpeg;base64,' + data.data;
  }
};
```

## Голосовой чат

Голосовой чат использует WebRTC для peer-to-peer соединения.
Требуется дополнительная настройка STUN/TURN серверов для работы через NAT.

## Безопасность

⚠️ **Важно:** Этот код предназначен для образовательных целей.
Для продакшна необходимо добавить:
- SSL/TLS шифрование (wss://)
- Аутентификацию пользователей
- Ограничение скорости запросов
- Логирование доступа
