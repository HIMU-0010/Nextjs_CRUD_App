"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AuthGuard } from "@/components/auth/auth-guard"
import { Navbar } from "@/components/layout/navbar"
import { ProductCard } from "@/components/products/product-card"
import { ProductSkeleton } from "@/components/products/product-skeleton"
import { DeleteConfirmationModal } from "@/components/products/delete-confirmation-modal"
import { Pagination } from "@/components/products/pagination"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { fetchProducts, searchProducts, deleteProduct, setFilters, setPagination } from "@/store/slices/productsSlice"
import { fetchCategories } from "@/store/slices/categoriesSlice"
import { addToast } from "@/store/slices/uiSlice"
import { Plus, Search } from "lucide-react"
import { useDebounce } from "@/hooks/use-debounce"

export default function ProductsPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { items: products, loading, filters, pagination } = useAppSelector((state) => state.products)
  const { items: categories } = useAppSelector((state) => state.categories)

  const [searchQuery, setSearchQuery] = useState("")
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; productId: string; productName: string }>({
    isOpen: false,
    productId: "",
    productName: "",
  })

  const debouncedSearch = useDebounce(searchQuery, 300)

  // Fetch categories on mount
  useEffect(() => {
    dispatch(fetchCategories({ limit: 100 }))
  }, [dispatch])

  // Fetch products when filters or pagination change
  useEffect(() => {
    if (debouncedSearch) {
      dispatch(searchProducts(debouncedSearch))
    } else {
      dispatch(
        fetchProducts({
          offset: pagination.offset,
          limit: pagination.limit,
          categoryId: filters.categoryId || undefined,
        }),
      )
    }
  }, [dispatch, debouncedSearch, pagination.offset, pagination.limit, filters.categoryId])

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    dispatch(setPagination({ offset: 0 }))
  }

  const handleCategoryFilter = (categoryId: string) => {
    dispatch(setFilters({ categoryId: categoryId === "all" ? null : categoryId }))
    dispatch(setPagination({ offset: 0 }))
  }

  const handlePageChange = (page: number) => {
    const newOffset = (page - 1) * pagination.limit
    dispatch(setPagination({ offset: newOffset }))
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleDeleteClick = (productId: string, productName: string) => {
    setDeleteModal({ isOpen: true, productId, productName })
  }

  const handleDeleteConfirm = async () => {
    try {
      await dispatch(deleteProduct(deleteModal.productId)).unwrap()
      dispatch(addToast({ message: "Product deleted successfully", type: "success" }))
      setDeleteModal({ isOpen: false, productId: "", productName: "" })
    } catch (error) {
      dispatch(addToast({ message: "Failed to delete product", type: "error" }))
    }
  }

  const currentPage = Math.floor(pagination.offset / pagination.limit) + 1
  const totalPages = Math.max(1, Math.ceil((products.length || 10) / pagination.limit))

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Products</h1>
              <p className="mt-1 text-sm text-muted-foreground">BiTechX Product Inventory</p>
            </div>
            <Button onClick={() => router.push("/products/create")} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filters.categoryId || "all"} onValueChange={handleCategoryFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/50 p-8 text-center">
              <p className="text-lg font-medium text-foreground">No products found</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {searchQuery || filters.categoryId
                  ? "Try adjusting your search or filters"
                  : "Get started by creating your first product"}
              </p>
              {!searchQuery && !filters.categoryId && (
                <Button onClick={() => router.push("/products/create")} className="mt-4 gap-2">
                  <Plus className="h-4 w-4" />
                  Add Product
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} onDelete={handleDeleteClick} />
                ))}
              </div>

              {/* Pagination */}
              {!searchQuery && totalPages > 1 && (
                <div className="mt-8">
                  <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
                </div>
              )}
            </>
          )}
        </main>

        {/* Delete Confirmation Modal */}
        <DeleteConfirmationModal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, productId: "", productName: "" })}
          onConfirm={handleDeleteConfirm}
          productName={deleteModal.productName}
        />
      </div>
    </AuthGuard>
  )
}
