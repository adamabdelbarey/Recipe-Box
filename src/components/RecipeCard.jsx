// src/components/RecipeCard.jsx
import { useState } from 'react'
import CookingModal from './CookingModal'
import './RecipeCard.css'

const DIFFICULTY_STYLES = {
  Easy: { bg: 'var(--color-easy-bg)', text: 'var(--color-easy-text)' },
  Medium: { bg: 'var(--color-medium-bg)', text: 'var(--color-medium-text)' },
  Hard: { bg: 'var(--color-hard-bg)', text: 'var(--color-hard-text)' },
}

function RecipeCard({ recipe, onEdit, onDelete, isFavorite, onToggleFavorite }) {
  const [showCookingModal, setShowCookingModal] = useState(false)
  const { title, ingredients, cookTime, difficulty, mealType, imageUrl } = recipe
  const style = DIFFICULTY_STYLES[difficulty] ?? DIFFICULTY_STYLES.Easy
  return (
    <>
      <div className="recipe-card">
        <div className="recipe-card-image">
          {imageUrl ? (
            <img src={imageUrl} alt={title} />
          ) : (
            <div className="recipe-card-placeholder">
              <div className="placeholder-icon">
                <i className="bi bi-egg-fried"></i>
              </div>
              <span>No photo yet</span>
            </div>
          )}

          <span className="category-chip">{mealType}</span>

          <button
            className="fav-btn"
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <i
              className={`bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'}`}
              style={{ color: isFavorite ? 'var(--color-accent)' : 'var(--color-text-faint)' }}
            ></i>
          </button>
        </div>

        <div className="recipe-card-body">
          <div className="recipe-card-title-row">
            <h5>{title}</h5>
            <span className="badge" style={{ backgroundColor: style.bg, color: style.text }}>
              {difficulty}
            </span>
          </div>

          <div className="recipe-card-meta">
            <span><i className="bi bi-clock me-1"></i>{cookTime} min</span>
            <span><i className="bi bi-basket me-1"></i>{ingredients.length} ingredients</span>
          </div>

          <div className="recipe-card-actions">
            <button className="edit-btn" onClick={() => onEdit?.(recipe)}>
              <i className="bi bi-pencil"></i> Edit
            </button>
            <button className="delete-btn" onClick={() => onDelete?.(recipe.id)}>
              <i className="bi bi-trash"></i> Delete
            </button>
          </div>

          <button className="start-cooking-btn" onClick={() => setShowCookingModal(true)}>
            <i className="bi bi-fire me-1"></i>
            Start Cooking
          </button>
        </div>
      </div>

      {showCookingModal && (
        <CookingModal recipe={recipe} onClose={() => setShowCookingModal(false)} />
      )}
    </>
  )
}

export default RecipeCard