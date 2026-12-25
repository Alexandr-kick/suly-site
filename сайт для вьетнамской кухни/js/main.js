const dishes = [
  {
    id: "bun-nem",
    name: "Бун нэм",
    category: "noodles",
    categoryLabel: "Лапша",
    price: "420 ₽",
    weight: "400 г",
    image: "assets/dishes/bun-nem.jpg",
    composition:
      "Рисовая лапша бун, жареные роллы нэм га, ростки бобов, морковь, огурцы, зелень, арахис, жареный лук. Подаётся с рыбным соусом.",
  },
  {
    id: "bun-nem-tom",
    name: "Бун нэм том",
    category: "noodles",
    categoryLabel: "Лапша",
    price: "450 ₽",
    weight: "",
    image: "assets/dishes/bun-nem-tom.jpg",
    composition:
      "Рисовая лапша бун, жареные роллы нэм том, ростки бобов, морковь, свежий огурец, зелень, арахис, жареный лук. Подаётся с рыбным соусом.",
  },
  {
    id: "bun-bo",
    name: "Бун бо нам бо",
    category: "noodles",
    categoryLabel: "Лапша",
    price: "430 ₽",
    weight: "380 г",
    image: "assets/dishes/bun-bo.jpg",
    composition:
      "Рисовая лапша бун, сочная говядина, ростки бобов, морковь, огурцы, зелень, арахис, жареный лук. Подаётся с рыбным соусом.",
  },
  {
    id: "bun-tom",
    name: "Бун том",
    category: "noodles",
    categoryLabel: "Лапша",
    price: "450 ₽",
    weight: "380 г",
    image: "assets/dishes/bun-tom.jpg",
    composition:
      "Рисовая лапша бун, обжаренные креветки со специями, ростки бобов, морковь, огурцы, кинза, арахис, жареный лук. Подаётся с рыбным соусом.",
  },
  {
    id: "pho-bo",
    name: "Фо бо",
    category: "soups",
    categoryLabel: "Супы",
    price: "400 ₽",
    weight: "700 мл",
    image: "assets/dishes/pho-bo.jpg",
    composition:
      "Говяжий бульон, рисовая лапша, говядина, зелень кинзы и зелёного лука, ростки бобов, фиолетовый лук, имбирь, чёрный молотый перец.",
  },
  {
    id: "pho-ga",
    name: "Фо га",
    category: "soups",
    categoryLabel: "Супы",
    price: "390 ₽",
    weight: "700 мл",
    image: "assets/dishes/pho-ga.jpg",
    composition:
      "Говяжий бульон, рисовая лапша, курица, зелень кинзы и зелёного лука, ростки бобов, фиолетовый лук, имбирь, чёрный молотый перец.",
  },
  {
    id: "pho-vit",
    name: "Фо вит",
    category: "soups",
    categoryLabel: "Супы",
    price: "450 ₽",
    weight: "700 мл",
    image: "assets/dishes/pho-vit.jpg",
    composition:
      "Говяжий бульон, рисовая лапша, утка, зелень кинзы и зелёного лука, ростки бобов, фиолетовый лук, имбирь, чёрный молотый перец.",
  },
  {
    id: "pho-thai-lan",
    name: "Фо тай лан",
    category: "soups",
    categoryLabel: "Супы",
    price: "450 ₽",
    weight: "700 мл",
    image: "assets/dishes/pho-thai-lan.jpg",
    composition:
      "Говяжий бульон, рисовая лапша, обжаренная говядина, зелень кинзы и зелёного лука, ростки бобов, фиолетовый лук, имбирь, болгарский перец, чёрный молотый перец.",
  },
  {
    id: "pho-sot-vang",
    name: "Фо шот ванг",
    category: "soups",
    categoryLabel: "Супы",
    price: "450 ₽",
    weight: "700 мл",
    image: "assets/dishes/pho-sot-vang.jpg",
    composition:
      "Говяжий бульон, рисовая лапша, тушёная в красном вине говядина, зелень кинзы и зелёного лука, ростки бобов, фиолетовый лук, чёрный молотый перец.",
  },
  {
    id: "udon-sot-vang",
    name: "Удон шот ванг",
    category: "soups",
    categoryLabel: "Супы",
    price: "450 ₽",
    weight: "600 мл",
    image: "assets/dishes/udon-sot-vang.jpg",
    composition:
      "Говяжий суп, пшеничная лапша, говядина, морковь, картофель, лук фиолетовый, зелень кинзы и зелёного лука, чёрный молотый перец.",
  },
  {
    id: "com-sot-vang",
    name: "Ком шот ванг",
    category: "soups",
    categoryLabel: "Супы",
    price: "430 ₽",
    weight: "600 мл",
    image: "assets/dishes/com-sot-vang.jpg",
    composition:
      "Рис, говяжий бульон, говядина, морковь, картофель, фиолетовый лук, зелень кинзы и зелёного лука, чёрный молотый перец.",
  },
  {
    id: "mi-tom",
    name: "Суп ми том",
    category: "soups",
    categoryLabel: "Супы",
    price: "от 380 ₽",
    weight: "700 мл",
    image: "assets/dishes/mi-tom.jpg",
    composition:
      "Говяжий бульон, пшеничная лапша, фиолетовый лук, зелень кинзы и зелёного лука. Наполнение на выбор: с курицей — 380 ₽, с говядиной — 400 ₽, с креветками — 430 ₽.",
  },
  {
    id: "tom-yam",
    name: "Том ям",
    category: "soups",
    categoryLabel: "Супы",
    price: "450 ₽",
    weight: "600 мл",
    image: "assets/dishes/tom-yam.jpg",
    composition:
      "Куриный бульон с кокосовым молоком, креветки, кальмары, томаты черри, шампиньоны, ананас, кинза. Подаётся с паровым рисом.",
  },
  {
    id: "bun-hai-san",
    name: "Бун хай шан",
    category: "soups",
    categoryLabel: "Супы",
    price: "450 ₽",
    weight: "650 мл",
    image: "assets/dishes/bun-hai-san.jpg",
    composition:
      "Куриный бульон с кокосовым молоком, рисовая лапша бун, креветки, кальмары, томаты черри, шампиньоны, ананас, кинза.",
  },
  {
    id: "ramen-tom",
    name: "Рамен том",
    category: "soups",
    categoryLabel: "Супы",
    price: "500 ₽",
    weight: "650 мл",
    image: "assets/dishes/ramen-tom.jpg",
    composition:
      "Куриный бульон с кокосовым молоком, пшеничная лапша, креветки, томаты черри, шампиньоны, ананас, яйцо, ростки бобов, зелень кинзы и зелёного лука.",
  },
  {
    id: "nem-ga",
    name: "Нэм га",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "300 ₽",
    weight: "3 шт",
    image: "assets/dishes/nem-ga.jpg",
    composition:
      "Жареные роллы в рисовой бумаге. Начинка: курица, стеклянная лапша, яйцо, морковь, древесные грибы, лук. Подаётся с рыбным соусом.",
  },
  {
    id: "nem-tom",
    name: "Нэм том",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "350 ₽",
    weight: "3 шт",
    image: "assets/dishes/nem-tom.jpg",
    composition:
      "Жареные роллы в рисовой бумаге. Начинка: креветки, курица, стеклянная лапша, яйцо, морковь, древесные грибы, лук. Подаётся с рыбным соусом.",
  },
  {
    id: "nuggets",
    name: "Наггетсы",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "280 ₽",
    weight: "220 г",
    image: "assets/dishes/nuggets.jpg",
    composition: "Куриные наггетсы в хрустящей панировке.",
  },
  {
    id: "fries",
    name: "Картошка фри",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "",
    weight: "",
    image: "assets/dishes/fries.jpg",
    composition: "Картофель фри.",
  },
  {
    id: "shrimp-chips",
    name: "Креветочные чипсы",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "120 ₽",
    weight: "12 шт",
    image: "assets/dishes/shrimp-chips.jpg",
    composition: "Хрустящие креветочные чипсы, 12 штук.",
  },
  {
    id: "kids-combo",
    name: "Детское комбо",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "380 ₽",
    weight: "",
    image: "assets/dishes/kids-combo.jpg",
    composition:
      "Наггетсы, креветки в темпуре, картошка фри, креветочные чипсы, соус на выбор.",
  },
  {
    id: "tom-chien-su",
    name: "Том чиен су",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "400 ₽",
    weight: "5 шт",
    image: "assets/dishes/tom-chien-su.jpg",
    composition: "Креветки в темпуре, 5 штук.",
  },
  {
    id: "goi-cuon",
    name: "Гой куон",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "280 ₽",
    weight: "",
    image: "assets/dishes/goi-cuon.jpg",
    composition:
      "Спринг-ролл в рисовой бумаге: креветки, манго, огурец, морковь, листья салата, лапша бун. Подаётся с соусом хойсин.",
  },
  {
    id: "banh-bao",
    name: "Бань бао",
    category: "snacks",
    categoryLabel: "Закуски",
    price: "190 ₽",
    weight: "",
    image: "assets/dishes/banh-bao.jpg",
    composition:
      "Паровая булочка с начинкой на выбор: курица, яйцо, стеклянная лапша, древесные грибы, лук — или курица, сыр, грибы.",
  },
  {
    id: "nom-xoai-tom",
    name: "Ном соай том",
    category: "salads",
    categoryLabel: "Салаты",
    price: "380 ₽",
    weight: "270 г",
    image: "assets/dishes/nom-xoai-tom.jpg",
    composition:
      "Салат из манго и креветок: манго, морковь, ростки бобов, креветки, арахис, жареный лук, кинза. Заправляется вьетнамским соусом.",
  },
  {
    id: "nom-bo",
    name: "Ном бо",
    category: "salads",
    categoryLabel: "Салаты",
    price: "350 ₽",
    weight: "270 г",
    image: "assets/dishes/nom-bo.jpg",
    composition:
      "Салат с говядиной: говядина, болгарский перец, огурцы, жареный лук, ростки бобов, арахис, кинза. Заправляется вьетнамским соусом.",
  },
  {
    id: "nom-ga",
    name: "Ном га",
    category: "salads",
    categoryLabel: "Салаты",
    price: "350 ₽",
    weight: "270 г",
    image: "assets/dishes/nom-ga.jpg",
    composition:
      "Салат с курицей: курица, болгарский перец, огурец, ростки бобов, арахис, кинза. Заправляется вьетнамским соусом.",
  },
  {
    id: "pho-xao",
    name: "Фо сао",
    category: "wok",
    categoryLabel: "Вок",
    price: "от 350 ₽",
    weight: "380 г",
    image: "assets/dishes/pho-xao.jpg",
    composition:
      "Рисовая лапша с соусом, лук, яйцо, капуста, сельдерей, кинза, брокколи, морковь. С курицей — 400 ₽, с говядиной — 420 ₽, с морепродуктами — 450 ₽, вегетарианец — 350 ₽.",
  },
  {
    id: "mien-xao",
    name: "Миен сао",
    category: "wok",
    categoryLabel: "Вок",
    price: "от 350 ₽",
    weight: "380 г",
    image: "assets/dishes/mien-xao.jpg",
    composition:
      "Стеклянная лапша с соусом, лук, яйцо, капуста, сельдерей, кинза, древесные грибы, морковь. С курицей — 400 ₽, с говядиной — 420 ₽, с морепродуктами — 450 ₽, вегетарианец — 350 ₽.",
  },
  {
    id: "mi-tom-xao",
    name: "Ми том сао",
    category: "wok",
    categoryLabel: "Вок",
    price: "от 350 ₽",
    weight: "380 г",
    image: "assets/dishes/mi-tom-xao.jpg",
    composition:
      "Пшеничная лапша с соусом, лук, яйцо, капуста, сельдерей, брокколи, кинза, морковь. С курицей — 400 ₽, с говядиной — 420 ₽, с морепродуктами — 450 ₽, вегетарианец — 350 ₽.",
  },
  {
    id: "udon-xao",
    name: "Удон сао",
    category: "wok",
    categoryLabel: "Вок",
    price: "от 400 ₽",
    weight: "380 г",
    image: "assets/dishes/udon-xao.jpg",
    composition:
      "Пшеничная лапша удон с соусом, яйцо, капуста, сельдерей, брокколи, морковь. С курицей — 400 ₽, с говядиной — 420 ₽. Также есть варианты с морепродуктами и вегетарианский.",
  },
  {
    id: "pho-xao-vit",
    name: "Фо сао вит",
    category: "wok",
    categoryLabel: "Вок",
    price: "450 ₽",
    weight: "380 г",
    image: "assets/dishes/pho-xao-vit.jpg",
    composition:
      "Рисовая лапша с соусом, утка, лук, сельдерей, болгарский перец, кинза.",
  },
];

const grid = document.getElementById("menu-grid");
const filters = Array.from(document.querySelectorAll(".filter"));
const modal = document.getElementById("sostav-modal");
const modalImage = document.getElementById("sostav-image");
const modalTitle = document.getElementById("sostav-title");
const modalCategory = document.getElementById("sostav-category");
const modalPrice = document.getElementById("sostav-price");
const modalText = document.getElementById("sostav-text");
const sostavAdd = document.getElementById("sostav-add");
const cartDrawer = document.getElementById("cart-drawer");
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotalBox = document.getElementById("cart-total");
const cartCheckout = document.getElementById("cart-checkout");
const optionModal = document.getElementById("option-modal");
const optionTitle = document.getElementById("option-title");
const optionList = document.getElementById("option-list");
let optionDishId = "";
let currentSostavId = "";

function renderDishes() {
  grid.innerHTML = dishes
    .map(
      (dish) => `
      <article class="dish-card" data-category="${dish.category}" data-id="${dish.id}">
        <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
        <div class="dish-card__body">
          <p class="dish-card__cat">${dish.categoryLabel}</p>
          <h3>${dish.name}</h3>
          <p class="dish-card__meta">${[dish.price, dish.weight].filter(Boolean).join(" · ")}</p>
          <div class="dish-card__actions">
            <button class="sostav-btn" type="button" data-id="${dish.id}">Состав</button>
            <button class="cart-add-btn" type="button" data-add="${dish.id}" ${canAddDish(dish) ? "" : "disabled"}>В корзину</button>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function openSostav(id) {
  const dish = dishes.find((item) => item.id === id);
  if (!dish) return;
  modalImage.src = dish.image;
  modalImage.alt = dish.name;
  modalCategory.textContent = dish.categoryLabel;
  modalTitle.textContent = dish.name;
  modalPrice.textContent = [dish.price, dish.weight].filter(Boolean).join(" · ");
  modalText.textContent = dish.composition;
  currentSostavId = dish.id;
  sostavAdd.disabled = !canAddDish(dish);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeSostav() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

function renderCart() {
  const items = readCart();
  cartEmpty.hidden = items.length > 0;
  cartCheckout.classList.toggle("is-disabled", items.length === 0);
  cartItems.innerHTML = items
    .map(
      (item) => `
      <div class="checkout-item">
        <div>
          <strong>${item.name}</strong>
          <p>${item.option ? item.option + " · " : ""}${formatPrice(item.price)}</p>
        </div>
        <div class="qty">
          <button type="button" data-qty="${item.key}" data-delta="-1">−</button>
          <span>${item.qty}</span>
          <button type="button" data-qty="${item.key}" data-delta="1">+</button>
        </div>
      </div>`
    )
    .join("");
  cartTotalBox.textContent = formatPrice(cartTotal(items));
  updateCartCount();
}

function openCart() {
  renderCart();
  cartDrawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.hidden = true;
  document.body.style.overflow = "";
}

function addDishToCart(id, option) {
  const dish = dishes.find((item) => item.id === id);
  if (!dish || !canAddDish(dish)) return;
  const options = getDishOptions(dish);
  if (options.length && !option) {
    optionDishId = id;
    optionTitle.textContent = dish.name;
    optionList.innerHTML = options
      .map(
        (item) =>
          `<button class="option-btn" type="button" data-option="${item.id}">${item.name} · ${formatPrice(item.price)}</button>`
      )
      .join("");
    optionModal.hidden = false;
    document.body.style.overflow = "hidden";
    return;
  }
  const selected = options.find((item) => item.id === option);
  addToCart({
    key: `${dish.id}::${selected ? selected.id : "base"}`,
    id: dish.id,
    name: dish.name,
    option: selected ? selected.name : "",
    price: selected ? selected.price : parsePrice(dish.price),
    image: dish.image,
  });
  optionModal.hidden = true;
  modal.hidden = true;
  openCart();
}

function closeOptions() {
  optionModal.hidden = true;
  if (cartDrawer.hidden && modal.hidden) document.body.style.overflow = "";
}

renderDishes();
updateCartCount();

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => item.classList.toggle("is-active", item === button));
    document.querySelectorAll(".dish-card").forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

grid.addEventListener("click", (event) => {
  const sostavBtn = event.target.closest(".sostav-btn");
  if (sostavBtn) openSostav(sostavBtn.dataset.id);
  const addBtn = event.target.closest("[data-add]");
  if (addBtn) addDishToCart(addBtn.dataset.add);
});

document.getElementById("cart-open").addEventListener("click", openCart);
sostavAdd.addEventListener("click", () => addDishToCart(currentSostavId));

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty]");
  if (!button) return;
  const item = readCart().find((entry) => entry.key === button.dataset.qty);
  if (!item) return;
  setCartQty(item.key, item.qty + Number(button.dataset.delta));
  renderCart();
});

cartCheckout.addEventListener("click", (event) => {
  if (!readCart().length) event.preventDefault();
});

optionList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-option]");
  if (button) addDishToCart(optionDishId, button.dataset.option);
});

modal.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", closeSostav);
});

cartDrawer.querySelectorAll("[data-cart-close]").forEach((el) => {
  el.addEventListener("click", closeCart);
});

optionModal.querySelectorAll("[data-option-close]").forEach((el) => {
  el.addEventListener("click", closeOptions);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!optionModal.hidden) closeOptions();
  else if (!cartDrawer.hidden) closeCart();
  else if (!modal.hidden) closeSostav();
});
