import { addToCart } from '../../../../features/Homepage/main/js/homepage.js';

export function createArrivalCard(imgPath, productName, price) {
  const card = document.createElement('div')
  card.className = 'swiper-slide-arrivals col-3';

  card.innerHTML = `
    <div class="card-arrivals">
      <div class="img-container">
        <img src="${imgPath}" class="card-img" alt="${productName}" />
      </div>
      <div class="card-img-overlay d-flex flex-column gap-1">
        <a class="card-title col-3 mb-1 text-black">new</a>
        <a class="card-text col-3 mb-1 text-black">-50%</a>
      </div>
      <div class="add-btn">
        <button type="button" class="btn btn-dark w-100">Add to cart</button>
      </div>
    </div>
    <div class="foot-card-arrivals d-flex flex-column mt-3 gap-2">
      <div class="stars d-flex justify-content-start gap-1">
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
      </div>
      <div class="price d-flex flex-column">
        <a href="">${productName}</a>
        <a href="">${price} <s>$400.00</s></a>
      </div>
    </div>
  `;

  // ✅ اربط الزر مع الدالة
  const addBtn = card.querySelector('.btn-dark');
  addToCart(addBtn, imgPath, productName, price);

  return card;
}
