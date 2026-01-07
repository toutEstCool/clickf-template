# Zustand Store Usage Guide

Руководство по использованию Zustand stores в ClickFood.

## 🎯 Доступные Stores

### 1. Cart Store

**Назначение:** Управление корзиной покупок

**Импорт:**
```typescript
import { useCartStore } from '@/entities/cart'
```

**State:**
- `items: CartItem[]` - товары в корзине
- `totalItems: number` - количество товаров
- `totalPrice: number` - общая стоимость

**Actions:**
- `addItem(item)` - добавить товар
- `removeItem(id)` - удалить товар
- `updateQuantity(id, quantity)` - изменить количество
- `clearCart()` - очистить корзину

**Примеры:**

```typescript
// Добавление товара
const ProductCard = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem)
  
  return (
    <button onClick={() => addItem(product)}>
      Add to Cart
    </button>
  )
}

// Отображение корзины
const CartButton = () => {
  const { totalItems, totalPrice } = useCartStore()
  
  return (
    <button>
      Cart ({totalItems}) - {formatPrice(totalPrice)}
    </button>
  )
}

// Оптимизированный селектор
const CartIcon = () => {
  const count = useCartStore((state) => state.totalItems)
  return <Badge>{count}</Badge>
}
```

### 2. UI Store

**Назначение:** Управление UI состоянием (modals, sidebars)

**Импорт:**
```typescript
import { useUIStore } from '@/shared/lib/store'
```

**State:**
- `isCartOpen: boolean`
- `isMenuOpen: boolean`
- `isSearchOpen: boolean`

**Actions:**
- `openCart()` / `closeCart()` / `toggleCart()`
- `openMenu()` / `closeMenu()` / `toggleMenu()`
- `openSearch()` / `closeSearch()` / `toggleSearch()`
- `closeAll()` - закрыть все

**Примеры:**

```typescript
// Toggle cart drawer
const Header = () => {
  const { isCartOpen, toggleCart } = useUIStore()
  
  return (
    <>
      <button onClick={toggleCart}>Cart</button>
      {isCartOpen && <CartDrawer />}
    </>
  )
}

// Mobile menu
const MobileMenu = () => {
  const { isMenuOpen, closeMenu } = useUIStore()
  
  if (!isMenuOpen) return null
  
  return (
    <div onClick={closeMenu}>
      {/* Menu content */}
    </div>
  )
}
```

### 3. Preferences Store

**Назначение:** Настройки пользователя

**Импорт:**
```typescript
import { usePreferencesStore } from '@/shared/lib/store'
```

**State:**
- `language: 'ru' | 'kg' | 'en'`
- `currency: 'KGS' | 'USD' | 'RUB'`

**Actions:**
- `setLanguage(lang)`
- `setCurrency(currency)`

**Пример:**
```typescript
const LanguageSwitcher = () => {
  const { language, setLanguage } = usePreferencesStore()
  
  return (
    <select value={language} onChange={(e) => setLanguage(e.target.value)}>
      <option value="ru">Русский</option>
      <option value="kg">Кыргызча</option>
      <option value="en">English</option>
    </select>
  )
}
```

## ✅ Best Practices

### 1. Используйте селекторы

```typescript
// ✅ ХОРОШО - подписка только на нужное поле
const count = useCartStore((state) => state.totalItems)

// ❌ ПЛОХО - лишние ререндеры
const { totalItems } = useCartStore()
```

### 2. НЕ дублируйте server state

```typescript
// ❌ ПЛОХО - дублирование с React Query
const useProductStore = create((set) => ({
  products: [],
  fetchProducts: async () => { ... }
}))

// ✅ ХОРОШО - используйте React Query
const { data: products } = useGetV2ShopFoods()
```

### 3. Разделяйте по назначению

- **Cart** - товары в корзине
- **UI** - состояние интерфейса
- **Preferences** - настройки пользователя

---

**Stores настроены с localStorage для Cart и Preferences!** 🎯
