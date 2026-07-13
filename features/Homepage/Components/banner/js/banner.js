const bannerSwiper = new Swiper('.banner-swiper', {
    loop: true,
    autoplay: {
      delay: 2000,
    },
    navigation: {

      nextEl: '.next',
      prevEl: '.prev',
    },
    effect: 'fade',
    speed: 1000,
  });