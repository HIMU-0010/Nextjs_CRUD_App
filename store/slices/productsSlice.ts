// Products state management

import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api"
import type { Product } from "@/lib/types"

interface ProductsState {
  items: Product[]
  currentProduct: Product | null
  loading: boolean
  error: string | null
  pagination: {
    offset: number
    limit: number
    total: number
  }
  filters: {
    categoryId: string | null
    searchQuery: string | null
  }
  cache: Record<string, { data: Product[]; timestamp: number }>
}

const initialState: ProductsState = {
  items: [],
  currentProduct: null,
  loading: false,
  error: null,
  pagination: {
    offset: 0,
    limit: 10,
    total: 0,
  },
  filters: {
    categoryId: null,
    searchQuery: null,
  },
  cache: {},
}

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (params: { offset?: number; limit?: number; categoryId?: string } = {}, { rejectWithValue }) => {
    try {
      const response = await apiClient.getProducts(params)
      return response
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Failed to fetch products")
    }
  },
)

export const searchProducts = createAsyncThunk(
  "products/searchProducts",
  async (searchedText: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.searchProducts(searchedText)
      return response
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Search failed")
    }
  },
)

export const fetchProductBySlug = createAsyncThunk(
  "products/fetchProductBySlug",
  async (slug: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.getProductBySlug(slug)
      return response
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Failed to fetch product")
    }
  },
)

export const createProduct = createAsyncThunk("products/createProduct", async (data: any, { rejectWithValue }) => {
  try {
    const response = await apiClient.createProduct(data)
    return response
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : "Failed to create product")
  }
})

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const response = await apiClient.updateProduct(id, data)
      return response
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Failed to update product")
    }
  },
)

export const deleteProduct = createAsyncThunk("products/deleteProduct", async (id: string, { rejectWithValue }) => {
  try {
    await apiClient.deleteProduct(id)
    return id
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : "Failed to delete product")
  }
})

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<{ categoryId?: string | null; searchQuery?: string | null }>) => {
      if (action.payload.categoryId !== undefined) {
        state.filters.categoryId = action.payload.categoryId
      }
      if (action.payload.searchQuery !== undefined) {
        state.filters.searchQuery = action.payload.searchQuery
      }
    },
    setPagination: (state, action: PayloadAction<{ offset?: number; limit?: number }>) => {
      if (action.payload.offset !== undefined) {
        state.pagination.offset = action.payload.offset
      }
      if (action.payload.limit !== undefined) {
        state.pagination.limit = action.payload.limit
      }
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null
    },
    invalidateCache: (state) => {
      state.cache = {}
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
        state.error = null
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Search products
      .addCase(searchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
        state.error = null
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Fetch product by slug
      .addCase(fetchProductBySlug.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProductBySlug.fulfilled, (state, action) => {
        state.loading = false
        state.currentProduct = action.payload
        state.error = null
      })
      .addCase(fetchProductBySlug.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Create product
      .addCase(createProduct.fulfilled, (state) => {
        state.cache = {}
      })
      // Update product
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.cache = {}
        if (state.currentProduct?.id === action.payload.id) {
          state.currentProduct = action.payload
        }
      })
      // Delete product
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload)
        state.cache = {}
      })
  },
})

export const { setFilters, setPagination, clearCurrentProduct, invalidateCache } = productsSlice.actions
export default productsSlice.reducer
