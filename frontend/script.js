let menuItems = [
    { name: "Pizza", price: 10, image: "images/pizza.jpg", desc: "Cheesy delight with fresh toppings.", category: "Delicious Meals" },
    { name: "Burger", price: 8, image: "images/burger.jpg", desc: "Juicy burger with special sauce.", category: "Delicious Meals" },
    { name: "Pasta", price: 12, image: "images/pasta.jpg", desc: "Creamy Italian pasta.", category: "Delicious Meals" },
    { name: "Sushi", price: 10, image: "images/sushi.jpg", desc: "Fresh sushi rolls with wasabi.", category: "Delicious Meals" },
    { name: "Mojito", price: 3, image: "images/mojito.jpg", desc: "Minty refreshing drink.", category: "Refreshing Beverages" },
    { name: "Pot Biriyani", price: 15, image: "images/pot_biriyani.jpg", desc: "Aromatic and flavorful biriyani.", category: "Delicious Meals" },
    { name: "Ice Cream", price: 5, image: "images/ice_cream.jpg", desc: "Cool creamy ice cream.", category: "Sweet Treats" },
    { name: "Steak", price: 15, image: "images/steak.jpg", desc: "Tender steak cooked to perfection.", category: "Delicious Meals" },
    { name: "Sandwich", price: 6, image: "images/sandwich.jpg", desc: "Tasty sandwich with cheese.", category: "Delicious Meals" },
    { name: "Soup", price: 5, image: "images/soup.jpg", desc: "Warm homemade soup.", category: "Delicious Meals" },
    { name: "Coffee", price: 4, image: "images/coffee.jpg", desc: "Hot brewed coffee.", category: "Refreshing Beverages" },
    { name: "Tea", price: 3, image: "images/tea.jpg", desc: "Calming cup of tea.", category: "Refreshing Beverages" },
    { name: "Blue Berry Smoothie", price: 3, image: "images/blue_berry_smoothie.jpg", desc: "Fruity and refreshing smoothie.", category: "Refreshing Beverages" },
     { name: "Salad", price: 7, image: "images/salad.jpg", desc: "Fresh greens with dressing.", category: "Delicious Meals" },
    { name: "Lasagna", price: 10, image: "images/lasagna.jpg", desc: "Cheesy delight with fresh toppings.", category: "Delicious Meals" },
    { name: "Brownie", price: 4, image: "images/brownie.jpg", desc: "Rich chocolate brownie.", category: "Sweet Treats" },
    { name: "Chicken Wings", price: 14, image: "images/chicken_wings.jpg", desc: "Spicy and crispy chicken wings.", category: "Delicious Meals" },
    { name: "Cheese Cake", price: 9, image: "images/cheese_cake.jpg", desc: "Creamy and delicious cheese cake.", category: "Sweet Treats" },
    { name: "Fries", price: 4, image: "images/fries.jpg", desc: "Crispy golden fries.", category: "Delicious Meals" },
    { name: "Samosa", price: 7, image: "images/samosa.jpg", desc: "Crispy and spicy potato-filled pastry.", category: "Delicious Meals" }
];

let orders = [];
let selectedItem = null;

const menuList = document.getElementById("menuList");
const menuSelect = document.getElementById("menuSelect");
const quantityInput = document.getElementById("quantity");
const placeOrderBtn = document.getElementById("place-order");
const ordersList = document.getElementById("ordersList");
const totalDisplay = document.getElementById("total");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const clearOrdersBtn = document.getElementById("clear-orders");
const checkoutBtn = document.getElementById("checkout");

const foodModal = document.getElementById("foodModal");
const foodTitle = document.getElementById("foodTitle");
const foodImage = document.getElementById("foodImage");
const foodDescription = document.getElementById("foodDescription");
const foodPrice = document.getElementById("foodPrice");

const checkoutModal = document.getElementById("checkoutModal");
const checkoutList = document.getElementById("checkoutList");
const checkoutTotal = document.getElementById("checkoutTotal");

function loadMenu() {
    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    menuList.innerHTML = "";
    menuSelect.innerHTML = "<option value=''>Select Item</option>";

    menuItems.forEach(item => {
        if ((category === "All" || item.category === category) && item.name.toLowerCase().includes(searchText)) {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <div class="category-badge">${item.category}</div>
                <img src="${item.image}" alt="${item.name}" class="menu-img">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
            `;
            card.addEventListener("click", () => openModal(item));
            menuList.appendChild(card);

            const option = document.createElement("option");
            option.value = item.name;
            option.dataset.price = item.price;
            option.textContent = `${item.name} - $${item.price.toFixed(2)}`;
            menuSelect.appendChild(option);
        }
    });
}

function openModal(item) {
    selectedItem = item;
    foodTitle.innerText = item.name;
    foodImage.src = item.image;
    foodDescription.innerText = item.desc;
    foodPrice.innerText = "Price: $" + item.price.toFixed(2);
    foodModal.style.display = "flex";
}

function closeModal() { foodModal.style.display = "none"; }

function addToOrderFromModal() { 
    if (!selectedItem) return; 
    menuSelect.value = selectedItem.name; 
    placeOrder(); 
    closeModal(); 
}

function placeOrder() {
    const itemName = menuSelect.value;
    const quantity = parseInt(quantityInput.value);
    if (!itemName || quantity < 1) return;
    const existingOrder = orders.find(o => o.name === itemName);
    if (existingOrder) existingOrder.quantity += quantity;
    else { 
        const item = menuItems.find(i => i.name === itemName); 
        orders.push({ name: itemName, price: item.price, quantity }); 
    }
    quantityInput.value = 1;
    updateOrders();
}

function updateOrders() {
    ordersList.innerHTML = "";
    let total = 0;
    orders.forEach(order => {
        total += order.price * order.quantity;
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<span>${order.name} x ${order.quantity} = $${(order.price * order.quantity).toFixed(2)}</span>
            <div class="orders-buttons">
                <button onclick="changeQuantity('${order.name}', -1)">-</button>
                <button onclick="changeQuantity('${order.name}', 1)">+</button>
                <button onclick="deleteOrder('${order.name}')">Delete</button>
            </div>`;
        ordersList.appendChild(card);
    });
    totalDisplay.innerText = `Total: $${total.toFixed(2)}`;
}

function deleteOrder(itemName) { 
    orders = orders.filter(o => o.name !== itemName); 
    updateOrders(); 
}

function changeQuantity(itemName, delta) { 
    const order = orders.find(o => o.name === itemName); 
    if (!order) return; 
    order.quantity += delta; 
    if (order.quantity < 1) deleteOrder(itemName); 
    else updateOrders(); 
}

searchInput.addEventListener("input", loadMenu);
categoryFilter.addEventListener("change", loadMenu);
clearOrdersBtn.addEventListener("click", () => { orders = []; updateOrders(); });

checkoutBtn.addEventListener("click", () => {
    checkoutList.innerHTML = "";
    let total = 0;
    orders.forEach(o => { 
        total += o.price * o.quantity; 
        checkoutList.innerHTML += `<p>${o.name} x ${o.quantity} = $${(o.price*o.quantity).toFixed(2)}</p>`; 
    });
    checkoutTotal.innerText = `Total: $${total.toFixed(2)}`;
    checkoutModal.style.display = "flex";
});

function closeCheckout() { checkoutModal.style.display = "none"; }

function confirmOrder() { 
    alert("Thank you! Your order has been placed."); 
    orders = []; 
    updateOrders(); 
    closeCheckout(); 
}

window.onclick = (e) => { 
    if (e.target === foodModal) closeModal(); 
    if (e.target === checkoutModal) closeCheckout(); 
};

placeOrderBtn.addEventListener("click", placeOrder);
loadMenu();

