// UI state management (toasts, modals, loading states)

import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface Toast {
  id: string
  message: string
  type: "success" | "error" | "info"
}

interface Modal {
  id: string
  isOpen: boolean
  data?: any
}

interface UiState {
  toasts: Toast[]
  modals: Record<string, Modal>
  globalLoading: boolean
}

const initialState: UiState = {
  toasts: [],
  modals: {},
  globalLoading: false,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    addToast: (state, action: PayloadAction<Omit<Toast, "id">>) => {
      const id = Date.now().toString()
      state.toasts.push({ ...action.payload, id })
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload)
    },
    openModal: (state, action: PayloadAction<{ id: string; data?: any }>) => {
      state.modals[action.payload.id] = {
        id: action.payload.id,
        isOpen: true,
        data: action.payload.data,
      }
    },
    closeModal: (state, action: PayloadAction<string>) => {
      if (state.modals[action.payload]) {
        state.modals[action.payload].isOpen = false
      }
    },
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.globalLoading = action.payload
    },
  },
})

export const { addToast, removeToast, openModal, closeModal, setGlobalLoading } = uiSlice.actions
export default uiSlice.reducer
