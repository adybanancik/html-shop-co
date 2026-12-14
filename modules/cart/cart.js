import { getCart, saveCart } from "./storage.js";

function formatPrice(price) {
  if (Number.isInteger(price)) {
    return "$" + price;
  }

  return "$" + price.toFixed(2);
}

function updateTotal(cart) {
  let subtotal = 0;
  let delivery = 15;

  for (const product of cart) {
    subtotal += product.price * product.quantity;
  }

  if (cart.length === 0) {
    delivery = 0;
  }

  const discount = subtotal * 0.2;
  const total = subtotal - discount + delivery;

  document.querySelector("[data-subtotal]").textContent = formatPrice(subtotal);
  document.querySelector("[data-discount]").textContent = "-" + formatPrice(discount);
  document.querySelector("[data-delivery]").textContent = formatPrice(delivery);
  document.querySelector("[data-total]").textContent = formatPrice(total);
}

export default function showCart() {
  const cart = getCart();
  const list = document.querySelector(".cart__list");
  const hiddenItem = document.querySelector("#cart-item");
  const emptyCart = document.querySelector(".cart__empty");

  list.textContent = "";
  emptyCart.hidden = cart.length > 0;

  for (let i = 0; i < cart.length; i++) {
    const product = cart[i];

    // Pentru fiecare produs copiem rândul din cart.html.
    const item = hiddenItem.cloneNode(true);
    item.removeAttribute("id");
    item.hidden = false;
    item.classList.add("cart__item");

    const plusBtn = item.querySelector("[data-plus]");
    const minusBtn = item.querySelector("[data-minus]");
    const deleteBtn = item.querySelector("[data-remove]");
    const count = item.querySelector("output");

    item.querySelector(".cart__photo").src = "./images/" + product.id + ".png";
    item.querySelector(".cart__name").textContent = product.name;
    item.querySelector(".cart__size").textContent = product.size;
    item.querySelector(".cart__color").textContent = product.color;
    item.querySelector(".cart__price").textContent = formatPrice(product.price);
    count.textContent = product.quantity;
    minusBtn.disabled = product.quantity === 1;

    plusBtn.addEventListener("click", function () {
      product.quantity++;
      count.textContent = product.quantity;
      minusBtn.disabled = false;

      saveCart(cart);
      updateTotal(cart);
    });

    minusBtn.addEventListener("click", function () {
      if (product.quantity > 1) {
        product.quantity--;
        count.textContent = product.quantity;
        minusBtn.disabled = product.quantity === 1;

        saveCart(cart);
        updateTotal(cart);
      }
    });

    deleteBtn.addEventListener("click", function () {
      cart.splice(i, 1);
      saveCart(cart);
      showCart();
    });

    list.append(item);
  }

  updateTotal(cart);
}
