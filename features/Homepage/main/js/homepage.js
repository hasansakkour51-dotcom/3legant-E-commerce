import { loadComponent, rtl,changeColorClick } from '../../../../shared/js/components_files_getter.js';
import { btnMood } from '../../../../shared/js/components_files_getter.js';
import { createArrivalCard } from '../../../../shared/shared-component/product_tile/js/create_product_tile.js';
import { arrivalsData } from '../../../../shared/shared-component/new-arrivals/js/new_arrivals_data.js';
import { cartData } from '../../../../shared/shared-component/header/js/cart_data.js';
import { createProductCart } from '../../../../shared/shared-component/cart_tile/create_cart_tile.js';

loadComponent('header', '../../../../shared/shared-component/header/html/header.html', 'header', () => {
    const container = document.getElementById('cart_tile');
    if (container) {
      cartData.forEach(item => {
        const card = createProductCart(item.img, item.name, item.price);
        container.appendChild(card);
      });
    } else {
      console.warn('cart_tile not found inside header');
    }
  },changeColorClick, () => {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
      cartCount.textContent = cartData.length;
    }
  });

loadComponent('banner', '../../Components/banner/html/banner.html', 'banner');
loadComponent('banner-grid', '../../Components/banner-grid/html/banner-grid.html', 'banner-grid');

loadComponent(
    'new-arrivals',
    '../../../../shared/shared-component/new-arrivals/html/new-arrivals.html',
    'new-arrivals',
    () => {
      const container = document.getElementById('product_tile');
      if (container) {
        arrivalsData.forEach(item => {
          const card = createArrivalCard(item.img, item.name, item.price);
          container.appendChild(card);
        });
      } else {
        console.warn('product_tile not found inside new-arrivals');
      }
    }
  );
  
  
loadComponent('new-arrivals-main', '../../../../shared/shared-component/new-arrivals-main/html/new-arrivals-main.html', 'new-arrivals-main');
loadComponent('new-lower-prices', '../../../../shared/shared-component/new-lower-prices/html/new-lower-prices.html', 'new-lower-prices');
loadComponent('article', '../../Components/article/html/article.html', 'article');
loadComponent('newsletter', '../../../../shared/shared-component/newsletter/html/newsletter.html', 'newsletter');
loadComponent('footer', '../../../../shared/shared-component/footer/html/footer.html', 'footer', btnMood,rtl);   




document.addEventListener("DOMContentLoaded", function () {
  const newArrivalsSwiper = new Swiper('.new-arrivals', {
    slidesPerView: 4,
    spaceBetween: 20,
    loop: true,
    breakpoints: {
      320: { slidesPerView: 1 },
      576: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
      992: { slidesPerView: 4 }
    }
  });
});

export function addToCart(button, imgPath, name, price) {
  button.addEventListener('click', function () {
    const cartTileData = {
      img: imgPath,
      name: name,
      price: price,
    };
    cartData.push(cartTileData);
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
      cartCount.textContent = cartData.length;
    }
   renderCartTile();  

  });
}

export function removeFromCart(button, imgPath, name, price) {
  button.addEventListener('click', function () {
    const cartTileData = {
      img: imgPath,
      name: name,
      price: price,
    };
    const index = cartData.findIndex(item =>
      item.img === cartTileData.img &&
      item.name === cartTileData.name &&
      item.price === cartTileData.price
    );
    
    if (index !== -1) { 
      cartData.splice(index, 1);
    }
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
      cartCount.textContent = cartData.length;
    }    
   renderCartTile();  

  });
}

function renderCartTile() {
  const container = document.getElementById('cart_tile');
  if (!container) {
    console.warn('cart_tile not found');
    return;
  }

  // ✅ امسح المحتوى القديم
  container.innerHTML = '';

  // ✅ أضف العناصر الجديدة
  cartData.forEach(item => {
    const card = createProductCart(item.img, item.name, item.price);
    container.appendChild(card);
  });
}

