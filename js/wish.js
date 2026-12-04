(function () {
    'use strict';

    var wishBtn = document.getElementById('wish-btn');
    var cake = document.getElementById('cake');
    var finalMessage = document.getElementById('final-message');

    var bgMusic = document.getElementById('bg-music');
    var birthdayMusic = document.getElementById('birthday-music');
    var musicToggle = document.getElementById('music-toggle');

    if (!wishBtn || !cake || !finalMessage) return;

    var blownOut = false;

    function celebrate() {
        if (typeof window.launchConfetti === 'function') {
            window.launchConfetti(120);

            setTimeout(function () {
                window.launchConfetti(80);
            }, 1500);

            setTimeout(function () {
                window.launchConfetti(60);
            }, 3000);
        }
    }

    function blowOut() {
        if (blownOut) return;
        blownOut = true;

        if (bgMusic) {
            bgMusic.pause();
            bgMusic.currentTime = 0;
        }

        if (birthdayMusic) {
            birthdayMusic.currentTime = 0;
            birthdayMusic.volume = 0.8;

            birthdayMusic.play().catch(function (error) {
                console.log("Birthday music error:", error);
            });
        }

        if (musicToggle) {
            musicToggle.classList.add('hidden');
        }

        cake.classList.add('blown');

        wishBtn.textContent = 'Your wish is on its way ✨';
        wishBtn.disabled = true;
        wishBtn.style.opacity = '0.7';
        wishBtn.style.cursor = 'default';

        setTimeout(function () {
            finalMessage.classList.remove('hidden');

            celebrate();

            finalMessage.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

        }, 700);
    }

    wishBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        blowOut();
    });

    cake.addEventListener('click', function () {
        blowOut();
    });

})();