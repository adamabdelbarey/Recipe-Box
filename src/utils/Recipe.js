// src/utils/Recipe.js
class Recipe {
  constructor(id, title, ingredients, instructions, cookTime, mealType, difficulty) {
    this.id = id;
    this.title = title;
    this.ingredients = ingredients;
    this.instructions = instructions;
    this.cookTime = cookTime;
    this.mealType = mealType;
    this.difficulty = difficulty;
  }
}

export default Recipe