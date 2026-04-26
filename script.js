let fruits = [
  {
    name: "Apple",
    price: 100,
    img: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg"
  },
  {
    name: "Banana",
    price: 50,
    img: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg"
  },
  {
    name: "Mango",
    price: 120,
    img: "https://upload.wikimedia.org/wikipedia/commons/9/90/Hapus_Mango.jpg"
  },
  {
    name: "Orange",
    price: 80,
    img: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg"
  }
];

let cart = [];

function displayProducts(data) {
  let productDiv = document.getElementById("products");
  productDiv.innerHTML = "";

  data.forEach((fruit, index) => {
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${fruit.img}">
      <h3>${fruit.name}</h3>
      <p>₹${fruit.price}</p>
      <button onclick="addToCart(${index})">Add</button>
    `;

    productDiv.appendChild(card);
  });
}

function addToCart(index) {
  let item = fruits[index];
  let found = cart.find(f => f.name === item.name);

  if (found) {
    found.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCart();
}

function increaseQty(index) {
  cart[index].qty++;
  updateCart();
}

function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  let cartList = document.getElementById("cart");
  cartList.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    let li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price} 
      <button onclick="decreaseQty(${index})">-</button>
      <span class="qty">${item.qty}</span>
      <button onclick="increaseQty(${index})">+</button>
      <button onclick="removeItem(${index})">❌</button>
    `;

    cartList.appendChild(li);
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

function searchFruit() {
  let value = document.getElementById("search").value.toLowerCase();

  let filtered = fruits.filter(f =>
    f.name.toLowerCase().includes(value)
  );

  displayProducts(filtered);
}

// Initial load
displayProducts(fruits);