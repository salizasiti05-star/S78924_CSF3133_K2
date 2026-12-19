document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const toast = new bootstrap.Toast(toastEl, { delay: 2000 });

  function updateCartUI() {
    cartBadge.childNodes[0].textContent = String(cart.length);

    cartItemsEl.innerHTML = "";
    if (cart.length === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "list-group-item text-muted";
      emptyLi.textContent = "Your cart is empty.";
      cartItemsEl.appendChild(emptyLi);
      cartTotalEl.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.textContent = item.name;

      const priceSpan = document.createElement("span");
      priceSpan.className = "fw-semibold";
      priceSpan.textContent = `RM ${item.price.toFixed(2)}`;

      li.appendChild(priceSpan);
      cartItemsEl.appendChild(li);
    });

    cartTotalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = parseFloat(button.dataset.price);
      cart.push({ name, price });
      updateCartUI();

      toastBodyEl.textContent = `${name} added to cart (RM ${price.toFixed(2)}).`;
      toast.show();
    });
  });

  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    updateCartUI();
  });
});