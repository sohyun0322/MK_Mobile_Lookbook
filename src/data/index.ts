import productsJson from './products.json'
import collectionsJson from './collections.json'
import type { Product, Collection } from '../types'
export const products = productsJson as Product[]
export const collections = collectionsJson as Collection[]
export const getProduct = (id: string) => products.find(p => p.id === id)
export const getCollection = (id: string) => collections.find(c => c.id === id)
export const stockStatus = (count: number) => count === 0 ? { label: '품절', className: 'sold' } : count <= 3 ? { label: '품절 임박', className: 'low' } : { label: '구매 가능', className: 'available' }
