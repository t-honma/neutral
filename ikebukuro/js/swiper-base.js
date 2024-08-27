var swiper = new Swiper(".swiper-mv", {
	autoplay: {
		delay: 4000,
		disableOnInteraction: false,
	},
	speed: 1000,
	loop: true,
	effect: 'fade',
	pagination: {
		el: ".swiper-pagination"
	},
  // ナビボタンが必要なら追加
  navigation: {
  	nextEl: ".swiper-button-next",
  	prevEl: ".swiper-button-prev"
  }
});

var swiper = new Swiper(".swiper-voice", {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,
      navigation: {
      	nextEl: ".swiper-button-next",
      	prevEl: ".swiper-button-prev"
      }
});

