markdown
# 🚀 API Проект на Next.js

<div align="center">

**Современное веб-приложение с полнофункциональным REST API для управления пользователями**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-green?style=for-the-badge&logo=supabase)](https://supabase.com/)

</div>

## 📋 Оглавление

- [🚀 Быстрый старт](#-быстрый-старт)
- [🛠 Технологии](#-технологии)
- [🔧 Настройка окружения](#-настройка-окружения)
- [📡 API Endpoints](#-api-endpoints)
- [🎯 Особенности](#-особенности)
- [🚀 Деплой](#-деплой)
- [📚 Ресурсы](#-ресурсы)

---

## 🚀 Быстрый старт

### ⚡ Быстрая установка

```bash
# Клонирование репозитория
git clone <your-repo-url>
cd your-project

# Установка зависимостей
npm install

# Запуск development сервера
npm run dev
🌐 Доступ к приложению
После запуска откройте в браузере:
🔗 http://localhost:3000/api-docs

💡 Совет: Для начала редактирования измените файл app/page.tsx - страница автоматически обновляется при сохранении!

🛠 Технологии
<div align="center">
Технология	Назначение	Версия
Next.js	React фреймворк	14+
TypeScript	Типизация	5.0+
Supabase	База данных	Последняя
Tailwind CSS	Стилизация	3.0+
</div>
🔧 Настройка окружения
🔐 Переменные окружения
Создайте файл .env.local в корне проекта:

env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
⚠️ Важно безопасность! Service Role ключ должен храниться только в серверном окружении.

🗃️ Структура базы данных
sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    telephone TEXT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
📡 API Endpoints
👥 Управление пользователями
Метод	Endpoint	Описание	Тело запроса
GET	/api/users	📋 Получить всех пользователей	-
POST	/api/users	➕ Создать пользователя	{name, email, telephone}
GET	/api/users/[id]	👀 Получить пользователя по ID	-
PUT	/api/users/[id]	✏️ Обновить пользователя	{name, email, telephone}
DELETE	/api/users/[id]	🗑️ Удалить пользователя	-
📝 Примеры использования API
Создание пользователя
http
POST /api/users
Content-Type: application/json

{
  "name": "Андрей Петров",
  "email": "andrey@example.com",
  "telephone": "+79991234567"
}
Обновление пользователя
http
PUT /api/users/550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json

{
  "name": "Андрей Сидоров",
  "email": "andrey.new@example.com"
}
🎯 Особенности
✨ Ключевые преимущества
🔒 Полная типизация - TypeScript для надежности кода

🛡️ Безопасность - серверная обработка данных

⚡ Производительность - оптимизация через Next.js

📱 Адаптивность - современная верстка для всех устройств

🔄 CRUD операции - полный набор операций с данными

🎨 Технические детали
Оптимизация шрифтов через next/font

Автоматическое обновление в development режиме

Готовые API маршруты для быстрого старта

Документированный код для легкой поддержки

🚀 Деплой
🌍 Рекомендуемая платформа
<div align="center">
https://vercel.com/button

</div>
📦 Альтернативные варианты
Vercel (рекомендуется)

Netlify

Railway

Собственный сервер

📖 Подробнее о деплое в официальной документации

📚 Ресурсы
🔗 Полезные ссылки
📖 Документация Next.js - полное руководство

🎓 Интерактивный учебник - практическое обучение

💻 GitHub репозиторий - исходный код

🔧 Документация Supabase - работа с базой данных

🆘 Поддержка
Если у вас возникли вопросы:

Проверьте документацию выше

Создайте issue в репозитории

Обратитесь к сообществу разработчиков

<div align="center">
⭐ Не забудьте поставить звезду репозиторию, если проект вам понравился!

Разработано с ❤️ и современными технологиями 🚀
