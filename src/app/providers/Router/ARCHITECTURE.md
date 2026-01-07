# 🏗️ Архитектура роутинга - Визуальная схема

## 📋 Общая структура проекта

```
src/
├── app/
│   └── providers/
│       └── Router/
│           ├── config/
│           │   └── routeConfig.tsx          ✅ Новая (Nested Routes)
│           ├── guards/
│           │   ├── ProtectedRoute.tsx       ✅ Новый (Protected Routes)
│           │   └── PublicRoute.tsx          ✅ Новый (Public Routes)
│           ├── ui/
│           │   └── AppRouter.tsx            ✅ Новый (useRoutes)
│           ├── utils/
│           │   ├── ScrollToTop.tsx          ✅ Scroll utility
│           │   └── hooks.ts                 ✅ Router hooks
│           ├── README.md                    📖 Документация
│           ├── EXAMPLES.md                  📖 Примеры
│           ├── MIGRATION.md                 📖 Гайд миграции
│           ├── SUMMARY.md                   📖 Краткое описание
│           └── ARCHITECTURE.md              📖 Этот файл
│
└── shared/
    ├── types/
    │   └── router.ts                        ✅ Типы роутинга
    └── layouts/
        ├── RootLayout/                      ✅ Корневой layout
        ├── WebAppLayout/                    ✅ WebApp layout
        ├── SuperadminLayout/                ✅ Admin layout
        ├── MainLayout/                      ✅ Partner layout
        └── OrderLayout/                     ✅ Order flow layout
```

## 🎭 Иерархия Layouts

```
┌─────────────────────────────────────────────────────────┐
│                     RootLayout                          │
│  • Global ErrorBoundary                                 │
│  • Toast notifications                                  │
│  • Global modals                                        │
│  • Root Suspense                                        │
└─────────────────────────────────────────────────────────┘
                       │
                       ▼
        ┌──────────────────────────────┐
        │      WebAppLayout            │
        │  • Main Navigation           │
        │  • Header с поиском          │
        │  • Bottom navigation         │
        └──────────────────────────────┘
                       │
        ┌──────────────┴──────────────┬────────────────┐
        ▼                             ▼                ▼
┌──────────────────┐    ┌──────────────────┐   ┌──────────────────┐
│ SuperadminLayout │    │  PartnerLayout   │   │   OrderLayout    │
│                  │    │                  │   │                  │
│ • Admin Sidebar  │    │ • Partner Sidebar│   │ • Order Stepper  │
│ • Admin Header   │    │ • Partner Header │   │ • Cart Summary   │
│ • Breadcrumbs    │    │ • Quick Actions  │   │ • Back Button    │
└──────────────────┘    └──────────────────┘   └──────────────────┘
```

## 🌳 Дерево роутов

```
/ (RootLayout)
├── index → MainPage
│
└── webapp/ (WebAppLayout)
    ├── index → WebAppHomePage
    ├── profile → ProfilePage
    ├── privacy-policy → PrivacyPolicyPage
    ├── public-offer → PublicOfferPage
    ├── fallback → FallbackPage
    ├── tops → TopGroupsPage
    │
    ├── superadmin/ (SuperadminLayout) 🔒 [SUPERADMIN]
    │   ├── index → SuperadminHomePage
    │   ├── shops → SuperadminShopsPage
    │   ├── create → SuperadminCreatePage
    │   └── takeover → SuperadminTakeoverPage
    │
    ├── partner/ (PartnerLayout) 🔒 [PARTNER]
    │   ├── index → PartnerHomePage
    │   ├── create → PartnerCreatePage
    │   ├── menu/
    │   │   ├── form → PartnerMenuFormPage
    │   │   ├── modifier → PartnerMenuModifierPage
    │   │   └── list → PartnerMenuListPage
    │   ├── report → PartnerReportPage
    │   └── iiko → PartnerIikoPage
    │
    └── order/ (OrderLayout) 🔒 [AUTH]
        ├── index → OrderRootPage
        ├── shops → OrderShopsPage
        ├── menu → OrderMenuPage
        └── checkout → OrderCheckoutPage
```

**Легенда:**
- 🔒 [ROLE] - защищено guard с проверкой роли
- 🔒 [AUTH] - требуется авторизация

## 🛡️ Guards Flow

### ProtectedRoute Guard

```
User navigates to /webapp/partner
              ▼
     ┌─────────────────┐
     │ ProtectedRoute  │
     │  roles=[PARTNER]│
     └─────────────────┘
              │
        ┌─────┴─────┐
        │           │
    ❌ Not Auth  ✅ Auth
        │           │
        │      ┌────┴────┐
        │      │         │
        │   ❌ Wrong  ✅ Correct
        │     Role      Role
        │      │         │
        ▼      ▼         ▼
    Redirect  Redirect  Render
    to /    to /403    <Outlet />
```

### PublicRoute Guard

```
User navigates to /login
              ▼
     ┌─────────────────┐
     │   PublicRoute   │
     └─────────────────┘
              │
        ┌─────┴─────┐
        │           │
    ✅ Not Auth  ❌ Auth
        │           │
        ▼           ▼
     Render      Redirect
   <Outlet />   to /webapp
```

## 🔄 Navigation Flow

### Пример: Навигация в Partner Menu Form

```
1. Пользователь кликает:
   <Link to="/webapp/partner/menu/form">

2. React Router обрабатывает:
   / → RootLayout
   └── webapp → WebAppLayout
       └── partner → ProtectedRoute [PARTNER]
           └── (layout) → PartnerLayout
               └── menu/form → PartnerMenuFormPage

3. Рендеринг:
   <RootLayout>
     <WebAppLayout>
       {isAuth && hasPartnerRole ? (
         <PartnerLayout>
           <Suspense>
             <PartnerMenuFormPage />
           </Suspense>
         </PartnerLayout>
       ) : (
         <Navigate to="/" />
       )}
     </WebAppLayout>
   </RootLayout>
```

## 🎯 Data Flow

```
┌──────────────────────────────────────────────────────┐
│                   Browser URL                        │
│            /webapp/partner/menu/form                 │
└──────────────────────────────────────────────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────────┐
│              React Router (useRoutes)                │
│   • Парсит path                                      │
│   • Находит совпадающие роуты                        │
│   • Строит дерево элементов                          │
└──────────────────────────────────────────────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────────┐
│                  ProtectedRoute                      │
│   • Проверяет isAuth                                 │
│   • Проверяет user.role                              │
│   • Редиректит или пропускает                        │
└──────────────────────────────────────────────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────────┐
│                  PartnerLayout                       │
│   • Рендерит Sidebar                                 │
│   • Рендерит Header                                  │
│   • Рендерит <Outlet /> для дочерних компонентов     │
└──────────────────────────────────────────────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────────┐
│                    Suspense                          │
│   • Показывает fallback при загрузке                 │
│   • Рендерит lazy компонент когда загружен           │
└──────────────────────────────────────────────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────────┐
│            PartnerMenuFormPage (lazy)                │
│   • Компонент страницы                               │
│   • Бизнес-логика                                    │
│   • UI                                               │
└──────────────────────────────────────────────────────┘
```

## 🧩 Component Interaction

```
┌─────────────────────────────────────────────────────────┐
│                        App                              │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │              BrowserRouter                        │  │
│  │                                                   │  │
│  │  ┌─────────────────────────────────────────────┐ │  │
│  │  │         ScrollToTop (on location change)    │ │  │
│  │  └─────────────────────────────────────────────┘ │  │
│  │                                                   │  │
│  │  ┌─────────────────────────────────────────────┐ │  │
│  │  │          AppRouter (useRoutes)              │ │  │
│  │  │                                             │ │  │
│  │  │  Routes Tree:                               │ │  │
│  │  │  • RootLayout                               │ │  │
│  │  │    └─ WebAppLayout                          │ │  │
│  │  │       ├─ SuperadminLayout (guarded)         │ │  │
│  │  │       ├─ PartnerLayout (guarded)            │ │  │
│  │  │       └─ OrderLayout (guarded)              │ │  │
│  │  └─────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## 📦 Module Dependencies

```
AppRouterNew
    │
    ├─ routeConfigNew (config)
    │   │
    │   ├─ Layouts
    │   │   ├─ RootLayout
    │   │   ├─ WebAppLayout
    │   │   ├─ SuperadminLayout
    │   │   ├─ PartnerLayout
    │   │   └─ OrderLayout
    │   │
    │   ├─ Guards
    │   │   ├─ ProtectedRoute
    │   │   └─ PublicRoute
    │   │
    │   └─ Pages (lazy)
    │       ├─ MainPage
    │       ├─ SuperadminPages
    │       ├─ PartnerPages
    │       └─ OrderPages
    │
    └─ utils
        ├─ ScrollToTop
        └─ hooks
            ├─ useActiveRoute
            ├─ useBreadcrumbs
            └─ useTypedParams
```

## 🔐 Security Layers

```
Layer 1: Network Level
    ↓
Layer 2: Server Authentication
    ↓
Layer 3: React Router Guards ← МЫ ЗДЕСЬ
    ↓
Layer 4: Component Level Checks
    ↓
Layer 5: API Request Level
```

**Важно**: Guards в React Router - это **UX layer**, не security layer!  
Реальная безопасность должна быть на сервере.

## 🎨 Styling Strategy

```
Layout Level Styles:
├── root-layout
│   └── Глобальные стили, сбросы
├── webapp-layout
│   └── Main navigation, header, footer
├── superadmin-layout
│   └── Admin sidebar, admin header
├── partner-layout
│   └── Partner sidebar, partner header
└── order-layout
    └── Stepper, cart summary

Page Level Styles:
└── Специфичные для страницы стили
```

## 📈 Performance Optimization

```
1. Code Splitting (lazy loading)
   ├── По страницам (lazy(() => import(...)))
   └── По секциям (отдельные chunks для admin/partner/order)

2. Suspense Boundaries
   ├── Global (в AppRouter)
   ├── Layout level (в каждом Layout)
   └── Component level (опционально)

3. Route Prefetching (будущее улучшение)
   └── Предзагрузка роутов при hover на ссылках
```

## 🧪 Testing Strategy

```
1. Unit Tests
   ├── Guards (ProtectedRoute, PublicRoute)
   ├── Utils (hooks)
   └── Route config validation

2. Integration Tests
   ├── Navigation flows
   ├── Auth redirects
   └── Layout rendering

3. E2E Tests
   ├── User journeys
   ├── Role-based access
   └── Full navigation flow
```

---
