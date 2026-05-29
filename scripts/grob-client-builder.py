"""
GROB Client Builder
Создает исполняемый файл клиента для подключения к серверу
"""

import os
import sys

CLIENT_CODE = '''
import asyncio
import websockets
import json
import base64
from io import BytesIO
from PIL import Image
import tkinter as tk
from tkinter import messagebox
import threading

SERVER_IP = "{server_ip}"
SERVER_PORT = {server_port}
RECONNECT_INTERVAL = {reconnect_interval}

class GrobClient:
    def __init__(self):
        self.root = tk.Tk()
        self.root.title("GROB Client")
        self.root.geometry("1280x720")
        self.root.configure(bg="#1a1a2e")
        
        # Canvas для отображения экрана
        self.canvas = tk.Canvas(self.root, bg="#0f0f1e", highlightthickness=0)
        self.canvas.pack(fill=tk.BOTH, expand=True)
        
        # Статус бар
        self.status_label = tk.Label(
            self.root, 
            text="Подключение...", 
            bg="#16213e", 
            fg="#fff",
            font=("Arial", 10),
            pady=5
        )
        self.status_label.pack(fill=tk.X, side=tk.BOTTOM)
        
        self.running = True
        self.websocket = None
        
    async def connect(self):
        """Подключение к серверу"""
        uri = f"ws://{{SERVER_IP}}:{{SERVER_PORT}}"
        
        while self.running:
            try:
                self.update_status("Подключение к серверу...")
                async with websockets.connect(uri) as websocket:
                    self.websocket = websocket
                    self.update_status(f"Подключено к {{SERVER_IP}}:{{SERVER_PORT}}")
                    
                    async for message in websocket:
                        if not self.running:
                            break
                            
                        data = json.loads(message)
                        
                        if data["type"] == "screen_frame":
                            # Декодирование и отображение изображения
                            img_data = base64.b64decode(data["data"])
                            img = Image.open(BytesIO(img_data))
                            
                            # Конвертация для tkinter
                            from PIL import ImageTk
                            photo = ImageTk.PhotoImage(img)
                            
                            # Обновление canvas
                            self.root.after(0, self.update_canvas, photo)
                            
            except Exception as e:
                self.update_status(f"Ошибка: {{str(e)}}. Переподключение...")
                await asyncio.sleep(RECONNECT_INTERVAL)
    
    def update_canvas(self, photo):
        """Обновление изображения на canvas"""
        self.canvas.delete("all")
        self.canvas.create_image(0, 0, anchor=tk.NW, image=photo)
        self.canvas.image = photo
    
    def update_status(self, text):
        """Обновление статуса"""
        if self.status_label:
            self.status_label.config(text=text)
    
    def run(self):
        """Запуск клиента"""
        # Запуск WebSocket в отдельном потоке
        def ws_thread():
            asyncio.run(self.connect())
        
        thread = threading.Thread(target=ws_thread, daemon=True)
        thread.start()
        
        # Запуск GUI
        self.root.protocol("WM_DELETE_WINDOW", self.on_closing)
        self.root.mainloop()
    
    def on_closing(self):
        """Обработка закрытия окна"""
        self.running = False
        self.root.destroy()

if __name__ == "__main__":
    client = GrobClient()
    client.run()
'''

def build_client(server_ip="127.0.0.1", server_port=8080, reconnect_interval=5):
    """Создает исполняемый файл клиента"""
    
    print("=" * 50)
    print("GROB Client Builder")
    print("=" * 50)
    
    # Форматирование кода клиента
    client_code = CLIENT_CODE.format(
        server_ip=server_ip,
        server_port=server_port,
        reconnect_interval=reconnect_interval
    )
    
    # Сохранение в файл
    output_file = "grob_client.py"
    with open(output_file, "w", encoding="utf-8") as f:
        f.write(client_code)
    
    print(f"\n✓ Клиент создан: {output_file}")
    print(f"  Сервер: {server_ip}:{server_port}")
    print(f"  Переподключение: каждые {reconnect_interval} сек")
    
    print("\nДля создания EXE файла выполните:")
    print(f"  pip install pyinstaller pillow websockets")
    print(f"  pyinstaller --onefile --windowed --name GROB-Client {output_file}")
    
    print("\nЗависимости:")
    print("  - websockets")
    print("  - pillow")
    print("  - tkinter (встроен в Python)")
    
    return output_file

if __name__ == "__main__":
    print("Введите конфигурацию клиента:")
    server_ip = input("IP адрес сервера [127.0.0.1]: ").strip() or "127.0.0.1"
    server_port = input("Порт сервера [8080]: ").strip() or "8080"
    reconnect = input("Интервал переподключения в сек [5]: ").strip() or "5"
    
    build_client(server_ip, int(server_port), int(reconnect))
