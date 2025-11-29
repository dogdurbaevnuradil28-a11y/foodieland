// array [] -- object {}

const categories = [
    {
        image: "../images/breakfast.png",
        name: "Breakfast"
    },

    {
        image: "../images/vegan.png",
        name: "Vegan"
    },

    {
        image: "../images/meat.png",
        name: "Meat"
    },

    {
        image: "../images/dessert.png",
        name: "Dessert"
    },

    {
        image: "../images/lunch.png",
        name: "Lunch"
    },

    {
        image: "../images/chocolate.png",
        name: "Chocolate"
    },

    
]

// DOM categories
const categoriesBottom = document.querySelector(".categories-bottom");
categoriesBottom.innerHTML = "";
for (const category of categories) {
    categoriesBottom.innerHTML += `
        <div class="category-card">
            <img src="${category.image}" alt="">
            <p>${category.name}</p>
        </div>
    `;
}

// Recipes array
const recipes = [
    {
        image: "../images/burger.png",
        name: "Big and Juicy Wagyu Beef Cheeseburger",
        time: "30 Minutes",
    },
    {
        image: "../images/fish.png",
        name: "Fresh Lime Roasted Salmon with Ginger Sauce",
        time: "30 Minutes",
    },
    {
        image: "../images/cake.png",
        name: "Strawberry Oatmeal Pancake with Honey Syrup ",
        time: "30 Minutes",
    },
    {
        image: "../images/frash.png",
        name: "Fresh and Healthy Mixed Mayonnaise Salad",
        time: "30 Minutes",
    },
    {
        image: "../images/chicken.png",
        name: "Chicken Meatballs with Cream Cheese",
        time: "30 Minutes",
    },
    {
        image: "../images/forget.png",
        name: "",
    },
    {
        image: "../images/orange.png",
        name: "The Best Easy One Pot Chicken and Rice",
        time: "30 Minutes",
    },
    {
        image: "../images/best.png",
        name: "The Creamiest Creamy Chicken and Bacon Pasta",
        time: "30 Minutes",
    },
    {
        image: "../images/creamy.png",
        name: "Название рецепта 9",
        time: "32 Minutes",
    }
];

// Recipes cards - используем массив рецептов
const recipesCards = document.querySelector(".recipes-cards");
recipesCards.innerHTML = "";
for (const recipe of recipes) {
    recipesCards.innerHTML += `
        <div class="r-card">
            <div class="card-top">
                <img src="${recipe.image}" alt="">
            </div>
            <div class="card-bottom">
                <h3>${recipe.name}</h3>
                <span><img src="" alt="">${recipe.time}</span>
                <span><img src="" alt=""></span>
            </div>
        </div>
    `;
}

