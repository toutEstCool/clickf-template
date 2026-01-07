/**
 * Common reusable Zod schemas
 *
 * BigTech Practice: Centralize common validation patterns
 * to ensure consistency across the application
 */
import { z } from 'zod'

/**
 * Email validation
 * Yandex practice: Custom error messages in Russian
 */
export const emailSchema = z
  .string({ required_error: 'Email обязателен' })
  .email('Некорректный email')
  .toLowerCase()
  .trim()

/**
 * Phone validation (international format)
 * Pattern: +[country code][number]
 */
export const phoneSchema = z
  .string()
  .regex(/^\+\d{10,15}$/, 'Формат: +7XXXXXXXXXX')
  .trim()

/**
 * URL validation
 */
export const urlSchema = z.string().url('Некорректный URL')

/**
 * Non-empty string
 */
export const nonEmptyString = z
  .string({ required_error: 'Поле обязательно' })
  .min(1, 'Поле не может быть пустым')
  .trim()

/**
 * Pagination schema
 * Meta practice: Consistent pagination across APIs
 */
export const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
})

/**
 * Sort order enum
 */
export const sortOrderSchema = z.enum(['asc', 'desc'])

/**
 * Date string validation
 * Ensures ISO 8601 format
 */
export const dateStringSchema = z.string().datetime()

/**
 * Optional nullable field pattern
 * Yandex practice: Handle null/undefined consistently
 */
export const optionalNullable = <T extends z.ZodTypeAny>(schema: T) => schema.optional().nullable()
