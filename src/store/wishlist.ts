import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { WishItem } from '../types'
export const wishKey = (item: WishItem) => JSON.stringify([item.productId,item.color,item.size])
interface WishlistState { items: WishItem[]; add: (item: WishItem) => void; remove: (item: WishItem) => void }
export const useWishlist = create<WishlistState>()(persist((set) => ({
  items: [],
  add: item => set(state => state.items.some(x => wishKey(x) === wishKey(item)) ? state : {items: [item,...state.items]}),
  remove: item => set(state => ({items: state.items.filter(x => wishKey(x) !== wishKey(item))}))
}), { name: 'matin-lookbook-wishlist-v1', partialize: state => ({items:state.items}) }))
