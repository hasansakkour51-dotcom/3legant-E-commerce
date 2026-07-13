
export function loadComponent(id, url, name, callback, call ,call2,call3) {
  fetch(url)
    .then((res) => res.text())
    .then((html) => {
      document.getElementById(id).innerHTML = html;
      if (callback) callback();
      if (call) call();
      if (call2) call2();
      if (call3) call3();
    });
}

export function btnMood(){
  let btnMode = document.querySelector('.btn-mode');
let sun = document.querySelector('.sun');
let moon = document.querySelector('.moon');
  btnMode.addEventListener('click', function(){
    document.body.classList.toggle('dark-mode');
    if(document.body.classList.contains('dark-mode')){
        sun.style.display="none";
        moon.style.display="inline-block";
        localStorage.setItem('mode', 'dark');
    }
    else {
        sun.style.display="inline-block";
        moon.style.display="none";
        localStorage.setItem('mode','light');
    }});
    
        if(localStorage.getItem('mode')==='dark'){
             sun.style.display="none";
             moon.style.display="inline-block";
              document.body.classList.add('dark-mode');
        }
         else if(localStorage.getItem('mode')==='light'){
            sun.style.display="inline-block";
             moon.style.display="none";
             document.body.classList.remove('dark-mode');
        }

        if(document.body.classList.contains('dark-mode')){
            sun.style.display="none";
             moon.style.display="inline-block";
        }
        else{
             sun.style.display="inline-block";
             moon.style.display="none";
        }
       

};
//start cart function//
export function cart(){
  let shoppingBtn = document.getElementById('shopping-btn');
  let checkoutBtn = document.getElementById('checkout-btn');
  let orderBtn = document.getElementById('order-btn');
  let shopping = document.getElementById('shopping');
  let checkout = document.getElementById('checkout');
  let order = document.getElementById('order');
  shopping.style.display = 'block';
  checkout.style.display = 'none';
  order.style.display = 'none';
  shoppingBtn.addEventListener('click', function(e){
      e.preventDefault();
      shopping.style.display = 'block';
      checkout.style.display = 'none';
      order.style.display = 'none';
  });
  checkoutBtn.addEventListener('click', function(e){
      e.preventDefault();
      shopping.style.display = 'none';
      checkout.style.display = 'block';
      order.style.display = 'none';
  });
  orderBtn.addEventListener('click', function(e){
      e.preventDefault();
      shopping.style.display = 'none';
      checkout.style.display = 'none';
      order.style.display = 'block';
  });
}

//end cart function//

//start remove top header function//
export function removeTopHeader() {
  let topHeader = document.querySelector('.top-header');
  topHeader.remove();
}
//end remove top header function//
 
export function addNumber() {
// زر الزيادة
document.querySelectorAll('.btn-plus').forEach(button => {
  if (!button.dataset.bound) {
    button.addEventListener('click', () => {
      const parent = button.closest('.quantity-btn');
      const input = parent.querySelector('.number');
      if (input) {
        input.value = parseInt(input.value) + 1;
      }
    });
    button.dataset.bound = 'true'; 
  }
});

// زر النقصان
document.querySelectorAll('.btn-mins').forEach(button => {
  if (!button.dataset.bound) {
    button.addEventListener('click', () => {
      const parent = button.closest('.quantity-btn');
      const input = parent.querySelector('.number');
      if (input) {
        input.value = Math.max(0, parseInt(input.value) - 1); // ما ينقص تحت الصفر
      }
    });
    button.dataset.bound = 'true';
  }
});
}

//end add number function//

//start remove product function//
export function removeProduct() {
  document.querySelectorAll('.btn-close').forEach(button => {
    button.addEventListener('click', () => {
      const product = button.closest('.product-cart');
      if (product) {
        product.remove();
      }
  });
});
document.querySelectorAll('.close').forEach(button => {
  button.addEventListener('click', (e) => {
      e.preventDefault();
    const product = button.closest('.product1');
    if (product) {
      product.remove();
    }
  });
});
}
//end remove product function//
export function rtl() {
  let lang = localStorage.getItem('siteLang') || 'en';
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'; 

  document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      const selectedLang = this.getAttribute('data-lang');
      localStorage.setItem('siteLang', selectedLang);
      location.reload();
    });
  });
}

 
export function changeColorClick() {
  const links = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname;

  links.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentPath.includes(linkPath)) {
      link.classList.add('active');
    }
  });
}



  
