/* ==========================================================
   hearts.js - Floating hearts background
   ========================================================== */

(function () {
  'use strict';

  var container = document.getElementById('hearts-container');

  // Stop if the container is not on the page
  if (!container) return;

  var HEART_SYMBOLS = ['💖', '💗', '💕', '💓', '💞', '🌸', '❤️'];
  var SPAWN_INTERVAL = 700;
  var MAX_HEARTS = 25;
  var spawnTimer = null;

  // ---------- Create one heart ----------
  function createHeart() {
    if (container.children.length >= MAX_HEARTS) return;

    var heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];

    var size = 16 + Math.random() * 28;
    var left = Math.random() * 100;
    var duration = 7 + Math.random() * 7;
    var delay = Math.random() * 1.5;

    heart.style.left = left + '%';
    heart.style.fontSize = size + 'px';
    heart.style.animationDuration = duration + 's';
    heart.style.animationDelay = delay + 's';

    container.appendChild(heart);

    // Remove the heart after its animation ends
    setTimeout(function () {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    }, (duration + delay) * 1000 + 200);
  }

  // ---------- Start / stop ----------
  function startHearts() {
    if (spawnTimer) return;
    spawnTimer = setInterval(createHeart, SPAWN_INTERVAL);
  }

  function stopHearts() {
    if (spawnTimer) {
      clearInterval(spawnTimer);
      spawnTimer = null;
    }
  }

  // ---------- Initial burst so the screen is not empty ----------
  for (var i = 0; i < 8; i++) {
    setTimeout(createHeart, i * 250);
  }

  startHearts();

  // ---------- Pause when the tab is hidden ----------
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopHearts();
    } else {
      startHearts();
    }
  });

  // ---------- Tap/click sparkle hearts ----------
  document.addEventListener('click', function (e) {
    var sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = '💖';
    sparkle.style.left = e.clientX - 10 + 'px';
    sparkle.style.top = e.clientY - 10 + 'px';
    document.body.appendChild(sparkle);

    setTimeout(function () {
      if (sparkle.parentNode) {
        sparkle.parentNode.removeChild(sparkle);
      }
    }, 900);
  });
})();