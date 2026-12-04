/* ==========================================================
   main.js - Open surprise button, scroll reveals, music
   ========================================================== */

(function () {
  'use strict';

  var openScreen = document.getElementById('open-screen');
  var openBtn = document.getElementById('open-btn');
  var surprise = document.getElementById('surprise');
  var music = document.getElementById('bg-music');
  var musicToggle = document.getElementById('music-toggle');

  var observer = null;

  // ---------- Scroll reveal ----------
  function setupReveal() {
    var items = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < items.length; i++) {
        items[i].classList.add('visible');
      }
      return;
    }

    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    for (var j = 0; j < items.length; j++) {
      observer.observe(items[j]);
    }
  }

  // ---------- Music ----------
  function playMusic() {
    if (!music) return;

    music.volume = 0.3;

    var promise = music.play();
    if (promise !== undefined) {
      promise.then(function () {
        if (musicToggle) {
          musicToggle.classList.remove('hidden');
          musicToggle.classList.remove('paused');
        }
      }).catch(function () {
        // Music file missing or autoplay blocked: keep the button hidden
        if (musicToggle) {
          musicToggle.classList.add('hidden');
        }
      });
    }
  }

  function toggleMusic() {
    if (!music) return;

    if (music.paused) {
      music.play();
      musicToggle.classList.remove('paused');
    } else {
      music.pause();
      musicToggle.classList.add('paused');
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMusic();
    });
  }

  // ---------- Confetti burst ----------
  var CONFETTI_COLORS = ['#ff8fb3', '#f06292', '#ffcfdf', '#e9d5ff', '#f5c77e', '#ffffff'];

  function launchConfetti(amount) {
    var total = amount || 60;

    for (var i = 0; i < total; i++) {
      (function () {
        var piece = document.createElement('span');
        piece.className = 'confetti';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
        piece.style.animationDelay = Math.random() * 0.8 + 's';
        document.body.appendChild(piece);

        setTimeout(function () {
          if (piece.parentNode) {
            piece.parentNode.removeChild(piece);
          }
        }, 6500);
      })();
    }
  }

  // Make confetti available to other scripts (wish.js)
  window.launchConfetti = launchConfetti;

  // ---------- Open the surprise ----------
  function openSurprise() {
    if (!openScreen || !surprise) return;

    openScreen.classList.add('fade-out');
    surprise.classList.remove('hidden');
    window.scrollTo(0, 0);

    playMusic();
    launchConfetti(80);

    // Start scroll reveals after the surprise is visible
    setTimeout(setupReveal, 100);

    // Remove the opening screen from the page after the fade
    setTimeout(function () {
      if (openScreen && openScreen.parentNode) {
        openScreen.parentNode.removeChild(openScreen);
      }
    }, 900);
  }

  if (openBtn) {
    openBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      openSurprise();
    });
  }
})();