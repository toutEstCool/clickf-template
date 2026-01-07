/**
 * Primitive type schemas
 *
 * Meta/Facebook practice: Strongly-typed primitives
 * prevent subtle bugs from string IDs being treated as numbers
 */
import { z } from 'zod'

/**
 * UUID validation
 * Facebook practice: Use UUIDs for all entity IDs
 */
export const uuidSchema = z.string().uuid('Некорректный формат ID')

/**
 * Numeric ID (for legacy APIs)
 */
export const numericIdSchema = z.number().int().positive('ID должен быть положительным числом')

/**
 * String ID (flexible for different ID formats)
 */
export const stringIdSchema = z.string().min(1, 'ID не может быть пустым')

/**
 * Timestamp validation
 * ISO 8601 datetime string
 */
export const timestampSchema = z.string().datetime({ message: 'Некорректный формат времени' })

/**
 * Unix timestamp (seconds)
 */
export const unixTimestampSchema = z.number().int().positive()

/**
 * Currency amount
 * Yandex practice: Store as integers (kopecks/cents)
 */
export const currencyAmountSchema = z
  .number()
  .int()
  .nonnegative('Сумма не может быть отрицательной')

/**
 * Percentage (0-100)
 */
export const percentageSchema = z
  .number()
  .min(0, 'Процент не может быть меньше 0')
  .max(100, 'Процент не может быть больше 100')

/**
 * Latitude validation
 */
export const latitudeSchema = z
  .number()
  .min(-90, 'Широта от -90 до 90')
  .max(90, 'Широта от -90 до 90')

/**
 * Longitude validation
 */
export const longitudeSchema = z
  .number()
  .min(-180, 'Долгота от -180 до 180')
  .max(180, 'Долгота от -180 до 180')

/**
 * Coordinates object
 */
export const coordinatesSchema = z.object({
  lat: latitudeSchema,
  lng: longitudeSchema,
})
