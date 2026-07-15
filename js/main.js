
// Elements
let mealImage = document.getElementById("mealImage");
let mealTitle = document.getElementById("mealTitle");
let mealDescription = document.getElementById("mealDescription");
let category = document.getElementById("category");
let difficulty = document.getElementById("difficulty");
let prepTime = document.getElementById("prepTime");
let cookTime = document.getElementById("cookTime");
let servings = document.getElementById("servings");
let mealRate = document.getElementById("mealRate");
let mealReviews = document.getElementById("mealReviews");
let content = document.getElementById("content");
let randomBtn = document.getElementById("randomBtn");
let ingredientsTab = document.getElementById("ingredientsTab");
let instructionsTab = document.getElementById("instructionsTab");
let nutritionTab = document.getElementById("nutritionTab");
let tipsTab = document.getElementById("tipsTab");


// Meals
let meals = [

{
title:"Teriyaki Chicken Bowl",

category:"Asian",

difficulty:"Easy",

description:"Sweet and savory chicken over rice with vegetables.",

image:"./images/Teriyaki-Chicken-Bowls-SpendWithPennies-6.jpg",

rating:4.7,

reviews:367,

prepTime:"15 min",

cookTime:"20 min",

servings:"2 People",

ingredients:[
"400g chicken thighs, sliced",
"1/2 cup teriyaki sauce",
"2 cups cooked rice",
"1 broccoli head, florets",
"1 carrot, julienned",
"Sesame seeds",
"Green onions, sliced",
"1 tablespoon sesame oil"
],

instructions:[
"Heat sesame oil in a pan.",
"Cook chicken until browned.",
"Add teriyaki sauce.",
"Steam broccoli and carrots.",
"Serve over rice."
],

nutrition:{
calories:"540 kcal",
protein:"42g",
carbs:"58g",
fat:"14g",
fiber:"4g",
sodium:"1240mg"
},

tips:[
"Use chicken thighs.",
"Homemade sauce tastes better.",
"Add edamame.",
"Cook rice before starting."
]

},

{
title:"Classic Beef Burger",

category:"American",

difficulty:"Easy",

description:"Juicy grilled burger with cheddar cheese.",

image:"./images/burger.webp",

rating:4.8,

reviews:295,

prepTime:"20 min",

cookTime:"15 min",

servings:"2 People",

ingredients:[
"Burger buns",
"Beef patties",
"Cheddar cheese",
"Tomato",
"Lettuce",
"Onion",
"Pickles",
"Burger sauce"
],

instructions:[
"Season beef.",
"Grill patties.",
"Toast buns.",
"Assemble burger.",
"Serve hot."
],

nutrition:{
calories:"650 kcal",
protein:"38g",
carbs:"45g",
fat:"30g",
fiber:"5g",
sodium:"980mg"
},

tips:[
"Toast buns.",
"Don't press burger.",
"Add cheese last minute.",
"Serve with fries."
]

},

{
title:"Creamy Pasta",

category:"Italian",

difficulty:"Medium",

description:"Creamy mushroom pasta with parmesan.",

image:"./images/creamy pasta.webp",

rating:4.6,

reviews:214,

prepTime:"15 min",

cookTime:"20 min",

servings:"3 People",

ingredients:[
"Pasta",
"Cream",
"Parmesan",
"Mushrooms",
"Butter",
"Garlic"
],

instructions:[
"Boil pasta.",
"Cook mushrooms.",
"Add cream.",
"Mix together.",
"Serve."
],

nutrition:{
calories:"590 kcal",
protein:"18g",
carbs:"67g",
fat:"24g",
fiber:"3g",
sodium:"620mg"
},

tips:[
"Fresh parmesan is best.",
"Don't overcook pasta."
]

},

{
title:"Chicken Caesar Salad",

category:"Salad",

difficulty:"Easy",

description:"Healthy grilled chicken salad.",

image:"./images/chicken caesar salad.webp",

rating:4.5,

reviews:181,

prepTime:"10 min",

cookTime:"12 min",

servings:"2 People",

ingredients:[
"Chicken",
"Lettuce",
"Parmesan",
"Croutons",
"Caesar dressing"
],

instructions:[
"Grill chicken.",
"Wash lettuce.",
"Mix ingredients.",
"Add dressing.",
"Serve."
],

nutrition:{
calories:"430 kcal",
protein:"35g",
carbs:"18g",
fat:"16g",
fiber:"4g",
sodium:"540mg"
},

tips:[
"Serve cold.",
"Fresh lettuce tastes better."
]

},

{
title:"Pepperoni Pizza",

category:"Italian",

difficulty:"Medium",

description:"Classic homemade pizza.",

image:"./images/pepperoni pizza.webp",

rating:4.9,

reviews:520,

prepTime:"25 min",

cookTime:"20 min",

servings:"4 People",

ingredients:[
"Pizza dough",
"Tomato sauce",
"Mozzarella",
"Pepperoni",
"Oregano"
],
instructions:[
"Prepare dough.",
"Add sauce.",
"Add toppings.",
"Bake.",
"Serve."
],

nutrition:{
calories:"720 kcal",
protein:"28g",
carbs:"78g",
fat:"34g",
fiber:"4g",
sodium:"1120mg"
},

tips:[
"Preheat oven.",
"Use fresh mozzarella."
]

}
];



let currentMeal = 0;


// Show Meal
function showMeal(index){

    let meal = meals[index];

    mealImage.src = meal.image;
    mealTitle.innerHTML = meal.title;
    mealDescription.innerHTML = meal.description;
    category.innerHTML = meal.category;
    difficulty.innerHTML = meal.difficulty;
    prepTime.innerHTML = meal.prepTime;
    cookTime.innerHTML = meal.cookTime;
    servings.innerHTML = meal.servings;
    mealRate.innerHTML = meal.rating;
    mealReviews.innerHTML = meal.reviews;

}

// Show Ingredients
function showIngredients(index){

    let meal = meals[index];

    let data = "<ul class='ingredients-list'>";

    for(let i = 0; i < meal.ingredients.length; i++){

        data += 
        `<li>
                <span>${i + 1}</span>
                ${meal.ingredients[i]}
            </li>`;
            
    }

    data += "</ul>";

    content.innerHTML = data;

}


// Show Instructions
function showInstructions(index){

    let meal = meals[index];

    let data = "<ul class='instructions-list'>";

    for(let i = 0; i < meal.instructions.length; i++){

        data += 
           `<li>
                <span>${i + 1}</span>
                ${meal.instructions[i]}
            </li>`
        ;

    }

    data +="</ul>";

    content.innerHTML = data;

}

// Show Nutrition
function showNutrition(index){

    let meal = meals[index];

    content.innerHTML = 

    `<div class="nutrition-box">

        <div class="nutrition-item">
            <h5>Calories</h5>
            <p>${meal.nutrition.calories}</p>
        </div>

        <div class="nutrition-item">
            <h5>Protein</h5>
            <p>${meal.nutrition.protein}</p>
        </div>

        <div class="nutrition-item">
            <h5>Carbs</h5>
            <p>${meal.nutrition.carbs}</p>
        </div>

        <div class="nutrition-item">
            <h5>Fat</h5>
            <p>${meal.nutrition.fat}</p>
        </div>

        <div class="nutrition-item">
            <h5>Fiber</h5>
            <p>${meal.nutrition.fiber}</p>
        </div>

        <div class="nutrition-item">
            <h5>Sodium</h5>
            <p>${meal.nutrition.sodium}</p>
        </div>

    </div>`

    ;

}

// Show Tips
function showTips(index){

    let meal = meals[index];

    let data = "<ul class='tips-list'>";

    for(let i = 0; i < meal.tips.length; i++){

        data += 
           `<li>
                ${meal.tips[i]}
            </li>`
        ;

    }

    data += "</ul>";

    content.innerHTML = data;

}


// First Time
showMeal(currentMeal);
showIngredients(currentMeal);


// Remove Active Class
function removeActive(){

    ingredientsTab.classList.remove("active");
    instructionsTab.classList.remove("active");
    nutritionTab.classList.remove("active");
    tipsTab.classList.remove("active");

}

// Tabs
ingredientsTab.onclick = function(){

    removeActive();

    ingredientsTab.classList.add("active");

    showIngredients(currentMeal);

}

instructionsTab.onclick = function(){

    removeActive();

    instructionsTab.classList.add("active");

    showInstructions(currentMeal);

}

nutritionTab.onclick = function(){

    removeActive();

    nutritionTab.classList.add("active");

    showNutrition(currentMeal);

}

tipsTab.onclick = function(){

    removeActive();

    tipsTab.classList.add("active");

    showTips(currentMeal);

}


// Random Button
randomBtn.onclick = function(){

    currentMeal = Math.floor(Math.random() * meals.length);

    showMeal(currentMeal);

    removeActive();

    ingredientsTab.classList.add("active");

    showIngredients(currentMeal);

}