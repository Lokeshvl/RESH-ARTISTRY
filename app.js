const reelsData = [
  {
    tag: '00:45 · SAREE PLEATING',
    title: 'Crisp Kanjeevaram Box-Fold',
    desc: 'Step-by-step pre-pleating and invisible pinning for 10-hour comfort.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCv8zFkLJXqbG10roKYHaQDAIQwlOkFOviguQst0aGlhRLc3_FMBAYxPNdteHu8B2Uyz-Zx7BizkSoPh6JIrfcpawgOC8rRlysdgMcjVFSBetmTqy27tJNT5M0oHei5XlwQdn0iBKPZIK4BZ2xoC2BRrbM6jrGWzA99md_PTPOBxFlH8AFrJmjR_OrjS1P69YyaF7cFTJ9DyhbB75Iu2ZYudbUJI5DLrvJCFSp7DSAvQXjSuopkKDZdzqxUAak',
  },
  {
    tag: '00:52 · BRIDAL SIGNATURE',
    title: 'Muhurtham Morning Glow',
    desc: 'Dewy skin prep, temple jewelry placement, and fresh mogra floral styling.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAxn1IZjFBGpmsIdc1MXFM-pomCSnFk5G8UeGoPZl5RqSEYMzFbFNtBbKFqFMbad6PCSQGBQ4KWtW48igHIENhHn-IcVI_-3lbgE_8uIF3eNtLaDAhrAulfKOV49VGkmQQvxfgBJ01JIJcv2pG32Zlg0rGkENyO1vQk1J8KSbOVAb2zFwcJnkrzyrxdRN5nnIsmXBR_i5AyiqjfjQFiXqdrJlhtv5_Nn6E9nbdNK-QL_Vncoeif7ktOawpz',
  },
  {
    tag: '00:38 · SEMI-BRIDAL',
    title: 'Engagement Soft-Glam',
    desc: 'Luminous lilac-rose shimmer eyes paired with effortless textured waves.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBVLd9BhXT4RFNTEt1Kb_vuoqx-TIq85v46VqKX9Q8tFtPfWkGgz_VpStcUVT6E2FRNBTBYsihN-uco3TnCKltIjxxn_MmHFSu2kxIG4yLkqfG7uT0nmcHnuVmEuwUhYWzUFpK6VzQ6_k4mPDSN0plf0S2Co8KmlJLtz0_rSfCUp3LMWz5wRA-ataze1AVHTDXxZF3o_MMI2pPe2Xgh1hEZcg6Xdm0DKFm_0ELcW7anHqTJ9x42XcLxTw',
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
      btn.classList.add('bg-light-primary', 'text-light-on-primary');
      btn.classList.remove('text-light-on-surface-variant', 'hover:bg-light-surface-container-high');
      panel.removeAttribute('hidden');
    } else {
      btn.classList.remove('bg-light-primary', 'text-light-on-primary');
      btn.classList.add('text-light-on-surface-variant', 'hover:bg-light-surface-container-high');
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
      btn.classList.add('bg-light-primary', 'text-light-on-primary');
      btn.classList.remove('bg-light-surface-container', 'text-light-on-surface-variant');
    } else {
      btn.classList.remove('bg-light-primary', 'text-light-on-primary');
      btn.classList.add('bg-light-surface-container', 'text-light-on-surface-variant');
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
