# Safe Areas - Примеры использования

## 🎯 Три способа использования Safe Areas

После организации, у вас есть **3 варианта** использования:

### 1. TypeScript Utilities (рекомендуется для сложных случаев)

```tsx
import {
  getSafeAreaInset,
  getContentSafeAreaInset,
  getViewportHeight,
  safeAreaWithMin,
  createSafeAreaPadding,
} from '@/shared/lib/utils/safeArea'

// Простой случай
<div style={{ paddingTop: getSafeAreaInset('top') }}>

// С минимальным значением
<header style={{
  paddingLeft: safeAreaWithMin('left', '1rem'),
  paddingRight: safeAreaWithMin('right', '1rem'),
}}>

// Создать padding объект
<div style={createSafeAreaPadding({ top: true, bottom: true })}>

// Viewport height
<div style={{ height: getViewportHeight(true) }}>
```

### 2. CSS Classes (для простых случаев через className)

```tsx
// Системные safe areas
<div className="safe-area-top">
<div className="safe-area-bottom">
<div className="safe-area-left safe-area-right">

// Content safe area
<main className="content-safe-area-bottom">

// Viewport height
<div className="tg-viewport-height">
```

### 3. Прямые CSS переменные (если нужна полная гибкость)

```tsx
<div style={{
  padding: 'var(--tg-safe-area-inset-top, 0px)'
}}>
```

## 📚 Реальные примеры

### Пример 1: Full-Screen Layout

```tsx
const FullScreenPage = () => {
  return (
    <div 
      className="flex flex-col"
      style={{ height: getViewportHeight(true) }}
    >
      <header style={createSafeAreaPadding({ top: true, left: true, right: true })}>
        Header
      </header>
      
      <main className="flex-1 overflow-auto">
        Content
      </main>
      
      <footer style={createSafeAreaPadding({ bottom: true })}>
        Footer
      </footer>
    </div>
  )
}
```

### Пример 2: Floating Button

```tsx
const FloatingButton = () => {
  return (
    <button
      className="fixed bottom-0 right-0"
      style={{
        bottom: getSafeAreaInset('bottom'),
        right: getSafeAreaInset('right'),
      }}
    >
      Click me
    </button>
  )
}
```

### Пример 3: Sticky Header с минимальным padding

```tsx
const StickyHeader = () => {
  return (
    <header
      className="sticky top-0 px-4"
      style={{
        paddingLeft: safeAreaWithMin('left', '1rem'),
        paddingRight: safeAreaWithMin('right', '1rem'),
        paddingTop: getSafeAreaInset('top'),
      }}
    >
      Sticky Header
    </header>
  )
}
```

### Пример 4: Modal с безопасными зонами

```tsx
const Modal = () => {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center"
      style={createSafeAreaPadding({ 
        top: true, 
        bottom: true, 
        left: true, 
        right: true 
      })}
    >
      <div className="bg-white rounded-lg p-6">
        Modal content
      </div>
    </div>
  )
}
```

### Пример 5: Scrollable List

```tsx
const ScrollableList = () => {
  return (
    <div 
      className="overflow-y-auto"
      style={{
        height: getViewportHeight(true),
        paddingBottom: getContentSafeAreaInset('bottom'), // для Main Button
      }}
    >
      {items.map(item => <Item key={item.id} {...item} />)}
    </div>
  )
}
```

## 🎨 Какой способ выбрать?

| Случай | Рекомендация |
|--------|--------------|
| **Layout компонент** | TypeScript utilities |
| **Простой padding** | CSS classes |
| **Комбинированная логика** | TypeScript utilities |
| **Динамические стили** | TypeScript utilities |
| **Статический padding** | CSS classes |
| **Нужен max/min** | TypeScript `safeAreaWithMin` |

## ✅ Преимущества новой организации

### До:
```tsx
// ❌ Повторяющиеся строки
<div style={{
  paddingTop: 'var(--tg-safe-area-inset-top, 0px)',
  paddingBottom: 'var(--tg-safe-area-inset-bottom, 0px)',
}}>
```

### После:
```tsx
// ✅ Чисто и DRY
<div style={createSafeAreaPadding({ top: true, bottom: true })}>

// или
<div className="safe-area-top safe-area-bottom">
```

## 🔧 API Reference

### TypeScript Utilities

#### `getSafeAreaInset(side, fallback?)`
Возвращает системную safe area для стороны
```tsx
getSafeAreaInset('top') // var(--tg-safe-area-inset-top, 0px)
getSafeAreaInset('bottom', '1rem') // var(--tg-safe-area-inset-bottom, 1rem)
```

#### `getContentSafeAreaInset(side, fallback?)`
Возвращает content safe area (Telegram UI)
```tsx
getContentSafeAreaInset('bottom') // для Main Button
```

#### `getViewportHeight(stable?, fallback?)`
Возвращает высоту viewport
```tsx
getViewportHeight(true) // stable height (рекомендуется)
getViewportHeight(false) // dynamic height
```

#### `safeAreaWithMin(side, minValue)`
Комбинирует safe area с минимальным значением
```tsx
safeAreaWithMin('left', '1rem') // max(1rem, var(--tg-safe-area-inset-left, 0px))
```

#### `createSafeAreaPadding(config)`
Создает объект padding для нескольких сторон
```tsx
createSafeAreaPadding({ 
  top: true,           // использовать safe area
  bottom: '2rem',      // кастомное значение
  content: true        // использовать content safe areas
})
```

### CSS Classes

- `.safe-area-top` - padding-top
- `.safe-area-bottom` - padding-bottom
- `.safe-area-left` - padding-left  
- `.safe-area-right` - padding-right
- `.content-safe-area-bottom` - для Telegram UI
- `.tg-viewport-height` - высота viewport

