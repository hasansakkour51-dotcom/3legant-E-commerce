import { loadComponent } from '../../../../shared/js/components_files_getter.js';
import { btnMood } from '../../../../shared/js/components_files_getter.js';
import { removeProduct} from '../../../../shared/js/components_files_getter.js';
import { rtl} from '../../../../shared/js/components_files_getter.js';
import { createShopTile } from '../../../../shared/shared-component/shop_tile/js/create_shop_tile.js';
import { shopData } from './shop_data.js';
import { cartData } from '../../../../shared/shared-component/header/js/cart_data.js';

loadComponent('header', '../../../../shared/shared-component/header/html/header.html', 'header', removeProduct ,() => {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
      cartCount.textContent = cartData.length;
    }
  });
loadComponent('banner-shop', '../../Components/banner-shop/html/banner-shop.html', 'banner-shop');

loadComponent('small-grid', '../../Components/filter/Components/small-grid/html/small-grid.html', 'small-grid' , typeGrid,()=>{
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
});

loadComponent('newsletter', '../../../../shared/shared-component/newsletter/html/newsletter.html', 'newsletter');
loadComponent('footer', '../../../../shared/shared-component/footer/html/footer.html', 'footer' , btnMood, rtl);

function typeGrid() {
  const small = document.getElementById('small');
  const med = document.getElementById('med');
  const row = document.getElementById('f-row');
  const col = document.getElementById('f-col');

  const smallGrid = document.getElementById('small-grid');
  const medGrid = document.getElementById('med-grid');
  const rowGrid = document.getElementById('row-grid');
  const colGrid = document.getElementById('col-grid');

  if (!small || !med || !row || !col || !smallGrid || !medGrid || !rowGrid || !colGrid) {
    console.warn("بعض العناصر غير موجودة بعد");
    return;
  }

  const isSmallScreen = window.matchMedia("(max-width: 768px)");

  // ✅ تهيئة العرض حسب حجم الشاشة
  function applyInitialView() {
    if (isSmallScreen.matches) {
      // شاشة صغيرة: عرض row-grid فقط كبداية
      small.style.display = 'none';
      med.style.display = 'none';
      row.style.display = 'block';
      col.style.display = 'block';

      showGrid('row');
    } else {
      // شاشة كبيرة: عرض small-grid كبداية
      small.style.display = 'block';
      med.style.display = 'block';
      row.style.display = 'block';
      col.style.display = 'block';

      showGrid('small');
    }
  }

  // ✅ دالة لتبديل العرض حسب النوع
  function showGrid(type) {
    smallGrid.style.display = type === 'small' ? 'block' : 'none';
    medGrid.style.display = type === 'med' ? 'block' : 'none';
    rowGrid.style.display = type === 'row' ? 'block' : 'none';
    colGrid.style.display = type === 'col' ? 'block' : 'none';
  }

  // ✅ استدعاء التهيئة أول مرة
  applyInitialView();

  // ✅ مراقبة تغيّر حجم الشاشة
  isSmallScreen.addEventListener("change", applyInitialView);

  // ✅ ربط الأحداث
  small.addEventListener('click', () => showGrid('small'));
  med.addEventListener('click', () => showGrid('med'));
  row.addEventListener('click', () => showGrid('row'));
  col.addEventListener('click', () => showGrid('col'));
}
