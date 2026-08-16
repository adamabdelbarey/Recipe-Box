import { useState, useRef } from 'react'
import './RecipeForm.css'

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Main']
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB — Base64 inflates size ~33%, and localStorage has limits

function RecipeForm({ initialValues, onSubmit, submitLabel }) {
  const [title, setTitle] = useState(initialValues?.title ?? '')
  const [ingredientsText, setIngredientsText] = useState(initialValues?.ingredients?.join('\n') ?? '')
  const [instructions, setInstructions] = useState(initialValues?.instructions ?? '')
  const [cookTime, setCookTime] = useState(initialValues?.cookTime ?? '')
  const [mealType, setMealType] = useState(initialValues?.mealType ?? MEAL_TYPES[0])
  const [difficulty, setDifficulty] = useState(initialValues?.difficulty ?? DIFFICULTIES[0])
  const [imageUrl, setImageUrl] = useState(initialValues?.imageUrl ?? null)
  const [errors, setErrors] = useState({})
  const fileInputRef = useRef(null)

  const handleImageChange = e => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setErrors(prev => ({ ...prev, image: 'Please choose an image file' }))
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      setErrors(prev => ({ ...prev, image: 'Image must be under 2MB' }))
      return
    }

    setErrors(prev => ({ ...prev, image: undefined }))

    const reader = new FileReader()
    reader.onload = () => setImageUrl(reader.result)
    reader.onerror = () => setErrors(prev => ({ ...prev, image: 'Could not read that file' }))
    reader.readAsDataURL(file)
  }

  const handleRemoveImage = () => {
    setImageUrl(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const validate = () => {
    const next = {}
    if (!title.trim()) next.title = 'Title is required'
    if (!ingredientsText.trim()) next.ingredients = 'Add at least one ingredient'
    if (!cookTime || Number(cookTime) <= 0) next.cookTime = 'Enter a valid cook time'
    setErrors(prev => ({ ...prev, ...next }))
    return !next.title && !next.ingredients && !next.cookTime
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return

    onSubmit({
      title: title.trim(),
      ingredients: ingredientsText.split('\n').map(i => i.trim()).filter(Boolean),
      instructions: instructions.trim(),
      cookTime: Number(cookTime),
      mealType,
      difficulty,
      imageUrl,
    })
  }

  return (
    <form className="recipe-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label>Recipe photo</label>
        <div className="image-upload">
          {imageUrl ? (
            <div className="image-preview">
              <img src={imageUrl} alt="Recipe preview" />
              <button type="button" className="image-remove-btn" onClick={handleRemoveImage}>
                <i className="bi bi-x-lg"></i> Remove
              </button>
            </div>
          ) : (
            <label className="image-dropzone">
              <i className="bi bi-cloud-arrow-up"></i>
              <span>Click to upload a photo</span>
              <small>PNG or JPG, up to 2MB</small>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>
          )}
        </div>
        {errors.image && <span className="form-error">{errors.image}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input id="title" type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Chicken Pasta" />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="cookTime">Cook time (minutes)</label>
          <input id="cookTime" type="number" min="1" value={cookTime} onChange={e => setCookTime(e.target.value)} placeholder="30" />
          {errors.cookTime && <span className="form-error">{errors.cookTime}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="mealType">Meal type</label>
          <select id="mealType" value={mealType} onChange={e => setMealType(e.target.value)}>
            {MEAL_TYPES.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="difficulty">Difficulty</label>
          <select id="difficulty" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
            {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="ingredients">Ingredients (one per line)</label>
        <textarea id="ingredients" rows={5} value={ingredientsText} onChange={e => setIngredientsText(e.target.value)} placeholder={'Chicken\nPasta\nTomato sauce'} />
        {errors.ingredients && <span className="form-error">{errors.ingredients}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="instructions">Instructions</label>
        <textarea id="instructions" rows={4} value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Cook the pasta, then prepare the chicken and combine." />
      </div>

      <button type="submit" className="form-submit">{submitLabel}</button>
    </form>
  )
}

export default RecipeForm