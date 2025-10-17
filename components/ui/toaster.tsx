"use client"

import { useEffect } from "react"
import { ToastProvider, ToastViewport } from "@/components/ui/toast"
import { useToast } from "@/hooks/use-toast"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { removeToast } from "@/store/slices/uiSlice"

export function Toaster() {
  const dispatch = useAppDispatch()
  const toasts = useAppSelector((state) => state.ui.toasts)
  const { toast } = useToast()

  useEffect(() => {
    toasts.forEach((t) => {
      toast({
        title: t.type === "success" ? "Success" : t.type === "error" ? "Error" : "Info",
        description: t.message,
        variant: t.type === "error" ? "destructive" : "default",
      })

      setTimeout(() => {
        dispatch(removeToast(t.id))
      }, 5000)
    })
  }, [toasts, toast, dispatch])

  return (
    <ToastProvider>
      <ToastViewport />
    </ToastProvider>
  )
}
