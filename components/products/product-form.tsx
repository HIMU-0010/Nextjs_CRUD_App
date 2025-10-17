"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { createProduct, updateProduct } from "@/store/slices/productsSlice"
import { fetchCategories } from "@/store/slices/categoriesSlice"
import { addToast } from "@/store/slices/uiSlice"
import { validateProductForm } from "@/lib/validators"
import type { Product, ProductFormData } from "@/lib/types"
import { X, Plus, Loader2 } from "lucide-react"

interface ProductFormProps {
  mode: "create" | "edit"
  initialData?: Product
}

export function ProductForm({ mode, initialData }: ProductFormProps) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { items: categories, loading: categoriesLoading } = useAppSelector((state) => state.categories)

  const [formData, setFormData] = useState<ProductFormData>({
    name: initialData?.name || "",
    description: initialData?.description || "",
    images: initialData?.images || [],
    price: initialData?.price ? initialData.price / 100 : 0,
    categoryId: initialData?.category?.id || initialData?.categoryId || "",
  })

  const [imageInput, setImageInput] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    dispatch(fetchCategories({ offset: 0, limit: 100 }))
  }, [dispatch])

  const handleChange = (field: keyof ProductFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleAddImage = () => {
    if (imageInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, imageInput.trim()],
      }))
      setImageInput("")
      if (errors.images) {
        setErrors((prev) => {
          const newErrors = { ...prev }
          delete newErrors.images
          return newErrors
        })
      }
    }
  }

  const handleRemoveImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    const validation = validateProductForm({
      ...formData,
      price: formData.price * 100, // Convert to cents for validation
    })

    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setIsSubmitting(true)

    try {
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        images: formData.images,
        price: Math.round(formData.price * 100), // Convert to cents
        categoryId: formData.categoryId,
      }

      if (mode === "create") {
        await dispatch(createProduct(productData)).unwrap()
        dispatch(addToast({ message: "Product created successfully", type: "success" }))
      } else if (initialData) {
        await dispatch(updateProduct({ id: initialData.id, data: productData })).unwrap()
        dispatch(addToast({ message: "Product updated successfully", type: "success" }))
      }

      router.push("/products")
    } catch (error) {
      dispatch(
        addToast({
          message: error instanceof Error ? error.message : `Failed to ${mode} product`,
          type: "error",
        }),
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>{mode === "create" ? "Create New Product" : "Edit Product"}</CardTitle>
          <CardDescription>
            {mode === "create" ? "Add a new product to your inventory" : "Update product information"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Product Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Enter product name"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">
              Description <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="description"
              placeholder="Enter product description"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={4}
              className={errors.description ? "border-destructive" : ""}
            />
            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
          </div>

          {/* Price */}
          <div className="space-y-2">
            <Label htmlFor="price">
              Price (USD) <span className="text-destructive">*</span>
            </Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={formData.price || ""}
              onChange={(e) => handleChange("price", Number.parseFloat(e.target.value) || 0)}
              className={errors.price ? "border-destructive" : ""}
            />
            {errors.price && <p className="text-sm text-destructive">{errors.price}</p>}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">
              Category <span className="text-destructive">*</span>
            </Label>
            <Select value={formData.categoryId} onValueChange={(value) => handleChange("categoryId", value)}>
              <SelectTrigger className={errors.categoryId ? "border-destructive" : ""}>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categoriesLoading ? (
                  <SelectItem value="loading" disabled>
                    Loading categories...
                  </SelectItem>
                ) : categories.length === 0 ? (
                  <SelectItem value="empty" disabled>
                    No categories available
                  </SelectItem>
                ) : (
                  categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
            {errors.categoryId && <p className="text-sm text-destructive">{errors.categoryId}</p>}
          </div>

          {/* Images */}
          <div className="space-y-2">
            <Label htmlFor="images">
              Image URLs <span className="text-destructive">*</span>
            </Label>
            <div className="flex gap-2">
              <Input
                id="images"
                placeholder="https://example.com/image.jpg"
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    handleAddImage()
                  }
                }}
                className={errors.images ? "border-destructive" : ""}
              />
              <Button type="button" onClick={handleAddImage} variant="outline" className="shrink-0 bg-transparent">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {errors.images && <p className="text-sm text-destructive">{errors.images}</p>}

            {/* Image List */}
            {formData.images.length > 0 && (
              <div className="mt-3 space-y-2">
                {formData.images.map((url, index) => (
                  <div key={index} className="flex items-center gap-2 rounded-md border border-border bg-muted p-2">
                    <span className="flex-1 truncate text-sm">{url}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveImage(index)}
                      className="h-8 w-8 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={isSubmitting} className="flex-1">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {mode === "create" ? "Creating..." : "Updating..."}
                </>
              ) : (
                <>{mode === "create" ? "Create Product" : "Update Product"}</>
              )}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()} disabled={isSubmitting}>
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
