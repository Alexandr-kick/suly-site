async function renderSuccess() {
  const params = new URLSearchParams(window.location.search);
  const paymentId = params.get("payment") || localStorage.getItem("suly-payment-id");
  const order = readOrder();
  const title = document.getElementById("success-title");
  const lead = document.getElementById("success-lead");
  const details = document.getElementById("success-details");

  const isTestPayment = Boolean(paymentId && paymentId.startsWith("test-"));
  let paymentPending = false;

  if (paymentId && !isTestPayment) {
    try {
      const response = await fetch(
        `${window.SULY_PAYMENT.statusUrl}?id=${encodeURIComponent(paymentId)}`
      );
      const result = await response.json();
      if (result.status === "succeeded") {
        if (order) {
          order.status = "paid";
          saveOrder(order);
        }
        clearCart();
      } else {
        paymentPending = true;
        title.textContent = "Оплата ещё не завершена";
        lead.textContent = "Если деньги уже списались, подождите минуту и обновите страницу.";
      }
    } catch (error) {
      paymentPending = true;
      title.textContent = "Не удалось проверить оплату";
      lead.textContent = "Позвоните в кафе и назовите номер заказа.";
    }
  }

  if (!order) {
    if (!paymentPending) {
      lead.textContent = "Если оплата прошла, кафе уже получит заказ по указанному телефону.";
    }
    return;
  }

  const isTest = order.status === "paid-test" || isTestPayment;
  if (isTest && order.status !== "paid-test") {
    order.status = "paid-test";
    saveOrder(order);
  }

  if (!paymentPending) {
    lead.textContent = isTest
      ? "Тестовая оплата прошла успешно. Для настоящих платежей кафе нужно подключить ЮKassa."
      : "Оплата прошла. Заказ можно забрать в выбранном кафе.";
  }

  const itemsHtml = (order.items || [])
    .map(
      (item) =>
        `<p>${item.name}${item.option ? " · " + item.option : ""} × ${item.qty} — ${formatPrice(item.price * item.qty)}</p>`
    )
    .join("");

  details.innerHTML = `
    <p><strong>Номер заказа:</strong> ${order.id}</p>
    <p><strong>Имя:</strong> ${order.name}</p>
    <p><strong>Телефон:</strong> ${order.phone}</p>
    <p><strong>Кафе:</strong> ${order.cafe}</p>
    ${itemsHtml}
    <p><strong>Сумма:</strong> ${formatPrice(order.total)}</p>
    <p><strong>Способ оплаты:</strong> ${order.method === "sbp" ? "СБП" : "Банковская карта"}</p>
  `;
}

renderSuccess();
