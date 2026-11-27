/**
 * Love Counter & Birthday Status
 * Pacaran sejak: 07 Juni 2025
 * Ulang Tahun: 28 November 2026
 */

class LoveCounter {
  constructor() {
    // Tanggal jadian: 07 Juni 2025 00:00:00 WIB
    this.startDate = new Date('2025-06-07T00:00:00+07:00');
    // Tanggal ulang tahun: 28 November
    this.bdayMonth = 10; // November (0-indexed: 10 = Nov)
    this.bdayDate = 28;

    this.daysEl = document.getElementById('countDays');
    this.hoursEl = document.getElementById('countHours');
    this.minutesEl = document.getElementById('countMinutes');
    this.secondsEl = document.getElementById('countSeconds');
    this.totalHoursEl = document.getElementById('totalHoursSummary');
    this.bdayBannerEl = document.getElementById('bdayCelebrationBanner');

    this.init();
  }

  init() {
    this.updateTick();
    setInterval(() => this.updateTick(), 1000);
    this.checkBirthdayStatus();
  }

  updateTick() {
    const now = new Date();
    const diffMs = now - this.startDate;

    if (diffMs < 0) {
      // Jika waktu sekarang sebelum tanggal mulai (safety fallback)
      return;
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    const remHours = totalHours % 24;
    const remMinutes = totalMinutes % 60;
    const remSeconds = totalSeconds % 60;

    if (this.daysEl) this.daysEl.textContent = totalDays.toLocaleString('id-ID');
    if (this.hoursEl) this.hoursEl.textContent = String(remHours).padStart(2, '0');
    if (this.minutesEl) this.minutesEl.textContent = String(remMinutes).padStart(2, '0');
    if (this.secondsEl) this.secondsEl.textContent = String(remSeconds).padStart(2, '0');

    if (this.totalHoursEl) {
      this.totalHoursEl.textContent = `${totalHours.toLocaleString('id-ID')} jam penuh tawa & rindu`;
    }
  }

  checkBirthdayStatus() {
    const now = new Date();
    const isToday = now.getMonth() === this.bdayMonth && now.getDate() === this.bdayDate;

    if (isToday && this.bdayBannerEl) {
      this.bdayBannerEl.innerHTML = `
        <div class="bday-badge-live pulse-anim">
          <span>🎉 TODAY IS YOUR SPECIAL DAY! 🎂</span>
        </div>
      `;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.loveCounter = new LoveCounter();
});
