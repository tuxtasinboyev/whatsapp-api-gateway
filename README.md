# WhatsApp API Gateway

Профессиональный API-шлюз для автоматизации отправки сообщений WhatsApp через RESTful API.

## Описание

Проект разработан на Node.js с использованием библиотеки Baileys. Позволяет отправлять сообщения WhatsApp через HTTP POST запросы с интерактивной документацией Swagger UI.

## Возможности

* ✅ Подключение к WhatsApp через QR-код
* ✅ HTTP POST эндпоинт для отправки сообщений
* ✅ Интерактивная документация Swagger UI
* ✅ Автоматическое переподключение
* ✅ Фильтрация системных логов

## Технологии

* Node.js
* @whiskeysockets/baileys
* Express.js
* Swagger UI Express
* Pino

## Структура проекта

```
├── auth_info/          # Сессии WhatsApp
├── fixLogger.js        # Фильтр логов
├── post.js             # API роутер
├── startBot.js         # Подключение к WhatsApp
├── swaggerDocument.js  # Документация API
├── index.js            # Точка входа
└── package.json        # Зависимости
```

## Установка

### 1. Клонируйте репозиторий

```bash
git clone https://github.com/yourusername/whatsapp-api-gateway.git
cd whatsapp-api-gateway
```

### 2. Установите зависимости

```bash
npm install
```

### 3. Запустите приложение

```bash
node index.js
```

### 4. Подключите WhatsApp

1. В терминале появится QR-код
2. Откройте WhatsApp на телефоне
3. Перейдите: **Настройки → Связанные устройства**
4. Отсканируйте QR-код
5. Дождитесь сообщения об успешном подключении

## Использование

### Swagger UI

Откройте в браузере: `http://localhost:3000/api-docs`

### Отправка сообщения

**Endpoint:** `POST /send-message`

**Пример запроса:**

```bash
curl -X POST http://localhost:3000/send-message \
  -H "Content-Type: application/json" \
  -d '{
    "number": "998901234567",
    "message": "Привет! Это тестовое сообщение."
  }'
```

**Формат JSON:**

```json
{
  "number": "998901234567",
  "message": "Ваше сообщение здесь"
}
```

**Важно:** Номер указывается с кодом страны без знака "+"

### Примеры на других языках

**JavaScript:**

```javascript
fetch('http://localhost:3000/send-message', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    number: '998901234567',
    message: 'Привет!'
  })
});
```



## Как это работает

1. **Запуск** → fixLogger фильтрует лишние логи
2. **Подключение** → startBot создает соединение с WhatsApp
3. **Сохранение** → Сессия сохраняется в `auth_info/`
4. **API** → Express принимает POST запросы
5. **Отправка** → Сообщение доставляется через WhatsApp

## Решение проблем

**QR-код не появляется:**
```bash
rm -rf auth_info/
node index.js
```

**Порт занят:**
```bash
PORT=8080 node index.js
```

**Ошибка подключения:**
- Удалите папку `auth_info`
- Перезапустите приложение
- Отсканируйте QR-код заново

## Требования

- Node.js 14.x или выше
- npm 6.x или выше
- Активный аккаунт WhatsApp



## Автор

[Ваше Имя] – [GitHub](https://github.com/tuxtasinboyev)

---
