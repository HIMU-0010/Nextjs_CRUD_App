"use client"

import type React from "react"

import { Provider } from "react-redux"
import { store } from "@/store"
import { useEffect } from "react"
import { rehydrateAuth } from "@/store/slices/authSlice"

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    store.dispatch(rehydrateAuth())
  }, [])

  return <Provider store={store}>{children}</Provider>
}
