# Contributing to ClickFood

Спасибо за интерес к проекту! Этот документ содержит правила и рекомендации для разработчиков.

## 📋 Содержание

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Code Style](#code-style)

---

## 🚀 Getting Started

### Первый раз в проекте?

1. **Клонируйте репозиторий:**
   ```bash
   git clone <repository-url>
   cd clickfood
   ```

2. **Установите зависимости:**
   ```bash
   pnpm install
   ```

3. **Настройте environment:**
   ```bash
   cp .env.example .env
   # Заполните .env своими значениями
   ```

4. **Запустите dev server:**
   ```bash
   pnpm dev
   ```

5. **Прочитайте документацию:**
   - [README.md](./README.md)
   - [DEVELOPMENT.md](./DEVELOPMENT.md)
   - [src/README.md](./src/README.md)

---

## 🔄 Development Workflow

### Branching Strategy

Мы используем **GitHub Flow** (упрощенная версия Git Flow):

```
main (production-ready)
  └── feature/your-feature-name
  └── fix/bug-description
  └── refactor/description
```

### Создание новой ветки

```bash
# Обновите main
git checkout main
git pull origin main

# Создайте новую ветку
git checkout -b feature/add-user-profile

# Или для фикса
git checkout -b fix/login-button-alignment
```

### Типы веток

| Префикс | Назначение | Пример |
|---------|------------|---------|
| `feature/` | Новая функциональность | `feature/add-search` |
| `fix/` | Исправление бага | `fix/header-overlap` |
| `refactor/` | Рефакторинг кода | `refactor/api-layer` |
| `docs/` | Изменения в документации | `docs/update-readme` |
| `style/` | Стили (CSS, форматирование) | `style/button-colors` |

---

## 📝 Commit Guidelines

### Формат коммита

```
<type>(<scope>): <subject>

<body> (optional)
```

### Типы коммитов

- `feat`: Новая функциональность
- `fix`: Исправление бага
- `docs`: Изменения в документации
- `style`: Форматирование, отступы (не CSS!)
- `refactor`: Рефакторинг кода
- `perf`: Улучшение производительности
- `chore`: Рутинные задачи (обновление зависимостей)

### Примеры:

```bash
# Хорошие коммиты ✅
git commit -m "feat(auth): add telegram mini app authentication"
git commit -m "fix(header): resolve safe area overlap on iPhone"
git commit -m "docs(readme): update installation instructions"
git commit -m "refactor(api): extract axios config to shared"

# Плохие коммиты ❌
git commit -m "fix"
git commit -m "changes"
git commit -m "asdasd"
git commit -m "WIP"
```

### Scope (область)

Указывайте область изменений:
- `auth` - авторизация
- `header` - header компонент
- `api` - API layer
- `ui` - UI компоненты
- `router` - роутинг

---

## 🔀 Pull Request Process

### 1. Перед созданием PR

```bash
# Обновите main
git checkout main
git pull origin main

# Rebase вашу ветку
git checkout feature/your-feature
git rebase main

# Запустите проверки
pnpm run check-all

# Исправьте все ошибки
pnpm run fix-all
```

### 2. Создание PR

1. Push вашу ветку:
   ```bash
   git push origin feature/your-feature
   ```

2. Создайте PR на GitLab

3. Заполните template:
   - Описание изменений
   - Тип изменения
   - Чеклист

### 3. Code Review

- **Минимум 1 approval** для merge
- Отвечайте на комментарии reviewer'ов
- Вносите правки в ту же ветку (MR обновится автоматически)

### 4. После approval

- **Squash and Merge** (рекомендуется)
- Удалите ветку после merge

---

## 🎨 Code Style

### TypeScript

```typescript
// ✅ Используйте named exports
export const Component = () => { ... }

// ❌ Избегайте default exports
export default Component

// ✅ Используйте стрелочные функции
export const useCustomHook = () => { ... }

// ❌ Не используйте function
export function useCustomHook() { ... }
```

### React Components

```tsx
// ✅ PascalCase для компонентов
export const UserProfile = () => { ... }

// ✅ Props интерфейс
interface UserProfileProps {
  name: string
  age?: number
}

export const UserProfile = ({ name, age }: UserProfileProps) => { ... }
```

### Naming Conventions

| Тип | Convention | Пример |
|-----|-----------|---------|
| Компоненты | PascalCase | `UserProfile` |
| Хуки | use + PascalCase | `useAuth` |
| Файлы | kebab-case | `user-profile.tsx` |
| Папки | kebab-case | `user-profile/` |
| Константы | UPPER_SNAKE_CASE | `API_BASE_URL` |

### FSD Architecture Rules

```typescript
// ✅ Правильная иерархия импортов
// pages → widgets → features → entities → shared

// ✅ Можно
import { Button } from '@/shared/ui/button'
import { useProduct } from '@/entities/product'

// ❌ Нельзя
import { AddToCart } from '@/features/add-to-cart' // в entities
import { HomePage } from '@/pages/home' // в widgets
```

---

## 🐛 Bug Reports

При создании issue для бага:

1. **Описание проблемы**
2. **Шаги воспроизведения**
3. **Ожидаемое поведение**
4. **Фактическое поведение**
5. **Скриншоты** (если применимо)
6. **Environment** (браузер, OS, device)

---

## 💡 Feature Requests

При предложении новой функциональности:

1. **Описание фичи**
2. **Use case** (зачем это нужно)
3. **Предлагаемое решение**
4. **Альтернативы** (если есть)

---

Спасибо за вклад в проект! 🚀
