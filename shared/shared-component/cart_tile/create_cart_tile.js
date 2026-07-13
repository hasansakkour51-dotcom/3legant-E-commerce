import { removeFromCart } from '../../../features/Homepage/main/js/homepage.js';

export function createProductCart(imgPath, name, price) {
  const container = document.createElement('div');
  container.className = 'product-cart d-flex';

  container.innerHTML = `
    <div class="img-product">
      <img src="${imgPath}" alt="product">
    </div>
    <div class="product-cart-info ms-3">
      <h5 class="d-flex justify-content-between align-items-center">
        ${name}
        <a href="">$${price}</a>
      </h5>
      <p class="d-flex align-items-center justify-content-between">
        Color: gold
        <button type="button" class="btn-close back-light" aria-label="Close"></button>
      </p>
      <div class="quantity-btn">
        <button class="btn btn-mins">-</button>
        <input class="input-custom number" type="number" value="1">
        <button class="btn btn-plus">+</button>
      </div>
    </div>
  `;
  // ✅ اربط الزر مع الدالة
  const remove = container.querySelector('.btn-close');
  removeFromCart(remove, imgPath, name, price);
  
  return container;
}
