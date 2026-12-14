import "../scss/style.scss";
import addToCart from "../../modules/product-card/product-card.js";
import productQuantity from "../../modules/product/product.js";
import showCart from "../../modules/cart/cart.js";

document.addEventListener("DOMContentLoaded", function () {
  addToCart();

  if (document.querySelector(".product__actions")) {
    productQuantity();
  }

  if (document.querySelector(".cart")) {
    showCart();

    window.addEventListener("storage", showCart);
    window.addEventListener("pageshow", function (event) {
      if (event.persisted) {
        showCart();
      }
    });
  }
});
