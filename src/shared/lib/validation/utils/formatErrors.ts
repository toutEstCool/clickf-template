/**
 * Zod error formatting utilities
 *
 * Yandex practice: User-friendly error messages
 */
import { z } from 'zod'

/**
 * Format Zod errors for display
 * Converts ZodError to user-friendly messages
 */
export const formatZodErrors = (error: z.ZodError): Record<string, string> => {
  const errors: Record<string, string> = {}

  error.errors.forEach((err) => {
    const path = err.path.join('.')
    errors[path] = err.message
  })

  return errors
}

/**
 * Get first error message
 * Useful for displaying a single error
 */
export const getFirstZodError = (error: z.ZodError): string | null => {
  const first = error.errors[0]
  return first ? first.message : null
}

/**
 * Format errors for form fields
 * Compatible with React Hook Form
 */
export const formatZodErrorsForForm = (
  error: z.ZodError
): Array<{ path: string; message: string }> => {
  return error.errors.map((err) => ({
    path: err.path.join('.'),
    message: err.message,
  }))
}
