import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRecipes } from '../utils/RecipeContext'
import RecipeCard from '../components/RecipeCard'
import RecipeListRow from '../components/RecipeListRow'
import './Home.css'

const CATEGORY_OPTIONS = ['All Categories', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Main']
const DIFFICULTY_OPTIONS = ['All Difficulties', 'Easy', 'Medium', 'Hard']
const SORT_OPTIONS = ['Newest', 'Oldest', 'Name (A–Z)', 'Cook time']

function Home() {
  const { recipes, favoriteIds, toggleFavorite, deleteRecipe } = useRecipes()
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [difficulty, setDifficulty] = useState('All Difficulties')
  const [sortBy, setSortBy] = useState('Newest')
  const [view, setView] = useState('card') // 'card' | 'list'

  const filteredRecipes = useMemo(() => {
    let result = [...recipes]

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(r => r.title.toLowerCase().includes(q))
    }
    if (category !== 'All Categories') result = result.filter(r => r.mealType === category)
    if (difficulty !== 'All Difficulties') result = result.filter(r => r.difficulty === difficulty)

    switch (sortBy) {
      case 'Oldest': result.sort((a, b) => a.id - b.id); break
      case 'Name (A–Z)': result.sort((a, b) => a.title.localeCompare(b.title)); break
      case 'Cook time': result.sort((a, b) => a.cookTime - b.cookTime); break
      default: result.sort((a, b) => b.id - a.id)
    }
    return result
  }, [recipes, search, category, difficulty, sortBy])

  const handleEdit = recipe => navigate(`/edit-recipe/${recipe.id}`)
  const handleDelete = id => {
    if (window.confirm('Delete this recipe? This can\'t be undone.')) {
      deleteRecipe(id)
    }
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <div>
          <h1 className="home-title">Home</h1>
          <p className="home-subtitle">
            {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <button className="add-recipe-cta" onClick={() => navigate('/add-recipe')}>
          <i className="bi bi-plus-lg"></i>
          Add New Recipe
        </button>
      </div>

      <div className="home-search">
        <i className="bi bi-search"></i>
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="home-toolbar">
        <select className="toolbar-select" value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <select className="toolbar-select" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
          {DIFFICULTY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <select className="toolbar-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          {SORT_OPTIONS.map(opt => <option key={opt} value={opt}>Sort by: {opt}</option>)}
        </select>

        <div className="view-toggle">
          <button
            className={view === 'card' ? 'active' : ''}
            onClick={() => setView('card')}
            aria-label="Card view"
            aria-pressed={view === 'card'}
          >
            <i className="bi bi-grid-3x3-gap-fill"></i>
          </button>
          <button
            className={view === 'list' ? 'active' : ''}
            onClick={() => setView('list')}
            aria-label="List view"
            aria-pressed={view === 'list'}
          >
            <i className="bi bi-list-ul"></i>
          </button>
        </div>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="empty-state">
          <i className="bi bi-journal-x"></i>
          <p>No recipes match your search.</p>
        </div>
      ) : view === 'card' ? (
        <div className="recipe-grid">
          {filteredRecipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={favoriteIds.includes(recipe.id)}
              onToggleFavorite={() => toggleFavorite(recipe.id)}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="recipe-list-view">
          {filteredRecipes.map(recipe => (
            <RecipeListRow
              key={recipe.id}
              recipe={recipe}
              isFavorite={favoriteIds.includes(recipe.id)}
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

export default Home