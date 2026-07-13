import { loadComponent, removeProduct, removeTopHeader, rtl,btnMood,changeColorClick} from '../../../../shared/js/components_files_getter.js';
import { addNumber } from '../../../../shared/js/components_files_getter.js';
import { cartData } from '../../../../shared/shared-component/header/js/cart_data.js';

loadComponent('header', '../../../../shared/shared-component/header/html/header.html', 'header' ,removeTopHeader,addNumber,removeProduct, () => {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
      cartCount.textContent = cartData.length;
    }
  });
loadComponent('footer', '../../../../shared/shared-component/footer/html/footer.html', 'footer' ,btnMood,rtl);
loadComponent('hero', '../../Components/hero/html/hero.html', 'hero');
loadComponent('contact','../../Components/contact-us/html/contact.html', 'contact');
loadComponent('new-arrivals-main', '../../../../shared/shared-component/new-arrivals-main/html/new-arrivals-main.html', 'new-arrivals-main');
loadComponent('new-lower-prices', '../../../../shared/shared-component/new-lower-prices/html/new-lower-prices.html', 'new-lower-prices');


