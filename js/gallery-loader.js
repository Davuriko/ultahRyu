/**
 * Auto-detecting Gallery Loader
 * Otomatis mendeteksi foto & video di folder assets/photos dan assets/videos
 * tanpa perlu mengubah kode HTML / JavaScript.
 */

class SmartGallery {
  constructor() {
    this.photos = [];
    this.videos = [];
    this.maxPhotosToScan = 30;
    this.maxVideosToScan = 15;
    this.supportedImgExts = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'PNG', 'JPEG', 'WEBP'];
    this.supportedVideoExts = ['mp4', 'webm', 'MP4', 'WEBM'];
    this.galleryContainer = document.getElementById('mediaGalleryGrid');
    this.lightbox = document.getElementById('mediaLightbox');
    this.lightboxContent = document.getElementById('lightboxMediaContainer');
    this.lightboxCaption = document.getElementById('lightboxCaption');
    this.activeFilter = 'all'; // all | photos | videos
    
    this.init();
  }

  async init() {
    this.setupFilters();
    this.setupLightbox();
    this.setupLiveUpload();
    await this.scanMedia();
    this.render();
  }

  // Cek apakah file gambar ada
  testImage(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ success: true, url, width: img.naturalWidth, height: img.naturalHeight });
      img.onerror = () => resolve({ success: false });
      img.src = url;
    });
  }

  // Cek apakah file video ada
  testVideo(url) {
    return new Promise((resolve) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => resolve({ success: true, url });
      video.onerror = () => resolve({ success: false });
      // timeout fallback in case of CORS or slow load
      setTimeout(() => resolve({ success: false }), 2500);
      video.src = url;
    });
  }

  async scanMedia() {
    const config = window.CUSTOM_MEDIA_CONFIG || {};
    
    // 1. Ambil dari config jika disediakan
    if (Array.isArray(config.photos) && config.photos.length > 0) {
      config.photos.forEach((item, index) => {
        this.photos.push({
          type: 'photo',
          src: item.src || item,
          caption: item.caption || `Kenangan Manis #${index + 1}`
        });
      });
    }

    if (Array.isArray(config.videos) && config.videos.length > 0) {
      config.videos.forEach((item, index) => {
        this.videos.push({
          type: 'video',
          src: item.src || item,
          caption: item.caption || `Video Kenangan #${index + 1}`
        });
      });
    }

    // 2. Scan otomatis (Sequential scanning 1..max)
    const scanLimit = config.maxScan || this.maxPhotosToScan;
    
    // Scanning foto
    const photoPromises = [];
    for (let i = 1; i <= scanLimit; i++) {
      for (const ext of this.supportedImgExts) {
        const path = `assets/photos/${i}.${ext}`;
        // Jangan duplikat jika sudah ada di config
        if (!this.photos.some(p => p.src === path)) {
          photoPromises.push(
            this.testImage(path).then(res => {
              if (res.success) {
                return {
                  type: 'photo',
                  index: i,
                  src: res.url,
                  caption: `Momen Kenangan #${i} 💛`
                };
              }
              return null;
            })
          );
        }
      }
    }

    // Scanning video
    const videoPromises = [];
    for (let i = 1; i <= this.maxVideosToScan; i++) {
      for (const ext of this.supportedVideoExts) {
        const path = `assets/videos/${i}.${ext}`;
        if (!this.videos.some(v => v.src === path)) {
          videoPromises.push(
            this.testVideo(path).then(res => {
              if (res.success) {
                return {
                  type: 'video',
                  index: i,
                  src: res.url,
                  caption: `Video Momen #${i} ✨`
                };
              }
              return null;
            })
          );
        }
      }
    }

    const [foundPhotos, foundVideos] = await Promise.all([
      Promise.all(photoPromises),
      Promise.all(videoPromises)
    ]);

    foundPhotos.filter(Boolean).forEach(p => this.photos.push(p));
    foundVideos.filter(Boolean).forEach(v => this.videos.push(v));

    // Urutkan berdasarkan index
    this.photos.sort((a, b) => (a.index || 0) - (b.index || 0));
    this.videos.sort((a, b) => (a.index || 0) - (b.index || 0));
  }

  render() {
    if (!this.galleryContainer) return;
    this.galleryContainer.innerHTML = '';

    let items = [];
    if (this.activeFilter === 'all') {
      items = [...this.photos, ...this.videos];
    } else if (this.activeFilter === 'photos') {
      items = this.photos;
    } else if (this.activeFilter === 'videos') {
      items = this.videos;
    }

    // Jika belum ada foto/video yang dimasukkan, tampilkan kartu ilustrasi manis
    if (items.length === 0) {
      this.renderPlaceholders();
      return;
    }



    items.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'gallery-card';
      card.style.animationDelay = `${idx * 0.08}s`;

      if (item.type === 'photo') {
        card.innerHTML = `
          <div class="gallery-media-wrapper">
            <img src="${item.src}" alt="${item.caption}" loading="lazy" class="gallery-img">
            <div class="gallery-badge photo-badge">📷 Foto</div>
          </div>
          <div class="gallery-info">
            <p class="gallery-caption">${item.caption}</p>
          </div>
        `;
      } else {
        card.innerHTML = `
          <div class="gallery-media-wrapper video-wrapper">
            <video src="${item.src}" preload="metadata" class="gallery-video" muted playsinline></video>
            <div class="video-play-overlay">
              <span class="play-icon">▶</span>
            </div>
            <div class="gallery-badge video-badge">🎬 Video</div>
          </div>
          <div class="gallery-info">
            <p class="gallery-caption">${item.caption}</p>
          </div>
        `;
      }

      card.addEventListener('click', () => this.openLightbox(item));
      this.galleryContainer.appendChild(card);
    });
  }

  renderPlaceholders() {
    const placeholders = [
      {
        type: 'photo',
        src: 'assets/nailong/nailong-cake.svg',
        caption: 'Momen Ulang Tahun Spesial Rahayu 🎂💛'
      },
      {
        type: 'photo',
        src: 'assets/nailong/nailong-love.svg',
        caption: 'Peluk Hangat Cinta Sejak 07 Juni 2025 🥰'
      },
      {
        type: 'photo',
        src: 'assets/nailong/nailong-happy.svg',
        caption: 'Tawa Lepas Bersama Ryu Tersayang ✨'
      },
      {
        type: 'photo',
        src: 'assets/nailong/nailong-hug.svg',
        caption: 'Selalu Ada untuk Menemani Setiap Langkahmu 🤗'
      }
    ];

    placeholders.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'gallery-card placeholder-card';
      card.style.animationDelay = `${idx * 0.1}s`;
      card.innerHTML = `
        <div class="gallery-media-wrapper placeholder-wrapper">
          <img src="${item.src}" alt="${item.caption}" class="gallery-img placeholder-img">
          <div class="gallery-badge sample-badge">✨ Kenangan</div>
        </div>
        <div class="gallery-info">
          <p class="gallery-caption">${item.caption}</p>
        </div>
      `;
      card.addEventListener('click', () => this.openLightbox(item));
      this.galleryContainer.appendChild(card);
    });


  }

  setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.dataset.filter;
        this.render();
      });
    });
  }

  setupLightbox() {
    if (!this.lightbox) return;

    const closeBtn = document.getElementById('closeLightbox');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeLightbox());
    }

    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) {
        this.closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.lightbox.classList.contains('active')) {
        this.closeLightbox();
      }
    });
  }

  openLightbox(item) {
    if (!this.lightbox || !this.lightboxContent) return;

    this.lightboxContent.innerHTML = '';
    if (item.type === 'photo') {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.caption;
      img.className = 'lightbox-media zoom-in';
      this.lightboxContent.appendChild(img);
    } else {
      const video = document.createElement('video');
      video.src = item.src;
      video.controls = true;
      video.autoplay = true;
      video.className = 'lightbox-media';
      video.playsInline = true;
      this.lightboxContent.appendChild(video);
    }

    if (this.lightboxCaption) {
      this.lightboxCaption.textContent = item.caption || '';
    }

    this.lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Spawn floating love particles on preview
    if (window.spawnHearts) {
      window.spawnHearts(5);
    }
  }

  closeLightbox() {
    if (!this.lightbox) return;
    this.lightbox.classList.remove('active');
    document.body.style.overflow = '';
    if (this.lightboxContent) {
      const video = this.lightboxContent.querySelector('video');
      if (video) video.pause();
      this.lightboxContent.innerHTML = '';
    }
  }

  // Memungkinkan upload langsung saat buka dari HP untuk preview instan
  setupLiveUpload() {
    const fileInput = document.getElementById('liveMediaInput');
    if (!fileInput) return;

    fileInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files);
      if (files.length === 0) return;

      files.forEach((file, index) => {
        const fileUrl = URL.createObjectURL(file);
        const isVideo = file.type.startsWith('video');

        if (isVideo) {
          this.videos.unshift({
            type: 'video',
            src: fileUrl,
            caption: file.name.replace(/\.[^/.]+$/, '') || `Video Baru #${index + 1}`
          });
        } else {
          this.photos.unshift({
            type: 'photo',
            src: fileUrl,
            caption: file.name.replace(/\.[^/.]+$/, '') || `Foto Baru #${index + 1}`
          });
        }
      });

      this.render();
      if (window.triggerToast) {
        window.triggerToast(`Berhasil memuat ${files.length} foto/video! 💛`);
      }
    });
  }
}

// Inisialisasi galeri saat DOM siap
document.addEventListener('DOMContentLoaded', () => {
  window.galleryApp = new SmartGallery();
});
