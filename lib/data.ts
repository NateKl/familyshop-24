import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function getProducts() {
  return await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' }
  })
}

export async function getProductBySlug(slug: string) {
  return await prisma.product.findFirst({
    where: { 
      asin: slug,
      isActive: true 
    }
  })
}

export async function getProductSlugs() {
  const products = await prisma.product.findMany({
    select: { asin: true }
  })
  return products.map(p => p.asin).filter(Boolean)
}

export async function getProductVariants(parentAsin: string | null) {
  if (!parentAsin) return []
  
  return await prisma.product.findMany({
    where: {
      OR: [
        { asin: parentAsin },
        { parentAsin: parentAsin }
      ],
      isActive: true
    },
    orderBy: { price: 'asc' }
  })
}
