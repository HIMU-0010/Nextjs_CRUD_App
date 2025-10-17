"use client"

import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { logout } from "@/store/slices/authSlice"
import { LogOut } from "lucide-react"

export function Navbar() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { email, isAuthenticated } = useAppSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    router.push("/login")
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <nav className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/products" className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Image 
                src="https://www.bitechx.com/icons/logo.svg" 
                alt="BitechX Logo" 
                width={24} 
                height={24} 
                className="h-7 w-7 rounded-full bg-gray-800"
              />
              <span>BiTechX CRUD App</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-muted-foreground sm:block">{email}</span>
            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
