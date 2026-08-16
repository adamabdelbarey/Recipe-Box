// src/pages/EditRecipe.jsx
import { useParams, useNavigate } from 'react-router-dom'
import { useRecipes } from '../utils/RecipeContext'
import RecipeForm from '../components/RecipeForm'
import './FormPage.css'

function EditRecipe() {
  const { id } = useParams()
  const { getRecipeById, updateRecipe } = useRecipes()
  const navigate = useNavigate()
  const recipe = getRecipeById(id)

  if (!recipe) {
    return (
      <div className="form-page">
        <h1>Recipe not found</h1>
        <button className="form-submit" onClick={() => navigate('/')}>Back to Home</button>
      </div>
    )
  }

  const handleSubmit = data => {
    updateRecipe(recipe.id, data)
    navigate('/')
  }

  return (
    <div className="form-page">
      <h1>Edit Recipe</h1>
      <p className="form-page-subtitle">Update the details for "{recipe.title}".</p>
      <RecipeForm initialValues={recipe} onSubmit={handleSubmit} submitLabel="Save Changes" />
    </div>
  )
}

export default EditRecipe