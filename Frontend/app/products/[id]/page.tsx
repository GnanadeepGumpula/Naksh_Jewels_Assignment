import { notFound } from 'next/navigation'
import { productDetails } from '@/data/products'
import ProductDetailClient from './product-detail-client'

export function generateStaticParams() {
  return productDetails.map((product) => ({ id: product.id }))
}

export const dynamicParams = false

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = productDetails.find((item) => item.id === id)

  if (!product) {
    notFound()
  }

  return <ProductDetailClient product={product} allProducts={productDetails} />
}
