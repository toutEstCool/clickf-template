/**
 * User Entity Types
 * Типы для работы с пользователем и авторизацией
 */
/**
 * User entity types
 *
 * Single source of truth - schema defines both runtime validation and compile-time types
 */
import type { z } from 'zod'

import type { UserRole } from '@/shared/types/router'

import type * as schemas from './schemas'

// ====================
// Entity Types
// ====================

/**
 * Base User type
 */
export type User = z.infer<typeof schemas.UserSchema>

/**
 * User Profile type (extended)
 */
export type UserProfile = z.infer<typeof schemas.UserProfileSchema>

/**
 * User list item type (minimal)
 */
export type UserListItem = z.infer<typeof schemas.UserListItemSchema>

// ====================
// DTO Types
// ====================

/**
 * Create User DTO
 * Used for POST /users
 */
export type CreateUserDto = z.infer<typeof schemas.CreateUserDtoSchema>

/**
 * Update User DTO
 * Used for PATCH /users/:id
 */
export type UpdateUserDto = z.infer<typeof schemas.UpdateUserDtoSchema>

// ====================
// API Response Types
// ====================

/**
 * Single user API response
 */
export type UserApiResponse = z.infer<typeof schemas.UserApiResponseSchema>

/**
 * User list API response
 */
export type UserListApiResponse = z.infer<typeof schemas.UserListApiResponseSchema>

/**
 * User profile API response
 */
export type UserProfileApiResponse = z.infer<typeof schemas.UserProfileApiResponseSchema>

/**
 * Токены авторизации
 */
export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

/**
 * Ответ от сервера при авторизации
 */
export interface AuthResponse {
  user: User
  tokens: AuthTokens
}

/**
 * Данные для авторизации по номеру телефона
 */
export interface PhoneAuthRequest {
  phone: string
  code?: string
}

/**
 * Тип состояния авторизации
 */
export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated'
