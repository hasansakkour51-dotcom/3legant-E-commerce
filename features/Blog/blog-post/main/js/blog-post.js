import { loadComponent, rtl,changeColorClick } from '../../../../shared/js/components_files_getter.js';
import { btnMood } from '../../../../shared/js/components_files_getter.js';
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
loadComponent('newsletter', '../../../../shared/shared-component/newsletter/html/newsletter.html', 'newsletter');
loadComponent('footer', '../../../../shared/shared-component/footer/html/footer.html', 'footer', btnMood,rtl);   