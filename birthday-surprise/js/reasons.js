/* ==========================================================
   reasons.js - Flip cards for "Reasons I Love You"
   ========================================================== */

(function () {
  'use strict';

  var cards = document.querySelectorAll('.flip-card');

  // Stop if there are no cards on the page
  if (!cards.length) return;

  for (var i = 0; i < cards.length; i++) {
    (function (card) {
      // Make cards keyboard friendly
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-pressed', 'false');

      function flip() {
        var isFlipped = card.classList.toggle('flipped');
        card.setAttribute('aria-pressed', isFlipped ? 'true' : 'false');
      }

      card.addEventListener('click', flip);

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          flip();
        }
      });
    })(cards[i]);
  }
})();