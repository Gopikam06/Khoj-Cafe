

const menuItems = {
  starters: [
    ["French Fries Regular", 90],
    ["French Fries Large", 140],
    ["Cheese French Fries", 180],
    ["Peri Peri Fries Regular", 100],
    ["Peri Peri Fries Large", 170],
    ["Chicken Popcorn", 100],
    ["Chicken Nuggets", 120],
    ["Smashed Chicken Sausage", 160],
    ["Crab Lollipop", 200],
    ["Onion Rings", 150],
    ["Lobster Fries", 200]
  ],

  "loaded-fries": [
    ["Chicken Loaded Fries", 230],
    ["Peri Peri Loaded Fries", 270],
    ["Koch Crinkles", 320]
  ],

  "club-sandwich": [
    ["Veg Club Sandwich", 100],
    ["Chicken Club Sandwich", 160],
    ["Nuggets Club Sandwich", 170],
    ["Singer Club Sandwich", 180]
  ],

  burger: [
    ["Single Burger", 170],
    ["Peri Peri Chicken Burger", 180],
    ["Cold Special Zinger Burger", 200],
    ["Jack the Ripper", 230]
  ],

  momos: [
    ["Steamed Momos", 190],
    ["Fried Momos", 170],
    ["Ghost Momos", 230]
  ],

  pizza: [
    ["Pizza Paradise", 400],
    ["BBQ Pizza", 300]
  ],

  "eve-salad": [
    ["Eve Salad", 180],
    ["Chicken Curry Leaves", 160],
    ["Coleslaw", 120],
    ["Green Salad", 100]
  ],

  pasta: [
    ["Alfredo Italian Pasta", 250],
    ["Arrabbiata", 240],
    ["Mac Bliss", 300]
  ],

  shawarma: [
    ["Normal Shawarma", 100],
    ["Normal Cheese Shawarma", 120],
    ["Full Meat Shawarma", 120],
    ["Full Meat Cheese Shawarma", 140],
    ["Cod Spicy with Cheese", 130],
    ["Full Meat Spicy", 130],
    ["Full Meat Spicy with Cheese", 150],
    ["Kubus Roll Shawarma", 100],
    ["Romanian Plate", 150],
    ["Romali Plate with Cheese", 170]
  ]
};

const menuCards = document.getElementById("menu-cards");
const categoryButtons = document.querySelectorAll("[data-category]");

function showMenu(category) {
  menuCards.innerHTML = "";

  menuItems[category].forEach(function(item) {
    const card = document.createElement("div");
    card.className = "menu-card";

    card.innerHTML = `
      <h3>${item[0]}</h3>
      <p>₹${item[1]}</p>
    `;

    menuCards.appendChild(card);
  });
}

categoryButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const category = button.dataset.category;

    showMenu(category);

    categoryButtons.forEach(function(btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");
  });
});

// Show starters when the page first opens
showMenu("starters");
console.log("Khoj menu JavaScript is working!");