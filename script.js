(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const catalog = Array.isArray(window.NOORSADEGH_PRODUCTS) ? window.NOORSADEGH_PRODUCTS : [];
  const productsById = new Map(catalog.map((product) => [product.id, product]));
  const numberFormat = new Intl.NumberFormat('fa-IR');
  const formatNumber = (value) => numberFormat.format(Math.max(0, Number(value) || 0));
  const formatPrice = (value) => `${formatNumber(value)} تومان`;
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const normalize = (value) => String(value ?? '')
    .toLocaleLowerCase('fa-IR')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\s+/g, ' ')
    .trim();
  const getProductBrandName = (product) => {
    const brand = product?.brand;
    if (typeof brand === 'string') return brand.trim();
    if (brand && typeof brand.name === 'string') return brand.name.trim();
    return typeof product?.brandName === 'string' ? product.brandName.trim() : '';
  };
  const getProductColorOptions = (product) => Array.isArray(product?.colorOptions)
    ? product.colorOptions.filter((option) => option && typeof option.name === 'string' && typeof option.value === 'string')
    : [];
  const getDefaultProductColor = (product) => getProductColorOptions(product)[0]?.value || '';
  const getProductColorLabel = (product, value) => getProductColorOptions(product).find((option) => option.value === value)?.name || '';
  const getProductGalleryImages = (product) => {
    const candidates = Array.isArray(product?.galleryImages) ? product.galleryImages : [];
    const seen = new Set();
    const gallery = candidates.map((entry, index) => {
      const image = typeof entry === 'string' ? { src: entry } : entry;
      if (!image || typeof image.src !== 'string' || !image.src.trim()) return null;
      const src = image.src.trim();
      if (seen.has(src)) return null;
      seen.add(src);
      return { src, alt: typeof image.alt === 'string' && image.alt.trim() ? image.alt.trim() : `${product.imageAlt || product.title}، تصویر ${index + 1}` };
    }).filter(Boolean);
    return gallery.length ? gallery : [{ src: product.image, alt: product.imageAlt || product.title }];
  };
  const getProductBrandKey = (product) => {
    const brand = product?.brand;
    const identifier = product?.brandId || (brand && typeof brand === 'object' ? brand.id || brand.name : brand) || product?.brandName;
    return normalize(identifier);
  };
  const getProductCategories = (product) => Array.isArray(product?.categories)
    ? product.categories
    : product?.category ? [product.category] : [];
  const getProductOriginalPrice = (product) => Number(product?.originalPrice) > 0
    ? Number(product.originalPrice)
    : Number(product?.price) || 0;
  const getProductDiscountPercent = (product) => {
    const explicitPercent = Number(product?.discountPercent);
    if (explicitPercent > 0 && explicitPercent < 100) return Math.round(explicitPercent);
    const originalPrice = getProductOriginalPrice(product);
    const discountedPrice = Number(product?.discountedPrice ?? product?.discountPrice);
    return originalPrice > discountedPrice && discountedPrice > 0
      ? Math.round((originalPrice - discountedPrice) / originalPrice * 100)
      : 0;
  };
  const getProductDiscountedPrice = (product) => {
    const explicitPrice = Number(product?.discountedPrice ?? product?.discountPrice);
    if (explicitPrice > 0) return explicitPrice;
    const originalPrice = getProductOriginalPrice(product);
    const percent = getProductDiscountPercent(product);
    return percent > 0 ? Math.round(originalPrice * (100 - percent) / 100) : Number(product?.price) || 0;
  };
  const isDiscountedProduct = (product) => product?.badge === 'قیمت ویژه'
    || product?.discounted === true
    || getProductDiscountPercent(product) > 0
    || getProductOriginalPrice(product) > getProductDiscountedPrice(product);

  const toast = $('#toast');
  let toastTimeout;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  };

  const storageKey = 'noorsadegh.cart.v1';
  let storage = null;
  try { storage = window.localStorage; } catch { storage = null; }
  const readCart = () => {
    if (!storage) return [];
    try {
      const raw = JSON.parse(storage.getItem(storageKey) || '[]');
      if (!Array.isArray(raw)) return [];
      const merged = new Map();
      raw.forEach((line) => {
        const product = productsById.get(String(line?.id || ''));
        const requestedQuantity = Math.min(999, Math.floor(Number(line?.quantity) || 0));
        const requestedColor = typeof line?.color === 'string' ? line.color : '';
        const color = getProductColorOptions(product).some((option) => option.value === requestedColor) ? requestedColor : '';
        if (!product || requestedQuantity <= 0) return;
        const totalForProduct = [...merged.values()].filter((entry) => entry.id === product.id).reduce((total, entry) => total + entry.quantity, 0);
        const available = Math.max(0, 999 - totalForProduct);
        const quantity = Math.min(requestedQuantity, available);
        if (quantity <= 0) return;
        const key = `${product.id}\u0000${color}`;
        const existing = merged.get(key);
        const lineQuantity = Math.min(999, (existing?.quantity || 0) + quantity);
        merged.set(key, color ? { id: product.id, quantity: lineQuantity, color } : { id: product.id, quantity: lineQuantity });
      });
      return [...merged.values()];
    } catch {
      return [];
    }
  };
  let cart = readCart();
  const cartQuantity = () => cart.reduce((total, line) => total + line.quantity, 0);
  const cartSubtotal = () => cart.reduce((total, line) => {
    const product = productsById.get(line.id);
    return total + (product ? product.price * line.quantity : 0);
  }, 0);
  const getCartQuantity = (id, color = null) => cart
    .filter((line) => line.id === id && (color === null || (line.color || '') === color))
    .reduce((total, line) => total + line.quantity, 0);
  const saveCart = () => {
    if (storage) {
      try { storage.setItem(storageKey, JSON.stringify(cart)); } catch { /* Keep the in-memory cart usable when storage is blocked. */ }
    }
    syncCartBadge();
    syncProductCards();
    renderCartPage();
    renderCheckoutPage();
  };

  const syncCartBadge = () => {
    const count = cartQuantity();
    const badge = $('#cartCount');
    if (badge) badge.textContent = formatNumber(count);
    const cartLink = $('.cart-button');
    cartLink?.setAttribute('aria-label', `سبد خرید، ${formatNumber(count)} کالا`);
  };

  const productDetailUrl = (id) => `product-detail.html?id=${encodeURIComponent(id)}`;
  const productCardMarkup = (product, showDiscount = false) => {
    const discountPercent = showDiscount ? getProductDiscountPercent(product) : 0;
    const badgeMarkup = discountPercent
      ? `<span class="product-badge product-badge--discount" title="درصد تخفیف نمونه">${formatNumber(discountPercent)}٪ تخفیف</span>`
      : `<span class="product-badge${product.badge === 'انتخاب همکاران' || product.badge === 'کاربردی' ? ' product-badge--soft' : ''}">${escapeHTML(product.badge)}</span>`;
    const priceMarkup = discountPercent
      ? `<div class="product-price product-price--discount"><small>قیمت همکاری</small><span class="product-price__discount-values"><del>${formatPrice(getProductOriginalPrice(product))}</del><strong>${formatPrice(getProductDiscountedPrice(product))}</strong></span></div>`
      : `<div class="product-price"><small>قیمت همکاری از</small><strong>${formatNumber(product.price)} <small>تومان</small></strong></div>`;
    return `
    <article class="product-card" data-product-id="${escapeHTML(product.id)}" data-search="${escapeHTML(`${product.id} ${product.title} ${product.description} ${product.categoryLabel} ${product.saleType} ${getProductBrandName(product)}`)}">
      <div class="product-photo">
        ${badgeMarkup}
        <button class="favorite-button" type="button" aria-label="افزودن ${escapeHTML(product.title)} به علاقه‌مندی‌ها" aria-pressed="false"><svg class="icon"><use href="#i-heart"/></svg></button>
        <a class="product-photo__link" href="${escapeHTML(productDetailUrl(product.id))}" aria-label="مشاهده جزئیات ${escapeHTML(product.title)}"><img class="product-card-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.imageAlt)}" loading="lazy" decoding="async"></a>
      </div>
      <div class="product-content">
        <div class="product-meta"><span>کد محصول: ${escapeHTML(product.id)}</span><span class="stock"><i></i> موجود</span></div>
        <h3><a class="product-card__title-link" href="${escapeHTML(productDetailUrl(product.id))}">${escapeHTML(product.title)}</a></h3>
        <p class="product-note">${escapeHTML(product.description)}</p>
        <div class="product-pack"><small>نوع فروش</small><span class="product-pack__value">${escapeHTML(product.saleType)}</span></div>
        ${priceMarkup}
        <button class="add-to-cart" type="button"><svg class="icon"><use href="#i-cart"/></svg> افزودن به سبد</button>
      </div>
    </article>`;
  };

  const storeGrid = $('[data-store-grid]');
  if (storeGrid) storeGrid.innerHTML = catalog.map((product) => productCardMarkup(product)).join('');
  const amazingDealsGrid = $('#amazingDealsGrid');
  const amazingDealsSection = $('#amazing-deals');
  if (amazingDealsGrid) {
    const discountedProducts = catalog.filter(isDiscountedProduct);
    amazingDealsGrid.innerHTML = discountedProducts.map((product) => productCardMarkup(product, true)).join('');
    if (amazingDealsSection) amazingDealsSection.hidden = discountedProducts.length === 0;
    const dealsNote = $('#amazingDealsNote');
    if (dealsNote) {
      dealsNote.textContent = discountedProducts.some((product) => product.discountIsHypothetical === true)
        ? 'درصد تخفیف و قیمت‌های قبل/بعد در این بخش نمونهٔ فرضی هستند؛ پیش از انتشار نهایی با مقادیر واقعی جایگزین شوند.'
        : 'قیمت اصلی و قیمت تخفیف‌دار براساس اطلاعات ثبت‌شده در کاتالوگ نمایش داده می‌شوند.';
    }
  }

  const enhanceProductCardLinks = (card, product) => {
    const detailUrl = productDetailUrl(product.id);
    const image = $('.product-card-image', card);
    if (image && !image.closest('.product-photo__link')) {
      const imageLink = document.createElement('a');
      imageLink.className = 'product-photo__link';
      imageLink.href = detailUrl;
      imageLink.setAttribute('aria-label', `مشاهده جزئیات ${product.title}`);
      image.replaceWith(imageLink);
      imageLink.append(image);
    }

    const title = $('.product-content h3', card);
    if (title && !$('.product-card__title-link', title)) {
      const titleLink = document.createElement('a');
      titleLink.className = 'product-card__title-link';
      titleLink.href = detailUrl;
      titleLink.textContent = product.title;
      title.replaceChildren(titleLink);
    }

  };
  $$('.product-card').forEach((card) => {
    const product = productsById.get(card.dataset.productId);
    if (product) enhanceProductCardLinks(card, product);
  });

  const productDetailPage = document.body.dataset.page === 'product';
  const detailProductId = new URLSearchParams(window.location.search).get('id')?.trim().toUpperCase() || '';
  const currentDetailProduct = productDetailPage ? productsById.get(detailProductId) || null : null;
  let productGalleryImages = [];
  let activeProductGalleryIndex = 0;
  const updateProductGallery = () => {
    if (!productGalleryImages.length) return;
    const currentImage = productGalleryImages[activeProductGalleryIndex];
    const mainImage = $('#productDetailImage');
    if (mainImage) {
      mainImage.src = currentImage.src;
      mainImage.alt = currentImage.alt;
    }
    const thumbnails = $('#productDetailThumbnails');
    if (thumbnails) {
      thumbnails.innerHTML = productGalleryImages.map((galleryImage, index) => `<button class="product-gallery-thumb${index === activeProductGalleryIndex ? ' is-active' : ''}" type="button" data-gallery-index="${index}" aria-label="نمایش تصویر ${formatNumber(index + 1)} از ${formatNumber(productGalleryImages.length)}" aria-pressed="${index === activeProductGalleryIndex}"><img src="${escapeHTML(galleryImage.src)}" alt="" loading="lazy" decoding="async"></button>`).join('');
    }
    const imageCount = $('#productDetailImageCount');
    if (imageCount) imageCount.textContent = `${formatNumber(activeProductGalleryIndex + 1)} از ${formatNumber(productGalleryImages.length)}`;
    const hasMultipleImages = productGalleryImages.length > 1;
    const previousButton = $('#productGalleryPrevious');
    const nextButton = $('#productGalleryNext');
    if (previousButton) previousButton.hidden = !hasMultipleImages;
    if (nextButton) nextButton.hidden = !hasMultipleImages;
  };
  const selectProductGalleryImage = (index) => {
    if (!productGalleryImages.length) return;
    activeProductGalleryIndex = (index + productGalleryImages.length) % productGalleryImages.length;
    updateProductGallery();
  };
  const stepProductGallery = (amount) => selectProductGalleryImage(activeProductGalleryIndex + amount);
  const renderProductDetail = () => {
    if (!productDetailPage) return;
    const detail = $('#productDetail');
    const notFound = $('#productNotFound');
    const specifications = $('.product-specs');
    const descriptionCard = $('.product-detail__description-card');
    const relatedSection = $('.product-related');
    const relatedRoot = $('#relatedProducts');

    if (!currentDetailProduct) {
      if (detail) detail.hidden = true;
      if (specifications) specifications.hidden = true;
      if (descriptionCard) descriptionCard.hidden = true;
      if (relatedSection) relatedSection.hidden = true;
      if (notFound) notFound.hidden = false;
      document.title = 'محصول پیدا نشد | فروشگاه نورصادق';
      const description = $('meta[name="description"]');
      if (description) description.content = 'محصول درخواستی در کاتالوگ فعلی فروشگاه نورصادق پیدا نشد.';
      return;
    }

    const product = currentDetailProduct;
    const detailTitle = $('#productDetailTitle');
    const badge = $('#productDetailBadge');
    const categoryLabel = product.categoryLabel || 'محصولات نورصادق';
    const brandName = getProductBrandName(product);
    productGalleryImages = getProductGalleryImages(product);
    activeProductGalleryIndex = 0;
    updateProductGallery();
    const colorOptions = getProductColorOptions(product);
    const colorOptionsRoot = $('#productColorOptions');
    const isHypothetical = product.attributesAreHypothetical === true;

    if (colorOptionsRoot) {
      colorOptionsRoot.innerHTML = colorOptions.map((color, index) => {
        const colorId = `productColor-${product.id}-${index}`;
        const swatch = /^#[0-9A-Fa-f]{6}$/.test(color.hex || '') ? color.hex : '#C8D2E0';
        return `<span class="product-color-option"><input class="product-color-option__input" id="${escapeHTML(colorId)}" type="radio" name="productColor" value="${escapeHTML(color.value)}"${index === 0 ? ' checked' : ''}><label class="product-color-option__label" for="${escapeHTML(colorId)}"><span class="product-color-option__swatch" style="--color-swatch:${escapeHTML(swatch)}" aria-hidden="true"></span><span class="product-color-option__name">${escapeHTML(color.name)}</span></label></span>`;
      }).join('');
      if (!colorOptions.length) colorOptionsRoot.textContent = 'رنگ قابل انتخاب برای این کالا ثبت نشده است.';
    }
    const selectedColorName = colorOptions[0]?.name || 'برای استعلام';
    $('#productSelectedColor') && ($('#productSelectedColor').textContent = selectedColorName);
    $('#productDetailMaterial') && ($('#productDetailMaterial').textContent = product.material || 'برای استعلام');
    $('#productDetailSaleTypeSummary') && ($('#productDetailSaleTypeSummary').textContent = product.saleType || 'برای استعلام');
    $('#productDetailMaterialTable') && ($('#productDetailMaterialTable').textContent = product.material || 'برای استعلام');
    $('#productDetailColorTable') && ($('#productDetailColorTable').textContent = colorOptions.length ? colorOptions.map((color) => color.name).join('، ') : 'برای استعلام');
    const optionsBadge = $('#productOptionsBadge');
    if (optionsBadge) {
      optionsBadge.hidden = !isHypothetical;
      optionsBadge.textContent = isHypothetical ? 'نمونهٔ فرضی' : 'اطلاعات کاتالوگ';
    }
    const optionsNotice = $('#productOptionsNotice');
    if (optionsNotice) optionsNotice.textContent = isHypothetical
      ? 'جنس و رنگ‌های این بخش فعلاً فرضی هستند؛ پیش از سفارش نهایی، مشخصات واقعی را استعلام کنید.'
      : 'جنس و رنگ‌ها بر اساس اطلاعات ثبت‌شده در کاتالوگ نمایش داده شده‌اند.';
    const specsNote = $('#productSpecsNote');
    if (specsNote) specsNote.textContent = isHypothetical
      ? 'جنس و رنگ‌های درج‌شده در این بخش فعلاً فرضی هستند و باید پیش از سفارش از پشتیبانی استعلام شوند.'
      : 'برای مشخصات تکمیلی، موجودی و جزئیات سفارش با پشتیبانی هماهنگ کنید.';

    if (detail) detail.hidden = false;
    if (specifications) specifications.hidden = false;
    if (notFound) notFound.hidden = true;
    if (detailTitle) detailTitle.textContent = product.title;
    if (badge) {
      badge.textContent = product.badge || '';
      badge.hidden = !product.badge;
    }
    $('#productBreadcrumbTitle') && ($('#productBreadcrumbTitle').textContent = product.title);
    const categoryBreadcrumb = $('#productCategoryBreadcrumb');
    if (categoryBreadcrumb) {
      categoryBreadcrumb.textContent = categoryLabel;
      categoryBreadcrumb.href = `store.html?category=${encodeURIComponent(product.category || 'all')}`;
    }
    $('#productDetailCategory') && ($('#productDetailCategory').textContent = categoryLabel);
    $('#productDetailSku') && ($('#productDetailSku').textContent = product.id);
    $('#productDetailCategoryFact') && ($('#productDetailCategoryFact').textContent = categoryLabel);
    $('#productDetailBrand') && ($('#productDetailBrand').textContent = brandName || 'اطلاعات برند ثبت نشده است');
    $('#productDetailSaleType') && ($('#productDetailSaleType').textContent = product.saleType || 'برای استعلام');
    $('#productDetailPrice') && ($('#productDetailPrice').textContent = formatPrice(product.price));
    $('#productDetailTablePrice') && ($('#productDetailTablePrice').textContent = formatPrice(product.price));
    $('#productDetailDescription') && ($('#productDetailDescription').textContent = product.description || 'برای دریافت توضیحات این کالا با پشتیبانی تماس بگیرید.');
    $('#productDetailSpecificationDescription') && ($('#productDetailSpecificationDescription').textContent = product.description || 'برای دریافت توضیحات این کالا با پشتیبانی تماس بگیرید.');
    $('#productDetailLongDescription') && ($('#productDetailLongDescription').textContent = `در کاتالوگ نورصادق، ${product.title} با توضیح «${product.description}» معرفی شده است. نوع فروش ثبت‌شده برای این کالا ${product.saleType} است. برای دریافت اطلاعات تکمیلی دربارهٔ مشخصات، بسته‌بندی یا موجودی، پیش از سفارش با پشتیبانی هماهنگ کنید.`);
    const favorite = $('#productDetailFavorite');
    if (favorite) favorite.setAttribute('aria-label', `افزودن ${product.title} به علاقه‌مندی‌ها`);
    if (detailTitle) document.title = `${product.title} | فروشگاه نورصادق`;
    const description = $('meta[name="description"]');
    if (description) description.content = `${product.title}؛ کد ${product.id}، ${product.saleType} و قیمت همکاری از ${formatPrice(product.price)}. اطلاعات برند و موجودی را از نورصادق استعلام کنید.`;

    if (relatedRoot) {
      const score = (candidate) => getProductCategories(candidate).filter((category) => getProductCategories(product).includes(category)).length;
      const related = catalog.filter((candidate) => candidate.id !== product.id)
        .sort((a, b) => score(b) - score(a) || (b.popularity || 0) - (a.popularity || 0))
        .slice(0, 4);
      relatedRoot.innerHTML = related.map(productCardMarkup).join('');
      related.forEach((candidate) => {
        const card = $(`.product-card[data-product-id="${candidate.id}"]`, relatedRoot);
        if (card) enhanceProductCardLinks(card, candidate);
      });
      if (relatedSection) relatedSection.hidden = related.length === 0;
    }
  };
  renderProductDetail();
  $('#productDetailThumbnails')?.addEventListener('click', (event) => {
    const thumbnail = event.target.closest('[data-gallery-index]');
    if (thumbnail) selectProductGalleryImage(Number(thumbnail.dataset.galleryIndex));
  });
  $('#productGalleryPrevious')?.addEventListener('click', () => stepProductGallery(-1));
  $('#productGalleryNext')?.addEventListener('click', () => stepProductGallery(1));
  $('#productDetailThumbnails')?.addEventListener('keydown', (event) => {
    const thumbnail = event.target.closest('[data-gallery-index]');
    if (!thumbnail || !productGalleryImages.length) return;
    const index = Number(thumbnail.dataset.galleryIndex);
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % productGalleryImages.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + productGalleryImages.length) % productGalleryImages.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = productGalleryImages.length - 1;
    else return;
    event.preventDefault();
    selectProductGalleryImage(nextIndex);
    $(`#productDetailThumbnails [data-gallery-index="${nextIndex}"]`)?.focus();
  });

  const productCards = $$('.product-card');
  const productShelves = $$('.product-shelf');
  const productControls = [];

  const updateProductControl = (control, quantity) => {
    control.card.dataset.cartQuantity = String(quantity);
    control.quantityOutput.textContent = formatNumber(quantity);
    control.addButton.hidden = quantity > 0;
    control.quantityControl.hidden = quantity === 0;
    control.card.classList.toggle('has-cart-quantity', quantity > 0);
  };
  const syncProductCards = () => productControls.forEach((control) => updateProductControl(control, getCartQuantity(control.product.id)));
  const setCartQuantity = (id, nextQuantity, color = null) => {
    const product = productsById.get(id);
    if (!product) return;
    let quantity = Math.max(0, Math.min(999, Math.floor(Number(nextQuantity) || 0)));
    if (color !== null) {
      const quantityInOtherColors = getCartQuantity(id) - getCartQuantity(id, color);
      quantity = Math.min(quantity, Math.max(0, 999 - quantityInOtherColors));
    }
    const setVariantQuantity = (variantColor, variantQuantity) => {
      cart = cart.filter((line) => !(line.id === id && (line.color || '') === variantColor));
      if (variantQuantity > 0) {
        const line = { id, quantity: variantQuantity };
        if (variantColor) line.color = variantColor;
        cart.push(line);
      }
    };

    if (color !== null) {
      setVariantQuantity(color, quantity);
    } else {
      const currentQuantity = getCartQuantity(id);
      if (quantity > currentQuantity) {
        const existingLine = cart.find((line) => line.id === id);
        const targetColor = existingLine ? existingLine.color || '' : getDefaultProductColor(product);
        setVariantQuantity(targetColor, getCartQuantity(id, targetColor) + quantity - currentQuantity);
      } else if (quantity < currentQuantity) {
        let quantityToRemove = currentQuantity - quantity;
        for (const line of cart.filter((item) => item.id === id)) {
          if (quantityToRemove <= 0) break;
          const variantColor = line.color || '';
          const currentVariantQuantity = getCartQuantity(id, variantColor);
          const removed = Math.min(quantityToRemove, currentVariantQuantity);
          setVariantQuantity(variantColor, currentVariantQuantity - removed);
          quantityToRemove -= removed;
        }
      }
    }
    saveCart();
  };

  if (productDetailPage && currentDetailProduct) {
    let requestedQuantity = 1;
    let selectedColor = getDefaultProductColor(currentDetailProduct);
    const quantityOutput = $('#productDetailQuantity');
    const increaseButton = $('#productDetailIncrease');
    const decreaseButton = $('#productDetailDecrease');
    const addButton = $('#productDetailAddToCart');
    const colorOptionsRoot = $('#productColorOptions');
    const selectedColorLabel = $('#productSelectedColor');
    const status = $('#productDetailStatus');
    const updateRequestedQuantity = () => {
      if (quantityOutput) quantityOutput.textContent = formatNumber(requestedQuantity);
      if (increaseButton) increaseButton.disabled = requestedQuantity >= 999;
      if (decreaseButton) decreaseButton.disabled = requestedQuantity <= 1;
    };

    colorOptionsRoot?.addEventListener('change', (event) => {
      if (!event.target.matches('input[name="productColor"]')) return;
      selectedColor = event.target.value;
      if (selectedColorLabel) selectedColorLabel.textContent = getProductColorLabel(currentDetailProduct, selectedColor) || 'برای استعلام';
    });
    increaseButton?.addEventListener('click', () => {
      requestedQuantity = Math.min(999, requestedQuantity + 1);
      updateRequestedQuantity();
    });
    decreaseButton?.addEventListener('click', () => {
      requestedQuantity = Math.max(1, requestedQuantity - 1);
      updateRequestedQuantity();
    });
    addButton?.addEventListener('click', () => {
      const alreadyInCart = getCartQuantity(currentDetailProduct.id);
      const selectedColorQuantity = getCartQuantity(currentDetailProduct.id, selectedColor);
      const quantityToAdd = Math.min(requestedQuantity, 999 - alreadyInCart);
      if (quantityToAdd <= 0) {
        if (status) {
          status.textContent = 'حداکثر تعداد مجاز این کالا در سبد خرید ثبت شده است.';
          status.hidden = false;
        }
        return;
      }
      setCartQuantity(currentDetailProduct.id, selectedColorQuantity + quantityToAdd, selectedColor);
      const colorName = getProductColorLabel(currentDetailProduct, selectedColor) || 'برای استعلام';
      const message = `${formatNumber(quantityToAdd)} عدد از «${currentDetailProduct.title}» با رنگ ${colorName} به سبد خرید اضافه شد.`;
      if (status) {
        status.textContent = message;
        status.hidden = false;
      }
      showToast(message);
    });
    updateRequestedQuantity();
  }

  productCards.forEach((card) => {
    const product = productsById.get(card.dataset.productId);
    const addButton = $('.add-to-cart', card);
    if (!product || !addButton) return;
    card.dataset.search ||= `${product.id} ${product.title} ${product.description} ${product.categoryLabel} ${product.saleType}`;

    const quantityControl = document.createElement('div');
    quantityControl.className = 'product-quantity-control';
    quantityControl.hidden = true;
    quantityControl.setAttribute('role', 'group');
    quantityControl.setAttribute('aria-label', `تغییر تعداد ${product.title}`);
    quantityControl.innerHTML = `
      <button class="product-quantity-control__button product-quantity-control__button--increase" type="button" data-quantity-increase aria-label="افزایش تعداد ${escapeHTML(product.title)}"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button>
      <output class="product-quantity-control__value" data-quantity-output aria-live="polite" aria-atomic="true">۰</output>
      <button class="product-quantity-control__button product-quantity-control__button--decrease" type="button" data-quantity-decrease aria-label="کاهش تعداد ${escapeHTML(product.title)}"><svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg></button>`;
    addButton.insertAdjacentElement('afterend', quantityControl);

    const quantityOutput = $('[data-quantity-output]', quantityControl);
    const control = { card, product, addButton, quantityControl, quantityOutput };
    productControls.push(control);
    addButton.setAttribute('aria-label', `افزودن ${product.title} به سبد خرید`);
    addButton.addEventListener('click', () => {
      if (getCartQuantity(product.id) === 0) {
        setCartQuantity(product.id, 1);
        showToast(`«${product.title}» به سبد خرید اضافه شد.`);
      }
    });
    $('[data-quantity-increase]', quantityControl)?.addEventListener('click', () => setCartQuantity(product.id, getCartQuantity(product.id) + 1));
    $('[data-quantity-decrease]', quantityControl)?.addEventListener('click', () => {
      const next = getCartQuantity(product.id) - 1;
      setCartQuantity(product.id, next);
      if (next === 0) showToast(`«${product.title}» از سبد خرید حذف شد.`);
    });
    updateProductControl(control, getCartQuantity(product.id));
  });

  const renderCartPage = () => {
    const root = $('#cartItems');
    if (!root) return;
    root.replaceChildren();
    const isEmpty = cart.length === 0;
    const emptyState = $('#cartEmpty');
    const layout = $('#cartLayout');
    if (emptyState) emptyState.hidden = !isEmpty;
    if (layout) layout.classList.toggle('is-empty', isEmpty);
    root.hidden = isEmpty;

    cart.forEach((line) => {
      const product = productsById.get(line.id);
      if (!product) return;
      const row = document.createElement('article');
      row.className = 'cart-item';
      row.innerHTML = `
        <img class="cart-item__image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.imageAlt)}" loading="lazy">
        <div class="cart-item__details"><span class="cart-item__sku">کد محصول: ${escapeHTML(product.id)}</span><h2>${escapeHTML(product.title)}</h2><p>نوع فروش: ${escapeHTML(product.saleType)}</p><p>رنگ: ${escapeHTML(getProductColorLabel(product, line.color) || 'انتخاب نشده')}</p><strong class="cart-item__price">${formatPrice(product.price)}</strong></div>
        <div class="cart-item__actions"><div class="cart-stepper" role="group" aria-label="تعداد ${escapeHTML(product.title)}، رنگ ${escapeHTML(getProductColorLabel(product, line.color) || 'انتخاب نشده')}"><button type="button" data-cart-action="decrease" data-product-id="${escapeHTML(product.id)}" data-product-color="${escapeHTML(line.color || '')}" aria-label="کاهش تعداد ${escapeHTML(product.title)}"><svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg></button><output aria-live="polite">${formatNumber(line.quantity)}</output><button type="button" data-cart-action="increase" data-product-id="${escapeHTML(product.id)}" data-product-color="${escapeHTML(line.color || '')}" aria-label="افزایش تعداد ${escapeHTML(product.title)}"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button></div><button class="cart-remove" type="button" data-cart-action="remove" data-product-id="${escapeHTML(product.id)}" data-product-color="${escapeHTML(line.color || '')}">حذف کالا</button><strong class="cart-item__price">${formatPrice(product.price * line.quantity)}</strong></div>`;
      root.append(row);
    });

    const count = cartQuantity();
    const subtotal = formatPrice(cartSubtotal());
    const summaryCount = $('#cartSummaryCount');
    if (summaryCount) summaryCount.textContent = formatNumber(count);
    const subtotalNode = $('#cartSubtotal');
    const totalNode = $('#cartTotal');
    if (subtotalNode) subtotalNode.textContent = subtotal;
    if (totalNode) totalNode.textContent = subtotal;
    const checkoutLink = $('#checkoutLink');
    if (checkoutLink) {
      checkoutLink.href = isEmpty ? 'store.html' : 'checkout.html';
      checkoutLink.setAttribute('aria-label', isEmpty ? 'رفتن به فروشگاه و انتخاب کالا' : 'ادامه به ثبت سفارش');
      checkoutLink.innerHTML = isEmpty ? 'انتخاب محصولات <svg class="icon"><use href="#i-arrow-left"/></svg>' : 'ادامه به ثبت سفارش <svg class="icon"><use href="#i-arrow-left"/></svg>';
    }
    const clearButton = $('#clearCartButton');
    if (clearButton) clearButton.hidden = isEmpty;
  };

  $('#cartItems')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cart-action]');
    if (!button) return;
    const id = button.dataset.productId;
    const color = button.dataset.productColor ?? null;
    const current = getCartQuantity(id, color);
    if (button.dataset.cartAction === 'increase') setCartQuantity(id, current + 1, color);
    if (button.dataset.cartAction === 'decrease') setCartQuantity(id, current - 1, color);
    if (button.dataset.cartAction === 'remove') setCartQuantity(id, 0, color);
  });
  $('#clearCartButton')?.addEventListener('click', () => {
    cart = [];
    saveCart();
    showToast('سبد خرید خالی شد.');
  });

  const renderCheckoutPage = () => {
    const checkoutContent = $('#checkoutContent');
    if (!checkoutContent) return;
    const isEmpty = cart.length === 0;
    checkoutContent.hidden = isEmpty;
    const emptyState = $('#checkoutEmpty');
    if (emptyState) emptyState.hidden = !isEmpty;
    const root = $('#checkoutItems');
    if (!root) return;
    root.replaceChildren();
    cart.forEach((line) => {
      const product = productsById.get(line.id);
      if (!product) return;
      const row = document.createElement('div');
      row.className = 'checkout-summary__item';
      row.innerHTML = `<span>${escapeHTML(product.title)} · رنگ ${escapeHTML(getProductColorLabel(product, line.color) || 'انتخاب نشده')} × ${formatNumber(line.quantity)}</span><strong>${formatPrice(product.price * line.quantity)}</strong>`;
      root.append(row);
    });
    const subtotal = formatPrice(cartSubtotal());
    const subtotalNode = $('#checkoutSubtotal');
    const totalNode = $('#checkoutTotal');
    if (subtotalNode) subtotalNode.textContent = subtotal;
    if (totalNode) totalNode.textContent = subtotal;
  };
  $('#checkoutForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const feedback = $('#checkoutFeedback');
    if (feedback) {
      feedback.textContent = 'اطلاعات فرم در این پیش‌نمایش به سرور ارسال نمی‌شود و سفارشی ثبت نشده است. برای نهایی‌کردن خرید با پشتیبانی نورصادق تماس بگیرید.';
      feedback.hidden = false;
    }
  });

  const storePage = document.body.dataset.page === 'store';
  const storeFilters = $$('[data-category-filter]');
  const storeSort = $('#storeSort');
  const storeSearchInput = $('#siteSearch');
  const brandFilterOptionsRoot = $('#brandFilterOptions');
  const saleTypeFilterOptionsRoot = $('#saleTypeFilterOptions');
  const activeFiltersPanel = $('#activeFilters');
  const activeFilterChips = $('#activeFilterChips');
  const activeFilterCount = $('#activeFilterCount');
  const minPriceInput = $('#filterPriceMin');
  const maxPriceInput = $('#filterPriceMax');
  const priceFilterError = $('#priceFilterError');
  const popularOnlyFilter = $('#popularOnly');
  let activeCategory = 'all';
  let searchQuery = '';
  let minimumPrice = null;
  let maximumPrice = null;
  const activeBrands = new Set();
  const activeSaleTypes = new Set();
  const storeParams = new URLSearchParams(window.location.search);
  const brandOptions = new Map();
  catalog.forEach((product) => {
    const label = getProductBrandName(product);
    const key = getProductBrandKey(product);
    if (label && key && !brandOptions.has(key)) brandOptions.set(key, label);
  });
  const saleTypeOptions = [...new Set(catalog.map((product) => String(product.saleType || '').trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'fa'));
  const renderFilterOptions = (root, options, dataName, emptyMessage) => {
    if (!root) return;
    root.replaceChildren();
    if (!options.length) {
      const message = document.createElement('p');
      message.className = 'store-filter-empty';
      message.textContent = emptyMessage;
      root.append(message);
      return;
    }
    options.forEach((option) => {
      const key = typeof option === 'string' ? option : option.key;
      const labelText = typeof option === 'string' ? option : option.label;
      const label = document.createElement('label');
      label.className = 'filter-option';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = key;
      checkbox.setAttribute(`data-filter-${dataName}`, key);
      const copy = document.createElement('span');
      copy.textContent = labelText;
      label.append(checkbox, copy);
      root.append(label);
    });
  };
  renderFilterOptions(
    brandFilterOptionsRoot,
    [...brandOptions].map(([key, label]) => ({ key, label })),
    'brand',
    'اطلاعات برند برای محصولات ثبت نشده است. با ثبت برند رسمی در کاتالوگ، گزینه‌های فیلتر در این بخش نمایش داده می‌شوند.'
  );
  renderFilterOptions(
    saleTypeFilterOptionsRoot,
    saleTypeOptions,
    'sale-type',
    'نوع فروش برای محصولی ثبت نشده است.'
  );

  storeFilters.forEach((button) => {
    const category = button.dataset.categoryFilter;
    const countNode = $('.store-category__count', button);
    if (!countNode) return;
    const count = category === 'all'
      ? catalog.length
      : catalog.filter((product) => getProductCategories(product).includes(category)).length;
    countNode.textContent = formatNumber(count);
    button.hidden = category !== 'all' && count === 0;
  });

  const parsePriceInput = (value) => {
    const digits = String(value ?? '')
      .replace(/[۰-۹٠-٩]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit) >= 0 ? '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit) : '٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
      .replace(/[\s٬,،]/g, '');
    if (!digits) return null;
    if (!/^\d+$/.test(digits)) return Number.NaN;
    const parsed = Number(digits);
    return Number.isSafeInteger(parsed) ? parsed : Number.NaN;
  };
  const readPriceParam = (name) => {
    const value = storeParams.get(name);
    const parsed = parsePriceInput(value);
    return Number.isFinite(parsed) ? parsed : null;
  };
  if (storePage) {
    const requestedCategory = storeParams.get('category') || 'all';
    if (requestedCategory === 'popular' && storeSort) storeSort.value = 'popular';
    if (storeFilters.some((button) => button.dataset.categoryFilter === requestedCategory)) activeCategory = requestedCategory;
    searchQuery = storeParams.get('q') || '';
    if (storeSearchInput) storeSearchInput.value = searchQuery;
    const requestedSort = storeParams.get('sort');
    if (requestedSort && storeSort && [...storeSort.options].some((option) => option.value === requestedSort)) storeSort.value = requestedSort;

    minimumPrice = readPriceParam('minPrice');
    maximumPrice = readPriceParam('maxPrice');
    if (minimumPrice !== null && maximumPrice !== null && minimumPrice > maximumPrice) {
      minimumPrice = null;
      maximumPrice = null;
    }
    if (minPriceInput && minimumPrice !== null) minPriceInput.value = String(minimumPrice);
    if (maxPriceInput && maximumPrice !== null) maxPriceInput.value = String(maximumPrice);
    storeParams.getAll('brand').forEach((key) => { if (brandOptions.has(normalize(key))) activeBrands.add(normalize(key)); });
    storeParams.getAll('saleType').forEach((type) => { if (saleTypeOptions.includes(type)) activeSaleTypes.add(type); });
    if (popularOnlyFilter) popularOnlyFilter.checked = ['1', 'true'].includes((storeParams.get('popular') || '').toLowerCase());
    brandFilterOptionsRoot?.querySelectorAll('[data-filter-brand]').forEach((input) => { input.checked = activeBrands.has(input.value); });
    saleTypeFilterOptionsRoot?.querySelectorAll('[data-filter-sale-type]').forEach((input) => { input.checked = activeSaleTypes.has(input.value); });
  }

  const sortStoreGrid = () => {
    if (!storeGrid || !storeSort) return;
    const cards = $$('.product-card', storeGrid);
    const sort = storeSort.value;
    cards.sort((a, b) => {
      const pa = productsById.get(a.dataset.productId);
      const pb = productsById.get(b.dataset.productId);
      if (!pa || !pb) return 0;
      if (sort === 'price-asc') return pa.price - pb.price;
      if (sort === 'price-desc') return pb.price - pa.price;
      if (sort === 'name') return pa.title.localeCompare(pb.title, 'fa');
      return (pb.popularity || 0) - (pa.popularity || 0);
    }).forEach((card) => storeGrid.append(card));
  };

  const updateStoreUrl = () => {
    if (!storePage || !window.history?.replaceState) return;
    const params = new URLSearchParams(window.location.search);
    if (activeCategory === 'all') params.delete('category');
    else params.set('category', activeCategory);
    if (searchQuery) params.set('q', searchQuery);
    else params.delete('q');
    if (storeSort?.value && storeSort.value !== 'popular') params.set('sort', storeSort.value);
    else params.delete('sort');
    if (minimumPrice !== null) params.set('minPrice', String(minimumPrice));
    else params.delete('minPrice');
    if (maximumPrice !== null) params.set('maxPrice', String(maximumPrice));
    else params.delete('maxPrice');
    params.delete('brand');
    activeBrands.forEach((brand) => params.append('brand', brand));
    params.delete('saleType');
    activeSaleTypes.forEach((saleType) => params.append('saleType', saleType));
    if (popularOnlyFilter?.checked) params.set('popular', '1');
    else params.delete('popular');
    const query = params.toString();
    window.history.replaceState({}, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
  };

  const renderActiveFilters = () => {
    if (!storePage || !activeFiltersPanel || !activeFilterChips) return;
    const chips = [];
    const addChip = (label, filter, value = null) => {
      const valueAttribute = value === null ? '' : ` data-filter-value="${escapeHTML(value)}"`;
      chips.push(`<button class="store-filter-chip" type="button" data-remove-filter="${filter}"${valueAttribute}><span>${escapeHTML(label)}</span><span class="store-filter-chip__remove" aria-hidden="true">×</span></button>`);
    };
    if (activeCategory !== 'all') {
      const categoryLabel = storeFilters.find((button) => button.dataset.categoryFilter === activeCategory)?.querySelector('span')?.textContent?.trim();
      addChip(categoryLabel || activeCategory, 'category');
    }
    if (searchQuery.trim()) addChip(`جست‌وجو: ${searchQuery.trim().slice(0, 28)}${searchQuery.trim().length > 28 ? '…' : ''}`, 'query');
    activeBrands.forEach((key) => addChip(brandOptions.get(key) || key, 'brand', key));
    activeSaleTypes.forEach((type) => addChip(type, 'sale-type', type));
    if (minimumPrice !== null || maximumPrice !== null) {
      const range = minimumPrice !== null && maximumPrice !== null
        ? `${formatNumber(minimumPrice)} تا ${formatNumber(maximumPrice)} تومان`
        : minimumPrice !== null ? `از ${formatNumber(minimumPrice)} تومان` : `تا ${formatNumber(maximumPrice)} تومان`;
      addChip(`قیمت: ${range}`, 'price');
    }
    if (popularOnlyFilter?.checked) addChip('فقط پرفروش‌ها', 'popular');
    activeFilterChips.innerHTML = chips.join('');
    if (activeFilterCount) activeFilterCount.textContent = formatNumber(chips.length);
    activeFiltersPanel.hidden = chips.length === 0;
  };

  const applyProductFilters = (shouldScroll = false) => {
    const query = normalize(searchQuery);
    let visibleCount = 0;
    let firstVisible = null;
    productCards.forEach((card) => {
      const product = productsById.get(card.dataset.productId);
      const searchText = normalize(`${card.dataset.search || ''} ${card.textContent || ''} ${getProductBrandName(product)}`);
      const matchesCategory = activeCategory === 'all' || getProductCategories(product).includes(activeCategory);
      const matchesQuery = !query || searchText.includes(query);
      const matchesBrand = !activeBrands.size || activeBrands.has(getProductBrandKey(product));
      const matchesSaleType = !activeSaleTypes.size || activeSaleTypes.has(String(product?.saleType || '').trim());
      const matchesPrice = !storePage || ((minimumPrice === null || Number(product?.price) >= minimumPrice) && (maximumPrice === null || Number(product?.price) <= maximumPrice));
      const matchesPopularity = !storePage || !popularOnlyFilter?.checked || Boolean(product?.isPopular || product?.badge === 'پرفروش');
      const visible = matchesCategory && matchesQuery && matchesBrand && matchesSaleType && matchesPrice && matchesPopularity;
      card.classList.toggle('is-hidden', !visible);
      if (visible) {
        visibleCount += 1;
        firstVisible ||= card;
      }
    });
    const filtersActive = activeCategory !== 'all' || Boolean(query) || (storePage && (activeBrands.size > 0 || activeSaleTypes.size > 0 || minimumPrice !== null || maximumPrice !== null || Boolean(popularOnlyFilter?.checked)));
    productShelves.forEach((shelf) => {
      const hasVisibleCard = Boolean($('.product-card:not(.is-hidden)', shelf));
      shelf.classList.toggle('is-search-empty', filtersActive && !hasVisibleCard);
    });
    const homeEmpty = $('#searchEmpty');
    if (homeEmpty) homeEmpty.hidden = !query || visibleCount > 0;
    const storeEmpty = $('#storeEmpty');
    if (storeEmpty) storeEmpty.hidden = visibleCount > 0;
    const resultCount = $('#storeResultCount');
    if (resultCount) resultCount.textContent = formatNumber(visibleCount);
    renderActiveFilters();
    if (shouldScroll) {
      const target = visibleCount ? firstVisible : storeEmpty || homeEmpty;
      target?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    }
    return visibleCount;
  };

  const setStoreCategory = (category, updateUrl = true) => {
    activeCategory = storeFilters.some((button) => button.dataset.categoryFilter === category) ? category : 'all';
    storeFilters.forEach((button) => {
      const isActive = button.dataset.categoryFilter === activeCategory;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
    if (updateUrl) updateStoreUrl();
    applyProductFilters();
  };
  storeFilters.forEach((button) => button.addEventListener('click', () => setStoreCategory(button.dataset.categoryFilter)));
  storeSort?.addEventListener('change', () => {
    sortStoreGrid();
    updateStoreUrl();
    applyProductFilters();
  });
  brandFilterOptionsRoot?.addEventListener('change', (event) => {
    const input = event.target.closest('[data-filter-brand]');
    if (!input) return;
    if (input.checked) activeBrands.add(input.value);
    else activeBrands.delete(input.value);
    updateStoreUrl();
    applyProductFilters();
  });
  saleTypeFilterOptionsRoot?.addEventListener('change', (event) => {
    const input = event.target.closest('[data-filter-sale-type]');
    if (!input) return;
    if (input.checked) activeSaleTypes.add(input.value);
    else activeSaleTypes.delete(input.value);
    updateStoreUrl();
    applyProductFilters();
  });
  const applyPriceRange = () => {
    const minimum = parsePriceInput(minPriceInput?.value);
    const maximum = parsePriceInput(maxPriceInput?.value);
    if (Number.isNaN(minimum) || Number.isNaN(maximum)) {
      if (priceFilterError) {
        priceFilterError.textContent = 'لطفاً قیمت را با رقم وارد کنید.';
        priceFilterError.hidden = false;
      }
      return;
    }
    if (minimum !== null && maximum !== null && minimum > maximum) {
      if (priceFilterError) {
        priceFilterError.textContent = 'حداقل قیمت نمی‌تواند بیشتر از حداکثر قیمت باشد.';
        priceFilterError.hidden = false;
      }
      return;
    }
    minimumPrice = minimum;
    maximumPrice = maximum;
    if (priceFilterError) priceFilterError.hidden = true;
    updateStoreUrl();
    applyProductFilters();
  };
  $('#applyPriceFilter')?.addEventListener('click', applyPriceRange);
  [minPriceInput, maxPriceInput].forEach((input) => {
    input?.addEventListener('input', () => { if (priceFilterError) priceFilterError.hidden = true; });
    input?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        applyPriceRange();
      }
    });
  });
  popularOnlyFilter?.addEventListener('change', () => {
    updateStoreUrl();
    applyProductFilters();
  });
  const clearStoreFilters = () => {
    activeBrands.clear();
    activeSaleTypes.clear();
    minimumPrice = null;
    maximumPrice = null;
    searchQuery = '';
    if (storeSearchInput) storeSearchInput.value = '';
    if (minPriceInput) minPriceInput.value = '';
    if (maxPriceInput) maxPriceInput.value = '';
    if (priceFilterError) priceFilterError.hidden = true;
    if (popularOnlyFilter) popularOnlyFilter.checked = false;
    brandFilterOptionsRoot?.querySelectorAll('[data-filter-brand]').forEach((input) => { input.checked = false; });
    saleTypeFilterOptionsRoot?.querySelectorAll('[data-filter-sale-type]').forEach((input) => { input.checked = false; });
    if (storeSort) storeSort.value = 'popular';
    sortStoreGrid();
    setStoreCategory('all', false);
    updateStoreUrl();
    showToast('همه محصولات نمایش داده شدند.');
  };
  $('#storeClearFilters')?.addEventListener('click', clearStoreFilters);
  $('#storeEmptyClearFilters')?.addEventListener('click', clearStoreFilters);
  activeFilterChips?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove-filter]');
    if (!button) return;
    const filter = button.dataset.removeFilter;
    if (filter === 'category') setStoreCategory('all', false);
    if (filter === 'query') {
      searchQuery = '';
      if (storeSearchInput) storeSearchInput.value = '';
    }
    if (filter === 'brand') {
      activeBrands.delete(button.dataset.filterValue);
      const checkbox = [...(brandFilterOptionsRoot?.querySelectorAll('[data-filter-brand]') || [])].find((input) => input.value === button.dataset.filterValue);
      if (checkbox) checkbox.checked = false;
    }
    if (filter === 'sale-type') {
      activeSaleTypes.delete(button.dataset.filterValue);
      const checkbox = [...(saleTypeFilterOptionsRoot?.querySelectorAll('[data-filter-sale-type]') || [])].find((input) => input.value === button.dataset.filterValue);
      if (checkbox) checkbox.checked = false;
    }
    if (filter === 'price') {
      minimumPrice = null;
      maximumPrice = null;
      if (minPriceInput) minPriceInput.value = '';
      if (maxPriceInput) maxPriceInput.value = '';
    }
    if (filter === 'popular' && popularOnlyFilter) popularOnlyFilter.checked = false;
    updateStoreUrl();
    applyProductFilters();
  });
  if (storePage) {
    setStoreCategory(activeCategory, false);
    sortStoreGrid();
    applyProductFilters();
  }

  const searchForm = $('#searchForm');
  const searchInput = $('#siteSearch');
  searchForm?.addEventListener('submit', (event) => {
    const query = searchInput?.value || '';
    if (!productCards.length) {
      event.preventDefault();
      window.location.href = `store.html${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`;
      return;
    }
    event.preventDefault();
    searchQuery = query;
    if (storePage) updateStoreUrl();
    const count = applyProductFilters(true);
    if (!normalize(query)) showToast('نام یا کد محصول موردنظر را وارد کنید.');
    else if (!count) showToast('محصولی با این عبارت پیدا نشد.');
  });
  if (storePage) {
    setStoreCategory(activeCategory, false);
    sortStoreGrid();
    applyProductFilters();
  }
  $('#clearSearch')?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    activeCategory = 'all';
    applyProductFilters();
    $('#best-sellers')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    showToast('همه محصولات نمایش داده شدند.');
  });

  const menuToggle = $('.menu-toggle');
  const mainNav = $('#mainNav');
  const megaMenuRoot = mainNav?.querySelector('[data-mega-root]');
  const megaMenuTrigger = megaMenuRoot?.querySelector('.mega-menu__trigger');
  const megaTabs = $$('[data-mega-category]', megaMenuRoot || document);
  const megaPanels = $$('[data-mega-panel]', megaMenuRoot || document);
  const setMegaMenuOpen = (isOpen) => {
    if (!megaMenuRoot || !megaMenuTrigger) return;
    megaMenuRoot.classList.toggle('is-open', isOpen);
    megaMenuTrigger.setAttribute('aria-expanded', String(isOpen));
  };
  const activateMegaCategory = (tab, focus = false) => {
    const category = tab?.dataset.megaCategory;
    if (!category) return;
    megaTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    megaPanels.forEach((panel) => { panel.hidden = panel.dataset.megaPanel !== category; });
    if (focus) tab.focus();
  };
  megaTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateMegaCategory(tab));
    tab.addEventListener('pointerenter', () => {
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) activateMegaCategory(tab);
    });
  });
  const megaTablist = $('.mega-menu__rail', megaMenuRoot || document);
  megaTablist?.addEventListener('keydown', (event) => {
    const currentIndex = megaTabs.indexOf(document.activeElement);
    if (currentIndex < 0 || !['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = currentIndex;
    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % megaTabs.length;
    if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + megaTabs.length) % megaTabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = megaTabs.length - 1;
    activateMegaCategory(megaTabs[nextIndex], true);
  });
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
    megaMenuRoot.addEventListener('pointerenter', () => { if (pointerCanHover()) setMegaMenuOpen(true); });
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

  const favoriteButtons = $$('.favorite-button');
  favoriteButtons.forEach((button) => {
    if (button.hasAttribute('data-favorite-bound')) return;
    button.setAttribute('data-favorite-bound','true');
    button.addEventListener('click', () => {
      const active = button.classList.toggle('is-favorite');
      button.setAttribute('aria-pressed', String(active));
      showToast(active ? 'به فهرست علاقه‌مندی‌ها اضافه شد.' : 'از فهرست علاقه‌مندی‌ها حذف شد.');
    });
  });

  const slider = $('#heroSlider');
  if (slider) {
    const slides = $$('.hero-slide', slider);
    const dots = $$('[data-slide-to]', slider);
    const previous = $('[data-slide-prev]', slider);
    const next = $('[data-slide-next]', slider);
    const toggle = $('[data-slide-toggle]', slider);
    const status = $('[data-slide-status]', slider);
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeSlide = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let userPaused = motionPreference.matches;
    let pointerPaused = false;
    let focusPaused = false;
    let slideTimer;
    const syncAutoplay = () => {
      window.clearInterval(slideTimer);
      const icon = toggle?.querySelector('use');
      if (toggle) {
        toggle.setAttribute('aria-pressed', String(userPaused));
        toggle.setAttribute('aria-label', userPaused ? 'شروع حرکت خودکار بنرها' : 'توقف حرکت خودکار بنرها');
        icon?.setAttribute('href', userPaused ? '#i-play' : '#i-pause');
      }
      if (!userPaused && !pointerPaused && !focusPaused && !document.hidden && slides.length > 1) {
        slideTimer = window.setInterval(() => showSlide(activeSlide + 1, false), 6500);
      }
    };
    const showSlide = (index, announce = true) => {
      if (!slides.length) return;
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeSlide;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
        if ('inert' in slide) slide.inert = !isActive;
        else if (isActive) slide.removeAttribute('inert');
        else slide.setAttribute('inert','');
      });
      dots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeSlide;
        dot.classList.toggle('is-active', isActive);
        if (isActive) dot.setAttribute('aria-current','true');
        else dot.removeAttribute('aria-current');
      });
      if (announce && status) status.textContent = `بنر ${formatNumber(activeSlide+1)} از ${formatNumber(slides.length)}`;
      syncAutoplay();
    };
    previous?.addEventListener('click', () => showSlide(activeSlide-1));
    next?.addEventListener('click', () => showSlide(activeSlide+1));
    dots.forEach((dot) => dot.addEventListener('click', () => showSlide(Number(dot.dataset.slideTo))));
    toggle?.addEventListener('click', () => { userPaused = !userPaused; syncAutoplay(); });
    slider.addEventListener('pointerenter', () => { pointerPaused = true; syncAutoplay(); });
    slider.addEventListener('pointerleave', () => { pointerPaused = false; syncAutoplay(); });
    slider.addEventListener('focusin', () => { focusPaused = true; syncAutoplay(); });
    slider.addEventListener('focusout', (event) => {
      if (!slider.contains(event.relatedTarget)) { focusPaused = false; syncAutoplay(); }
    });
    document.addEventListener('visibilitychange', syncAutoplay);
    motionPreference.addEventListener?.('change', (event) => {
      if (event.matches) userPaused = true;
      syncAutoplay();
    });
    syncAutoplay();
  }

  const blogPosts = Array.isArray(window.NOORSADEGH_BLOG_POSTS) ? window.NOORSADEGH_BLOG_POSTS : [];
  const articleRoot = $('#articleBody');
  if (articleRoot && blogPosts.length) {
    const requestedSlug = new URLSearchParams(window.location.search).get('slug');
    const post = blogPosts.find((item) => item.slug === requestedSlug) || blogPosts[0];
    const title = $('#articleTitle');
    const excerpt = $('#articleExcerpt');
    const category = $('#articleCategory');
    const readTime = $('#articleReadTime');
    const cover = $('#articleCover');
    const crumb = $('#articleBreadcrumbTitle');
    if (title) title.textContent = post.title;
    if (excerpt) excerpt.textContent = post.intro || post.excerpt;
    if (category) category.textContent = post.category;
    if (readTime) readTime.textContent = post.readTime;
    if (cover) { cover.src = post.image; cover.alt = post.imageAlt; }
    if (crumb) crumb.textContent = post.title;
    document.title = `${post.title} | مجله نورصادق`;
    articleRoot.replaceChildren();
    post.sections.forEach((section) => {
      const heading = document.createElement('h2');
      heading.textContent = section.heading;
      const paragraph = document.createElement('p');
      paragraph.textContent = section.body;
      articleRoot.append(heading, paragraph);
    });

    const tocList = $('#articleTocList');
    const headings = $$('h2', articleRoot);
    if (tocList) {
      tocList.replaceChildren();
      headings.forEach((heading, index) => {
        heading.id = `article-section-${index + 1}`;
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent;
        item.append(link);
        tocList.append(item);
      });
      const tocSection = tocList.closest('.article-toc');
      if (tocSection) tocSection.hidden = headings.length === 0;
    }
  }

  const readingProgress = $('#readingProgress');
  const readingProgressFill = $('#readingProgressFill');
  const articleCard = $('#articleCard');
  if (readingProgress && readingProgressFill && articleCard) {
    let progressFrame = 0;
    const updateReadingProgress = () => {
      progressFrame = 0;
      const articleTop = articleCard.getBoundingClientRect().top + window.scrollY;
      const scrollableArticleHeight = Math.max(1, articleCard.offsetHeight - window.innerHeight);
      const percent = Math.max(0, Math.min(100, Math.round(((window.scrollY - articleTop) / scrollableArticleHeight) * 100)));
      readingProgressFill.style.width = `${percent}%`;
      readingProgress.setAttribute('aria-valuenow', String(percent));
      readingProgress.setAttribute('aria-valuetext', `${formatNumber(percent)} درصد خوانده‌شده`);
    };
    const scheduleProgressUpdate = () => {
      if (progressFrame) return;
      const requestFrame = window.requestAnimationFrame || ((callback) => window.setTimeout(callback, 16));
      progressFrame = requestFrame(updateReadingProgress);
    };
    window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
    window.addEventListener('resize', scheduleProgressUpdate, { passive: true });
    updateReadingProgress();
  }

  const commentsForm = $('#articleCommentForm');
  const commentsList = $('#articleCommentsList');
  const commentsEmpty = $('#articleCommentEmpty');
  const commentsCount = $('#articleCommentCount');
  const updateCommentCount = () => {
    const count = commentsList?.children.length || 0;
    if (commentsCount) commentsCount.textContent = formatNumber(count);
    if (commentsEmpty) commentsEmpty.hidden = count > 0;
  };
  commentsForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!commentsForm.checkValidity()) {
      commentsForm.reportValidity();
      return;
    }
    const nameInput = $('#commentName');
    const textInput = $('#commentText');
    const status = $('#commentFormStatus');
    const name = nameInput?.value.trim() || '';
    const body = textInput?.value.trim() || '';
    if (!name || !body) {
      if (status) {
        status.textContent = 'نام و متن دیدگاه را وارد کنید.';
        status.hidden = false;
      }
      return;
    }
    const comment = document.createElement('article');
    comment.className = 'article-comment';
    const avatar = document.createElement('span');
    avatar.className = 'article-comment__avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = [...name][0] || '؟';
    const content = document.createElement('div');
    content.className = 'article-comment__content';
    const heading = document.createElement('div');
    heading.className = 'article-comment__meta';
    const author = document.createElement('strong');
    author.textContent = name;
    const date = document.createElement('time');
    const postedAt = new Date();
    date.dateTime = postedAt.toISOString();
    date.textContent = postedAt.toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' });
    const commentText = document.createElement('p');
    commentText.textContent = body;
    heading.append(author, date);
    content.append(heading, commentText);
    comment.append(avatar, content);
    commentsList?.append(comment);
    updateCommentCount();
    if (status) {
      status.textContent = 'دیدگاه به‌صورت محلی و فقط در همین صفحه نمایش داده شد؛ چیزی به سرور ارسال یا ذخیره نشد.';
      status.hidden = false;
    }
    commentsForm.reset();
  });
  updateCommentCount();

  const loginForm = $('#loginForm');
  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!loginForm.checkValidity()) {
      loginForm.reportValidity();
      return;
    }
    const status = $('#loginStatus');
    if (status) {
      status.textContent = 'ورود در این نسخه فعال نیست؛ اطلاعات شما ارسال یا ذخیره نشد. برای ساخت حساب یا بازیابی دسترسی با پشتیبانی نورصادق تماس بگیرید.';
      status.hidden = false;
    }
  });
  const loginPassword = $('#loginPassword');
  const toggleLoginPassword = $('#toggleLoginPassword');
  toggleLoginPassword?.addEventListener('click', () => {
    if (!loginPassword) return;
    const shouldReveal = loginPassword.type === 'password';
    loginPassword.type = shouldReveal ? 'text' : 'password';
    toggleLoginPassword.textContent = shouldReveal ? 'پنهان' : 'نمایش';
    toggleLoginPassword.setAttribute('aria-pressed', String(shouldReveal));
    toggleLoginPassword.setAttribute('aria-label', shouldReveal ? 'پنهان‌کردن رمز عبور' : 'نمایش رمز عبور');
  });

  $('#contactForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const status = $('#contactFormStatus');
    if (status) {
      status.textContent = 'اطلاعات بررسی شد، اما این نسخه فرم را ارسال نمی‌کند. برای پیگیری با شمارهٔ درج‌شده در همین صفحه تماس بگیرید.';
      status.hidden = false;
    }
  });
  $('#newsletterForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const phone = $('#newsletterPhone');
    if (!phone?.checkValidity()) { phone?.reportValidity(); return; }
    showToast('فرم به سامانه متصل نیست؛ برای درخواست همکاری با پشتیبانی تماس بگیرید.');
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey) return;
    cart = readCart();
    syncCartBadge();
    syncProductCards();
    renderCartPage();
    renderCheckoutPage();
  });

  syncCartBadge();
  renderCartPage();
  renderCheckoutPage();
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear().toLocaleString('fa-IR');
})();
