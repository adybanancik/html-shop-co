export default function productQuantity() {
  const actions = document.querySelector(".product__actions");
  const plusBtn = actions.querySelector("[data-plus]");
  const minusBtn = actions.querySelector("[data-minus]");
  const count = actions.querySelector("output");

  let quantity = 1;
  minusBtn.disabled = true;

  plusBtn.addEventListener("click", function () {
    quantity++;
    count.textContent = quantity;
    minusBtn.disabled = false;
  });

  minusBtn.addEventListener("click", function () {
    if (quantity > 1) {
      quantity--;
      count.textContent = quantity;
    }

    if (quantity === 1) {
      minusBtn.disabled = true;
    }
  });
}
