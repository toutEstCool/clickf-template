/**
 * User entity Zod schemas
 *
 * - Schemas as single source of truth
 * - Schema defines structure
 * - Types are inferred from schema
 * - Same schema validates API responses and forms
 */
import { z } from 'zod'

import {
  emailSchema,
  nonEmptyString,
  phoneSchema,
  stringIdSchema,
  timestampSchema,
  urlSchema,
} from '@/shared/lib/validation'

/**
 * Base User schema
 * Core user entity structure
 */
export const UserSchema = z.object({
  id: stringIdSchema,
  email: emailSchema,
  firstName: nonEmptyString.max(50, 'Имя не может быть длиннее 50 символов'),
  lastName: nonEmptyString.max(50, 'Фамилия не может быть длиннее 50 символов'),
  phone: phoneSchema.optional().nullable(),
  avatarUrl: urlSchema.optional().nullable(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema.optional(),
})

/**
 * Create User DTO schema
 * For POST /users
 * Omits server-generated fields (id, timestamps)
 */
export const CreateUserDtoSchema = UserSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
})

/**
 * Update User DTO schema
 * For PATCH /users/:id
 * All fields optional (partial update)
 */
export const UpdateUserDtoSchema = CreateUserDtoSchema.partial()

/**
 * User Profile schema
 * Extended user data with additional info
 */
export const UserProfileSchema = UserSchema.extend({
  bio: z.string().max(500, 'Биография не может быть длиннее 500 символов').optional(),
  dateOfBirth: z.string().date().optional(),
  address: z
    .object({
      street: z.string().optional(),
      city: z.string().optional(),
      country: z.string().optional(),
      zipCode: z.string().optional(),
    })
    .optional(),
})

/**
 * User list item schema
 * Minimal user info for lists
 */
export const UserListItemSchema = UserSchema.pick({
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  avatarUrl: true,
})

/**
 * API Response schemas
 * Facebook practice: Wrap responses in standard structure
 */

// Single user response
export const UserApiResponseSchema = z.object({
  success: z.boolean(),
  data: UserSchema,
  message: z.string().optional(),
})

// User list response with pagination
export const UserListApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.array(UserListItemSchema),
  pagination: z.object({
    total: z.number().int().nonnegative(),
    page: z.number().int().positive(),
    limit: z.number().int().positive(),
    totalPages: z.number().int().nonnegative(),
  }),
  message: z.string().optional(),
})

// User profile response
export const UserProfileApiResponseSchema = z.object({
  success: z.boolean(),
  data: UserProfileSchema,
  message: z.string().optional(),
})
