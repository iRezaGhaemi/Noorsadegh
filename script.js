(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('#mainNav');
  const cartCount = document.querySelector('#cartCount');
  const toast = document.querySelector('#toast');
  const searchForm = document.querySelector('#searchForm');
  const searchInput = document.querySelector('#siteSearch');
  const searchEmpty = document.querySelector('#searchEmpty');
  const productCards = [...document.querySelectorAll('.product-card')];
  const productShelves = [...document.querySelectorAll('.product-shelf')];
  let cartItems = 0;
  let toastTimeout;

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
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'بستن منو' : 'باز کردن منو');
      const use = menuToggle.querySelector('use');
      if (use) use.setAttribute('href', isOpen ? '#i-close' : '#i-menu');
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'باز کردن منو');
        const use = menuToggle.querySelector('use');
        if (use) use.setAttribute('href', '#i-menu');
      });
    });
  }

  document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
      cartItems += 1;
      if (cartCount) cartCount.textContent = cartItems.toLocaleString('fa-IR');
      button.classList.add('is-added');
      button.innerHTML = '<svg class="icon"><use href="#i-check"/></svg> به سبد اضافه شد';
      showToast('محصول به سبد خرید شما اضافه شد.');
      window.setTimeout(() => {
        if (!button.isConnected) return;
        button.classList.remove('is-added');
        button.innerHTML = '<svg class="icon"><use href="#i-cart"/></svg> افزودن به سبد';
      }, 1800);
    });
  });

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

  const orderFile = document.querySelector('#orderFile');
  document.querySelector('#uploadTrigger')?.addEventListener('click', () => orderFile?.click());
  orderFile?.addEventListener('change', () => {
    const file = orderFile.files?.[0];
    if (file) showToast(`فایل «${file.name}» انتخاب شد. برای ثبت نهایی با ما تماس بگیرید.`);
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
