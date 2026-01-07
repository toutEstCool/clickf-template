# Development Guide

Руководство для разработчиков ClickFood.

## 📋 Содержание

- [Prerequisites](#prerequisites)
- [Project Setup](#project-setup)
- [Development](#development)
- [Architecture](#architecture)
- [Common Tasks](#common-tasks)
- [Troubleshooting](#troubleshooting)

---

## 🔧 Prerequisites

Убедитесь, что установлены следующие инструменты:

- **Node.js** >= 20.x
- **pnpm** >= 9.x (package manager)
- **Git**
- **VSCode** (рекомендуется)

### Установка pnpm

```bash
npm install -g pnpm
```

---

## 🚀 Project Setup

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd clickfood
```

### 2. Установка зависимостей

```bash
pnpm install
```

### 3. Environment Variables

```bash
# Создайте .env из template
cp .env.example .env

# Отредактируйте .env
nano .env
```

**Обязательные переменные:**
- `VITE_API_BASE_URL` - URL backend API
- `VITE_TMA_BOT_USERNAME` - Telegram bot username

### 4. Запуск dev server

```bash
pnpm dev
```

Приложение будет доступно на **http://localhost:5173**

---

## 💻 Development

### Available Scripts

```bash
# Development
pnpm dev              # Запустить dev server

# Build
pnpm build            # Production build
pnpm preview          # Preview production build

# Code Quality
pnpm run lint         # Запустить ESLint
pnpm run lint:fix     # Исправить ESLint ошибки
pnpm run format       # Форматирование с Prettier
pnpm run format:check # Проверка форматирования
pnpm run type-check   # TypeScript type checking

# Combined
pnpm run check-all    # Проверить все (types + lint + format)
pnpm run fix-all      # Исправить все (lint + format)
```

### Hot Reload

Vite поддерживает HMR (Hot Module Replacement):
- Изменения в `.tsx` файлах применяются мгновенно
- Изменения в `.css` применяются без перезагрузки
- State компонентов сохраняется

---

## 🏗️ Architecture

### Feature-Sliced Design (FSD)

Проект использует FSD архитектуру:

```
src/
├── app/         # Инициализация (providers, router, styles)
├── pages/       # Страницы (route components)
├── widgets/     # Крупные UI блоки (header, footer)
├── features/    # Бизнес-функции (auth, add-to-cart)
├── entities/    # Бизнес-сущности (user, product)
└── shared/      # Переиспользуемый код (ui, lib, api)
```

**Правило импортов:**
```
app → pages → widgets → features → entities → shared
```

📖 Подробнее: [src/README.md](./src/README.md)

### Tech Stack

- **React 19** - UI library
- **TypeScript 5.9** - Type safety
- **Vite 7** - Build tool
- **Tailwind CSS v4** - Styling
- **React Query** - Server state
- **React Router v7** - Routing
- **Axios** - HTTP client
- **Telegram Mini App SDK** - TMA integration

---

## 🛠️ Common Tasks

### Создать новый компонент

```bash
# 1. Создайте папку в соответствующем слое
src/widgets/user-card/

# 2. Создайте файлы
src/widgets/user-card/
├── ui/
│   └── UserCard.tsx
└── index.ts

# 3. Экспортируйте через Public API
// index.ts
export { UserCard } from './ui/UserCard'
```

### Добавить новую страницу

```bash
# 1. Создайте папку в pages/
src/pages/UserProfile/

# 2. Создайте компонент
src/pages/UserProfile/ui/UserProfilePage.tsx

# 3. Экспортируйте
src/pages/UserProfile/index.ts

# 4. Добавьте в router
src/app/providers/Router/config/routeConfig.tsx
```

### Добавить API endpoint

```typescript
// shared/api/endpoints/user.ts
import { apiClient } from '../instance'

export const userApi = {
  getProfile: (id: string) => 
    apiClient.get(`/users/${id}`),
  
  updateProfile: (id: string, data: UpdateProfileDto) =>
    apiClient.put(`/users/${id}`, data),
}
```

### Использовать React Query

```typescript
import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/shared/api'

export const useUserProfile = (id: string) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userApi.getProfile(id),
  })
}
```

---

## 🐛 Troubleshooting

### Port 5173 already in use

```bash
# Найти процесс
lsof -ti:5173

# Убить процесс
kill -9 $(lsof -ti:5173)

# Или используйте другой порт
pnpm dev --port 3000
```

### Module not found

```bash
# Очистите кэш и переустановите
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### TypeScript errors после git pull

```bash
# Переустановите зависимости
pnpm install

# Перезапустите TypeScript server в VSCode
# Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### ESLint/Prettier конфликты

```bash
# Запустите fix-all
pnpm run fix-all
```

### Ошибка "Cannot find module @/*"

Перезапустите VSCode или TypeScript server.

### Build fails

```bash
# Проверьте типы
pnpm run type-check

# Проверьте линтер
pnpm run lint

# Очистите dist
rm -rf dist
pnpm build
```

---

## 🔐 Environment-specific Configuration

### Development

```env
VITE_APP_ENV=development
VITE_API_BASE_URL=http://localhost:8000/api
VITE_FEATURE_DEBUG=true
```

### Staging

```env
VITE_APP_ENV=staging
VITE_API_BASE_URL=https://staging-api.clickfood.kg/api
VITE_FEATURE_DEBUG=false
```

### Production

```env
VITE_APP_ENV=production
VITE_API_BASE_URL=https://api.clickfood.kg/api
VITE_FEATURE_DEBUG=false
VITE_FEATURE_ANALYTICS=true
```

---

## 📱 Telegram Mini App Development

### Local Testing

```bash
# 1. Запустите ngrok для tunneling
ngrok http 5173

# 2. Используйте ngrok URL в BotFather
# https://xxxx.ngrok.io/webapp

# 3. Откройте в Telegram
```

### TMA-specific Features

```typescript
import { useWebApp } from '@tma.js/sdk-react'

const webApp = useWebApp()

// Ready event
webApp.ready()

// Expand to fullscreen
webApp.expand()

// MainButton
webApp.MainButton.setText('Continue')
webApp.MainButton.show()
webApp.MainButton.onClick(() => console.log('clicked'))

// BackButton
webApp.BackButton.show()
webApp.BackButton.onClick(() => navigate(-1))
```

### Safe Areas

```typescript
import { getSafeAreaInset } from '@/shared/lib/utils/safeArea'

<div style={{
  paddingTop: getSafeAreaInset('top'),
  paddingBottom: getSafeAreaInset('bottom'),
}}>
```

📖 Подробнее: [Safe Areas Guide](./docs/SAFE_AREAS.md)

---

## 🎨 VSCode Setup

### Recommended Extensions

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Auto Rename Tag
- Path Intellisense

### Settings

Копируйте рекомендуемые настройки:

```bash
mkdir .vscode
cp .vscode-settings.json.example .vscode/settings.json
```

---

## 📚 Additional Resources

- [README.md](./README.md) - Project overview
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Contribution guidelines
- [src/README.md](./src/README.md) - FSD Architecture details
- [FSD Documentation](https://feature-sliced.design/)

---


