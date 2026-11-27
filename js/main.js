/**
 * Main Interactive Logic
 * Interaksi Tiup Lilin, Surat Cinta, Kupon Kejutan, dan Nailong Tap Game
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const welcomeOverlay = document.getElementById('welcomeOverlay');
  const startBtn = document.getElementById('startExperienceBtn');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const musicStatusText = document.getElementById('musicStatusText');

  // 1. Welcome Screen Door Opening
  if (startBtn && welcomeOverlay) {
    startBtn.addEventListener('click', () => {
      if (window.soundFx) {
        window.soundFx.playPop();
        window.soundFx.toggleMusic();
      }

      if (window.confettiParty) {
        window.confettiParty.burst(80);
      }

      welcomeOverlay.classList.add('fade-out');
      setTimeout(() => {
        welcomeOverlay.style.display = 'none';
      }, 700);

      if (musicStatusText) {
        musicStatusText.textContent = 'Musik: Nyala 🎵';
      }
      if (musicToggleBtn) {
        musicToggleBtn.classList.add('playing');
      }
    });
  }

  // 2. Music Toggle Button
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      if (window.soundFx) {
        const isPlaying = window.soundFx.toggleMusic();
        if (isPlaying) {
          musicToggleBtn.classList.add('playing');
          if (musicStatusText) musicStatusText.textContent = 'Musik: Nyala 🎵';
        } else {
          musicToggleBtn.classList.remove('playing');
          if (musicStatusText) musicStatusText.textContent = 'Musik: Mati 🔇';
        }
      }
    });
  }

  // 3. Tiup Lilin Interaktif
  const cakeContainer = document.getElementById('interactiveCake');
  const blowCandleBtn = document.getElementById('blowCandleBtn');
  const candleFlames = document.querySelectorAll('.candle-flame');
  const cakeWishMessage = document.getElementById('cakeWishMessage');
  let candleBlown = false;

  function performBlowCandles() {
    if (candleBlown) return;
    candleBlown = true;

    // Padamkan api
    candleFlames.forEach(flame => {
      flame.classList.add('blown-out');
    });

    if (window.soundFx) {
      window.soundFx.playBlowCandle();
    }

    if (window.confettiParty) {
      window.confettiParty.burst(100);
      setTimeout(() => {
        window.confettiParty.burst(80);
      }, 400);
    }

    if (cakeWishMessage) {
      cakeWishMessage.classList.add('show');
      cakeWishMessage.innerHTML = `
        <div class="wish-reveal-box bounce-in">
          <p class="wish-congrats">🎉 HOREEE! MAKE A WISH! 🎂✨</p>
          <p class="wish-desc">
            Semoga setiap helaan nafasmu selalu dipenuhi kebahagiaan, 
            semua impian Rahayu tercapai, selalu sehat, dan cinta kita 
            senantiasa dijaga hingga hari tua nanti. Aamiin! 💛
          </p>
          <button id="reigniteCandleBtn" class="cute-btn secondary-btn">Nyalakan Lilin Lagi 🕯️</button>
        </div>
      `;

      const reigniteBtn = document.getElementById('reigniteCandleBtn');
      if (reigniteBtn) {
        reigniteBtn.addEventListener('click', () => {
          candleBlown = false;
          candleFlames.forEach(flame => flame.classList.remove('blown-out'));
          cakeWishMessage.classList.remove('show');
          if (window.soundFx) window.soundFx.playPop();
        });
      }
    }
  }

  if (cakeContainer) {
    cakeContainer.addEventListener('click', performBlowCandles);
  }
  if (blowCandleBtn) {
    blowCandleBtn.addEventListener('click', performBlowCandles);
  }

  // 4. Interactive Surat Cinta (Envelope & Letter)
  const loveLetterEnvelope = document.getElementById('loveLetterEnvelope');
  const letterModal = document.getElementById('letterModal');
  const closeLetterBtn = document.getElementById('closeLetterBtn');

  if (loveLetterEnvelope && letterModal) {
    loveLetterEnvelope.addEventListener('click', () => {
      letterModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (window.soundFx) window.soundFx.playPop();
      if (window.spawnHearts) window.spawnHearts(10);
    });
  }

  if (closeLetterBtn && letterModal) {
    closeLetterBtn.addEventListener('click', () => {
      letterModal.classList.remove('active');
      document.body.style.overflow = '';
      if (window.soundFx) window.soundFx.playPop();
    });
  }

  // 5. Interactive Kupon Kejutan / Hadiah Cards
  const couponCards = document.querySelectorAll('.coupon-card');
  couponCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
      if (window.soundFx) window.soundFx.playPop();
      if (window.spawnHearts) {
        const rect = card.getBoundingClientRect();
        window.spawnHearts(4, rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    });
  });

  // 6. Nailong Tap Game (Kirim Peluk & Sayang)
  const tapNailongBtn = document.getElementById('tapNailongTarget');
  const hugCountBadge = document.getElementById('hugCountBadge');
  const nailongQuote = document.getElementById('nailongReactionQuote');
  let hugCount = 0;

  const nailongSweetQuotes = [
    "Pelukan hangat terkirim buat Ryu! 🤗💛",
    "Nailong bilang: Rahayu cantik banget hari ini! ✨",
    "Jangan lupa senyum yaa, senyummu itu duniaku 🥰",
    "Daffa sayang Ryu 3000x bertubi-tubi! 💖",
    "Ryu laper ga? Mau jajan apa hari ini? 🍦🍔",
    "Semangat terus kesayanganku, kamu ga sendirian! 🌟",
    "Selamat ulang tahun bidadari terfavorit di bumi! 🎂"
  ];

  if (tapNailongBtn) {
    tapNailongBtn.addEventListener('click', (e) => {
      hugCount++;
      if (hugCountBadge) hugCountBadge.textContent = `${hugCount} Pelukan`;

      // Haptic squish animation
      tapNailongBtn.classList.remove('squish-anim');
      void tapNailongBtn.offsetWidth; // trigger reflow
      tapNailongBtn.classList.add('squish-anim');

      if (window.soundFx) window.soundFx.playNailongSqueak();

      const rect = tapNailongBtn.getBoundingClientRect();
      if (window.spawnHearts) {
        window.spawnHearts(3, e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2);
      }

      // Tampilkan kutipan manis acak setiap beberapa klik
      if (hugCount % 3 === 0 && nailongQuote) {
        const randomQuote = nailongSweetQuotes[Math.floor(Math.random() * nailongSweetQuotes.length)];
        nailongQuote.textContent = randomQuote;
        nailongQuote.classList.add('pop-anim');
        setTimeout(() => nailongQuote.classList.remove('pop-anim'), 600);
      }

      // Bonus celebration di kelipatan 15
      if (hugCount % 15 === 0 && window.confettiParty) {
        window.confettiParty.burst(40);
      }
    });
  }

  // 7. Smooth Scroll Buttons
  const scrollBtns = document.querySelectorAll('[data-scroll-to]');
  scrollBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-scroll-to');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        if (window.soundFx) window.soundFx.playPop();
      }
    });
  });
});
