export function getCart() {
  const savedCart = localStorage.getItem("shop-co-cart");

  if (savedCart !== null) {
    return JSON.parse(savedCart);
  }

  // Cele trei produse din machetă apar doar la prima vizită.
  return [
    {
      id: "gradient",
      name: "Gradient Graphic T-shirt",
      price: 145,
      size: "Large",
      color: "White",
      quantity: 1,
    },
    {
      id: "checkered",
      name: "Checkered Shirt",
      price: 180,
      size: "Medium",
      color: "Red",
      quantity: 1,
    },
    {
      id: "skinny",
      name: "Skinny Fit Jeans",
      price: 240,
      size: "Large",
      color: "Blue",
      quantity: 1,
    },
  ];
}

export function saveCart(cart) {
  localStorage.setItem("shop-co-cart", JSON.stringify(cart));
}
