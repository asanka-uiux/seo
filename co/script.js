/* ── Blog carousel ─────────────────────────────────────────── */
const BLOG_POSTS = [
  {
    category: 'Style',
    title: 'How to Choose the Right Wheel Finish',
    excerpt: 'Chrome, matte black, or brushed aluminum? A guide to selecting the perfect wheel finish for your truck build.',
    img: 'assets/blog1.webp'
  },
  {
    category: 'Fitment',
    title: '5 Best Mud Terrain Tires for 2026',
    excerpt: 'Everything you need to know about choosing the right mud terrain tire for your specific truck and terrain.',
    img: 'assets/blog2.webp'
  },
  {
    category: 'Suspension',
    title: 'The Ultimate Guide to Truck Lift Kits',
    excerpt: 'Everything you need to know about suspension geometry, driveline angles, and choosing the right lift.',
    img: 'assets/blog1.webp'
  },
  {
    category: 'Style',
    title: 'How to Choose the Right Wheel Finish',
    excerpt: 'Chrome, matte black, or brushed aluminum? A guide to selecting the perfect wheel finish for your build.',
    img: 'assets/blog2.webp'
  },
  {
    category: 'Performance',
    title: "Offset vs Backspacing: What's the Difference?",
    excerpt: 'Understanding the difference between wheel offset and backspacing is crucial for proper fitment on your truck.',
    img: 'assets/blog1.webp'
  },
  {
    category: 'Tires',
    title: 'All-Terrain vs Mud-Terrain Tires',
    excerpt: 'Not sure which tire type is right for your build? We break down the pros and cons of each option.',
    img: 'assets/blog2.webp'
  },
  {
    category: 'Suspension',
    title: 'Leveling Kits: Everything You Need to Know',
    excerpt: "A leveling kit can transform the look and performance of your truck. Here's what you need to know before buying.",
    img: 'assets/blog1.webp'
  },
  {
    category: 'Style',
    title: 'Top 10 Wheel Brands for 2026',
    excerpt: "We've rounded up the best aftermarket wheel brands for trucks, SUVs, and off-road vehicles this year.",
    img: 'assets/blog2.webp'
  }
];

const PER_PAGE = 4;
let page = 0;
const grid = document.getElementById('blog-grid');
const arrowSVG = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const prevBtn = document.getElementById('blog-prev');
const nextBtn = document.getElementById('blog-next');
const maxPage = Math.ceil(BLOG_POSTS.length / PER_PAGE) - 1;

function cardHTML(p) {
  return `
    <div class="blog-card">
      <div class="blog-img-wrap">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
      </div>
      <div class="blog-body">
        <span class="blog-cat">${p.category}</span>
        <h4 class="blog-ttl">${p.title}</h4>
        <p class="blog-exc">${p.excerpt}</p>
        <a href="#" class="read-more">Read full article ${arrowSVG}</a>
      </div>
    </div>`;
}

function renderBlog() {
  const start = page * PER_PAGE;
  grid.innerHTML = BLOG_POSTS.slice(start, start + PER_PAGE).map(cardHTML).join('');
  prevBtn.disabled = page === 0;
  nextBtn.disabled = page === maxPage;
}

// Fade the grid out, swap the page, fade it back in (matches the .22s CSS transition)
function goToPage(next) {
  if (next === page || next < 0 || next > maxPage) return;
  page = next;
  grid.classList.add('is-fading');
  setTimeout(() => {
    renderBlog();
    grid.classList.remove('is-fading');
  }, 220);
}

prevBtn.addEventListener('click', () => goToPage(page - 1));
nextBtn.addEventListener('click', () => goToPage(page + 1));

renderBlog();

/* ── Newsletter form ────────────────────────────────────────── */
document.querySelector('.nl-btn').addEventListener('click', () => {
  const input = document.querySelector('.nl-input');
  if (input.value && input.value.includes('@')) {
    alert('Thank you for subscribing!');
    input.value = '';
  } else {
    input.focus();
  }
});

/* ── Hero search ─────────────────────────────────────────────── */
document.querySelector('.hero-search-wrap .search-btn').addEventListener('click', () => {
  const q = document.querySelector('.hero-search-wrap input').value.trim();
  if (q) alert(`Searching for: ${q}`);
});

document.querySelector('.hero-search-wrap input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const q = e.target.value.trim();
    if (q) alert(`Searching for: ${q}`);
  }
});

/* ── Header search (new co-header) ───────────────────────────── */
const coSearchInput = document.querySelector('.co-search input');
const coSearchBtn   = document.querySelector('.co-search-btn');
function coSearch() {
  const q = coSearchInput?.value.trim();
  if (q) alert(`Searching for: ${q}`);
}
coSearchBtn?.addEventListener('click', coSearch);
coSearchInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') coSearch(); });
