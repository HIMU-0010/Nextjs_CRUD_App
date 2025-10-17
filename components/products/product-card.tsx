"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/types"
import { Edit, Trash2 } from "lucide-react"
import { formatDistanceToNow } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  onDelete: (id: string, name: string) => void
}

export function ProductCard({ product, onDelete }: ProductCardProps) {
  const imageUrl = product.images?.[0] || "/placeholder.svg?height=200&width=300"

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/products/details/${product.slug || product.id}`}>
          <div className="relative aspect-video w-full overflow-hidden bg-muted">
            <Image
              src={imageUrl || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/placeholder.svg?height=200&width=300"
              }}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4">
        <Link href={`/products/details/${product.slug || product.id}`}>
          <h3 className="mb-2 line-clamp-1 text-lg font-semibold text-foreground hover:text-primary">{product.name}</h3>
        </Link>
        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-primary">${(product.price / 100).toFixed(2)}</p>
          {product.category && (
            <Badge variant="secondary" className="text-xs">
              {product.category.name}
            </Badge>
          )}
        </div>
        {product.createdAt && (
          <p className="mt-2 text-xs text-muted-foreground">{formatDistanceToNow(product.createdAt)}</p>
        )}
      </CardContent>
      <CardFooter className="flex gap-2 border-t border-border bg-muted/50 p-3">
        <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
          <Link href={`/products/edit/${product.slug}`}>
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Link>
        </Button>
        <Button variant="destructive" size="sm" onClick={() => onDelete(product.id, product.name)} className="flex-1">
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  )
}
