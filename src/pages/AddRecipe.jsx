// src/pages/AddRecipe.jsx
import { useNavigate } from 'react-router-dom'
import { useRecipes } from '../utils/RecipeContext'
import RecipeForm from '../components/RecipeForm'
import './FormPage.css'

function AddRecipe() {
  const { addRecipe } = useRecipes()
  const navigate = useNavigate()

  const handleSubmit = data => {
    addRecipe(data)
    navigate('/')
  }

  return (
    <div className="form-page">
      <h1>Add Recipe</h1>
      <p className="form-page-subtitle">Fill in the details for your new recipe.</p>
      <RecipeForm onSubmit={handleSubmit} submitLabel="Add Recipe" />
    </div>
  )
}

export default AddRecipe