// src/components/RecipeList.jsx
import RecipeCard from './RecipeCard'

function RecipeList({ recipes = [], onEdit, onDelete, onStartCooking }) {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-5" style={{ color: '#8a8172' }}>
        <i className="bi bi-journal-x fs-1 d-block mb-2"></i>
        <p className="mb-0">No recipes found. Add your first recipe to get started.</p>
      </div>
    )
  }

  return (
    <div
      className="d-flex flex-wrap"
      style={{ gap: '1.25rem' }}
    >
      {recipes.map(recipe => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onEdit={onEdit}
          onDelete={onDelete}
          onStartCooking={onStartCooking}
        />
      ))}
    </div>
  )
}

export default RecipeList