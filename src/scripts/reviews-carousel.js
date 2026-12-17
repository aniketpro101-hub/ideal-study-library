/**
 * IDEAL STUDY LIBRARY — REVIEWS DUAL-MARQUEE & SOCIAL PROOF ENGINE
 * Strictly 5★ & 4★ Verified Google Reviews • No Admin Replies
 * Dual-row opposing direction continuous marquee
 */

let allReviews = [];

export async function initReviewsCarousel() {
  const trackRow1 = document.getElementById('reviews-track-row1');
  const trackRow2 = document.getElementById('reviews-track-row2');
  if (!trackRow1 || !trackRow2) return;

  try {
    const res = await fetch('/data/reviews_dataset.json');
    if (!res.ok) throw new Error('Reviews fetch failed');
    const data = await res.json();
    const raw = data.reviews || [];

    // Filter strictly 5-star and 4-star reviews only
    allReviews = raw.filter(r => (r.rating === 5 || r.rating === 4));

    renderReviews(allReviews);
    initReviewFilterTabs();
  } catch (err) {
    console.warn('Could not load reviews dataset:', err);
  }
}

const THEME_CLASSES = ['theme-lavender', 'theme-gold', 'theme-mint', 'theme-sky', 'theme-rose'];

function createReviewCardHTML(r, idx = 0) {
  const stars = '★'.repeat(r.rating || 5);
  const authorName = r.author || r.author_name || 'Verified Scholar';
  const initial = authorName[0].toUpperCase();
  const reviewText = r.review_text || r.text || '';
  const timeAgo = r.relative_date || r.relative_time_description || 'Recent Review';
  const theme = THEME_CLASSES[idx % THEME_CLASSES.length];

  return `
    <div class="review-card ${theme}">
      <div>
        <div class="review-stars-row">
          ${stars} <span style="font-size: 0.84rem; color: var(--color-wisdom-gold-dark); font-weight: 800; margin-left: 0.4rem;">${r.rating || 5}.0</span>
        </div>
        <p class="review-text-body">"${reviewText}"</p>
      </div>

      <div class="review-author-info">
        <div class="review-avatar-circle">${initial}</div>
        <div>
          <div style="font-weight: 800; color: var(--color-imperial-purple); font-size: 0.95rem;">${authorName}</div>
          <div style="font-size: 0.74rem; color: var(--color-text-muted); font-weight: 600;">${timeAgo} • Verified Google Review</div>
        </div>
      </div>
    </div>
  `;
}

function renderReviews(reviewsToRender) {
  const trackRow1 = document.getElementById('reviews-track-row1');
  const trackRow2 = document.getElementById('reviews-track-row2');
  if (!trackRow1 || !trackRow2) return;

  const validReviews = reviewsToRender.filter(r => (r.rating === 5 || r.rating === 4));
  const half = Math.ceil(validReviews.length / 2);
  const row1Reviews = validReviews.slice(0, half);
  const row2Reviews = validReviews.slice(half);

  // Duplicate for seamless infinite marquee loop
  const r1List = row1Reviews.length > 0 ? [...row1Reviews, ...row1Reviews, ...row1Reviews] : [];
  const r2List = row2Reviews.length > 0 ? [...row2Reviews, ...row2Reviews, ...row2Reviews] : [...r1List];

  trackRow1.innerHTML = r1List.map((r, i) => createReviewCardHTML(r, i)).join('');
  trackRow2.innerHTML = r2List.map((r, i) => createReviewCardHTML(r, i + 2)).join('');
}

function initReviewFilterTabs() {
  const filterBtns = document.querySelectorAll('.review-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      if (filter === 'all') {
        renderReviews(allReviews);
      } else if (filter === 'five_star') {
        renderReviews(allReviews.filter(r => r.rating === 5));
      } else if (filter === 'four_star') {
        renderReviews(allReviews.filter(r => r.rating === 4));
      } else if (filter === 'aspirant') {
        renderReviews(allReviews.filter(r => {
          const content = (r.review_text || r.text || '') + (r.tags ? r.tags.join(' ') : '');
          return /exam|upsc|mpsc|ca|neet|study|silent|peace|desk|library|atmosphere/i.test(content);
        }));
      }
    });
  });
}
