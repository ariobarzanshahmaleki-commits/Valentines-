// پس‌زمینه‌ی قلب‌های شناور
(function () {
  const bg = document.querySelector('.hearts-bg');
  if (!bg) return;
  const symbols = ['❤','💗','💕'];
  for (let i = 0; i < 18; i++) {
    const h = document.createElement('span');
    h.className = 'heart';
    h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = 14 + Math.random() * 22 + 'px';
    h.style.animationDuration = 6 + Math.random() * 8 + 's';
    h.style.animationDelay = Math.random() * 8 + 's';
    bg.appendChild(h);
  }
})();

// هر بار «نه» زده بشه، دکمه‌ی «بله» بزرگ‌تر و «نه» کوچیک‌تر می‌شه
// تا وقتی که «نه» عملاً محو بشه و مجبور به زدن «بله» بشی
function setupGrowingYes(yesId, noId, phraseId) {
  const yesBtn = document.getElementById(yesId);
  const noBtn = document.getElementById(noId);
  const phraseEl = phraseId ? document.getElementById(phraseId) : null;
  if (!yesBtn || !noBtn) return;

  const noPhrases = [
    'نه',
    'مطمئنی؟',
    'واقعاً؟',
    'یه بار دیگه فکر کن',
    'آخرین شانس',
    'خب باشه... بله بزن دیگه 🥺'
  ];

  let clicks = 0;
  const maxClicks = 6;

  noBtn.addEventListener('click', () => {
    clicks = Math.min(clicks + 1, maxClicks);

    const scaleUp = 1 + clicks * 0.35;
    yesBtn.style.transform = `scale(${scaleUp})`;
    yesBtn.style.transition = 'transform .25s ease';

    const scaleDown = Math.max(1 - clicks * 0.15, 0.15);
    noBtn.style.transform = `scale(${scaleDown})`;
    noBtn.style.transition = 'transform .25s ease';
    noBtn.style.opacity = Math.max(1 - clicks * 0.15, 0.25);

    if (phraseEl) {
      phraseEl.textContent = noPhrases[Math.min(clicks, noPhrases.length - 1)];
    }

    if (clicks >= maxClicks) {
      noBtn.disabled = true;
      noBtn.style.pointerEvents = 'none';
    }
  });
}
