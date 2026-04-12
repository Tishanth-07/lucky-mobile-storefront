'use client'
import { notFound } from 'next/navigation'
import { products } from '@/data/products'
import ProductDetail from '@/components/product/ProductDetail'

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === parseInt(params.id))

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}