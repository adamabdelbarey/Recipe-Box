import { Routes, Route } from 'react-router-dom'
import './App.css'
import AppNav from './components/AppNav'
import { RecipeProvider } from './utils/RecipeContext'
import { ThemeProvider } from './utils/ThemeContext'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import AddRecipe from './pages/AddRecipe'
import EditRecipe from './pages/EditRecipe'
import Info from './pages/Info'
import NotFound from './pages/NotFound'

function App() {
  return (
    <ThemeProvider>
      <RecipeProvider>
        <div className="app-shell">
          <AppNav />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/add-recipe" element={<AddRecipe />} />
              <Route path="/edit-recipe/:id" element={<EditRecipe />} />
              <Route path="/info" element={<Info />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </RecipeProvider>
    </ThemeProvider>
  )
}

export default App