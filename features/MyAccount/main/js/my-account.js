import { loadComponent, rtl } from '../../../../shared/js/components_files_getter.js';
import { btnMood } from '../../../../shared/js/components_files_getter.js';
import { removeTopHeader } from '../../../../shared/js/components_files_getter.js';
import { removeProduct} from '../../../../shared/js/components_files_getter.js';
import { addNumber} from '../../../../shared/js/components_files_getter.js';
import { cartData } from '../../../../shared/shared-component/header/js/cart_data.js';


loadComponent('header', '../../../../shared/shared-component/header/html/header.html', 'header', removeTopHeader,addNumber, removeProduct, () => {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = cartData.length;
  }
});
loadComponent('account', '../Components/account/html/account.html', 'account', removeProduct, myAccount);
loadComponent('order', '../Components/orders/html/orders.html', 'order', removeProduct, myAccount);
loadComponent('wishlist', '../Components/wishlist/html/wishlist.html', 'wishlist', removeProduct, myAccount, addNumber);
loadComponent('address', '../Components/address/html/address.html', 'address', removeProduct, myAccount);
loadComponent('footer', '../../../../shared/shared-component/footer/html/footer.html', 'footer' , btnMood,rtl);

function myAccount() {
    // الأقسام
    const account = document.getElementById('account');
    const order = document.getElementById('order');
    const wishlist = document.getElementById('wishlist');
    const address = document.getElementById('address');
  
    // أزرار الشاشة الكبيرة
    const accountBtn = document.getElementById('account-btn');
    const orderBtn = document.getElementById('order-btn');
    const wishlistBtn = document.getElementById('wishlist-btn');
    const addressBtn = document.getElementById('address-btn');
  
    // أزرار الشاشة الصغيرة
    const accountBtnSm = document.getElementById('account-btn-sm');
    const orderBtnSm = document.getElementById('order-btn-sm');
    const wishlistBtnSm = document.getElementById('wishlist-btn-sm');
    const addressBtnSm = document.getElementById('address-btn-sm');
  
    // القائمة الجانبية
    const sidelist = document.querySelector('.side-list');
  
    // دالة لتبديل الأقسام
    function showSection(sectionId) {
      [account, order, wishlist, address].forEach(sec => {
        sec.style.display = sec.id === sectionId ? 'block' : 'none';
      });
    }
  
    // تفعيل القسم الأول عند التحميل
    showSection('account');
  
    // ربط الأحداث
    if (accountBtn) accountBtn.addEventListener('click', e => { e.preventDefault(); showSection('account'); });
    if (orderBtn) orderBtn.addEventListener('click', e => { e.preventDefault(); showSection('order'); });
    if (wishlistBtn) wishlistBtn.addEventListener('click', e => { e.preventDefault(); showSection('wishlist'); });
    if (addressBtn) addressBtn.addEventListener('click', e => { e.preventDefault(); showSection('address'); });
  
    if (accountBtnSm) accountBtnSm.addEventListener('click', e => { e.preventDefault(); showSection('account'); });
    if (orderBtnSm) orderBtnSm.addEventListener('click', e => { e.preventDefault(); showSection('order'); });
    if (wishlistBtnSm) wishlistBtnSm.addEventListener('click', e => { e.preventDefault(); showSection('wishlist'); });
    if (addressBtnSm) addressBtnSm.addEventListener('click', e => { e.preventDefault(); showSection('address'); });
  
    // ميديا كويري
    const mediaQuery = window.matchMedia("(max-width: 768px)");
  
    function handleScreenChange(e) {
      if (e.matchMedia) {
        sidelist.remove();
      }
      else{
        sidelist.style.display = 'flex'
      }
    }
  
    // تنفيذ مباشر عند التحميل
    handleScreenChange(mediaQuery);
  
    // مراقبة التغيير
    mediaQuery.addEventListener("change", handleScreenChange);
  }
  