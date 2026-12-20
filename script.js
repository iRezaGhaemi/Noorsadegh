(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('#mainNav');
  const megaMenuRoot = mainNav?.querySelector('[data-mega-root]');
  const megaMenuTrigger = megaMenuRoot?.querySelector('.mega-menu__trigger');
  const setMegaMenuOpen = (isOpen) => {
    if (!megaMenuRoot || !megaMenuTrigger) return;
    megaMenuRoot.classList.toggle('is-open', isOpen);
    megaMenuTrigger.setAttribute('aria-expanded', String(isOpen));
  };
  const cartCount = document.querySelector('#cartCount');
  const toast = document.querySelector('#toast');
  const searchForm = document.querySelector('#searchForm');
  const searchInput = document.querySelector('#siteSearch');
  const searchEmpty = document.querySelector('#searchEmpty');
  const productCards = [...document.querySelectorAll('.product-card')];
  const productShelves = [...document.querySelectorAll('.product-shelf')];
  let cartItems = 0;
  let toastTimeout;

  const heroSlider = document.querySelector('#heroSlider');
  if (heroSlider) {
    const slides = [...heroSlider.querySelectorAll('.hero-slide')];
    const dots = [...heroSlider.querySelectorAll('[data-slide-to]')];
    const previousButton = heroSlider.querySelector('[data-slide-prev]');
    const nextButton = heroSlider.querySelector('[data-slide-next]');
    const toggleButton = heroSlider.querySelector('[data-slide-toggle]');
    const slideStatus = heroSlider.querySelector('[data-slide-status]');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeSlide = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let userPaused = motionPreference.matches;
    let pointerPaused = false;
    let focusPaused = false;
    let slideTimer;

    const syncAutoplay = () => {
      window.clearInterval(slideTimer);
      const icon = toggleButton?.querySelector('use');
      if (toggleButton) {
        toggleButton.setAttribute('aria-pressed', String(userPaused));
        toggleButton.setAttribute('aria-label', userPaused ? 'شروع حرکت خودکار بنرها' : 'توقف حرکت خودکار بنرها');
        icon?.setAttribute('href', userPaused ? '#i-play' : '#i-pause');
      }
      if (!userPaused && !pointerPaused && !focusPaused && !document.hidden && slides.length > 1) {
        slideTimer = window.setInterval(() => showSlide(activeSlide + 1, false), 6500);
      }
    };

    const showSlide = (nextSlide, announce = true) => {
      if (!slides.length) return;
      activeSlide = (nextSlide + slides.length) % slides.length;
      slides.forEach((slide, index) => {
        const isActive = index === activeSlide;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
        if ('inert' in slide) slide.inert = !isActive;
        else if (isActive) slide.removeAttribute('inert');
        else slide.setAttribute('inert', '');
      });
      dots.forEach((dot, index) => {
        const isActive = index === activeSlide;
        dot.classList.toggle('is-active', isActive);
        if (isActive) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      if (announce && slideStatus) slideStatus.textContent = `بنر ${ (activeSlide + 1).toLocaleString('fa-IR') } از ${ slides.length.toLocaleString('fa-IR') }`;
      syncAutoplay();
    };

    previousButton?.addEventListener('click', () => showSlide(activeSlide - 1));
    nextButton?.addEventListener('click', () => showSlide(activeSlide + 1));
    dots.forEach((dot) => {
      dot.addEventListener('click', () => showSlide(Number(dot.dataset.slideTo)));
    });
    toggleButton?.addEventListener('click', () => {
      userPaused = !userPaused;
      syncAutoplay();
    });
    heroSlider.addEventListener('pointerenter', () => {
      pointerPaused = true;
      syncAutoplay();
    });
    heroSlider.addEventListener('pointerleave', () => {
      pointerPaused = false;
      syncAutoplay();
    });
    heroSlider.addEventListener('focusin', () => {
      focusPaused = true;
      syncAutoplay();
    });
    heroSlider.addEventListener('focusout', (event) => {
      if (!heroSlider.contains(event.relatedTarget)) {
        focusPaused = false;
        syncAutoplay();
      }
    });
    document.addEventListener('visibilitychange', syncAutoplay);
    motionPreference.addEventListener?.('change', (event) => {
      if (event.matches) userPaused = true;
      syncAutoplay();
    });
    syncAutoplay();
  }

  if (megaMenuRoot && megaMenuTrigger) {
    const pointerCanHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    megaMenuTrigger.addEventListener('click', (event) => {
      const keyboardActivation = event.detail === 0;
      if (pointerCanHover() && !keyboardActivation) {
        setMegaMenuOpen(true);
        return;
      }
      setMegaMenuOpen(!megaMenuRoot.classList.contains('is-open'));
    });
    megaMenuRoot.addEventListener('pointerenter', () => {
      if (pointerCanHover()) setMegaMenuOpen(true);
    });
    megaMenuRoot.addEventListener('pointerleave', () => {
      if (pointerCanHover() && !megaMenuRoot.contains(document.activeElement)) setMegaMenuOpen(false);
    });
    megaMenuRoot.addEventListener('focusout', (event) => {
      if (!megaMenuRoot.contains(event.relatedTarget) && !megaMenuRoot.matches(':hover')) setMegaMenuOpen(false);
    });
    document.addEventListener('click', (event) => {
      if (!megaMenuRoot.contains(event.target)) setMegaMenuOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && megaMenuRoot.classList.contains('is-open')) {
        setMegaMenuOpen(false);
        megaMenuTrigger.focus();
      }
    });
  }

  const normalize = (value) => value
    .toLocaleLowerCase('fa-IR')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\s+/g, ' ')
    .trim();

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  };

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      if (!isOpen) setMegaMenuOpen(false);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'بستن منو' : 'باز کردن منو');
      const use = menuToggle.querySelector('use');
      if (use) use.setAttribute('href', isOpen ? '#i-close' : '#i-menu');
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMegaMenuOpen(false);
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'باز کردن منو');
        const use = menuToggle.querySelector('use');
        if (use) use.setAttribute('href', '#i-menu');
      });
    });
  }

  const updateCartCount = () => {
    cartItems = productCards.reduce((total, card) => total + Number(card.dataset.cartQuantity || 0), 0);
    if (cartCount) cartCount.textContent = cartItems.toLocaleString('fa-IR');
  };

  productCards.forEach((card) => {
    const addButton = card.querySelector('.add-to-cart');
    if (!addButton) return;

    const productName = card.querySelector('h3')?.textContent.trim() || 'محصول';
    const quantityControl = document.createElement('div');
    quantityControl.className = 'product-quantity-control';
    quantityControl.hidden = true;
    quantityControl.setAttribute('role', 'group');
    quantityControl.setAttribute('aria-label', `تغییر تعداد ${productName}`);
    quantityControl.innerHTML = `
      <button class="product-quantity-control__button product-quantity-control__button--increase" type="button" data-quantity-increase>
        <svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg>
      </button>
      <output class="product-quantity-control__value" data-quantity-output aria-live="polite" aria-atomic="true">۰</output>
      <button class="product-quantity-control__button product-quantity-control__button--decrease" type="button" data-quantity-decrease>
        <svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg>
      </button>`;
    addButton.insertAdjacentElement('afterend', quantityControl);

    const increaseButton = quantityControl.querySelector('[data-quantity-increase]');
    const decreaseButton = quantityControl.querySelector('[data-quantity-decrease]');
    const quantityOutput = quantityControl.querySelector('[data-quantity-output]');
    increaseButton?.setAttribute('aria-label', `افزایش تعداد ${productName}`);
    decreaseButton?.setAttribute('aria-label', `کاهش تعداد ${productName}`);
    addButton.setAttribute('aria-label', `افزودن ${productName} به سبد خرید`);

    let quantity = Math.max(0, Number(card.dataset.cartQuantity || 0));
    const setQuantity = (nextQuantity) => {
      quantity = Math.max(0, Math.floor(Number(nextQuantity) || 0));
      card.dataset.cartQuantity = String(quantity);
      if (quantityOutput) quantityOutput.textContent = quantity.toLocaleString('fa-IR');
      addButton.hidden = quantity > 0;
      quantityControl.hidden = quantity === 0;
      card.classList.toggle('has-cart-quantity', quantity > 0);
      updateCartCount();
    };

    addButton.addEventListener('click', () => {
      if (quantity > 0) return;
      setQuantity(1);
      showToast(`«${productName}» به سبد خرید اضافه شد.`);
    });
    increaseButton?.addEventListener('click', () => setQuantity(quantity + 1));
    decreaseButton?.addEventListener('click', () => {
      if (quantity === 0) return;
      setQuantity(quantity - 1);
      if (quantity === 0) showToast(`«${productName}» از سبد خرید حذف شد.`);
    });
    setQuantity(quantity);
  });
  updateCartCount();

  document.querySelector('.cart-button')?.addEventListener('click', () => {
    showToast(cartItems ? `سبد خرید شما ${cartItems.toLocaleString('fa-IR')} محصول دارد.` : 'سبد خرید شما هنوز خالی است.');
  });

  document.querySelectorAll('.favorite-button').forEach((button) => {
    button.addEventListener('click', () => {
      const active = button.classList.toggle('is-favorite');
      button.setAttribute('aria-pressed', String(active));
      showToast(active ? 'به فهرست علاقه‌مندی‌ها اضافه شد.' : 'از فهرست علاقه‌مندی‌ها حذف شد.');
    });
  });

  const filterProducts = (query, shouldScroll = false) => {
    const normalizedQuery = normalize(query);
    let visibleCount = 0;
    let firstVisible = null;

    productCards.forEach((card) => {
      const searchText = normalize(`${card.dataset.search || ''} ${card.textContent || ''}`);
      const visible = !normalizedQuery || searchText.includes(normalizedQuery);
      card.classList.toggle('is-hidden', !visible);
      if (visible) {
        visibleCount += 1;
        firstVisible ||= card;
      }
    });

    productShelves.forEach((shelf) => {
      const hasVisibleCard = Boolean(shelf.querySelector('.product-card:not(.is-hidden)'));
      shelf.classList.toggle('is-search-empty', Boolean(normalizedQuery) && !hasVisibleCard);
    });

    if (searchEmpty) searchEmpty.hidden = !normalizedQuery || visibleCount > 0;
    if (shouldScroll) {
      const target = visibleCount ? firstVisible : searchEmpty;
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return visibleCount;
  };

  searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = searchInput?.value || '';
    const count = filterProducts(query, true);
    if (!normalize(query)) {
      showToast('نام یا کد محصول موردنظر را وارد کنید.');
    } else if (!count) {
      showToast('محصولی با این عبارت پیدا نشد.');
    }
  });

  document.querySelector('#clearSearch')?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    filterProducts('');
    document.querySelector('#best-sellers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('همه محصولات نمایش داده شدند.');
  });

  document.querySelector('#newsletterForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const phoneInput = document.querySelector('#newsletterPhone');
    if (!phoneInput?.checkValidity()) {
      phoneInput?.reportValidity();
      return;
    }
    showToast('درخواست شما ثبت شد؛ به‌زودی با شما تماس می‌گیریم.');
    event.currentTarget.reset();
  });

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear().toLocaleString('fa-IR');
})();
