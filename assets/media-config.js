// ============================================================
// MEDIA CONFIG (OPSIONAL)
// ============================================================
// Website sudah OTOMATIS mendeteksi file jika dinamai:
// assets/photos/1.jpg, 2.jpg, 3.jpg ... dan assets/videos/1.mp4, 2.mp4 ...
// TANPA PERLU MENGUBAH FILE INI!
//
// TAPI, jika kamu ingin memberi caption khusus atau nama file berbeda,
// kamu bisa mengaturnya di bawah ini:

window.CUSTOM_MEDIA_CONFIG = {
  // Jika autoScan bernilai true, website akan otomatis memindai 1.jpg s/d 50.jpg
  autoScan: true,
  maxScan: 30,

  // Daftar foto kustom dengan caption romantis khusus (opsional)
  photos: [
    /* Contoh pemakaian:
    { src: 'assets/photos/1.jpg', caption: 'Momen pertama kali kita nge-date bareng 🥰' },
    { src: 'assets/photos/2.jpg', caption: 'Senyum manis kamu yang selalu bikin candu' },
    */
  ],

  // Daftar video kustom (opsional)
  videos: [
    /* Contoh pemakaian:
    { src: 'assets/videos/1.mp4', caption: 'Tawa renyah kamu yang selalu bikin hari-hariku cerah ✨' }
    */
  ]
};
