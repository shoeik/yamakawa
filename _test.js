

  const myDelay = 7000;

  const slide = document.querySelectorAll('.mv04 .swiper-slide');
  const slideLength = slide.length;

  const fraction = document.querySelectorAll('.mv04 .slide-fraction');
  const fractionEl = '<span class="circle"><svg viewBox="0 0 64 64"><circle class="circle-01" cx="50%" cy="50%" r="31"></circle><circle class="circle-02" cx="50%" cy="50%" r="31"></circle></svg></span><span class="current"></span><span class="total">' + slideLength + '</span>';
  for (let i = 0; i < fraction.length; i++) {
    fraction[i].insertAdjacentHTML('beforeend', fractionEl);
  }

  const slideDelay = [];
  for (let i = 0; i < slideLength; i++) {
    let delay = Number(slide[i].getAttribute('data-swiper-autoplay'));
    slideDelay[i] = delay ? delay : myDelay;
    slide[i].querySelector('img').style.transitionDuration = slideDelay[i] + 'ms';
    slide[i].querySelector('.circle-02').style.animationDuration = slideDelay[i] + 'ms';
    slide[i].querySelector('.current').textContent = i + 1;
  }

  const progressBar = document.querySelector('.mv04 .progressbar-fill');
  const updateProgress = (index) => {
    let start = Math.floor(index / slideLength * 100) / 100;
    let end = Math.floor((index + 1) / slideLength * 100) / 100;

    progressBar.style.transition = '';
    progressBar.style.transform = 'scaleX(' + start + ')';
    setTimeout(() => {
      progressBar.style.transition = slideDelay[index] + 'ms linear';
      progressBar.style.transform = 'scaleX(' + end + ')';
    }, 100);
  }

  const mySwiper = new Swiper('.mv04 .swiper', {
    effect: 'fade',
    fadeEffect: {
      crossFade: true,
    },
    loop: true,
    loopAdditionalSlides: 1,
    speed: 1000,
    autoplay: {
      delay: myDelay,
      disableOnInteraction: false,
      waitForTransition: false,
    },
    followFinger: false,
    navigation: {
      nextEl: '.mv04 .swiper-button-next',
      prevEl: '.mv04 .swiper-button-prev',
    },
    on: {
      afterInit: () => {
        updateProgress(0);
      },
      realIndexChange: (swiper) => {
        updateProgress(swiper.realIndex);
      },
    }
  });