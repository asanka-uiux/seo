/* ============================================================================
   guide-media.js
   Appends a "Related Videos" + "Related Articles" block to the END of every
   guide section (after its FAQ list). Content is chosen per topic, with a
   general fallback.

   ── HOW TO EDIT ────────────────────────────────────────────────────────────
   • GUIDE_MEDIA.general   → shown on the Introduction section AND on any
                             section that has no entry in GUIDE_MEDIA.sections.
   • GUIDE_MEDIA.sections  → topic-specific content. The key must match the
                             section id (same value as the sidebar button's
                             data-target). Valid ids on this page:
                                introduction, wheel-size, wheel-diameter,
                                wheel-width, wheel-finish, bolt-pattern,
                                wheel-offsets, wheel-material
                             Any id you leave out simply uses `general`.

   • A video entry:  { id: 'YOUTUBE_VIDEO_ID', title: '...' }
       - The thumbnail and watch link are built from the id automatically.
       - To use a non-YouTube thumbnail/link, add: thumb: '...', url: '...'
   • A blog entry:   { category, title, excerpt, img, url }
       - img: local path (e.g. 'assets/blog1.webp') or full URL
       - url: link to the article

   ⚠️  The entries below are PLACEHOLDERS (they reuse existing demo videos and
       blog images). Replace them with the real videos/articles per topic.
   ========================================================================== */
(function () {
  'use strict';

  const CONFIG = {
    youtubeChannel:   'https://www.youtube.com/@CustomOffsetsTV',
    videosPerSection: 4,   // how many video cards to show (4-up row)
    blogsPerPage:     4    // articles per page (front-page style pager)
  };

  const GUIDE_MEDIA = {

    /* ── Fallback: general wheel content ─────────────────────────────────── */
    general: {
      videos: [
        { id: 'aPNH17aiNTk', title: 'Building a 2023 Chevy Silverado 1500 | Full Transformation' },
        { id: 'FUsRfJypl0g', title: "What's the Best Stance for Your Truck?" },
        { id: 'aakzaGnAYxc', title: 'Which Aftermarket Wheel Rides BEST?' },
        { id: 'mRcU-h8tj0M', title: 'Budget vs Expensive Leveling Kits | Worth It?' }
      ],
      blogs: [
        { category: 'Style',       title: 'Top 10 Wheel Brands for 2026',            excerpt: "We've rounded up the best aftermarket wheel brands for trucks this year.",           img: 'assets/blog1.webp', url: '#' },
        { category: 'Fitment',     title: "Offset vs Backspacing: What's the Difference?", excerpt: 'Two measurements everyone confuses — here is how they actually differ.',        img: 'assets/blog2.webp', url: '#' },
        { category: 'Style',       title: 'How to Choose the Right Wheel Finish',    excerpt: 'Chrome, matte black, or brushed aluminum? A guide to picking the perfect finish.',   img: 'assets/blog3.jpg',  url: '#' },
        { category: 'Guide',       title: 'Steel vs Alloy vs Forged Wheels',         excerpt: 'The pros, cons, and price of every major truck wheel material explained.',          img: 'assets/blog4.png',  url: '#' },
        { category: 'Fitment',     title: 'Understanding Truck Bolt Patterns',       excerpt: 'How to read, measure, and match the bolt pattern on your truck.',                   img: 'assets/blog1.webp', url: '#' },
        { category: 'Performance', title: 'How Wheel Width Changes Your Stance',     excerpt: 'Going wider transforms the look — but there are trade-offs to know first.',         img: 'assets/blog2.webp', url: '#' },
        { category: 'Buying',      title: 'Truck Wheel Sizing 101',                  excerpt: 'Everything a first-time buyer needs to know before ordering wheels.',               img: 'assets/blog3.jpg',  url: '#' },
        { category: 'Care',        title: 'Cleaning & Protecting Your Wheel Finish', excerpt: 'Keep your wheels looking new with the right products and routine.',                 img: 'assets/blog4.png',  url: '#' }
      ]
    },

    /* ── Topic-specific overrides ────────────────────────────────────────── */
    sections: {

      'wheel-size': {
        videos: [
          { id: 'aPNH17aiNTk', title: 'Truck Wheel Size Explained | Custom Offsets' },
          { id: 'FUsRfJypl0g', title: 'How to Read a Wheel Size Number' },
          { id: 'aakzaGnAYxc', title: 'Most Popular Show Truck Wheel Sizes' },
          { id: 'mRcU-h8tj0M', title: 'Big Wheels vs Small Wheels: Which Wins?' }
        ],
        blogs: [
          { category: 'Guide',       title: 'Truck Wheel Sizing 101',              excerpt: 'The complete beginner guide to sizing wheels for your truck.',              img: 'assets/blog1.webp', url: '#' },
          { category: 'Fitment',     title: 'How to Read a Wheel Size Number',     excerpt: 'What "22x10" actually means and how to use it when shopping.',              img: 'assets/blog2.webp', url: '#' },
          { category: 'Style',       title: 'Most Popular Show Truck Wheel Sizes', excerpt: 'The diameters and widths that dominate the show scene right now.',           img: 'assets/blog3.jpg',  url: '#' },
          { category: 'Performance', title: 'Are Bigger Wheels Always Better?',    excerpt: 'The real pros and cons of going up in size on a truck.',                    img: 'assets/blog4.png',  url: '#' }
        ]
      },

      'wheel-diameter': {
        videos: [
          { id: 'aPNH17aiNTk', title: 'Truck Wheel Diameter Explained' },
          { id: 'FUsRfJypl0g', title: 'How Diameter Affects Ride & Performance' },
          { id: 'aakzaGnAYxc', title: 'Can You Run a Larger Diameter?' },
          { id: 'mRcU-h8tj0M', title: 'Diameter vs Width: What Matters More' }
        ],
        blogs: [
          { category: 'Guide',       title: 'Picking the Right Wheel Diameter',    excerpt: 'How to choose a diameter for your terrain, build, and budget.',             img: 'assets/blog1.webp', url: '#' },
          { category: 'Performance', title: 'How Diameter Affects Ride & MPG',     excerpt: 'The way wheel diameter changes comfort, economy, and handling.',            img: 'assets/blog2.webp', url: '#' },
          { category: 'Fitment',     title: 'Can You Run a Larger Diameter?',      excerpt: 'What it takes to upsize safely — clearance, gearing, and more.',             img: 'assets/blog3.jpg',  url: '#' },
          { category: 'Buying',      title: 'Diameter vs Width: What Matters More', excerpt: 'Which measurement to prioritize when the two compete.',                    img: 'assets/blog4.png',  url: '#' }
        ]
      },

      'wheel-offsets': {
        videos: [
          { id: 'aPNH17aiNTk', title: 'Wheel Offset Explained' },
          { id: 'FUsRfJypl0g', title: 'Offset vs Backspacing' },
          { id: 'aakzaGnAYxc', title: 'How Offset Changes Your Stance' },
          { id: 'mRcU-h8tj0M', title: 'Negative vs Positive Offset' }
        ],
        blogs: [
          { category: 'Guide',   title: 'Wheel Offset Explained',            excerpt: 'Positive, negative, zero — what the numbers do to your fitment.',            img: 'assets/blog1.webp', url: '#' },
          { category: 'Fitment', title: "Offset vs Backspacing",             excerpt: 'The difference between the two, and why you need both.',                     img: 'assets/blog2.webp', url: '#' },
          { category: 'Style',   title: 'How Offset Changes Your Stance',    excerpt: 'Dialing in flush, tucked, or aggressive with the right offset.',             img: 'assets/blog3.jpg',  url: '#' },
          { category: 'Buying',  title: 'Choosing Offset for Your Truck',    excerpt: 'How to match offset to your wheel width and suspension.',                    img: 'assets/blog4.png',  url: '#' }
        ]
      }

      // Add wheel-width, wheel-finish, bolt-pattern, wheel-material here to give
      // them their own videos/blogs. Until then, they use `general`.

    }
  };

  /* ========================================================================
     RENDERING — no need to edit below this line
     ======================================================================== */

  const YT_WATCH = id => 'https://www.youtube.com/watch?v=' + id;
  const YT_THUMB = id => 'https://img.youtube.com/vi/' + id + '/hqdefault.jpg';

  const PLAY_SVG  = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="#101828" width="18" height="18"><polygon points="5,3 19,12 5,21"/></svg>';
  const ARROW_SVG = '<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEV_L    = '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEV_R    = '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const YT_ICON   = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="16" height="16"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" fill="#ff0000"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#fff"/></svg>';

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function videoCard(v) {
    const url   = v.url   || YT_WATCH(v.id);
    const thumb = v.thumb || YT_THUMB(v.id);
    return '<a class="rm-video" href="' + esc(url) + '" target="_blank" rel="noopener">' +
        '<span class="rm-video-thumb">' +
          '<img class="thumb" src="' + esc(thumb) + '" alt="' + esc(v.title) + '" loading="lazy" />' +
          '<span class="rm-play">' + PLAY_SVG + '</span>' +
        '</span>' +
        '<span class="rm-video-title">' + esc(v.title) + '</span>' +
      '</a>';
  }

  function blogCard(b) {
    return '<div class="blog-card">' +
        '<div class="blog-img-wrap"><img src="' + esc(b.img) + '" alt="' + esc(b.title) + '" loading="lazy" /></div>' +
        '<div class="blog-body">' +
          '<span class="blog-cat">' + esc(b.category) + '</span>' +
          '<h4 class="blog-ttl">' + esc(b.title) + '</h4>' +
          '<p class="blog-exc">' + esc(b.excerpt) + '</p>' +
          '<a href="' + esc(b.url || '#') + '" class="read-more">Read full article ' + ARROW_SVG + '</a>' +
        '</div>' +
      '</div>';
  }

  function buildRelated(data) {
    const videos = (data.videos || []).slice(0, CONFIG.videosPerSection);
    const blogs  = data.blogs || [];
    if (!videos.length && !blogs.length) return null;

    const wrap = document.createElement('div');
    wrap.className = 'guide-related';

    let html = '';

    if (videos.length) {
      html +=
        '<section class="rm-block">' +
          '<div class="rm-head">' +
            '<h3 class="rm-title">Related Videos</h3>' +
            '<a class="rm-more" href="' + esc(CONFIG.youtubeChannel) + '" target="_blank" rel="noopener">' +
              YT_ICON + 'Visit our channel ' + ARROW_SVG +
            '</a>' +
          '</div>' +
          '<div class="rm-videos">' + videos.map(videoCard).join('') + '</div>' +
        '</section>';
    }

    if (blogs.length) {
      const pages = Math.ceil(blogs.length / CONFIG.blogsPerPage);
      const nav = pages > 1
        ? '<div class="blog-nav">' +
            '<button class="blog-btn rm-prev" aria-label="Previous articles">' + CHEV_L + '</button>' +
            '<button class="blog-btn rm-next" aria-label="Next articles">' + CHEV_R + '</button>' +
          '</div>'
        : '';
      html +=
        '<section class="rm-block rm-articles">' +
          '<div class="rm-head">' +
            '<h3 class="rm-title">Related Articles</h3>' +
            nav +
          '</div>' +
          '<div class="blog-grid"></div>' +
        '</section>';
    }

    wrap.innerHTML = html;

    /* ── Article pagination (front-page behaviour) ── */
    if (blogs.length) {
      const grid    = wrap.querySelector('.rm-articles .blog-grid');
      const prev    = wrap.querySelector('.rm-prev');
      const next    = wrap.querySelector('.rm-next');
      const perPage = CONFIG.blogsPerPage;
      const maxPage = Math.ceil(blogs.length / perPage) - 1;
      let page = 0;

      const render = () => {
        const start = page * perPage;
        grid.innerHTML = blogs.slice(start, start + perPage).map(blogCard).join('');
        if (prev) prev.disabled = page === 0;
        if (next) next.disabled = page === maxPage;
      };
      const go = n => {
        if (n < 0 || n > maxPage || n === page) return;
        page = n;
        grid.classList.add('is-fading');
        setTimeout(() => { render(); grid.classList.remove('is-fading'); }, 220);
      };
      if (prev) prev.addEventListener('click', () => go(page - 1));
      if (next) next.addEventListener('click', () => go(page + 1));
      render();
    }

    return wrap;
  }

  function init() {
    document.querySelectorAll('.guide-section').forEach(section => {
      // Guard against double-injection
      if (section.querySelector(':scope > .guide-related')) return;
      const data =
        (GUIDE_MEDIA.sections && GUIDE_MEDIA.sections[section.id]) ||
        GUIDE_MEDIA.general;
      if (!data) return;
      const block = buildRelated(data);
      if (block) section.appendChild(block);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
