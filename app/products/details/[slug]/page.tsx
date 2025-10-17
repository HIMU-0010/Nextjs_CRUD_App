"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth/auth-guard"
import { Navbar } from "@/components/layout/navbar"
import { ImageCarousel } from "@/components/products/image-carousel"
import { DeleteConfirmationModal } from "@/components/products/delete-confirmation-modal"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { fetchProductBySlug, deleteProduct, clearCurrentProduct } from "@/store/slices/productsSlice"
import { addToast } from "@/store/slices/uiSlice"
import { formatDistanceToNow } from "@/lib/utils"
import { ArrowLeft, Edit, Trash2, AlertCircle, Calendar, Tag } from "lucide-react"
import Link from "next/link"

export default function ProductDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { currentProduct, loading, error } = useAppSelector((state) => state.products)

  const [deleteModal, setDeleteModal] = useState(false)

  useEffect(() => {
    const slug = params.slug as string

    if (slug) {
      dispatch(fetchProductBySlug(slug))
    }

    return () => {
      dispatch(clearCurrentProduct())
    }
  }, [params.slug, dispatch])

  if (loading) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
            <Skeleton className="mb-6 h-6 w-32" />
            <div className="grid gap-8 lg:grid-cols-2">
              <Skeleton className="aspect-video w-full rounded-lg" />
              <div className="space-y-4">
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          </main>
        </div>
      </AuthGuard>
    )
  }

  if (error || !currentProduct) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
            <Link
              href="/products"
              className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error || "Product not found"}</AlertDescription>
            </Alert>
          </main>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <ImageCarousel images={currentProduct.images} alt={currentProduct.name} />
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="mb-2 text-3xl font-bold text-foreground">{currentProduct.name}</h1>
                <p className="text-4xl font-bold text-primary">${(currentProduct.price / 100).toFixed(2)}</p>
              </div>

              {currentProduct.category && (
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <Badge variant="secondary" className="text-sm">
                    {currentProduct.category.name}
                  </Badge>
                </div>
              )}

              <Card>
                <CardContent className="pt-6">
                  <h2 className="mb-3 text-lg font-semibold text-foreground">Description</h2>
                  <p className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                    {currentProduct.description}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h2 className="mb-3 text-lg font-semibold text-foreground">Product Information</h2>
                  <div className="space-y-2 text-sm">
                    {currentProduct.createdAt && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Created {formatDistanceToNow(currentProduct.createdAt)}</span>
                      </div>
                    )}
                    {currentProduct.updatedAt && currentProduct.updatedAt !== currentProduct.createdAt && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Updated {formatDistanceToNow(currentProduct.updatedAt)}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-3">
                <Button asChild className="flex-1 gap-2">
                  <Link href={`/products/edit/${currentProduct.slug}`}>
                    <Edit className="h-4 w-4" />
                    Edit Product
                  </Link>
                </Button>
                <Button variant="destructive" onClick={() => setDeleteModal(true)} className="flex-1 gap-2">
                  <Trash2 className="h-4 w-4" />
                  Delete Product
                </Button>
              </div>
            </div>
          </div>
        </main>

        <DeleteConfirmationModal
          isOpen={deleteModal}
          onClose={() => setDeleteModal(false)}
          onConfirm={() => handleDelete(dispatch, currentProduct, router)}
          productName={currentProduct.name}
        />
      </div>
    </AuthGuard>
  )
}

const handleDelete = async (dispatch: any, currentProduct: any, router: any) => {
  if (!currentProduct) return

  try {
    await dispatch(deleteProduct(currentProduct.id)).unwrap()
    dispatch(addToast({ message: "Product deleted successfully", type: "success" }))
    router.push("/products")
  } catch (error) {
    dispatch(addToast({ message: "Failed to delete product", type: "error" }))
  }
}
