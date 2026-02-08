/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

interface FavoriteItem {
  id: string
  name: string
  price: number
  image: string
  category?: string
}

interface FavoritesContextType {
  favorites: FavoriteItem[]
  addFavorite: (item: FavoriteItem) => void
  removeFavorite: (id: string) => void
  toggleFavorite: (item: FavoriteItem) => void
  clearFavorites: () => void
  isFavorite: (id: string) => boolean
  favoritesCount: number
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
    const saved = localStorage.getItem('jewelry-favorites')
    if (saved) {
      try {
        setFavorites(JSON.parse(saved))
      } catch (error) {
        console.error('Failed to load favorites from localStorage', error)
      }
    }
  }, [])

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('jewelry-favorites', JSON.stringify(favorites))
    }
  }, [favorites, isHydrated])

  const addFavorite = (item: FavoriteItem) => {
    setFavorites((prev) => {
      if (prev.some((entry) => entry.id === item.id)) {
        return prev
      }
      return [...prev, item]
    })
  }

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id))
  }

  const toggleFavorite = (item: FavoriteItem) => {
    setFavorites((prev) => {
      if (prev.some((entry) => entry.id === item.id)) {
        return prev.filter((entry) => entry.id !== item.id)
      }
      return [...prev, item]
    })
  }

  const clearFavorites = () => {
    setFavorites([])
  }

  const isFavorite = useMemo(
    () => (id: string) => favorites.some((item) => item.id === id),
    [favorites]
  )

  const favoritesCount = favorites.length

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        clearFavorites,
        isFavorite,
        favoritesCount,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}
