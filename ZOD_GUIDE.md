# Zod Validation Guide

Руководство по использованию Zod для валидации данных в ClickFood.

## 🎯 Зачем Zod?

### Проблема: TypeScript не защищает Runtime

**TypeScript** проверяет типы только при компиляции:

```typescript
interface User {
  id: string
  email: string
}

const user: User = { id: 1, email: 'test' } // ❌ Ошибка компиляции
```

**НО!** TypeScript не знает что придет от API:

```typescript
const data = await fetch('/api/user')
const user: User = await data.json() // any 😱

user.email.toLowerCase() // ❌ Может упасть если email undefined!
```

### Решение: Zod = Runtime Validation

```typescript
import { z } from 'zod'

const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
})

const apiData = await fetch('/api/user').then((r) => r.json())
const user = UserSchema.parse(apiData) // ✅ Валидный или throw!

user.email // ✅ Точно string!
```

---

## 📚 Примеры использования

### 1. API Response Validation

```typescript
import { userApi } from '@/entities/user'

// API автоматически валидирует ответ
const user = await userApi.getUser('123')
// user  гарантированно валидный User!
```

### 2. Form Validation

```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CreateUserDtoSchema } from '@/entities/user'

const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(CreateUserDtoSchema),
})

// errors автоматически типизированы!
```

### 3. Manual Validation

```typescript
import { UserSchema } from '@/entities/user'
import { formatZodErrors } from '@/shared/lib/validation'

// Safe parse - не throw
const result = UserSchema.safeParse(data)

if (!result.success) {
  const errors = formatZodErrors(result.error)
  console.log(errors) // { email: "Некорректный email" }
}
```

---

## 🏗️ Структура

### Shared Validation

```
shared/lib/validation/
├── schemas/
│   ├── common.ts        # emailSchema, phoneSchema
│   └── primitives.ts    # uuidSchema, timestampSchema
├── utils/
│   ├── parseApi.ts      # parseApiResponse, safeParseApiResponse
│   └── formatErrors.ts  # formatZodErrors
└── index.ts
```

### Entity Schemas

```
entities/user/
├── model/
│   ├── schemas.ts       # UserSchema, CreateUserDtoSchema
│   └── types.ts         # type User = z.infer<typeof UserSchema>
└── api/
    └── userApi.ts       # Validated API calls
```

---

## ✅ Best Practices

### 1. Schema Collocation

✅ **Схемы рядом с entity:**
```typescript
entities/user/model/schemas.ts
```

❌ **НЕ в отдельной папке:**
```typescript
shared/schemas/user.ts  // ❌
```

### 2. Infer Types from Schemas

✅ **Single source of truth:**
```typescript
//  schemas.ts
export const UserSchema = z.object({ ... })

// types.ts
export type User = z.infer<typeof UserSchema>
```

❌ **Дублирование:**
```typescript
// schemas.ts
export const UserSchema = z.object({ email: z.string() })

// types.ts
export interface User {  // ❌ Дублирует schema
  email: string
}
```

### 3. Use safeParse для User Input

```typescript
// ✅ User input - safeParse (показываем ошибки)
const result = schema.safeParse(formData)
if (!result.success) {
  showErrors(result.error)
}

// ✅ API response - parse (fail fast)
const user = UserSchema.parse(apiResponse)
```

### 4. Transform Data

```typescript
const UserSchema = z.object({
  email: z.string().email().toLowerCase(), // ✅ transform
  age: z.string().transform(Number),       // string → number
  createdAt: z.string().transform(Date),   // string → Date
})
```

### 5. Custom Error Messages

```typescript
const UserSchema = z.object({
  email: z.string().email('Введите корректный email'),
  age: z.number().min(18, 'Минимальный возраст 18 лет'),
})
```

---

## 📖 Примеры из проекта

### User Entity

```typescript
import { UserSchema, userApi } from '@/entities/user'

// GET request с validation
const user = await userApi.getUser('123')

// POST request - валидирует DTO и response
await userApi.createUser({
  email: 'test@example.com',
  firstName: 'John',
  lastName: 'Doe',
})
```

### Custom Validation

```typescript
import { emailSchema, phoneSchema } from '@/shared/lib/validation'

const ContactFormSchema = z.object({
  email: emailSchema,
  phone: phoneSchema.optional(),
  message: z.string().min(10, 'Минимум 10 символов'),
})
```

---

## 🔧 Утилиты

### parseApiResponse

```typescript
import { parseApiResponse } from '@/shared/lib/validation'

const user = parseApiResponse(UserSchema, apiData)
// Throws on invalid data
```

### safeParseApiResponse

```typescript
import { safeParseApiResponse } from '@/shared/lib/validation'

const result = safeParseApiResponse(UserSchema, apiData)

if (result.success) {
  console.log(result.data)
} else {
  console.error(result.error)
}
```

### formatZodErrors

```typescript
import { formatZodErrors } from '@/shared/lib/validation'

const errors = formatZodErrors(zodError)
// { "email": "Некорректный email", "phone": "Некорректный телефон" }
```

---

## 🎓 Дополнительные ресурсы

- [Zod Documentation](https://zod.dev/)
- [React Hook Form + Zod](https://react-hook-form.com/get-started#SchemaValidation)
- [Entities README](../entities/README.md)

---

**Используйте Zod везде где данные входят в систему!** 🛡️
