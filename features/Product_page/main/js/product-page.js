import { addNumber, btnMood, loadComponent, rtl,changeColorClick } from '../../../../shared/js/components_files_getter.js';
import { suggestionsData } from '../js/suggestions_data.js';
import {createArrivalCard} from "../../../../shared/shared-component/product_tile/js/create_product_tile.js"
import { cartData } from '../../../../shared/shared-component/header/js/cart_data.js';
import { addToCart } from '../../../Homepage/main/js/homepage.js';
loadComponent('header', '../../../../shared/shared-component/header/html/header.html', 'header', () => {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
      cartCount.textContent = cartData.length;
    }
  });
loadComponent('new-arrivals', '../../../../shared/shared-component/new-arrivals/html/new-arrivals.html', 'new-arrivals',() => {
      const container = document.getElementById('product_tile');
      if (container) {
        suggestionsData.forEach(item => {
          const card = createArrivalCard(item.img, item.name, item.price);
          container.appendChild(card);
        });
      } else {
        console.warn('product_tile not found inside new-arrivals');
      }
    } ,activateSwiper);
loadComponent('newsletter', '../../../../shared/shared-component/newsletter/html/newsletter.html', 'newsletter');
loadComponent('footer', '../../../../shared/shared-component/footer/html/footer.html', 'footer',btnMood,rtl);
loadComponent('tray-table', '../../Components/TrayTable/html/tray-table.html', 'tray-table', tableSlider, addNumber,() => {
  document.getElementById('add-to-cart').addEventListener('click', () => {
    addToCart('add-to-' , '../../images/tray-table/Paste image (3).png' , 'Tray Table' , 119.00);
  });
});
function tableSlider(){
  document.addEventListener("DOMContentLoaded", function () {
    new Swiper(".grid-swiper", {
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
  });
}
function activateSwiper() {
  document.addEventListener("DOMContentLoaded", function () {
  new Swiper(".new-arrivals", {
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
});}
changeColorClick();