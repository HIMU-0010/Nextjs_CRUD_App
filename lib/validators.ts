// Form validation utilities

export interface ValidationError {
  field: string
  message: string
}

export interface ProductValidation {
  isValid: boolean
  errors: Record<string, string>
}

export function validateProductForm(data: {
  name: string
  description: string
  images: string[]
  price: number | string
  categoryId: string
}): ProductValidation {
  const errors: Record<string, string> = {}

  // Name validation
  if (!data.name || data.name.trim().length === 0) {
    errors.name = "Name is required"
  } else if (data.name.trim().length < 3) {
    errors.name = "Name must be at least 3 characters long"
  }

  // Description validation
  if (!data.description || data.description.trim().length === 0) {
    errors.description = "Description is required"
  } else if (data.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters long"
  }

  // Images validation
  if (!data.images || data.images.length === 0) {
    errors.images = "At least one image URL is required"
  } else {
    const invalidUrls = data.images.filter((url) => !isValidUrl(url))
    if (invalidUrls.length > 0) {
      errors.images = "All image URLs must be valid URLs"
    }
  }

  // Price validation
  const price = typeof data.price === "string" ? Number.parseFloat(data.price) : data.price
  if (isNaN(price) || price <= 0) {
    errors.price = "Price must be a positive number greater than 0"
  }

  // Category validation
  if (!data.categoryId || data.categoryId.trim().length === 0) {
    errors.categoryId = "Category is required"
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function isValidUrl(url: string): boolean {
  try {
    const urlObj = new URL(url)
    return urlObj.protocol === "http:" || urlObj.protocol === "https:"
  } catch {
    return false
  }
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}
