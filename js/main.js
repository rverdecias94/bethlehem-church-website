// ============ CORE FEATURES ============
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initScrollAnimations();
  initMobileMenu();
  initCounters();
  initTestimonialsCarousel();
  initScrollToTop();
  initImageGallery();
  initSmoothScroll();
  initLazyLoading();
  initParallax();
  initContactForm();
  initFaq();
});

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el && el.getClientRects().length > 0);
}

function trapTabKey(e, focusables) {
  if (e.key !== 'Tab') return;
  if (!focusables || focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (e.shiftKey) {
    if (active === first || !focusables.includes(active)) {
      e.preventDefault();
      last.focus();
    }
    return;
  }

  if (active === last || !focusables.includes(active)) {
    e.preventDefault();
    first.focus();
  }
}

function initHeader() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function update() {
    if (window.scrollY > 8) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }

  update();
  window.addEventListener('scroll', update, { passive: true });
}

// ============ SCROLL REVEAL ANIMATIONS ============
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  revealElements.forEach(el => observer.observe(el));
}

// ============ MOBILE MENU ============
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');

  if (!menuBtn || !mobileMenu) return;
  menuBtn.setAttribute('aria-expanded', 'false');

  if (closeMenuBtn && mobileOverlay) {
    let lastActiveElement = null;
    let menuFocusables = [];

    function setExpanded(isExpanded) {
      menuBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    }

    function openMenu() {
      lastActiveElement = document.activeElement;
      mobileMenu.classList.remove('-translate-x-full');
      mobileOverlay.classList.remove('hidden');
      mobileMenu.setAttribute('aria-hidden', 'false');
      mobileOverlay.setAttribute('aria-hidden', 'false');
      setTimeout(() => {
        mobileOverlay.classList.remove('opacity-0');
      }, 10);
      document.body.style.overflow = 'hidden';
      setExpanded(true);
      menuFocusables = getFocusableElements(mobileMenu);
      const first = menuFocusables[0];
      if (first) first.focus();
    }

    function closeMenu() {
      mobileMenu.classList.add('-translate-x-full');
      mobileOverlay.classList.add('opacity-0');
      setTimeout(() => {
        mobileOverlay.classList.add('hidden');
        document.body.style.overflow = '';
      }, 300);
      mobileMenu.setAttribute('aria-hidden', 'true');
      mobileOverlay.setAttribute('aria-hidden', 'true');
      setExpanded(false);
      const elToFocus = lastActiveElement || menuBtn;
      if (elToFocus && typeof elToFocus.focus === 'function') elToFocus.focus();
    }

    menuBtn.addEventListener('click', openMenu);
    closeMenuBtn.addEventListener('click', closeMenu);
    mobileOverlay.addEventListener('click', closeMenu);
    document.addEventListener('keydown', (e) => {
      if (mobileOverlay.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeMenu();
      trapTabKey(e, menuFocusables);
    });

    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
    return;
  }

  function toggleMenu(forceOpen) {
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !shouldOpen);
    menuBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
  }

  menuBtn.addEventListener('click', toggleMenu);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!mobileMenu.classList.contains('hidden')) toggleMenu(false);
  });

  document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('hidden')) return;
    const clickedInside = mobileMenu.contains(e.target) || menuBtn.contains(e.target);
    if (!clickedInside) mobileMenu.classList.add('hidden');
  });
}

// ============ IMAGE GALLERY MODAL ============
function initImageGallery() {
  const modal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  const closeModal = document.getElementById('close-modal');
  const prevBtn = document.getElementById('prev-image');
  const nextBtn = document.getElementById('next-image');
  const backdrop = document.getElementById('image-modal-backdrop');
  const panel = document.getElementById('image-modal-panel');
  const counter = document.getElementById('modal-counter');
  const expandBtns = document.querySelectorAll('.expand-btn');

  if (!modal || !modalImage) return;

  const galleryItems = Array.from(expandBtns)
    .map((btn) => ({ btn, img: btn.dataset.img }))
    .filter((item) => typeof item.img === 'string' && item.img.trim().length > 0);

  const images = galleryItems.map((item) => item.img);
  if (images.length === 0) return;

  let currentIndex = 0;
  let lastActiveElement = null;
  let modalFocusables = [];

  function updateCounter() {
    if (!counter) return;
    counter.textContent = `${currentIndex + 1} / ${images.length}`;
  }

  function openModal(index) {
    currentIndex = index;
    const nextSrc = images[index];
    if (!nextSrc) return;
    modalImage.src = nextSrc;
    updateCounter();
    lastActiveElement = document.activeElement;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.setAttribute('aria-hidden', 'false');
    modalFocusables = getFocusableElements(panel || modal);
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      if (panel) {
        panel.classList.remove('opacity-0', 'scale-[0.98]', 'translate-y-2');
        panel.classList.add('opacity-100', 'scale-100', 'translate-y-0');
      }
    }, 10);
    if (closeModal) closeModal.focus();
  }

  function closeModalFn() {
    modal.classList.add('opacity-0');
    if (panel) {
      panel.classList.add('opacity-0', 'scale-[0.98]', 'translate-y-2');
      panel.classList.remove('opacity-100', 'scale-100', 'translate-y-0');
    }
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }, 300);
    modal.setAttribute('aria-hidden', 'true');
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') lastActiveElement.focus();
  }

  function showPrev() {
    currentIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    modalImage.src = images[currentIndex];
    updateCounter();
  }

  function showNext() {
    currentIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    modalImage.src = images[currentIndex];
    updateCounter();
  }

  galleryItems.forEach((item, index) => {
    item.btn.addEventListener('click', () => openModal(index));
  });

  if (closeModal) closeModal.addEventListener('click', closeModalFn);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);
  if (nextBtn) nextBtn.addEventListener('click', showNext);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('flex')) return;
    trapTabKey(e, modalFocusables);
    if (e.key === 'Escape') closeModalFn();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

  if (backdrop) backdrop.addEventListener('click', closeModalFn);
}

// ============ ANIMATED COUNTERS ============
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (counters.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    counters.forEach((counter) => {
      const target = Number.parseInt(counter.dataset.target, 10);
      if (!Number.isFinite(target)) return;
      counter.textContent = target.toLocaleString() + '+';
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = Number.parseInt(counter.dataset.target, 10);
          if (!Number.isFinite(target)) {
            observer.unobserve(counter);
            return;
          }

          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;

          const updateCounter = () => {
            current += step;
            if (current < target) {
              counter.textContent = Math.floor(current).toLocaleString();
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target.toLocaleString() + '+';
            }
          };

          updateCounter();
          observer.unobserve(counter);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => observer.observe(counter));
}

// ============ TESTIMONIALS CAROUSEL ============
function initTestimonialsCarousel() {
  const slider = document.getElementById('tSlider');
  if (!slider) return;

  const viewport = slider.querySelector('.t-viewport');
  const track = slider.querySelector('.t-track');
  const dotsContainer = document.getElementById('tDots');
  if (!viewport || !track || !dotsContainer) return;

  const prevBtn = document.getElementById('tPrev');
  const nextBtn = document.getElementById('tNext');

  const items = Array.from(track.children);
  if (items.length === 0) return;

  const perView = () => (window.innerWidth <= 640 ? 1 : (window.innerWidth <= 1024 ? 2 : 3));
  let page = 0;
  let timerId;
  let currentView = perView();
  let currentPages = 0;

  function getGapPx() {
    const gap = getComputedStyle(track).gap;
    const parsed = parseFloat(gap);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function buildDots(pages) {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < pages; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Go to page ${i + 1}`);
      b.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(b);
    }
  }

  function update() {
    const view = perView();
    const pages = Math.max(1, Math.ceil(items.length / view));

    if (view !== currentView || pages !== currentPages) {
      currentView = view;
      currentPages = pages;
      buildDots(pages);
    }

    const maxPage = Math.max(0, currentPages - 1);
    page = Math.min(page, maxPage);

    const itemW = items[0].getBoundingClientRect().width;
    const gap = getGapPx();
    const step = itemW + gap;
    const rawOffset = page * currentView * step;
    const viewportW = viewport.getBoundingClientRect().width;
    const centerOffset = currentView === 1 ? Math.max(0, (viewportW - itemW) / 2) : 0;
    track.style.transform = `translateX(${-(rawOffset) + centerOffset}px)`;

    Array.from(dotsContainer.children).forEach((d, i) => {
      d.classList.toggle('is-active', i === page);
    });
  }

  function goTo(nextPage) {
    page = nextPage;
    update();
    restart();
  }

  function next() {
    const maxPage = Math.max(0, currentPages - 1);
    page = page >= maxPage ? 0 : page + 1;
    update();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const maxPage = Math.max(0, currentPages - 1);
      const nextPage = page <= 0 ? maxPage : page - 1;
      goTo(nextPage);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const maxPage = Math.max(0, currentPages - 1);
      const nextPage = page >= maxPage ? 0 : page + 1;
      goTo(nextPage);
    });
  }

  function start() {
    timerId = window.setInterval(next, 3500);
  }

  function stop() {
    window.clearInterval(timerId);
  }

  function restart() {
    stop();
    start();
  }

  let resizeRaf = 0;
  window.addEventListener('resize', () => {
    if (resizeRaf) return;
    resizeRaf = window.requestAnimationFrame(() => {
      resizeRaf = 0;
      update();
    });
  });

  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  update();
  start();
}

// ============ SCROLL TO TOP BUTTON ============
function initScrollToTop() {
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      scrollTopBtn.classList.remove('opacity-0', 'invisible');
      scrollTopBtn.classList.add('opacity-100', 'visible');
    } else {
      scrollTopBtn.classList.add('opacity-0', 'invisible');
      scrollTopBtn.classList.remove('opacity-100', 'visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}



// ============ SMOOTH SCROLL ============
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============ LAZY LOADING IMAGES ============
function initLazyLoading() {
  const lazyImages = document.querySelectorAll('img[data-src]');
  if (lazyImages.length === 0) return;

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
    return;
  }

  lazyImages.forEach((img) => {
    img.src = img.dataset.src;
    img.classList.remove('lazy');
  });
}

// ============ PARALLAX EFFECT ============
function initParallax() {
  const parallaxElements = document.querySelectorAll('.parallax-bg');

  if (parallaxElements.length === 0) return;

  let ticking = false;

  function update() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    parallaxElements.forEach(el => {
      el.style.backgroundPositionY = rate + 'px';
    });
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  }

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ============ FORM HANDLING ============
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  const statusEl = document.getElementById('contact-form-status');
  const submitBtn = document.getElementById('contact-submit');
  const submitBtnHtml = submitBtn ? submitBtn.innerHTML : '';

  function setStatus(kind, text) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.classList.remove('hidden', 'text-emerald-700', 'text-red-600', 'text-gray-600');
    if (kind === 'success') statusEl.classList.add('text-emerald-700');
    if (kind === 'error') statusEl.classList.add('text-red-600');
    if (kind === 'loading') statusEl.classList.add('text-gray-600');
  }

  function setSubmitting(isSubmitting) {
    if (!submitBtn) return;
    submitBtn.disabled = isSubmitting;
    submitBtn.classList.toggle('opacity-70', isSubmitting);
    submitBtn.classList.toggle('cursor-not-allowed', isSubmitting);
    if (isSubmitting) {
      submitBtn.textContent = 'Sending...';
      return;
    }
    if (submitBtnHtml) submitBtn.innerHTML = submitBtnHtml;
  }

  contactForm.addEventListener('submit', async (e) => {
    if (!('fetch' in window)) return;
    e.preventDefault();

    setSubmitting(true);
    setStatus('loading', 'Sending your message...');

    const formData = new FormData(contactForm);
    const body = new URLSearchParams(formData).toString();

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
      });

      if (!res.ok) throw new Error('Request failed');

      setStatus('success', 'Thanks! Your message has been sent.');
      contactForm.reset();
    } catch (_) {
      setStatus('error', 'Sorry—something went wrong. Please try again or contact us by phone.');
    } finally {
      setSubmitting(false);
    }
  });
}

function initFaq() {
  const triggers = document.querySelectorAll('[data-faq-trigger]');
  if (triggers.length === 0) return;

  triggers.forEach((trigger) => {
    const controlledId = trigger.getAttribute('aria-controls');
    const panelInit = controlledId ? document.getElementById(controlledId) : trigger.nextElementSibling;
    if (panelInit) panelInit.hidden = panelInit.classList.contains('hidden');

    trigger.addEventListener('click', () => {
      const controlledId = trigger.getAttribute('aria-controls');
      const panel = controlledId ? document.getElementById(controlledId) : trigger.nextElementSibling;
      if (!panel) return;

      const nowHidden = !panel.hidden;
      panel.hidden = nowHidden;
      panel.classList.toggle('hidden', nowHidden);
      trigger.setAttribute('aria-expanded', nowHidden ? 'false' : 'true');

      const icon = trigger.querySelector('[data-faq-icon]');
      if (icon) icon.classList.toggle('rotate-180', !nowHidden);
    });
  });
}
