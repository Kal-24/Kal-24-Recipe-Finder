# 🍕Forkify Project

A modern JavaScript application for searching and bookmarking recipes from the [Forkify API](https://forkify-api.herokuapp.com/), built as part of Jonas Schmedtmann's JavaScript course on Udemy. This project features both React components and vanilla JavaScript MVC architecture.

## 📽Project Overview

Forkify is a single-page application (SPA) that allows users to search for recipes, view details of selected recipes, and save their favorite recipes for later. The project combines modern React components with a traditional MVC architecture, providing a robust and scalable recipe management system.

## ✨Features

- **🔍Search Recipes**: Find recipes by keyword from the Forkify API.
- **📖Recipe Details**: View ingredients, servings, and instructions.
- **❤️Bookmark Recipes**: Save favorite recipes for quick access.
- **🍽️Adjust Servings**: Dynamically update ingredient quantities based on the number of servings.
- **➕Add Custom Recipes**: Users can add their own recipes to the app.
- **✏️Edit Recipes**: Update existing recipes with new information (planned feature).
- **💾Persistent Bookmarks**: Bookmarks are saved in local storage, so they persist even after refreshing the page.
- **⚛️React Components**: Modern React components for enhanced user interface.
- **🏗️MVC Architecture**: Traditional Model-View-Controller pattern for vanilla JavaScript parts.

## 👩🏾‍💻Technologies Used

- **Frontend**: React 18+ with Hooks and Context API
- **Styling**: SCSS with modern CSS features
- **Architecture**: MVC (Model-View-Controller) pattern
- **State Management**: React Context API and useReducer
- **API**: [Forkify API](https://forkify-api.herokuapp.com/)
- **Build Tools**: Parcel bundler
- **JavaScript**: ES6+ features including async/await, modules, and destructuring

## 📐Setup

To run the project locally:

1. Clone this repository:
   ```bash
   git clone https://github.com/Abrham-Asrat/Food-Recipe.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:1234`

   **Alternative**: Open the `index.html` file directly in your preferred browser.

## 🎬How to Use

1. **Search Recipes**: Enter a keyword (e.g., "pizza" or "pasta") in the search bar.
2. **View Recipe Details**: Browse the results and click on a recipe to view more details.
3. **Adjust Servings**: Use the +/- buttons to modify serving sizes and see ingredient quantities update automatically.
4. **Bookmark Recipes**: Click the bookmark icon to save favorite recipes for quick access.
5. **Add Custom Recipes**: Click the "Add recipe" button to create and upload your own recipes.
6. **Manage Bookmarks**: Access your saved recipes from the bookmarks sidebar.
7. **Edit Recipes**: (Coming Soon) Update existing recipes with new information.

## 📂Project Structure

```
RecipeFood/
├── src/
│   ├── components/          # React components
│   │   ├── AddRecipe.js     # Recipe creation form
│   │   ├── Recipe.js        # Recipe display component
│   │   ├── Bookmarks.js     # Bookmarks management
│   │   └── ...
│   ├── context/
│   │   └── RecipeContext.js # React Context for state management
│   ├── js/                  # Vanilla JavaScript MVC
│   │   ├── model.js         # Data layer
│   │   ├── controller.js    # Business logic
│   │   ├── views/           # View layer
│   │   └── helper.js        # Utility functions
│   ├── scss/                # SCSS styling files
│   └── img/                 # Images and icons
├── dist/                    # Built files
├── index.html              # Main HTML file
└── package.json            # Dependencies and scripts
```

## 🚀Future Enhancements

- **✏️Recipe Editing**: Full CRUD operations for user-created recipes
- **📱Mobile Optimization**: Enhanced responsive design for mobile devices
- **🔍Advanced Search**: Filter by cooking time, difficulty, dietary restrictions
- **📊Nutritional Information**: Display calories and nutritional data
- **👥User Authentication**: Personal recipe collections and sharing
- **📱PWA Support**: Offline functionality and app-like experience
- **🌐Internationalization**: Multi-language support

## 🤝Acknowledgments

This project was developed as part of the "[The Complete JavaScript Course 2023: From Zero to Expert!](https://www.udemy.com/course/the-complete-javascript-course/)" by **Jonas Schmedtmann** on Udemy. His in-depth explanations and guidance were invaluable in understanding advanced JavaScript concepts and building this project.

## 👨‍💻Author

Created by Abrham Asrat with guidance from **Jonas Schmedtmann**.

## 📜License

Forkify Recipes is open-source and licensed under the MIT License. Feel free to fork, modify, and make it your own!
