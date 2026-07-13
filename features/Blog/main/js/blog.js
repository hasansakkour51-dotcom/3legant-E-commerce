import { loadComponent, rtl,changeColorClick } from '../../../../shared/js/components_files_getter.js';
import { btnMood } from '../../../../shared/js/components_files_getter.js';
import { cartData } from '../../../../shared/shared-component/header/js/cart_data.js';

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
  loadComponent('newsletter', '../../../../shared/shared-component/newsletter/html/newsletter.html', 'newsletter');
  loadComponent('footer', '../../../../shared/shared-component/footer/html/footer.html', 'footer', btnMood,rtl);   
  loadComponent('small-blog', '../../../Shop_page/Components/filter/Components/small-grid/html/small-grid.html', 'small-blog' , typeGrid,()=>{
    const container = document.getElementById('shop_tile');
    if (container) {
      shopData.forEach(item => {
        const card = createShopTile(item.img, item.name, item.price);
        container.appendChild(card);
      });
    } else {
      console.warn('product_tile not found inside new-arrivals');
    }
  });
  loadComponent('med-grid', '../../Components/filter/Components/med-grid/html/med-grid.html', 'med-grid' , typeGrid
    ,()=>{
      const container = document.getElementById('shop_tile_med');
      if (container) {
        shopData.forEach(item => {
          const card = createShopTile(item.img, item.name, item.price);
          container.appendChild(card);
        });
      } else {
        console.warn('product_tile not found inside new-arrivals');
      }
    }
  );
  loadComponent('row-grid', '../../Components/filter/Components/row-grid/html/row-grid.html', 'row-grid' , typeGrid , ()=>{
    const container = document.getElementById('shop_tile_row');
    if (container) {
      shopData.forEach(item => {
        const card = createShopTile(item.img, item.name, item.price);
        container.appendChild(card);
      });
    } else {
      console.warn('product_tile not found inside new-arrivals');
    }
  });
  
  loadComponent('col-grid', '../../Components/filter/Components/col-grid/html/col-grid.html', 'col-grid' , typeGrid,()=>{
    const container = document.getElementById('shop_tile_col');
    if (container) {
      shopData.forEach(item => {
        const card = createShopTile(item.img, item.name, item.price);
        container.appendChild(card);
      });
    } else {
      console.warn('product_tile not found inside new-arrivals');
    }
  });ad