/**
 * ============================================================================
 * SOCIAL_LINKS CONFIGURATION
 * ============================================================================
 * নিচের লিংকগুলো পরিবর্তন করে আপনার আসল সোশ্যাল মিডিয়া, ইমেইল ও ওয়েবসাইটের URL বসান।
 */
const SOCIAL_LINKS = {
  personalEmail: 'abdullahalmahir.into@gmail.com',
  personalFacebook: 'https://www.facebook.com/mdmahir945',
  mahirVisualsFB: 'https://www.facebook.com/profile.php?id=61558762796955',
  mahirZoneYT: 'https://www.youtube.com/@MahirZone10',
  mahirZoneFB: 'https://www.facebook.com/profile.php?id=61595590607606',
  mahirZoneGroup: 'https://www.facebook.com/share/g/19xyZ18cf7/',
  ucPodcastYT: 'https://www.youtube.com/', // <-- আপনার UC Podcast YouTube লিংক দিন
  ucPodcastFB: 'https://www.facebook.com/', // <-- আপনার UC Podcast Facebook লিংক দিন
  nihonWebsite: 'https://mahirsensei1.github.io/nihongo/',
  mahirSpeakWebsite: 'https://mahir-speak.netlify.app/',
};

(() => {
  'use strict';

  const TRANSLATIONS = {
    en: {
      navCreations: 'Creations',
      navPodcast: 'Podcast',
      navWebsite: 'Website',
      navContact: 'Contact',
      themeWarm: 'Warm',
      themeLight: 'Light',
      themeDark: 'Dark',
      heroName: 'Abdullah Al Mahir',
      engEyebrow: 'Discipline 01',
      engTitle: 'Mechanical Engineer',
      engDesc:
        'Driven by analytical precision and structured problem-solving — applying mechanical systems thinking and engineering discipline to design practical, real-world solutions.',
      vidEyebrow: 'Primary Craft',
      vidTitleHtml: 'Video Editor, Content Creator <span class="ampersand-italic">&amp;</span> Website Developer',
      vidDesc:
        'Transforming raw footage into high-retention visual stories and building clean, interactive websites — blending cinematic pacing, creative direction, and modern web craft.',
      connectLabel: 'Connect',
      emailShort: 'Email',
      personalFbShort: 'Facebook',
      creationsEyebrow: '02 / Personal Creations',
      creationsTitle: 'Visual Stories & Channels',
      mvCardDesc: 'Cinematic edits, visual storytelling & creative direction.',
      mzCardDesc: 'YouTube Channel, Facebook Page & community group hub.',
      podcastEyebrow: '01 / Podcast',
      podcastSectionTitle: 'Conversations Unfiltered',
      podcastBadge: 'Co-hosted Duo',
      podcastKicker: 'Audio & Video Series',
      podcastDesc:
        'Honest, unscripted conversations on creativity, engineering, life, and modern digital culture—co-hosted as a duo.',
      podcastCta: 'Listen & Watch',
      websiteEyebrow: '03 / My Websites',
      websiteSectionTitle: 'Featured Web Projects',
      nihonLive: 'Live',
      nihonKicker: 'Japanese Learning',
      nihonTitle: 'Nihongo — Japanese Learning',
      nihonDesc:
        'A clean, lightweight Japanese learning platform crafted for effortless daily practice—open directly in your browser with no sign-in required.',
      speakLive: 'Live',
      speakKicker: 'English Vocabulary',
      speakTitle: 'Mahir Speak — Daily Vocabulary',
      speakDesc:
        'Learn 10 new English words every day in a clean, interactive space—sign in with Gmail to unlock and track everything inside.',
      visitWebsite: 'Visit Website',
      contactEyebrow: 'Get in Touch',
      contactSectionEyebrow: '04 / Contact',
      contactTitle: 'Contact Abdullah Al Mahir',
      contactSubtitle: 'Reach out directly via email or connect on Facebook.',
      directEmailLabel: 'Direct Email',
      personalFbLabel: 'Personal Facebook',
      copyBtn: 'Copy',
      copiedBtn: 'Copied!',
    },
    bn: {
      navCreations: 'ক্রিয়েশনস',
      navPodcast: 'পডকাস্ট',
      navWebsite: 'ওয়েবসাইট',
      navContact: 'যোগাযোগ',
      themeWarm: 'ওয়ার্ম',
      themeLight: 'লাইট',
      themeDark: 'ডার্ক',
      heroName: 'আবদুল্লাহ আল মাহির',
      engEyebrow: 'ডিসিপ্লিন ০১',
      engTitle: 'মেকানিক্যাল ইঞ্জিনিয়ার',
      engDesc:
        'বিশ্লেষণাত্মক দক্ষতা ও সুশৃঙ্খল সমস্যা-সমাধানের মানসিকতায় পরিচালিত — মেকানিক্যাল সিস্টেমস থিংকিং ও প্রকৌশলগত শৃঙ্খলা প্রয়োগ করে বাস্তবসম্মত ও কার্যকর সমাধান তৈরি করি।',
      vidEyebrow: 'প্রধান দক্ষতা',
      vidTitleHtml: 'ভিডিও এডিটর, কনটেন্ট ক্রিয়েটর <span class="ampersand-italic">&amp;</span> ওয়েবসাইট ডেভেলপার',
      vidDesc:
        'সাধারণ ফুটেজকে দর্শকদের ধরে রাখার মতো সিনেম্যাটিক ভিজ্যুয়াল গল্পে রূপান্তর করি এবং তৈরি করি আধুনিক ও ইন্টারঅ্যাক্টিভ ওয়েবসাইট — নিখুঁত পেসিং, ক্রিয়েটিভ ডিরেকশন ও ওয়েব ডিজাইনের সমন্বয়ে।',
      connectLabel: 'কানেক্ট',
      emailShort: 'ইমেইল',
      personalFbShort: 'ফেসবুক',
      creationsEyebrow: '০২ / পার্সোনাল ক্রিয়েশনস',
      creationsTitle: 'ভিজ্যুয়াল স্টোরি ও চ্যানেলসমূহ',
      mvCardDesc: 'সিনেম্যাটিক এডিট, ভিজ্যুয়াল স্টোরিটেলিং ও ক্রিয়েটিভ ডিরেকশন।',
      mzCardDesc: 'ইউটিউব চ্যানেল, ফেসবুক পেজ ও কমিউনিটি গ্রুপ হাব।',
      podcastEyebrow: '০১ / পডকাস্ট',
      podcastSectionTitle: 'খোলামেলা ও সাবলীল আড্ডা',
      podcastBadge: 'যৌথ সঞ্চালনা',
      podcastKicker: 'অডিও ও ভিডিও সিরিজ',
      podcastDesc:
        'সৃজনশীলতা, ইঞ্জিনিয়ারিং, জীবন এবং আধুনিক ডিজিটাল সংস্কৃতি নিয়ে দুই বন্ধুর নির্ভেজাল ও প্রাণবন্ত কথোপকথন।',
      podcastCta: 'শুনুন ও দেখুন',
      websiteEyebrow: '০৩ / আমার ওয়েবসাইটসমূহ',
      websiteSectionTitle: 'ফিচার্ড ওয়েব প্রজেক্টস',
      nihonLive: 'লাইভ',
      nihonKicker: 'জাপানিজ লার্নিং',
      nihonTitle: 'Nihongo — জাপানিজ লার্নিং',
      nihonDesc:
        'সহজ ও সাবলীলভাবে জাপানিজ ভাষা শেখার জন্য তৈরি একটি ক্লিন ওয়েব প্ল্যাটফর্ম — কোনো সাইন-ইন ছাড়াই সরাসরি ব্রাউজারে ব্যবহারযোগ্য।',
      speakLive: 'লাইভ',
      speakKicker: 'ইংলিশ ভোকাবুলারি',
      speakTitle: 'Mahir Speak — ডেইলি ভোকাবুলারি',
      speakDesc:
        'প্রতিদিন ১০টি করে নতুন ইংরেজি ভোকাবুলারি শেখার একটি সুন্দর ও ইন্টারঅ্যাক্টিভ প্ল্যাটফর্ম — জিমেইল দিয়ে লগইন করে সব ফিচার ব্যবহার করা যাবে।',
      visitWebsite: 'ওয়েবসাইট দেখুন',
      contactEyebrow: 'যোগাযোগ করুন',
      contactSectionEyebrow: '০৪ / যোগাযোগ',
      contactTitle: 'আবদুল্লাহ আল মাহিরের সাথে যোগাযোগ',
      contactSubtitle: 'সরাসরি ইমেইল পাঠান অথবা ফেসবুকে যুক্ত হোন।',
      directEmailLabel: 'সরাসরি ইমেইল',
      personalFbLabel: 'পার্সোনাল ফেসবুক',
      copyBtn: 'কপি',
      copiedBtn: 'কপি হয়েছে!',
    },
  };

  const BRAND_DATA = {
    mahirVisuals: {
      name: 'Mahir Visuals',
      category: { en: 'Personal Creations', bn: 'পার্সোনাল ক্রিয়েশনস' },
      description: {
        en: 'Cinematic edits, visual storytelling & creative direction.',
        bn: 'সিনেম্যাটিক এডিট, ভিজ্যুয়াল স্টোরিটেলিং ও ক্রিয়েটিভ ডিরেকশন।',
      },
      image: 'images/mahir-visuals.png.png',
      links: [
        {
          platform: 'facebook',
          label: { en: 'Facebook Page', bn: 'ফেসবুক পেজ' },
          handle: { en: 'Follow visual reels & edits', bn: 'রিলস ও এডিটগুলো দেখুন' },
          url: SOCIAL_LINKS.mahirVisualsFB,
        },
      ],
    },
    mahirZone: {
      name: 'MAHIR ZONE',
      category: { en: 'Personal Creations', bn: 'পার্সোনাল ক্রিয়েশনস' },
      description: {
        en: 'YouTube Channel, Facebook Page & community group hub.',
        bn: 'ইউটিউব চ্যানেল, ফেসবুক পেজ ও কমিউনিটি গ্রুপ হাব।',
      },
      image: 'images/mahir-zone.png.png',
      links: [
        {
          platform: 'youtube',
          label: { en: 'YouTube Channel', bn: 'ইউটিউব চ্যানেল' },
          handle: { en: '@MahirZone10', bn: '@MahirZone10' },
          url: SOCIAL_LINKS.mahirZoneYT,
        },
        {
          platform: 'facebook',
          label: { en: 'Facebook Page', bn: 'ফেসবুক পেজ' },
          handle: { en: 'Daily updates & short clips', bn: 'নতুন আপডেট ও শর্ট ক্লিপস' },
          url: SOCIAL_LINKS.mahirZoneFB,
        },
        {
          platform: 'facebookGroup',
          label: { en: 'Facebook Group', bn: 'ফেসবুক গ্রুপ' },
          handle: { en: 'Join the creator community', bn: 'কমিউনিটিতে যোগ দিন' },
          url: SOCIAL_LINKS.mahirZoneGroup,
        },
      ],
    },
    ucPodcast: {
      name: 'UC Podcast',
      category: { en: 'Podcast • Co-hosted Duo', bn: 'পডকাস্ট • যৌথ সঞ্চালনা' },
      description: {
        en: 'Unfiltered conversations on creativity, engineering & modern culture.',
        bn: 'সৃজনশীলতা, ইঞ্জিনিয়ারিং ও আধুনিক সংস্কৃতি নিয়ে নির্ভেজাল আড্ডা।',
      },
      image: 'images/uc-podcast.png.jpg',
      links: [
        {
          platform: 'youtube',
          label: { en: 'YouTube Channel', bn: 'ইউটিউব চ্যানেল' },
          handle: { en: 'Watch full video episodes', bn: 'সম্পূর্ণ এপিসোড দেখুন' },
          url: SOCIAL_LINKS.ucPodcastYT,
        },
        {
          platform: 'facebook',
          label: { en: 'Facebook Page', bn: 'ফেসবুক পেজ' },
          handle: { en: 'Clips, highlights & updates', bn: 'হাইলাইটস ও আপডেটস' },
          url: SOCIAL_LINKS.ucPodcastFB,
        },
      ],
    },
  };

  const PLATFORM_ICONS = {
    youtube: `
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a2.996 2.996 0 0 0-2.108-2.12C19.53 3.56 12 3.56 12 3.56s-7.53 0-9.39.506A2.996 2.996 0 0 0 .502 6.186C0 8.057 0 12 0 12s0 3.943.502 5.814a2.996 2.996 0 0 0 2.108 2.12C4.47 20.44 12 20.44 12 20.44s7.53 0 9.39-.506a2.996 2.996 0 0 0 2.108-2.12C24 15.943 24 12 24 12s0-3.943-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    `,
    facebook: `
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.326V1.326C24 .597 23.403 0 22.675 0z"/>
      </svg>
    `,
    facebookGroup: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    `,
  };

  let currentLang = 'en';

  // 3-Mode Theme Switcher (Warm | Light | Dark)
  const THEME_STORAGE_KEY = 'mahir_portfolio_theme';
  const themeButtons = document.querySelectorAll('.theme-btn[data-theme]');
  const validThemes = new Set(['warm', 'light', 'dark']);

  function applyTheme(theme) {
    const targetTheme = validThemes.has(theme) ? theme : 'warm';
    document.documentElement.setAttribute('data-theme', targetTheme);
    themeButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.theme === targetTheme);
    });
    try {
      localStorage.setItem(THEME_STORAGE_KEY, targetTheme);
    } catch {
      // ignore storage errors
    }
  }

  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme && validThemes.has(savedTheme)) {
      applyTheme(savedTheme);
    }
  } catch {
    // ignore storage errors
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.theme);
      playPop();
    });
  });

  // Language Toggle (EN | বাংলা)
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');
  const vidTitleEl = document.getElementById('vid-title-el');

  function applyLanguage(lang) {
    currentLang = lang === 'bn' ? 'bn' : 'en';
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;

    langButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (vidTitleEl) {
      vidTitleEl.innerHTML = dict.vidTitleHtml;
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Footer Year
  const currentYearEl = document.getElementById('current-year');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // Scroll-Spy for Top Pill Bar
  const navSectionLinks = document.querySelectorAll('.nav-link[data-section]');
  const spySections = ['home', 'podcast', 'creations', 'website', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            navSectionLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.section === activeId);
            });
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    spySections.forEach((sec) => spyObserver.observe(sec));
  }

  // Smooth Scroll-Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Bind Links from SOCIAL_LINKS
  const nihonLinkEl = document.getElementById('nihon-website-link');
  const speakLinkEl = document.getElementById('speak-website-link');
  const heroEmailLink = document.getElementById('hero-email-link');
  const heroFbLink = document.getElementById('hero-fb-link');
  const contactFbLink = document.getElementById('contact-fb-link');
  const bottomFbLink = document.getElementById('bottom-fb-link');

  if (nihonLinkEl) nihonLinkEl.href = SOCIAL_LINKS.nihonWebsite;
  if (speakLinkEl) speakLinkEl.href = SOCIAL_LINKS.mahirSpeakWebsite;
  if (heroEmailLink) heroEmailLink.href = `mailto:${SOCIAL_LINKS.personalEmail}`;
  if (heroFbLink) heroFbLink.href = SOCIAL_LINKS.personalFacebook;
  if (contactFbLink) contactFbLink.href = SOCIAL_LINKS.personalFacebook;
  if (bottomFbLink) bottomFbLink.href = SOCIAL_LINKS.personalFacebook;

  // Brand Modal
  const brandModal = document.getElementById('brand-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBrandImg = document.getElementById('modal-brand-img');
  const modalBrandCategory = document.getElementById('modal-brand-category');
  const modalBrandName = document.getElementById('modal-brand-name');
  const modalBrandDesc = document.getElementById('modal-brand-desc');
  const modalLinksList = document.getElementById('modal-links-list');

  function openBrandModal(brandKey) {
    const brand = BRAND_DATA[brandKey];
    if (!brand) return;

    modalBrandImg.src = brand.image;
    modalBrandImg.alt = brand.name;
    modalBrandCategory.textContent = brand.category[currentLang];
    modalBrandName.textContent = brand.name;
    modalBrandDesc.textContent = brand.description[currentLang];

    modalLinksList.innerHTML = '';

    for (const item of brand.links) {
      const a = document.createElement('a');
      a.href = item.url || '#';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'modal-platform-btn';

      const left = document.createElement('div');
      left.className = 'modal-platform-left';

      const iconBox = document.createElement('span');
      iconBox.className = `platform-icon-box is-${item.platform}`;
      iconBox.innerHTML = PLATFORM_ICONS[item.platform] || PLATFORM_ICONS.facebook;

      const textWrap = document.createElement('div');
      const labelEl = document.createElement('span');
      labelEl.className = 'platform-btn-label';
      labelEl.textContent = item.label[currentLang];

      const subEl = document.createElement('span');
      subEl.className = 'platform-btn-sub';
      subEl.textContent = item.handle[currentLang];

      textWrap.append(labelEl, subEl);
      left.append(iconBox, textWrap);

      const arrow = document.createElement('span');
      arrow.className = 'platform-btn-arrow';
      arrow.textContent = '↗';

      a.append(left, arrow);
      modalLinksList.appendChild(a);
    }

    brandModal.classList.add('open');
    brandModal.setAttribute('aria-hidden', 'false');
  }

  function closeBrandModal() {
    brandModal.classList.remove('open');
    brandModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-brand-key]').forEach((card) => {
    card.addEventListener('click', () => openBrandModal(card.dataset.brandKey));
  });

  modalCloseBtn.addEventListener('click', closeBrandModal);
  brandModal.addEventListener('click', (e) => {
    if (e.target === brandModal) closeBrandModal();
  });

  // Contact Modal & Copy Email
  const contactModal = document.getElementById('contact-modal');
  const openContactBtn = document.getElementById('open-contact-btn');
  const contactCloseBtn = document.getElementById('contact-close-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const bottomCopyEmailBtn = document.getElementById('bottom-copy-email-btn');

  function openContactModal() {
    contactModal.classList.add('open');
    contactModal.setAttribute('aria-hidden', 'false');
  }

  function closeContactModal() {
    contactModal.classList.remove('open');
    contactModal.setAttribute('aria-hidden', 'true');
  }

  openContactBtn?.addEventListener('click', openContactModal);
  contactCloseBtn?.addEventListener('click', closeContactModal);
  contactModal?.addEventListener('click', (e) => {
    if (e.target === contactModal) closeContactModal();
  });

  async function handleCopyEmail(btn) {
    const email = SOCIAL_LINKS.personalEmail;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('input');
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }

    btn.textContent = TRANSLATIONS[currentLang].copiedBtn;
    btn.classList.add('is-copied');
    setTimeout(() => {
      btn.textContent = TRANSLATIONS[currentLang].copyBtn;
      btn.classList.remove('is-copied');
    }, 2000);
  }

  copyEmailBtn?.addEventListener('click', () => handleCopyEmail(copyEmailBtn));
  bottomCopyEmailBtn?.addEventListener('click', () => handleCopyEmail(bottomCopyEmailBtn));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (brandModal.classList.contains('open')) closeBrandModal();
      if (contactModal.classList.contains('open')) closeContactModal();
    }
  });

  // Mobile Tap Support for Corner Connect Hover Menu
  const connectHoverBox = document.getElementById('connect-hover-box');
  if (connectHoverBox) {
    const triggerBtn = connectHoverBox.querySelector('.connect-trigger-pill');
    triggerBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = connectHoverBox.classList.toggle('is-open');
      triggerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!connectHoverBox.contains(e.target)) {
        connectHoverBox.classList.remove('is-open');
        triggerBtn?.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Subtle Tactile Sound Effects (Web Audio API — Immediate Unlock & Sound Toggle)
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;
  let lastWhooshTime = 0;
  let soundEnabled = true;

  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  const soundIconOn = soundToggleBtn?.querySelector('.sound-icon-on');
  const soundIconOff = soundToggleBtn?.querySelector('.sound-icon-off');

  function updateSoundUI() {
    if (!soundToggleBtn) return;
    soundToggleBtn.classList.toggle('is-on', soundEnabled);
    soundIconOn?.classList.toggle('hidden', !soundEnabled);
    soundIconOff?.classList.toggle('hidden', soundEnabled);
    soundToggleBtn.title = soundEnabled ? 'Sound On' : 'Sound Muted';
  }

  function ensureAudio() {
    if (!soundEnabled || !AudioCtx) return null;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'mousemove'].forEach((evt) => {
    document.addEventListener(evt, ensureAudio, { passive: true });
  });

  soundToggleBtn?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    updateSoundUI();
    if (soundEnabled) playPop();
  });

  function triggerWhooshSound(ctx) {
    const now = ctx.currentTime;
    const duration = 0.16;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.6, now);
    filter.frequency.setValueAtTime(360, now);
    filter.frequency.exponentialRampToValueAtTime(1050, now + 0.08);
    filter.frequency.exponentialRampToValueAtTime(340, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);
  }

  function playWhoosh(fromClick = false) {
    if (!soundEnabled) return;
    const nowMs = performance.now();
    if (!fromClick && nowMs - lastWhooshTime < 110) return;
    lastWhooshTime = nowMs;

    const ctx = ensureAudio();
    if (!ctx) return;

    if (ctx.state === 'running') {
      triggerWhooshSound(ctx);
    } else if (fromClick) {
      ctx.resume().then(() => triggerWhooshSound(ctx)).catch(() => {});
    }
  }

  function playPop() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;

    const startPop = () => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.085);

      gain.gain.setValueAtTime(0.095, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(startPop).catch(() => {});
    } else {
      startPop();
    }
  }

  const heroPortraitFrame = document.getElementById('hero-portrait-frame');
  if (heroPortraitFrame) {
    heroPortraitFrame.addEventListener('mouseenter', () => playWhoosh(false));
    heroPortraitFrame.addEventListener('click', playPop);
  }

  document.querySelectorAll('.nav-link').forEach((el) => {
    el.addEventListener('mouseenter', () => playWhoosh(false));
    el.addEventListener('click', () => playWhoosh(true));
  });

  document.querySelectorAll('.editorial-card, .nihon-light-card').forEach((card) => {
    card.addEventListener('mouseenter', () => playWhoosh(false));
    card.addEventListener('click', playPop);
  });

  document.querySelectorAll('.nihon-visit-btn, .connect-trigger-pill, .lang-btn, .brand-logo').forEach((btn) => {
    btn.addEventListener('click', playPop);
  });

  // Smooth 3D Tilt & Soft Glow on Creations Cards
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4.5;
      const rotateY = ((x - centerX) / centerX) * 4.5;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
