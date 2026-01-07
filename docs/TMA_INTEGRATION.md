# Telegram Mini App Integration Guide

Полное руководство по использованию Telegram Mini App SDK в проекте ClickFood.

## 📦 Установка и настройка

SDK уже установлен и настроен:
- `@tma.js/sdk-react` - React хуки для TMA
- `SDKProvider` - обертка в `main.tsx`
- `TMAProvider` - инициализация и конфигурация

## 🎯 Доступные хуки

### useTelegramBackButton

Управление кнопкой "Назад" в Telegram.

```tsx
import { useTelegramBackButton } from '@/shared/lib/telegram'
import { useNavigate } from 'react-router-dom'

const ProductDetails = () => {
  const navigate = useNavigate()
  
  useTelegramBackButton(() => {
    navigate(-1)
  })

  return <div>Product details...</div>
}
```

### useTelegramMainButton

Управление главной кнопкой внизу экрана.

```tsx
import { useTelegramMainButton } from '@/shared/lib/telegram'

const Checkout = () => {
  const { total, processPayment } = useCart()

  useTelegramMainButton({
    text: `Оплатить ${total}₽`,
    onClick: processPayment,
    isEnabled: total > 0,
    backgroundColor: '#4CAF50',
  })

  return <div>Корзина...</div>
}
```

**Параметры:**
- `text` - текст кнопки
- `onClick` - обработчик клика
- `isVisible` - видимость (default: true)
- `isEnabled` - активность (default: true)
- `showProgress` - показать loader
- `backgroundColor` - цвет фона
- `textColor` - цвет текста

### useTelegramTheme

Получение цветовой схемы Telegram.

```tsx
import { useTelegramTheme } from '@/shared/lib/telegram'

const ThemedCard = () => {
  const theme = useTelegramTheme()

  return (
    <div style={{ 
      backgroundColor: theme.bgColor,
      color: theme.textColor 
    }}>
      <button style={{
        backgroundColor: theme.buttonColor,
        color: theme.buttonTextColor
      }}>
        Действие
      </button>
    </div>
  )
}
```

**Доступные цвета:**
- `bgColor` - фон
- `textColor` - основной текст
- `hintColor` - подсказки
- `linkColor` - ссылки
- `buttonColor` - кнопки
- `buttonTextColor` - текст кнопок
- `secondaryBgColor` - вторичный фон
- `headerBgColor` - фон header
- `accentTextColor` - акцентный текст
- `destructiveTextColor` - опасные действия

### useTelegramViewport

Управление viewport и получение размеров.

```tsx
import { useTelegramViewport } from '@/shared/lib/telegram'

const FullscreenModal = () => {
  const { height, isExpanded, expand } = useTelegramViewport()

  useEffect(() => {
    if (!isExpanded) {
      expand()
    }
  }, [isExpanded, expand])

  return (
    <div style={{ minHeight: height }}>
      Modal content
    </div>
  )
}
```

### useTelegramHaptic

Haptic feedback (вибрация).

```tsx
import { useTelegramHaptic } from '@/shared/lib/telegram'

const AddToCartButton = () => {
  const triggerHaptic = useTelegramHaptic()
  const { add } = useCart()

  const handleClick = () => {
    triggerHaptic('success')
    add(product)
  }

  return <button onClick={handleClick}>Добавить</button>
}
```

**Стили вибрации:**
- `'light'` - легкая
- `'medium'` - средняя
- `'heavy'` - сильная
- `'rigid'` - жесткая
- `'soft'` - мягкая
- `'success'` - успех
- `'warning'` - предупреждение
- `'error'` - ошибка

## 🚀 Примеры использования

### Страница с BackButton

```tsx
const CategoryPage = () => {
  const navigate = useNavigate()
  
  useTelegramBackButton(() => navigate('/'))

  return (
    <div>
      <h1>Категории</h1>
      {/* content */}
    </div>
  )
}
```

### Корзина с MainButton

```tsx
const CartPage = () => {
  const { items, total, checkout } = useCart()
  const navigate = useNavigate()

  useTelegramMainButton({
    text: `Перейти к оплате (${total}₽)`,
    onClick: () => navigate('/checkout'),
    isEnabled: items.length > 0,
  })

  return <div>{/* cart items */}</div>
}
```

### Checkout с прогрессом

```tsx
const CheckoutPage = () => {
  const { processPayment, isProcessing } = usePayment()

  useTelegramMainButton({
    text: 'Оплатить',
    onClick: processPayment,
    showProgress: isProcessing,
    isEnabled: !isProcessing,
  })

  return <div>{/* checkout form */}</div>
}
```

## 🎨 Интеграция с темой

Проект автоматически использует Telegram theme:
- CSS переменные в `global.css`
- Safe areas для корректного отображения
- Адаптация под светлую/темную тему

## ⚠️ Important Notes

1. **Hook placement**: Используйте хуки только внутри `SDKProvider`
2. **Cleanup**: Хуки автоматически чистят за собой (hide buttons, remove listeners)
3. **Non-TMA environments**: Все хуки работают с `undefined` SDK (для разработки в браузере)
4. **Multiple buttons**: Не используйте несколько MainButton на одной странице

## 🔧 Troubleshooting

### BackButton не появляется
```tsx
// ✅ Правильно
useTelegramBackButton(handleBack)

// ❌ Неправильно - проверьте что вы внутри SDKProvider
```

### MainButton не обновляется
```tsx
// Используйте useMemo для config чтобы избежать лишних ре-рендеров
const buttonConfig = useMemo(() => ({
  text: `Оплатить ${total}₽`,
  onClick: handlePayment,
  isEnabled: total > 0,
}), [total, handlePayment])

useTelegramMainButton(buttonConfig)
```

## 📚 Дополнительно

- [Telegram Mini Apps Documentation](https://core.telegram.org/bots/webapps)
- [@tma.js/sdk-react GitHub](https://github.com/Telegram-Mini-Apps/tma.js)
