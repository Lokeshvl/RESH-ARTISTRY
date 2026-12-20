const reelsData = [
  {
    tag: '00:45 · SAREE PLEATING',
    title: 'Crisp Kanjeevaram Box-Fold',
    desc: 'Step-by-step pre-pleating and invisible pinning for 10-hour comfort.',
    img: './assets/images/saree-pallu-pleat.jpg',
  },
  {
    tag: '00:52 · BRIDAL SIGNATURE',
    title: 'Muhurtham Morning Glow',
    desc: 'Dewy skin prep, temple jewelry placement, and fresh mogra floral styling.',
    img: './assets/images/bridal-muhurtham.jpg',
  },
  {
    tag: '00:38 · SEMI-BRIDAL',
    title: 'Engagement Soft-Glam',
    desc: 'Luminous lilac-rose shimmer eyes paired with effortless textured waves.',
    img: './assets/images/engagement-soft-glam.jpg',
  },
];

function openReelModal(index) {
  const reel = reelsData[index] || reelsData[0];
  document.getElementById('reelModalTag').textContent = reel.tag;
  document.getElementById('reelModalTitle').textContent = reel.title;
  document.getElementById('reelModalDesc').textContent = reel.desc;
  document.getElementById('reelModalImg').src = reel.img;
  document.getElementById('reelModal').classList.remove('hidden');
}

function closeReelModal() {
  document.getElementById('reelModal').classList.add('hidden');
}

function switchServiceTab(tier) {
  const tabs = ['bridal', 'semi', 'non'];
  tabs.forEach((t) => {
    const btn = document.getElementById('tab-' + t);
    const panel = document.getElementById('panel-' + t);
    const active = t === tier;
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
    btn.setAttribute('tabindex', active ? '0' : '-1');
    if (active) {
      btn.classList.add('bg-dark-primary', 'text-dark-on-primary');
      btn.classList.remove('text-dark-on-surface-variant', 'hover:bg-[#153826]');
      panel.removeAttribute('hidden');
    } else {
      btn.classList.remove('bg-dark-primary', 'text-dark-on-primary');
      btn.classList.add('text-dark-on-surface-variant', 'hover:bg-[#153826]');
      panel.setAttribute('hidden', '');
    }
  });
}

function filterGallery(cat) {
  document.querySelectorAll('.gallery-item').forEach((el) => {
    if (cat === 'all' || el.dataset.category === cat) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
  document.querySelectorAll('.gallery-filter').forEach((btn) => {
    const isSelected = btn.getAttribute('onclick').includes("'" + cat + "'");
    if (isSelected) {
      btn.classList.add('bg-dark-primary', 'text-dark-on-primary');
      btn.classList.remove('bg-[#153826]', 'text-dark-on-surface-variant');
    } else {
      btn.classList.remove('bg-dark-primary', 'text-dark-on-primary');
      btn.classList.add('bg-[#153826]', 'text-dark-on-surface-variant');
    }
  });
}

function prefillEnquiry(serviceName) {
  const select = document.getElementById('serviceSelect');
  select.value = serviceName;
  document.getElementById('enquiry').scrollIntoView({ behavior: 'smooth' });
}

function submitEnquiry(e) {
  e.preventDefault();
  document.getElementById('enquiryStatus').classList.remove('hidden');
  e.target.reset();
}

// Close reel modal on backdrop click or Escape key
const reelModalEl = document.getElementById('reelModal');
if (reelModalEl) {
  reelModalEl.addEventListener('click', (e) => {
    if (e.target === reelModalEl) {
      closeReelModal();
    }
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && reelModalEl && !reelModalEl.classList.contains('hidden')) {
    closeReelModal();
  }
});

// Scroll-reveal animations using IntersectionObserver
const revealElements = document.querySelectorAll('.reveal-on-scroll');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('reveal-visible'));
}
