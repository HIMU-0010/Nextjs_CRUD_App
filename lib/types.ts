// Type definitions for the application

export interface Product {
  id: string
  name: string
  description: string
  images: string[]
  price: number
  categoryId: string
  category?: Category
  slug?: string
  createdAt?: string
  updatedAt?: string
}

export interface Category {
  id: string
  name: string
  slug?: string
  createdAt?: string
  updatedAt?: string
}

export interface AuthResponse {
  token: string
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  total?: number
  offset?: number
  limit?: number
}

export interface ProductFormData {
  name: string
  description: string
  images: string[]
  price: number
  categoryId: string
}
