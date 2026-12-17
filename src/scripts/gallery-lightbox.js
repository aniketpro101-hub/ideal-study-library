/**
 * IDEAL STUDY LIBRARY — VIRTUAL GALLERY TOUR & FULLSCREEN LIGHTBOX
 */

const GALLERY_PHOTOS = [
  { src: "/images/ideal-study-library-nerul-navi-mumbai-banner.jpg", title: "Chandrai Arcade Welcome", category: "exterior", desc: "Located on 2nd Floor, Chandrai Arcade, just 120 meters from Nerul Railway Station." },
  { src: "/images/ideal-study-library-reception-office-nerul.jpg", title: "Reception & Admin Desk", category: "facilities", desc: "Friendly management by Mrs. Vijaya Rakshe ensuring strict silent decorum and register discipline." },
  { src: "/images/24-7-air-conditioned-study-hall-nerul-navi-mumbai.jpg", title: "Grand 24/7 Air-Conditioned Hall", category: "halls", desc: "Centrally air-cooled, dust-free sanctuary maintaining an optimal 22°C temperature for long study sessions." },
  { src: "/images/private-study-cubicles-with-led-light-navi-mumbai.jpg", title: "Private Cubicles with LED Lights", category: "cubicles", desc: "Individual partitioned study stations giving every student zero visual distraction." },
  { src: "/images/study-desk-with-charging-point-and-lamp-nerul.webp", title: "Workstation with Power Socket & Shelf", category: "cubicles", desc: "Every desk features a dedicated 3-pin laptop socket and personal upper book storage." },
  { src: "/images/ergonomic-seating-study-library-nerul-navi-mumbai.jpg", title: "Ergonomic 360° Swivel Seating", category: "facilities", desc: "High-density foam cushion chairs with lumbar backrest designed for 12+ hour posture support." },
  { src: "/images/quiet-study-hall-nerul-west-navi-mumbai.jpg", title: "Pin-Drop Silence Reading Hall", category: "halls", desc: "Acoustically insulated walls ensuring complete quietude for UPSC, MPSC, and CA preparation." },
  { src: "/images/students-studying-in-study-library-nerul-navi-mumbai.jpg", title: "Focused Competitive Aspirants", category: "halls", desc: "Over 750+ serious scholars preparing side-by-side in high-octane peer motivation." },
  { src: "/images/competitive-exam-reading-hall-students-navi-mumbai.jpg", title: "Deep Focus Academic Atmosphere", category: "halls", desc: "No phone chatter or mobile noise allowed inside study halls — absolute concentration." },
  { src: "/images/best-study-rooms-in-navi-mumbai-ac-hall.jpg", title: "Premium Study Room Ambience", category: "halls", desc: "Bright daylight ambiance and clean air ventilation for fatigue-free study." },
  { src: "/images/spacious-reading-desks-study-library-navi-mumbai.webp", title: "Spacious Reading Desks & Aisles", category: "cubicles", desc: "Generous legroom and wide walking aisles between cubicles for easy movement." },
  { src: "/images/ro-purified-drinking-water-facility-study-library.jpg", title: "RO Purified Water Station", category: "facilities", desc: "Unlimited clean RO drinking water with cold, normal, and warm water options available 24/7." },
  { src: "/images/saraswati-yantra-peaceful-ambience-ideal-library.jpg", title: "Saraswati Yantra Blessing Sanctum", category: "facilities", desc: "A sacred intellectual aura invoking the divine blessings of Goddess Saraswati for academic mastery." }
];

let currentLightboxIndex = 0;

export function initGallery() {
  const trackRow1 = document.getElementById('gallery-track-row1');
  const trackRow2 = document.getElementById('gallery-track-row2');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');

  if (!trackRow1 || !trackRow2) return;

  // Tag with original global index
  const taggedPhotos = GALLERY_PHOTOS.map((p, idx) => ({ ...p, originalIndex: idx }));

  function createCardHTML(photo) {
    return `
      <div class="gallery-item-card" data-index="${photo.originalIndex}">
        <img src="${photo.src}" alt="${photo.title}" class="gallery-item-img" loading="lazy">
        <div class="gallery-item-caption">
          <div style="font-family: var(--font-display); font-weight: 800; font-size: 1.05rem; color: var(--color-imperial-purple);">${photo.title}</div>
          <div style="font-size: 0.82rem; color: var(--color-text-secondary); line-height: 1.45; margin-top: 0.25rem;">${photo.desc}</div>
        </div>
      </div>
    `;
  }

  function renderGallery(photosToRender = taggedPhotos) {
    const half = Math.ceil(photosToRender.length / 2);
    const row1Photos = photosToRender.slice(0, half);
    const row2Photos = photosToRender.slice(half);

    // Duplicate both rows for seamless infinite CSS loop
    const r1List = row1Photos.length > 0 ? [...row1Photos, ...row1Photos, ...row1Photos] : [];
    const r2List = row2Photos.length > 0 ? [...row2Photos, ...row2Photos, ...row2Photos] : [...r1List];

    trackRow1.innerHTML = r1List.map(createCardHTML).join('');
    trackRow2.innerHTML = r2List.map(createCardHTML).join('');

    const cards = document.querySelectorAll('.gallery-item-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.dataset.index, 10);
        openLightbox(idx);
      });
    });
  }

  renderGallery();

  // Category Filter Buttons
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;
      if (cat === 'all') {
        renderGallery(taggedPhotos);
      } else {
        const filtered = taggedPhotos.filter(p => p.category === cat);
        renderGallery(filtered.length > 0 ? filtered : taggedPhotos);
      }
    });
  });

  // Lightbox functions
  function openLightbox(index) {
    currentLightboxIndex = index;
    const photo = GALLERY_PHOTOS[currentLightboxIndex];
    if (lightboxImg) lightboxImg.src = photo.src;
    if (lightboxCaption) {
      lightboxCaption.innerHTML = `<strong>${photo.title}</strong> — ${photo.desc}`;
    }
    if (lightboxModal) lightboxModal.classList.add('active');
  }

  function showNext() {
    currentLightboxIndex = (currentLightboxIndex + 1) % GALLERY_PHOTOS.length;
    openLightbox(currentLightboxIndex);
  }

  function showPrev() {
    currentLightboxIndex = (currentLightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    openLightbox(currentLightboxIndex);
  }

  if (closeBtn) closeBtn.addEventListener('click', () => lightboxModal.classList.remove('active'));
  if (nextBtn) nextBtn.addEventListener('click', showNext);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);

  window.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') lightboxModal.classList.remove('active');
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
}
