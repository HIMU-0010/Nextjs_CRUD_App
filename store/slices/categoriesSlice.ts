// Categories state management

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiClient } from "@/lib/api"
import type { Category } from "@/lib/types"

interface CategoriesState {
  items: Category[]
  loading: boolean
  error: string | null
}

const initialState: CategoriesState = {
  items: [],
  loading: false,
  error: null,
}

export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (params: { offset?: number; limit?: number } = {}, { rejectWithValue }) => {
    try {
      const response = await apiClient.getCategories(params)
      return response
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Failed to fetch categories")
    }
  },
)

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
        state.error = null
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export default categoriesSlice.reducer
