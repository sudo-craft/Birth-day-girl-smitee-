/* ==========================================================
   gallery.js - Photo slider with arrows, dots, autoplay, swipe
   ========================================================== */

(function () {
  'use strict';

  var slides = document.querySelectorAll('#slides .slide');
  var dotsContainer = document.getElementById('dots');
  var prevBtn = document.getElementById('prev-btn');
  var nextBtn = document.getElementById('next-btn');
  var slider = document.querySelector('.slider');

  // Stop if the gallery is not on the page
  if (!slides.length || !dotsContainer) return;

  var current = 0;
  var autoplayTimer = null;
  var AUTOPLAY_DELAY = 4000;
  var dots = [];

  // ---------- Build dots ----------
  for (var i = 0; i < slides.length; i++) {
    (function (index) {
      var dot = document.createElement('span');
      dot.className = 'dot' + (index === 0 ? ' active' : '');
      dot.setAttribute('role', 'button');
      dot.setAttribute('aria-label', 'Go to photo ' + (index + 1));
      dot.addEventListener('click', function () {
        showSlide(index);
        restartAutoplay();
      });
      dotsContainer.appendChild(dot);
      dots.push(dot);
    })(i);
  }

  // ---------- Show a slide ----------
  function showSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function nextSlide() {
    showSlide(current + 1);
  }

  function prevSlide() {
    showSlide(current - 1);
  }

  // ---------- Autoplay ----------
  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    startAutoplay();
  }

  // ---------- Arrow buttons ----------
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      nextSlide();
      restartAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      prevSlide();
      restartAutoplay();
    });
  }

  // ---------- Keyboard arrows ----------
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') {
      nextSlide();
      restartAutoplay();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
      restartAutoplay();
    }
  });

  // ---------- Touch swipe (mobile) ----------
  var touchStartX = 0;
  var touchEndX = 0;

  if (slider) {
    slider.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      var diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
        restartAutoplay();
      }
    }, { passive: true });

    // Pause autoplay while the mouse is over the slider
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
  }

  // ---------- Pause when tab is hidden ----------
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  // ---------- Start ----------
  startAutoplay();
})();