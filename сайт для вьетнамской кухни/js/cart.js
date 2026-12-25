const CART_KEY = "suly-cart";
const ORDER_KEY = "suly-last-order";

const dishOptions = {
  "mi-tom": [
    { id: "chicken", name: "с курицей", price: 380 },
    { id: "beef", name: "с говядиной", price: 400 },
    { id: "shrimp", name: "с креветками", price: 430 },
  ],
  "pho-xao": [
    { id: "veg", name: "вегетарианец", price: 350 },
    { id: "chicken", name: "с курицей", price: 400 },
    { id: "beef", name: "с говядиной", price: 420 },
    { id: "seafood", name: "с морепродуктами", price: 450 },
  ],
  "mien-xao": [
    { id: "veg", name: "вегетарианец", price: 350 },
    { id: "chicken", name: "с курицей", price: 400 },
    { id: "beef", name: "с говядиной", price: 420 },
    { id: "seafood", name: "с морепродуктами", price: 450 },
  ],
  "mi-tom-xao": [
    { id: "veg", name: "вегетарианец", price: 350 },
    { id: "chicken", name: "с курицей", price: 400 },
    { id: "beef", name: "с говядиной", price: 420 },
    { id: "seafood", name: "с морепродуктами", price: 450 },
  ],
  "udon-xao": [
    { id: "chicken", name: "с курицей", price: 400 },
    { id: "beef", name: "с говядиной", price: 420 },
  ],
};

function parsePrice(price) {
  const match = String(price || "").match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

function formatPrice(value) {
  return `${value} ₽`;
}

function getDishOptions(dish) {
  return dishOptions[dish.id] || [];
}

function canAddDish(dish) {
  return getDishOptions(dish).length > 0 || parsePrice(dish.price) > 0;
}

function readCart() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function writeCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartCount();
}

function cartCount(items = readCart()) {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal(items = readCart()) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function addToCart(entry) {
  const items = readCart();
  const existing = items.find((item) => item.key === entry.key);
  if (existing) existing.qty += 1;
  else items.push({ ...entry, qty: 1 });
  writeCart(items);
}

function setCartQty(key, qty) {
  const items = readCart()
    .map((item) => (item.key === key ? { ...item, qty } : item))
    .filter((item) => item.qty > 0);
  writeCart(items);
}

function clearCart() {
  writeCart([]);
}

function saveOrder(order) {
  localStorage.setItem(ORDER_KEY, JSON.stringify(order));
}

function readOrder() {
  try {
    return JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
  } catch (error) {
    return null;
  }
}

function updateCartCount() {
  const count = cartCount();
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = String(count);
  });
}
