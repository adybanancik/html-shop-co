import { getCart, saveCart } from "../cart/storage.js";

export default function addToCart() {
  const buttons = document.querySelectorAll("[data-add]");

  for (const button of buttons) {
    button.addEventListener("click", function () {
      const cart = getCart();
      const id = button.dataset.add;
      const count = button.parentElement.querySelector("output");
      let quantity = 1;

      if (count) {
        quantity = Number(count.textContent);
      }

      // Dacă produsul este deja în coș, schimbăm doar cantitatea.
      let found = false;

      for (const product of cart) {
        if (product.id === id) {
          product.quantity += quantity;
          found = true;
          break;
        }
      }

      if (!found) {
        const product = {
          id: id,
          name: button.dataset.name,
          price: Number(button.dataset.price),
          size: button.dataset.size,
          color: button.dataset.color,
          quantity: quantity
        };

        cart.push(product);
      }

      saveCart(cart);
      window.location.href = "./cart.html";
    });
  }
}
