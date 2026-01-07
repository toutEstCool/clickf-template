# GitLab CI/CD Pipeline

Документация по CI/CD pipeline для ClickFood.

## 📋 Содержание

- [Обзор](#обзор)
- [Стадии Pipeline](#стадии-pipeline)
- [Настройка](#настройка)
- [Workflow](#workflow)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Обзор

GitLab CI pipeline автоматизирует:
- ✅ Lint и type checking
- ✅ Build для staging и production
- ✅ Deploy на staging и production сервера

### Pipeline Stages

```
lint → staging-build → staging-deploy
                ↓
        production-build → production-deploy
```

---

## 🔄 Стадии Pipeline

### 1. Lint (всегда автоматически)

**Когда:** На всех Merge Requests и в ветках `develop`/`master`

**Что проверяет:**
- TypeScript type checking (`pnpm run type-check`)
- ESLint validation (`pnpm run lint`)
- Prettier formatting (`pnpm run format:check`)

**Образ:** `node:20-alpine`

### 2. Staging Build (автоматически)

**Когда:** На всех ветках кроме `master`

**Действия:**
1. Загружает staging environment variables
2. Устанавливает зависимости (`pnpm install --frozen-lockfile`)
3. Собирает production build (`pnpm run build`)
4. Архивирует dist в zip

**Артефакты:** `dist.zip` (хранится 2 часа)

### 3. Staging Deploy (автоматически)

**Когда:** После успешного staging-build

**Действия:**
1. Подключается к staging server через SSH
2. Запускает Ansible playbook для деплоя
3. Распаковывает и публикует build

### 4. Production Build (manual)

**Когда:** Только на ветке `master`, требует ручного запуска

**Действия:**
1. Загружает production environment variables
2. Устанавливает зависимости
3. Собирает production build
4. Архивирует dist

**Артефакты:** `dist.zip` (хранится 2 часа)

### 5. Production Deploy (manual)

**Когда:** После production-build, требует ручного запуска

**Действия:**
1. Подключается к production server
2. Запускает Ansible playbook
3. Публикует build на production

---

## ⚙️ Настройка

### CI/CD Variables (Settings → CI/CD → Variables)

Необходимые переменные:

```bash
# SSH Access
SSH_KNOWN_HOSTS       # SSH known hosts file content
PRIVATE_KEY           # SSH private key
SSH_PASSPHRASE        # SSH key passphrase

# Environment Variables (Staging)
# Прописываются в devops/entrypoints/env/staging_env.sh

# Environment Variables (Production)  
# Прописываются в devops/entrypoints/env/production_env.sh
```

### DevOps Scripts

Убедитесь что существуют:

```
devops/
├── entrypoints/
│   ├── messaging.sh              # Уведомления о статусе
│   ├── deploy.sh                 # Деплой скрипт
│   └── env/
│       ├── staging_env.sh        # Staging переменные
│       └── production_env.sh     # Production переменные
└── ansible/
    ├── playbooks/
    │   ├── staging.yaml          # Staging playbook
    │   └── production.yaml       # Production playbook
    └── inventory/
        └── hosts.yaml            # Server inventory
```

---

## 🚀 Workflow

### Development Flow

```bash
# 1. Создайте feature branch
git checkout -b feature/my-feature

# 2. Сделайте изменения и commit
git add .
git commit -m "feat: add new feature"

# 3. Push в GitLab
git push origin feature/my-feature

# 4. Создайте Merge Request
# GitLab UI → New Merge Request

# 5. CI автоматически запустит:
# - lint (проверка кода)
# - staging-build (сборка для staging)
# - staging-deploy (деплой на staging)
```

### Staging Deploy

**Автоматически** при push в любую ветку (кроме master):

1. ✅ Lint проходит
2. ✅ Build успешен
3. ✅ Deploy на staging server

**Проверка:**
- Перейдите на staging URL
- Протестируйте функциональность
- Убедитесь что все работает

### Production Deploy

**Ручной процесс** (только master branch):

1. Merge в `master`:
   ```bash
   git checkout master
   git merge develop
   git push origin master
   ```

2. В GitLab UI:
   - Перейдите в Pipelines
   - Найдите pipeline для master
   - **Вручную запустите** `production-build`

3. После успешного build:
   - **Вручную запустите** `production-deploy`

4. Проверьте production:
   - Откройте production URL
   - Проверьте critical paths

---

## 🔧 Кэширование

Pipeline использует кэш для ускорения:

```yaml
cache:
  key: ${CI_COMMIT_REF_SLUG}
  paths:
    - node_modules/
    - .pnpm-store/
```

**Что это дает:**
- Быстрее установка зависимостей
- Меньше нагрузка на registry
- Экономия времени CI

---

## 📊 Мониторинг

### Уведомления

Pipeline отправляет уведомления:
- ✅ Успешное завершение стадии
- ❌ Ошибка на стадии
- ⏸️ Отмена стадии

Через `devops/entrypoints/messaging.sh`

### Логи

Просмотр логов:
1. GitLab UI → CI/CD → Pipelines
2. Выберите нужный pipeline
3. Кликните на job для просмотра логов

---

## 🐛 Troubleshooting

### Lint Failed

**Проблема:** Lint стадия провалилась

**Решение:**
```bash
# Локально запустите проверки
pnpm run check-all

# Исправьте ошибки
pnpm run fix-all

# Commit и push
git add .
git commit -m "fix: resolve lint errors"
git push
```

### Build Failed

**Проблема:** Build не проходит

**Возможные причины:**
1. TypeScript ошибки
2. Missing environment variables
3. Dependency issues

**Решение:**
```bash
# Проверьте типы
pnpm run type-check

# Проверьте build локально
pnpm run build

# Проверьте environment variables
# в devops/entrypoints/env/staging_env.sh
```

### Deploy Failed

**Проблема:** Deploy не проходит

**Возможные причины:**
1. SSH connection failed
2. Ansible playbook error
3. Server disk full

**Решение:**
1. Проверьте GitLab CI/CD variables
2. Проверьте SSH credentials
3. Проверьте Ansible playbook logs
4. Свяжитесь с DevOps team

### Cache Issues

**Проблема:** Долго устанавливаются зависимости

**Решение:**
```bash
# Очистите кэш в GitLab UI
# CI/CD → Pipelines → Clear Runner Caches
```

---

## 📝 Best Practices

### 1. Проверяйте локально перед push

```bash
# Перед push всегда запускайте
pnpm run check-all
```

### 2. Staging сначала

- ✅ Всегда тестируйте на staging
- ✅ Подождите пока staging deploy завершится
- ✅ Протестируйте функциональность
- ✅ Только потом merge в master

### 3. Production deploy

- ✅ Делайте в нерабочее время (если возможно)
- ✅ Убедитесь что staging работает
- ✅ Имейте rollback план
- ✅ Следите за логами после deploy

### 4. Merge Requests

- ✅ Дождитесь успешного прохождения lint
- ✅ Получите code review approval
- ✅ Squash commits перед merge

---

## 🔄 Manual Pipeline Trigger

Запустить pipeline вручную:

1. GitLab UI → CI/CD → Pipelines
2. Кликните "Run Pipeline"
3. Выберите branch
4. (Опционально) Добавьте variables
5. Кликните "Run Pipeline"

---

## 📚 Дополнительные ресурсы

- [GitLab CI/CD Documentation](https://docs.gitlab.com/ee/ci/)
- [Ansible Documentation](https://docs.ansible.com/)
- Свяжитесь с DevOps team для вопросов по deployment

---

