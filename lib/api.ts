// Centralized API client configuration

const API_BASE_URL = process.env.API_BASE_URL || "https://api.bitechx.com"

export class ApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  setToken(token: string | null) {
    this.token = token
  }

  getToken(): string | null {
    return this.token
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    }

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`
    }

    return headers
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    const config: RequestInit = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        const errorText = await response.text()

        let error
        try {
          error = JSON.parse(errorText)
        } catch {
          error = { message: errorText || `HTTP error! status: ${response.status}` }
        }

        throw new Error(error.message || "An error occurred")
      }

      const data = await response.json()
      return data
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error("An unexpected error occurred")
    }
  }

  // Auth
  async login(email: string) {
    return this.request<{ token: string }>("/auth", {
      method: "POST",
      body: JSON.stringify({ email }),
    })
  }

  // Products
  async getProducts(params: { offset?: number; limit?: number; categoryId?: string } = {}) {
    const searchParams = new URLSearchParams()
    if (params.offset !== undefined) searchParams.set("offset", params.offset.toString())
    if (params.limit !== undefined) searchParams.set("limit", params.limit.toString())
    if (params.categoryId) searchParams.set("categoryId", params.categoryId)

    const query = searchParams.toString()
    return this.request<any>(`/products${query ? `?${query}` : ""}`)
  }

  async getProductBySlug(slug: string) {
    return this.request<any>(`/products/${slug}`)
  }

  async searchProducts(searchedText: string) {
    return this.request<any>(`/products/search?searchedText=${encodeURIComponent(searchedText)}`)
  }

  async createProduct(data: any) {
    return this.request<any>("/products", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateProduct(id: string, data: any) {
    return this.request<any>(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteProduct(id: string) {
    return this.request<any>(`/products/${id}`, {
      method: "DELETE",
    })
  }

  // Categories
  async getCategories(params: { offset?: number; limit?: number } = {}) {
    const searchParams = new URLSearchParams()
    searchParams.set("offset", (params.offset ?? 0).toString())
    if (params.limit !== undefined) searchParams.set("limit", params.limit.toString())

    const query = searchParams.toString()
    return this.request<any>(`/categories${query ? `?${query}` : ""}`)
  }

  async searchCategories(searchedText: string) {
    return this.request<any>(`/categories/search?searchedText=${encodeURIComponent(searchedText)}`)
  }
}

// Singleton instance
export const apiClient = new ApiClient()
