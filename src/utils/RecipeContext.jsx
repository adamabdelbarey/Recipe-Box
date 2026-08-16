// src/utils/RecipeContext.jsx
import { createContext, useContext, useState, useEffect } from 'react'
import Recipe from './Recipe'

const RecipeContext = createContext(null)
const STORAGE_KEY = 'recipeBox_recipes'
const FAVORITES_KEY = 'recipeBox_favorites'

function reviveRecipes(rawArray) {
  return rawArray.map(r => {
    const recipe = new Recipe(r.id, r.title, r.ingredients, r.instructions, r.cookTime, r.mealType, r.difficulty)
    recipe.imageUrl = r.imageUrl ?? null
    return recipe
  })
}

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState([])
  const [favoriteIds, setFavoriteIds] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const storedRecipes = localStorage.getItem(STORAGE_KEY)
        const storedFavorites = localStorage.getItem(FAVORITES_KEY)

        setRecipes(storedRecipes ? reviveRecipes(JSON.parse(storedRecipes)) : [])
        setFavoriteIds(storedFavorites ? JSON.parse(storedFavorites) : [])
      } catch (err) {
        console.error('Failed to load saved recipes', err)
        setRecipes([])
        setFavoriteIds([])
      }
      setIsLoading(false)
    }, 600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isLoading) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes))
  }, [recipes, isLoading])

  useEffect(() => {
    if (isLoading) return
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds))
  }, [favoriteIds, isLoading])

  const addRecipe = recipeData => {
    setRecipes(prev => {
      const nextId = prev.length ? Math.max(...prev.map(r => r.id)) + 1 : 1
      const newRecipe = new Recipe(
        nextId, recipeData.title, recipeData.ingredients, recipeData.instructions,
        recipeData.cookTime, recipeData.mealType, recipeData.difficulty
      )
      newRecipe.imageUrl = recipeData.imageUrl ?? null
      return [...prev, newRecipe]
    })
  }

  const updateRecipe = (id, recipeData) => {
    setRecipes(prev =>
      prev.map(r => {
        if (r.id !== id) return r
        const updated = new Recipe(id, recipeData.title, recipeData.ingredients, recipeData.instructions,
          recipeData.cookTime, recipeData.mealType, recipeData.difficulty)
        updated.imageUrl = recipeData.imageUrl ?? null
        return updated
      })
    )
  }

  const deleteRecipe = id => {
    setRecipes(prev => prev.filter(r => r.id !== id))
    setFavoriteIds(prev => prev.filter(fid => fid !== id))
  }

  const toggleFavorite = id => {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    )
  }

  const getRecipeById = id => recipes.find(r => r.id === Number(id))

  return (
    <RecipeContext.Provider
      value={{ recipes, favoriteIds, isLoading, addRecipe, updateRecipe, deleteRecipe, toggleFavorite, getRecipeById }}
    >
      {children}
    </RecipeContext.Provider>
  )
}

export function useRecipes() {
  const ctx = useContext(RecipeContext)
  if (!ctx) throw new Error('useRecipes must be used within a RecipeProvider')
  return ctx
}