const order = readOrder();
const params = new URLSearchParams(window.location.search);
const method = params.get("method") || (order && order.method) || "bank_card";

if (!order || !order.items || !order.items.length) {
  window.location.href = "checkout.html";
} else {
  document.getElementById("pay-amount").textContent = formatPrice(order.total);
  document.getElementById("pay-title").textContent =
    method === "sbp" ? "Оплата через СБП" : "Оплата картой";
  document.getElementById("pay-lead").textContent =
    `Заказ ${order.id} · самовывоз: ${order.cafe}`;
  document.getElementById("pay-card").hidden = method === "sbp";
  document.getElementById("pay-sbp").hidden = method !== "sbp";
  document.getElementById("pay-note").textContent =
    "Сейчас включена тестовая оплата: деньги не списываются. После подключения ЮKassa гость будет платить картой или через СБП по-настоящему.";

  document.getElementById("pay-confirm").addEventListener("click", () => {
    order.status = "paid-test";
    order.paidAt = new Date().toISOString();
    saveOrder(order);
    clearCart();
    window.location.href = "success.html";
  });
}
