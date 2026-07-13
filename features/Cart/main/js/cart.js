import { loadComponent, rtl,changeColorClick } from '../../../../shared/js/components_files_getter.js';
import { btnMood } from '../../../../shared/js/components_files_getter.js';
import { removeTopHeader } from '../../../../shared/js/components_files_getter.js';
import { removeProduct} from '../../../../shared/js/components_files_getter.js';

loadComponent('header', '../../../../shared/shared-component/header/html/header.html', 'header', removeTopHeader,addNumber, removeProduct,changeColorClick);
loadComponent('shoppingSection', '../../Components/body-cart/Components/shopping-cart/html/shopping-cart.html', 'shopping', cart,addNumber ,removeProduct);
loadComponent('checkoutSection', '../../Components/body-cart/Components/checkout/html/checkout.html', 'checkout', cart,addNumber);
loadComponent('orderSection', '../../Components/body-cart/Components/order/html/order.html', 'order', cart);
loadComponent('shopping-mobile', '../../Components/body-cart/Components/shopping-cart/html/shopping-cart.html', 'shopping', cart,addNumber ,removeProduct);
loadComponent('checkout-mobile', '../../Components/body-cart/Components/checkout/html/checkout.html', 'checkout', cart,addNumber);
loadComponent('order-mobile', '../../Components/body-cart/Components/order/html/order.html', 'order', cart);
loadComponent('footer', '../../../../shared/shared-component/footer/html/footer.html', 'footer' , btnMood,rtl);


let cartSwiper;

function cart() {
  const shoppingBtn = document.querySelectorAll('#shopping-btn-desktop');
  const checkoutBtn = document.querySelectorAll('#checkout-btn-desktop');
  const orderBtn = document.querySelectorAll('#order-btn-desktop');

  const desktopShopping = document.querySelector('.row.d-md-flex #shoppingSection');
  const desktopCheckout = document.querySelector('.row.d-md-flex #checkoutSection');
  const desktopOrder = document.querySelector('.row.d-md-flex #orderSection');

  // ✅ تهيئة Swiper على الشاشات الصغيرة
  if (window.innerWidth < 768) {
    cartSwiper = new Swiper('.cart-swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      allowTouchMove: true,
    });

    shoppingBtn.forEach(btn => btn.addEventListener('click', e => {
      e.preventDefault();
      cartSwiper.slideTo(0);
    }));

    checkoutBtn.forEach(btn => btn.addEventListener('click', e => {
      e.preventDefault();
      cartSwiper.slideTo(1);
    }));

    orderBtn.forEach(btn => btn.addEventListener('click', e => {
      e.preventDefault();
      cartSwiper.slideTo(2);
    }));
  } else {
    // ✅ الوضع الافتراضي على الشاشة الكبيرة
    desktopShopping.style.display = 'block';
    desktopCheckout.style.display = 'none';
    desktopOrder.style.display = 'none';

    shoppingBtn.forEach(btn => btn.addEventListener('click', e => {
      e.preventDefault();
      desktopShopping.style.display = 'block';
      desktopCheckout.style.display = 'none';
      desktopOrder.style.display = 'none';
    }));

    checkoutBtn.forEach(btn => btn.addEventListener('click', e => {
      e.preventDefault();
      desktopShopping.style.display = 'none';
      desktopCheckout.style.display = 'block';
      desktopOrder.style.display = 'none';
    }));

    orderBtn.forEach(btn => btn.addEventListener('click', e => {
      e.preventDefault();
      desktopShopping.style.display = 'none';
      desktopCheckout.style.display = 'none';
      desktopOrder.style.display = 'block';
    }));
  }
}


function addNumber() {
  document.querySelectorAll('.btn-plus').forEach(button => {
    if (!button.dataset.bound) {
      button.addEventListener('click', () => {
        const parent = button.closest('.quantity-btn');
        const input = parent.querySelector('.number');
        if (input) input.value = parseInt(input.value) + 1;
      });
      button.dataset.bound = 'true';
    }
  });

  document.querySelectorAll('.btn-mins').forEach(button => {
    if (!button.dataset.bound) {
      button.addEventListener('click', () => {
        const parent = button.closest('.quantity-btn');
        const input = parent.querySelector('.number');
        if (input) input.value = Math.max(0, parseInt(input.value) - 1);
      });
      button.dataset.bound = 'true';
    }
  });
}

  
