// ==================== RECIPE DATA ====================
const recipeData = [
    // Breakfast
    {
        name: "Fluffy Pancakes",
        category: "Breakfast",
        ingredients: ["flour", "milk", "eggs", "sugar", "baking powder", "butter", "vanilla extract"],
        instructions: "Mix dry ingredients. Whisk wet ingredients. Combine gently. Cook pancakes on medium heat until golden. Serve with syrup.",
        image: "https://www.inspiredtaste.net/wp-content/uploads/2025/07/Pancake-Recipe-1.jpg"
    },
    {
        name: "Halwa Puri",
        category: "Breakfast",
        ingredients: ["semolina", "sugar", "ghee", "wheat flour", "yeast", "water"],
        instructions: "Prepare halwa by roasting semolina in ghee, add sugar and water. Prepare puris by kneading flour with yeast. Fry puris until golden. Serve together.",
        image: "https://images.deliveryhero.io/image/fd-pk/LH/qhdg-listing.jpg"
    },
    {
        name: "Scrambled Eggs",
        category: "Breakfast",
        ingredients: ["eggs", "milk", "butter", "salt", "pepper", "cheese"],
        instructions: "Whisk eggs with milk, salt, and pepper. Cook gently in butter, stir until fluffy. Add cheese at the end. Serve immediately.",
        image: "https://images.unsplash.com/photo-1620991635761-cfa918e07273?w=400"
    },

    // Lunch
    {
        name: "Grilled Chicken Salad",
        category: "Lunch",
        ingredients: ["chicken breast", "lettuce", "tomatoes", "cucumber", "olive oil", "lemon", "salt"],
        instructions: "Season chicken. Grill and slice. Toss with fresh vegetables. Drizzle olive oil and lemon. Serve fresh.",
        image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400"
    },
    {
        name: "Biryani",
        category: "Lunch",
        ingredients: ["basmati rice", "chicken", "yogurt", "onions", "garlic", "ginger", "spices"],
        instructions: "Marinate chicken in yogurt and spices. Fry onions. Layer rice and chicken. Cook on low heat until fragrant. Serve hot.",
        image: "https://recipe52.com/wp-content/uploads/2018/07/Pakistani-Biryani-blog-1-of-1-edited-1.jpg"
    },
    {
        name: "Spaghetti Carbonara",
        category: "Lunch",
        ingredients: ["spaghetti", "eggs", "bacon", "parmesan cheese", "black pepper", "salt"],
        instructions: "Cook spaghetti. Fry bacon. Mix eggs and parmesan. Toss pasta with egg mixture and bacon. Serve immediately.",
        image: "https://images.unsplash.com/photo-1751151497799-8b4057a2638e?w=400"
    },

    // Dinner
    {
        name: "Chicken Stir Fry",
        category: "Dinner",
        ingredients: ["chicken breast", "broccoli", "carrots", "soy sauce", "garlic", "ginger", "rice"],
        instructions: "Cut chicken. Cook rice. Stir-fry chicken and vegetables with garlic, ginger, and soy sauce. Serve hot.",
        image: "https://images.unsplash.com/photo-1761314025701-34795be5f737?w=400"
    },
    {
        name: "Chicken Karahi",
        category: "Dinner",
        ingredients: ["chicken", "tomatoes", "green chilies", "ginger", "garlic", "spices", "oil"],
        instructions: "Heat oil, add ginger and garlic. Fry chicken until golden. Add tomatoes, spices, and chilies. Cook until gravy thickens. Serve hot.",
        image: "https://ticklethosetastebuds.com/wp-content/uploads/2018/11/IMG_2415-3-2B-25281-2529.jpg"
    },
    {
        name: "Vegetable Curry",
        category: "Dinner",
        ingredients: ["potatoes", "carrots", "peas", "coconut milk", "curry powder", "onion", "garlic"],
        instructions: "Sauté onions and garlic. Add vegetables, curry powder, and coconut milk. Simmer until tender. Serve with rice.",
        image: "https://recipe52.com/wp-content/uploads/2018/03/Mix-Sabzi-Pakistani-3.jpg"
    },

    // Dessert
    {
        name: "Chocolate Cake",
        category: "Dessert",
        ingredients: ["flour", "sugar", "cocoa powder", "eggs", "butter", "vanilla extract", "chocolate chips"],
        instructions: "Mix dry ingredients. Beat wet ingredients. Combine. Bake at 350°F for 30–35 minutes. Cool and serve.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM2jWA0VaTu_McECyx9xloy_Socgev8HoIag&s"
    },
    {
        name: "Gulab Jamun",
        category: "Dessert",
        ingredients: ["milk powder", "flour", "ghee", "sugar", "cardamom", "rose water"],
        instructions: "Make dough from milk powder and flour. Shape balls. Fry in ghee. Soak in sugar syrup with cardamom and rose water. Serve warm.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTrkSTYkhjRV2wggrSj3W1q_RdzdJIA8aT2w&s"
    },
    {
        name: "Vanilla Ice Cream",
        category: "Dessert",
        ingredients: ["heavy cream", "milk", "sugar", "vanilla extract", "egg yolks"],
        instructions: "Heat milk and cream. Whisk egg yolks and sugar. Combine, cook until thickened. Chill, churn, and freeze.",
        image: "https://images.unsplash.com/photo-1707553851664-5985b32734c0?w=400"
    }
];

// ==================== GLOBAL VARIABLES ====================
let currentView = 'home';
let filteredRecipes = [...recipeData];
let favorites = [];
let selectedCategories = [];
const categories = [...new Set(recipeData.map(recipe => recipe.category))];

// ==================== DOM ELEMENTS ====================
const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view');
const searchInput = document.querySelector('#searchInput');
const searchBtn = document.querySelector('#searchBtn');
const showAllBtn = document.querySelector('#showAllBtn');
const browseAllBtn = document.querySelector('#browseAllBtn');
const categoryFiltersContainer = document.querySelector('#categoryFilters');
const recipeGrid = document.querySelector('#recipeGrid');
const favoritesGrid = document.querySelector('#favoritesGrid');
const resultsCount = document.querySelector('#resultsCount');
const favoritesCount = document.querySelector('#favoritesCount');
const favoritesTotal = document.querySelector('#favoritesTotal');

// ==================== CATEGORY COLORS & INGREDIENTS ====================
const categoryColors = {
    "Breakfast": "#FFB347",
    "Lunch": "#6FCF97",
    "Dinner": "#56CCF2",
    "Dessert": "#FF6F61"
};
const ingredientColors = ["#FFE5D3", "#FFF3B0", "#CDEAC0", "#D0E6A5", "#F9F1C8"];

// ==================== INITIALIZATION ====================
function init() {
    loadFavoritesFromStorage();
    createCategoryFilters();
    displayRecipes(recipeData);
    setupEventListeners();
}

// ==================== FAVORITES ====================
function loadFavoritesFromStorage() {
    const saved = localStorage.getItem('recipeFavorites');
    if (saved) {
        favorites = JSON.parse(saved);
        updateFavoritesDisplay();
    }
}
function saveFavoritesToStorage() {
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    navButtons.forEach(button => button.addEventListener('click', () => switchView(button.getAttribute('data-view'))));
    searchBtn.addEventListener('click', handleSearch);
    showAllBtn.addEventListener('click', showAllRecipes);
    browseAllBtn.addEventListener('click', () => { switchView('recipes'); showAllRecipes(); });
    searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSearch(); });
}

// ==================== VIEW SWITCHING ====================
function switchView(viewName) {
    currentView = viewName;
    navButtons.forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-view') === viewName));
    views.forEach(view => view.classList.remove('active'));
    document.querySelector(`#${viewName}View`).classList.add('active');
}

// ==================== CATEGORY FILTERS ====================
function createCategoryFilters() {
    categoryFiltersContainer.innerHTML = '';
    categories.forEach(category => {
        const label = document.createElement('label');
        label.className = 'checkbox-label';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = category;
        checkbox.addEventListener('change', handleCategoryToggle);

        const span = document.createElement('span');
        span.textContent = category;

        label.appendChild(checkbox);
        label.appendChild(span);
        categoryFiltersContainer.appendChild(label);
    });
}
function handleCategoryToggle(e) {
    const category = e.target.value;
    if (e.target.checked) selectedCategories.push(category);
    else selectedCategories = selectedCategories.filter(c => c !== category);
}

// ==================== SEARCH ====================
function handleSearch() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm === '' && selectedCategories.length === 0) {
        alert('Please enter an ingredient or select a category.');
        return;
    }
    filteredRecipes = recipeData.filter(recipe => {
        const matchesSearch = searchTerm === '' || recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase())) || recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(recipe.category);
        return matchesSearch && matchesCategory;
    });
    displayRecipes(filteredRecipes);
}
function showAllRecipes() {
    searchInput.value = '';
    selectedCategories = [];
    categoryFiltersContainer.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    filteredRecipes = [...recipeData];
    displayRecipes(filteredRecipes);
}

// ==================== DISPLAY RECIPES ====================
function displayRecipes(recipes) {
    recipeGrid.innerHTML = '';
    resultsCount.textContent = recipes.length;
    if (recipes.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.innerHTML = `<div class="no-results-icon">😕</div><h3>No Recipes Found</h3><p>Try different ingredients or categories.</p>`;
        recipeGrid.appendChild(noResults);
        return;
    }
    recipes.forEach(recipe => recipeGrid.appendChild(createRecipeCard(recipe, false)));
}

// ==================== CREATE RECIPE CARD ====================
function createRecipeCard(recipe, isFavorite) {
    const card = document.createElement('div');
    card.className = 'recipe-card';

    const imageContainer = document.createElement('div');
    imageContainer.className = 'recipe-image';

    const img = document.createElement('img');
    img.src = recipe.image;
    img.alt = recipe.name;

    const categoryBadge = document.createElement('div');
    categoryBadge.className = 'category-badge';
    categoryBadge.textContent = recipe.category;
    categoryBadge.style.backgroundColor = categoryColors[recipe.category] || "#FF6F3C";

    imageContainer.appendChild(img);
    imageContainer.appendChild(categoryBadge);

    const content = document.createElement('div');
    content.className = 'recipe-content';

    const name = document.createElement('h3');
    name.textContent = recipe.name;

    const ingredientsSection = document.createElement('div');
    ingredientsSection.className = 'ingredients-section';
    const ingredientsTitle = document.createElement('h4');
    ingredientsTitle.textContent = 'Ingredients:';
    const ingredientsTags = document.createElement('div');
    ingredientsTags.className = 'ingredients-tags';
    recipe.ingredients.forEach((ingredient, idx) => {
        const tag = document.createElement('span');
        tag.className = 'ingredient-tag';
        tag.textContent = ingredient;
        tag.style.backgroundColor = ingredientColors[idx % ingredientColors.length];
        ingredientsTags.appendChild(tag);
    });
    ingredientsSection.appendChild(ingredientsTitle);
    ingredientsSection.appendChild(ingredientsTags);

    const instructionsSection = document.createElement('div');
    instructionsSection.className = 'instructions-section';
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'toggle-instructions';
    toggleBtn.innerHTML = '<span class="arrow">▶</span> Show Instructions';
    const instructionsContent = document.createElement('div');
    instructionsContent.className = 'instructions-content';
    const instructionsText = document.createElement('p');
    instructionsText.textContent = recipe.instructions;
    instructionsContent.appendChild(instructionsText);
    toggleBtn.addEventListener('click', () => {
        const expanded = instructionsContent.classList.toggle('expanded');
        toggleBtn.innerHTML = `<span class="arrow">${expanded ? '▼' : '▶'}</span> ${expanded ? 'Hide' : 'Show'} Instructions`;
    });
    instructionsSection.appendChild(toggleBtn);
    instructionsSection.appendChild(instructionsContent);

    const actionBtn = document.createElement('button');
    if (!isFavorite) {
        actionBtn.className = 'btn-favorite';
        actionBtn.innerHTML = '❤️ Add to Favorites';
        actionBtn.addEventListener('click', () => addToFavorites(recipe));
    } else {
        actionBtn.className = 'btn-remove';
        actionBtn.innerHTML = '🗑️ Remove';
        actionBtn.addEventListener('click', () => removeFromFavorites(recipe.name));
    }

    content.appendChild(name);
    content.appendChild(ingredientsSection);
    content.appendChild(instructionsSection);
    content.appendChild(actionBtn);

    card.appendChild(imageContainer);
    card.appendChild(content);

    // Hover shadow
    card.addEventListener('mouseenter', () => card.style.boxShadow = '0 12px 25px rgba(0,0,0,0.15)');
    card.addEventListener('mouseleave', () => card.style.boxShadow = '0 6px 15px rgba(0,0,0,0.05)');

    return card;
}

// ==================== FAVORITES ====================
function addToFavorites(recipe) {
    if (favorites.some(f => f.name === recipe.name)) {
        alert(`"${recipe.name}" is already in favorites!`);
        return;
    }
    favorites.push(recipe);
    saveFavoritesToStorage();
    updateFavoritesDisplay();
}
function removeFromFavorites(name) {
    favorites = favorites.filter(f => f.name !== name);
    saveFavoritesToStorage();
    updateFavoritesDisplay();
}
function updateFavoritesDisplay() {
    favoritesTotal.textContent = favorites.length;
    favoritesCount.style.display = favorites.length > 0 ? 'flex' : 'none';
    favoritesGrid.innerHTML = '';
    if (favorites.length === 0) {
        const noFav = document.createElement('div');
        noFav.className = 'no-results';
        noFav.innerHTML = `<div class="no-results-icon">💔</div><h3>No Favorites Yet</h3><p>Add recipes to favorites to see them here!</p>`;
        favoritesGrid.appendChild(noFav);
        return;
    }
    favorites.forEach(recipe => favoritesGrid.appendChild(createRecipeCard(recipe, true)));
}

// ==================== START APP ====================
document.addEventListener('DOMContentLoaded', init);