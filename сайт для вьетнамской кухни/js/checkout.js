const itemsBox = document.getElementById("checkout-items");
const emptyBox = document.getElementById("checkout-empty");
const totalBox = document.getElementById("checkout-total");
const form = document.getElementById("checkout-form");
const errorBox = document.getElementById("checkout-error");

function renderCheckout() {
  const items = readCart();
  emptyBox.hidden = items.length > 0;
  form.querySelector("button[type=submit]").disabled = items.length === 0;
  itemsBox.innerHTML = items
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
  totalBox.textContent = formatPrice(cartTotal(items));
}

itemsBox.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty]");
  if (!button) return;
  const item = readCart().find((entry) => entry.key === button.dataset.qty);
  if (!item) return;
  setCartQty(item.key, item.qty + Number(button.dataset.delta));
  renderCheckout();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.hidden = true;
  const items = readCart();
  if (!items.length) return;

  const data = new FormData(form);
  const order = {
    id: `SL${Date.now()}`,
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    cafe: String(data.get("cafe") || ""),
    comment: String(data.get("comment") || "").trim(),
    method: String(data.get("method") || "bank_card"),
    items,
    total: cartTotal(items),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  saveOrder(order);

  try {
    const response = await fetch(window.SULY_PAYMENT.createUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });
    if (response.ok) {
      const result = await response.json();
      if (result.id) localStorage.setItem("suly-payment-id", result.id);
      if (result.confirmationUrl) {
        window.location.href = result.confirmationUrl;
        return;
      }
    }
  } catch (error) {
    // Static hosting has no payment API, so the test payment page is used.
  }

  window.location.href = `pay.html?method=${encodeURIComponent(order.method)}`;
});

renderCheckout();
