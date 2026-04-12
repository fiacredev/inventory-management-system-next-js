"use server"

import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { redirect } from "next/navigation"
import { getEffectiveUserId } from "@/lib/getEffectiveUserId"

const ProductSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.coerce.number().nonnegative("Price must be non-negative"),
  quanity: z.coerce.number().int().min(0, "quantity must be non-negative"),
  sku: z.string().optional(),
  lowStockAt: z.coerce.number().int().min(0).optional(),
})

/**
 DELETE PRODUCT (secure + validated)
 */
export async function deleteProduct(formData: FormData) {
  const userId = await getEffectiveUserId()

  const id = String(formData.get("id") || "")

  if (!id) {
    throw new Error("Product ID is required")
  }

  await prisma.product.deleteMany({
    where: {
      id,
      userId, // 🔐 ensures user can only delete their own product
    },
  })
}

/**
 * CREATE PRODUCT (secure + validated)
 */
export async function createProduct(formData: FormData) {
  const userId = await getEffectiveUserId()

  const parsed = ProductSchema.safeParse({
    name: formData.get("name"),
    price: formData.get("price"),
    quanity: formData.get("quanity"),
    sku: formData.get("sku") || undefined,
    lowStockAt: formData.get("lowStockAt") || undefined,
  })

  if (!parsed.success) {
    console.error("Validation failed:", parsed.error.format())
    throw new Error("Validation failed")
  }

  await prisma.product.create({
    data: {
      ...parsed.data,
      userId, // ownership enforced here as well the previous above
    },
  })

  redirect("/inventory")
}