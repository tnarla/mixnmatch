export type Category = 'top' | 'bottom' | 'shoes'

export interface WardrobeItem {
  id: string
  name: string
  emoji: string
  color: string
}

export const CATEGORY_LABELS: Record<Category, string> = {
  top: 'Top',
  bottom: 'Bottom',
  shoes: 'Shoes',
}

export const WARDROBE: Record<Category, WardrobeItem[]> = {
  top: [
    { id: 'tee-coral', name: 'Coral Tee', emoji: '👕', color: '#ff7f6b' },
    { id: 'hoodie-indigo', name: 'Indigo Hoodie', emoji: '🧥', color: '#5b6cff' },
    { id: 'blouse-mint', name: 'Mint Blouse', emoji: '👚', color: '#4ec1a6' },
    { id: 'tank-amber', name: 'Amber Tank', emoji: '🎽', color: '#f3a712' },
  ],
  bottom: [
    { id: 'jeans-denim', name: 'Denim Jeans', emoji: '👖', color: '#3b5b8c' },
    { id: 'skirt-rose', name: 'Rose Skirt', emoji: '🩳', color: '#e2719c' },
    { id: 'shorts-olive', name: 'Olive Shorts', emoji: '🩳', color: '#7a8b3f' },
    { id: 'slacks-charcoal', name: 'Charcoal Slacks', emoji: '👖', color: '#444b54' },
  ],
  shoes: [
    { id: 'sneakers-white', name: 'White Sneakers', emoji: '👟', color: '#e8e8e8' },
    { id: 'boots-tan', name: 'Tan Boots', emoji: '🥾', color: '#b07b4c' },
    { id: 'heels-red', name: 'Red Heels', emoji: '👠', color: '#d6334a' },
    { id: 'sandals-teal', name: 'Teal Sandals', emoji: '🩴', color: '#2f9c95' },
  ],
}

export const CATEGORIES: Category[] = ['top', 'bottom', 'shoes']

export type Outfit = Record<Category, number>

export function randomOutfit(): Outfit {
  return {
    top: Math.floor(Math.random() * WARDROBE.top.length),
    bottom: Math.floor(Math.random() * WARDROBE.bottom.length),
    shoes: Math.floor(Math.random() * WARDROBE.shoes.length),
  }
}

export function describeOutfit(outfit: Outfit): string {
  return CATEGORIES.map((c) => WARDROBE[c][outfit[c]].name).join(' + ')
}
