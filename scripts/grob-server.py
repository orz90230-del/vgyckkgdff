"""
GROB Remote Desktop Server
Захватывает экран и передает изображение через WebSocket
"""

import asyncio
import websockets
import json
import base64
from io import BytesIO
from datetime import datetime

try:
    from mss import mss
    from PIL import Image
except ImportError:
    print("Установите зависимости: pip install mss pillow websockets")
    exit(1)

# Конфигурация
HOST = "0.0.0.0"
PORT = 8080
QUALITY = 60  # Качество JPEG (1-100)
FPS_TARGET = 30  # Целевой FPS

connected_clients = set()

async def capture_screen():
    """Захватывает экран и возвращает base64 изображение"""
    with mss() as sct:
        # Захват основного монитора
        monitor = sct.monitors[1]
        screenshot = sct.grab(monitor)
        
        # Конвертация в PIL Image
        img = Image.frombytes('RGB', screenshot.size, screenshot.rgb)
        
        # Уменьшение разрешения для ускорения передачи
        img.thumbnail((1280, 720), Image.LANCZOS)
        
        # Конвертация в JPEG
        buffer = BytesIO()
        img.save(buffer, format='JPEG', quality=QUALITY, optimize=True)
        
        # Кодирование в base64
        img_base64 = base64.b64encode(buffer.getvalue()).decode('utf-8')
        
        return img_base64

async def screen_streamer(websocket, path):
    """Обработчик WebSocket соединения"""
    client_id = f"{websocket.remote_address[0]}:{websocket.remote_address[1]}"
    connected_clients.add(websocket)
    
    print(f"[{datetime.now()}] Клиент подключен: {client_id}")
    
    try:
        # Отправка информации о системе
        import platform
        system_info = {
            "type": "system_info",
            "hostname": platform.node(),
            "os": f"{platform.system()} {platform.release()}",
            "ip": websocket.remote_address[0]
        }
        await websocket.send(json.dumps(system_info))
        
        # Основной цикл передачи экрана
        while True:
            # Захват экрана
            screen_data = await capture_screen()
            
            # Формирование сообщения
            message = {
                "type": "screen_frame",
                "data": screen_data,
                "timestamp": datetime.now().isoformat()
            }
            
            # Отправка клиенту
            await websocket.send(json.dumps(message))
            
            # Задержка для контроля FPS
            await asyncio.sleep(1 / FPS_TARGET)
            
    except websockets.exceptions.ConnectionClosed:
        print(f"[{datetime.now()}] Клиент отключен: {client_id}")
    except Exception as e:
        print(f"[{datetime.now()}] Ошибка: {e}")
    finally:
        connected_clients.remove(websocket)

async def main():
    """Запуск WebSocket сервера"""
    print(f"GROB Server запущен на ws://{HOST}:{PORT}")
    print(f"Качество: {QUALITY}%, Целевой FPS: {FPS_TARGET}")
    print("Ожидание подключений...\n")
    
    async with websockets.serve(screen_streamer, HOST, PORT):
        await asyncio.Future()  # Бесконечный цикл

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\nСервер остановлен")
