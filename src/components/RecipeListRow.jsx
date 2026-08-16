import './RecipeListRow.css'

const DIFFICULTY_STYLES = {
  Easy: { bg: '#e3f5e8', text: '#2f9e4f' },
  Medium: { bg: '#fdf0da', text: '#c8871a' },
  Hard: { bg: '#fbe3e6', text: '#d64459' },
}

function RecipeListRow({ recipe, isFavorite, onToggleFavorite, onEdit, onDelete }) {
  const { title, ingredients, cookTime, mealType, difficulty } = recipe
  const style = DIFFICULTY_STYLES[difficulty] ?? DIFFICULTY_STYLES.Easy

  return (
    <div className="recipe-row">
      <div className="recipe-row-thumb">
        <i className="bi bi-egg-fried"></i>
      </div>

      <div className="recipe-row-info">
        <h5>{title}</h5>
        <div className="recipe-row-meta">
          <span><i className="bi bi-clock me-1"></i>{cookTime} min</span>
          <span><i className="bi bi-basket me-1"></i>{ingredients.length} ingredients</span>
          <span>{mealType}</span>
        </div>
      </div>

      <span className="badge" style={{ backgroundColor: style.bg, color: style.text }}>
        {difficulty}
      </span>

      <div className="recipe-row-actions">
        <button className="row-icon-btn" onClick={onToggleFavorite} aria-label="Toggle favorite">
          <i className={`bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'}`} style={{ color: isFavorite ? '#6b3654' : '#8a8172' }}></i>
        </button>
        <button className="row-icon-btn" onClick={() => onEdit?.(recipe)} aria-label="Edit recipe">
          <i className="bi bi-pencil"></i>
        </button>
        <button className="row-icon-btn danger" onClick={() => onDelete?.(recipe.id)} aria-label="Delete recipe">
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </div>
  )
}

export default RecipeListRow