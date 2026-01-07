/**
 * API Response validation utilities
 *
 * Meta/Facebook practice: "Parse, don't validate"
 * Fail fast on invalid API responses
 */
import { z } from 'zod'

/**
 * Parse API response with schema validation
 * Throws on validation error (fail fast)
 *
 * @example
 * const user = parseApiResponse(UserSchema, apiData)
 */
export const parseApiResponse = <T extends z.ZodType>(schema: T, data: unknown): z.infer<T> => {
  try {
    return schema.parse(data)
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('API validation error:', {
        errors: error.errors,
        data,
      })
      throw new Error(`Invalid API response: ${error.errors.map((e) => e.message).join(', ')}`)
    }
    throw error
  }
}

/**
 * Safe parse API response
 * Returns result object instead of throwing
 *
 * Yandex practice: Use for optional/graceful degradation
 *
 * @example
 * const result = safeParseApiResponse(UserSchema, apiData)
 * if (result.success) {
 *   console.log(result.data)
 * } else {
 *   console.error(result.error)
 * }
 */
export const safeParseApiResponse = <T extends z.ZodType>(
  schema: T,
  data: unknown
): { success: true; data: z.infer<T> } | { success: false; error: z.ZodError } => {
  const result = schema.safeParse(data)

  if (!result.success) {
    console.error('API validation error:', {
      errors: result.error.errors,
      data,
    })
  }

  return result
}

/**
 * Standard API response wrapper schema
 * Common pattern for all API responses
 */
export const createApiResponseSchema = <T extends z.ZodType>(dataSchema: T) => {
  return z.object({
    success: z.boolean(),
    data: dataSchema,
    message: z.string().optional(),
  })
}

/**
 * Standard API list response schema
 * Common pattern for paginated list responses
 */
export const createApiListResponseSchema = <T extends z.ZodType>(itemSchema: T) => {
  return z.object({
    success: z.boolean(),
    data: z.array(itemSchema),
    pagination: z.object({
      total: z.number().int().nonnegative(),
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      totalPages: z.number().int().nonnegative().optional(),
    }),
    message: z.string().optional(),
  })
}

/**
 * Standard API error response schema
 */
export const apiErrorResponseSchema = z.object({
  success: z.literal(false),
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.record(z.unknown()).optional(),
  }),
})
