// src/pages/Favorites.jsx
import { useNavigate } from 'react-router-dom'
import { useRecipes } from '../utils/RecipeContext'
import RecipeCard from '../components/RecipeCard'
import './Home.css'

function Favorites() {
  const { recipes, favoriteIds, toggleFavorite, deleteRecipe } = useRecipes()
  const navigate = useNavigate()

  const favoriteRecipes = recipes.filter(r => favoriteIds.includes(r.id))

  const handleEdit = recipe => navigate(`/edit-recipe/${recipe.id}`)
  const handleDelete = id => {
    if (window.confirm('Delete this recipe? This can\'t be undone.')) deleteRecipe(id)
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <div>
          <h1 className="home-title">Favorites</h1>
          <p className="home-subtitle">
            {favoriteRecipes.length} recipe{favoriteRecipes.length !== 1 ? 's' : ''} saved
          </p>
        </div>
      </div>

      {favoriteRecipes.length === 0 ? (
        <div className="empty-state">
          <i className="bi bi-heart"></i>
          <p>No favorites yet — tap the heart on a recipe to save it here.</p>
        </div>
      ) : (
        <div className="recipe-grid">
          {favoriteRecipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite
              onToggleFavorite={() => toggleFavorite(recipe.id)}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites