export interface ColorOption { name: string; hex: string; images: string[]; stock: Record<string, number> }
export interface Product { id: string; name: string; code: string; description: string; price: number; originPrice: number; colors: ColorOption[]; sizes: string[]; details: string; delivery: string; sizeGuide: string }
export interface Hotspot { productId: string; label: string; x: number; y: number; direction: 'left' | 'right'; line: number }
export interface Look { image: string; label: string; hotspots: Hotspot[] }
export interface Collection { id: string; title: string; cover: string; looks: Look[] }
export interface WishItem { productId: string; color: string; size: string }
