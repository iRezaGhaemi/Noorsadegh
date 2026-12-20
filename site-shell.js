(() => {
  const headerMount = document.getElementById('siteHeaderMount');
  const footerMount = document.getElementById('siteFooterMount');
  if (!headerMount || !footerMount) return;

  headerMount.innerHTML = `<!-- Inline Iconsax icon sprite; product areas use photographic assets. -->
  <svg class="svg-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <!-- Selected Iconsax Linear icons, iconsax-react 0.0.8 (MIT). -->
    <symbol id="i-search" viewBox="0 0 24 24" fill="none"><path d="M11 20a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM18.93 20.69c.53 1.6 1.74 1.76 2.67.36.85-1.28.29-2.33-1.25-2.33-1.14-.01-1.78.88-1.42 1.97Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-user" viewBox="0 0 24 24" fill="none"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM20.59 22c0-3.87-3.85-7-8.59-7s-8.59 3.13-8.59 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-cart" viewBox="0 0 24 24" fill="none"><path d="M2 2h1.74c1.08 0 1.93.93 1.84 2l-.83 9.96a2.796 2.796 0 0 0 2.79 3.03h10.65c1.44 0 2.7-1.18 2.81-2.61l.54-7.5c.12-1.66-1.14-3.01-2.81-3.01H5.82M16.25 22a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM8.25 22a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM9 8h12" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24" fill="none"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></symbol>
    <symbol id="i-close" viewBox="0 0 24 24" fill="none"><path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10ZM9.17 14.83l5.66-5.66M14.83 14.83 9.17 9.17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24" fill="none"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-width="1.5" d="M19.92 8.95l-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"></path></symbol>
    <symbol id="i-arrow-left" viewBox="0 0 24 24" fill="none"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-width="1.5" d="M9.57 5.93L3.5 12l6.07 6.07M20.5 12H3.67"></path></symbol>
    <symbol id="i-play" viewBox="0 0 24 24" fill="none"><path d="M8 5.7c0-.8.9-1.3 1.6-.9l10.1 6.1a1.3 1.3 0 0 1 0 2.2L9.6 19.2c-.7.4-1.6-.1-1.6-.9V5.7Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-pause" viewBox="0 0 24 24" fill="none"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></symbol>
    <symbol id="i-minus" viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24" fill="none"><path d="M10.49 2.23 5.5 4.11c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44V7.12c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.85-.31-2.21-.31-3.04 0Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="m9.05 11.87 1.61 1.61 4.3-4.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-truck" viewBox="0 0 24 24" fill="none"><path d="M12 14h1c1.1 0 2-.9 2-2V2H6c-1.5 0-2.81.83-3.49 2.05" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M2 17c0 1.66 1.34 3 3 3h1c0-1.1.9-2 2-2s2 .9 2 2h4c0-1.1.9-2 2-2s2 .9 2 2h1c1.66 0 3-1.34 3-3v-3h-3c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1h1.29l-1.71-2.99A2.016 2.016 0 0 0 16.84 5H15v7c0 1.1-.9 2-2 2h-1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M8 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM16 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM22 12v2h-3c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1h1.29L22 12ZM2 8h6M2 11h4M2 14h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-receipt" viewBox="0 0 24 24" fill="none"><path d="M22 6v2.42C22 10 21 11 19.42 11H16V4.01C16 2.9 16.91 2 18.02 2c1.09.01 2.09.45 2.81 1.17C21.55 3.9 22 4.9 22 6Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M2 7v14c0 .83.94 1.3 1.6.8l1.71-1.28c.4-.3.96-.26 1.32.1l1.66 1.67c.39.39 1.03.39 1.42 0l1.68-1.68c.35-.35.91-.39 1.3-.09l1.71 1.28c.66.49 1.6.02 1.6-.8V4c0-1.1.9-2 2-2H6C3 2 2 3.79 2 6v1Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M9 13.01h3M9 9.01h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.996 13h.009M5.996 9h.009" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-headset" viewBox="0 0 24 24" fill="none"><path d="M5.46 18.49v-2.92c0-.97.76-1.84 1.84-1.84.97 0 1.84.76 1.84 1.84v2.81c0 1.95-1.62 3.57-3.57 3.57-1.95 0-3.57-1.63-3.57-3.57v-6.16C1.89 6.6 6.33 2.05 11.95 2.05 17.57 2.05 22 6.6 22 12.11v6.16c0 1.95-1.62 3.57-3.57 3.57-1.95 0-3.57-1.62-3.57-3.57v-2.81c0-.97.76-1.84 1.84-1.84.97 0 1.84.76 1.84 1.84v3.03" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24" fill="none"><path d="M12.62 20.81c-.34.12-.9.12-1.24 0C8.48 19.82 2 15.69 2 8.69 2 5.6 4.49 3.1 7.56 3.1c1.82 0 3.43.88 4.44 2.24a5.53 5.53 0 0 1 4.44-2.24C19.51 3.1 22 5.6 22 8.69c0 7-6.48 11.13-9.38 12.12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-check" viewBox="0 0 24 24" fill="none"><path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="m7.75 12 2.83 2.83 5.67-5.66" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-spark" viewBox="0 0 24 24" fill="none"><path d="m17.29 4.14-.07 3.79c-.01.52.32 1.21.74 1.52l2.48 1.88c1.59 1.2 1.33 2.67-.57 3.27l-3.23 1.01c-.54.17-1.11.76-1.25 1.31l-.77 2.94c-.61 2.32-2.13 2.55-3.39.51l-1.76-2.85c-.32-.52-1.08-.91-1.68-.88l-3.34.17c-2.39.12-3.07-1.26-1.51-3.08l1.98-2.3c.37-.43.54-1.23.37-1.77L4.28 6.43c-.59-1.9.47-2.95 2.36-2.33l2.95.97c.5.16 1.25.05 1.67-.26l3.08-2.22c1.66-1.2 2.99-.5 2.95 1.55ZM21.91 22l-3.03-3.03" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-location" viewBox="0 0 24 24" fill="none"><path d="M12 13.43a3.12 3.12 0 1 0 0-6.24 3.12 3.12 0 0 0 0 6.24Z" stroke="currentColor" stroke-width="1.5"></path><path d="M3.62 8.49c1.97-8.66 14.8-8.65 16.76.01 1.15 5.08-2.01 9.38-4.78 12.04a5.193 5.193 0 0 1-7.21 0c-2.76-2.66-5.92-6.97-4.77-12.05Z" stroke="currentColor" stroke-width="1.5"></path></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24" fill="none"><path d="M21.97 18.33c0 .36-.08.73-.25 1.09-.17.36-.39.7-.68 1.02-.49.54-1.03.93-1.64 1.18-.6.25-1.25.38-1.95.38-1.02 0-2.11-.24-3.26-.73s-2.3-1.15-3.44-1.98a28.75 28.75 0 0 1-3.28-2.8 28.414 28.414 0 0 1-2.79-3.27c-.82-1.14-1.48-2.28-1.96-3.41C2.24 8.67 2 7.58 2 6.54c0-.68.12-1.33.36-1.93.24-.61.62-1.17 1.15-1.67C4.15 2.31 4.85 2 5.59 2c.28 0 .56.06.81.18.26.12.49.3.67.56l2.32 3.27c.18.25.31.48.4.7.09.21.14.42.14.61 0 .24-.07.48-.21.71-.13.23-.32.47-.56.71l-.76.79c-.11.11-.16.24-.16.4 0 .08.01.15.03.23.03.08.06.14.08.2.18.33.49.76.93 1.28.45.52.93 1.05 1.45 1.58.54.53 1.06 1.02 1.59 1.47.52.44.95.74 1.29.92.05.02.11.05.18.08.08.03.16.04.25.04.17 0 .3-.06.41-.17l.76-.75c.25-.25.49-.44.72-.56.23-.14.46-.21.71-.21.19 0 .39.04.61.13.22.09.45.22.7.39l3.31 2.35c.26.18.44.39.55.64.1.25.16.5.16.78Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10"></path></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24" fill="none"><path d="M17 20.5H7c-3 0-5-1.5-5-5v-7c0-3.5 2-5 5-5h10c3 0 5 1.5 5 5v7c0 3.5-2 5-5 5Z" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="m17 9-3.13 2.5c-1.03.82-2.72.82-3.75 0L7 9" stroke="currentColor" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24" fill="none"><path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="m15.71 15.18-3.1-1.85c-.54-.32-.98-1.09-.98-1.72v-4.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
    <symbol id="i-instagram" viewBox="0 0 24 24" fill="none"><path d="M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M17.636 7h.012" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></symbol>
  </svg><div class="announcement">
  <div class="container announcement__inner">
    <p><svg class="icon"><use href="#i-truck"/></svg> تولید و پخش لوازم ریز آشپزخانه با ارسال به سراسر ایران</p>
    <a href="contact.html">پاسخ‌گوی شما هستیم <span>شنبه تا پنجشنبه، ۹ تا ۱۷</span></a>
  </div>
</div>
<header class="site-header">
  <div class="container header-main">
    <button class="menu-toggle icon-button" type="button" aria-label="باز کردن منو" aria-expanded="false" aria-controls="mainNav">
      <svg class="icon"><use href="#i-menu"/></svg>
    </button>
    <a class="brand" href="index.html#top" aria-label="نورصادق، صفحه اصلی">
      <span class="brand__logo"><img src="assets/logo22.png" alt="لوگوی نورصادق"></span>
      <span class="brand__copy"><strong>نورصادق</strong><small>تولید و پخش لوازم ریز آشپزخانه</small></span>
    </a>
    <form class="search-box" id="searchForm" action="store.html" method="get" role="search">
      <svg class="icon"><use href="#i-search"/></svg>
      <input id="siteSearch" name="q" type="search" placeholder="جست‌وجوی محصول، کد یا دسته‌بندی..." aria-label="جست‌وجوی محصولات">
      <button type="submit">جست‌وجو</button>
    </form>
    <div class="header-actions">
      <a href="login.html" class="header-action header-action--account">
        <span class="action-icon"><svg class="icon"><use href="#i-user"/></svg></span>
        <span><strong>ورود به حساب</strong><small>حساب همکاران</small></span>
      </a>
      <a class="cart-button" href="cart.html" aria-label="سبد خرید، ۰ کالا">
        <span class="cart-button__icon"><svg class="icon"><use href="#i-cart"/></svg><b id="cartCount" data-cart-count aria-live="polite" aria-atomic="true">۰</b></span>
        <span class="cart-button__label">سبد خرید</span>
      </a>
    </div>
  </div>
  <nav class="primary-nav" id="mainNav" aria-label="منوی اصلی">
    <div class="container nav-inner">
      <div class="nav-links">
        <a class="nav-link" data-nav-link="home" href="index.html#top">خانه</a>
        <a class="nav-link" data-nav-link="store" href="store.html">فروشگاه</a>
        <div class="nav-item nav-item--mega" data-mega-root>
          <button class="nav-link mega-menu__trigger" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="productsMegaMenu">
            <span>دسته‌بندی محصولات</span><svg class="icon nav-chevron" aria-hidden="true"><use href="#i-chevron"/></svg>
          </button>
          <div class="mega-menu" id="productsMegaMenu" role="region" aria-label="دسته‌بندی محصولات">
            <div class="mega-menu__rail" role="tablist" aria-label="دسته‌های اصلی" aria-orientation="vertical">
              <span class="mega-menu__eyebrow">دسته‌های اصلی</span>
              <button class="mega-menu__category is-active" id="mega-tab-storage" type="button" role="tab" aria-selected="true" aria-controls="mega-panel-storage" tabindex="0" data-mega-category="storage"><span class="mega-menu__category-mark">01</span><span>ظروف نگهداری</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></button>
              <button class="mega-menu__category" id="mega-tab-cookware" type="button" role="tab" aria-selected="false" aria-controls="mega-panel-cookware" tabindex="-1" data-mega-category="cookware"><span class="mega-menu__category-mark">02</span><span>پخت‌وپز</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></button>
              <button class="mega-menu__category" id="mega-tab-tableware" type="button" role="tab" aria-selected="false" aria-controls="mega-panel-tableware" tabindex="-1" data-mega-category="tableware"><span class="mega-menu__category-mark">03</span><span>سرو و پذیرایی</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></button>
              <button class="mega-menu__category" id="mega-tab-utility" type="button" role="tab" aria-selected="false" aria-controls="mega-panel-utility" tabindex="-1" data-mega-category="utility"><span class="mega-menu__category-mark">04</span><span>سطل و لگن</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></button>
              <button class="mega-menu__category" id="mega-tab-drinkware" type="button" role="tab" aria-selected="false" aria-controls="mega-panel-drinkware" tabindex="-1" data-mega-category="drinkware"><span class="mega-menu__category-mark">05</span><span>بطری و نوشیدنی</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></button>
              <button class="mega-menu__category" id="mega-tab-lunchbox" type="button" role="tab" aria-selected="false" aria-controls="mega-panel-lunchbox" tabindex="-1" data-mega-category="lunchbox"><span class="mega-menu__category-mark">06</span><span>ظروف غذا و همراه</span><svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></button>
            </div>
            <div class="mega-menu__main">
              <section class="mega-menu__panel is-active" id="mega-panel-storage" role="tabpanel" aria-labelledby="mega-tab-storage" tabindex="0" data-mega-panel="storage">
                <div class="mega-menu__header"><div class="mega-menu__heading"><span>انتخاب سریع و آسان</span><strong>ظروف نگهداری</strong><p>برای مرتب‌کردن آشپزخانه و تازه‌ماندن مواد غذایی</p></div><a class="mega-menu__all" href="store.html?category=storage">مشاهده همه <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></a></div>
                <div class="mega-menu__columns">
                  <section class="mega-menu__group"><h3>نگهداری مواد غذایی</h3><a href="store.html?category=storage">ظروف فریزری</a><a href="store.html?category=storage">ظروف درب‌دار و چندخانه</a><a href="store.html?category=storage">ست ظروف نگهداری</a></section>
                  <section class="mega-menu__group"><h3>نظم‌دهی خانه</h3><a href="store.html?category=storage">باکس و سبد</a><a href="store.html?category=storage">ظروف چندتکه</a><a href="store.html?category=storage">محصولات کاربردی آشپزخانه</a></section>
                  <section class="mega-menu__group"><h3>ظروف غذا</h3><a href="store.html?category=lunchbox">ظرف غذا و لانچ‌باکس</a><a href="store.html?category=lunchbox">ظروف همراه و درب‌قفل‌دار</a><a href="contact.html#partner-inquiry">استعلام خرید عمده</a></section>
                </div>
                <a class="mega-menu__promo" href="contact.html#partner-inquiry"><span class="mega-menu__promo-icon"><svg class="icon" aria-hidden="true"><use href="#i-headset"/></svg></span><span class="mega-menu__promo-copy"><small>ویژه فروشگاه‌ها و همکاران</small><strong>برای سفارش عمده با ما در تماس باشید</strong></span><span class="mega-menu__promo-action">مشاوره خرید <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></span></a>
              </section>
              <section class="mega-menu__panel" id="mega-panel-cookware" role="tabpanel" aria-labelledby="mega-tab-cookware" tabindex="0" data-mega-panel="cookware" hidden>
                <div class="mega-menu__header"><div class="mega-menu__heading"><span>انتخاب سریع و آسان</span><strong>پخت‌وپز</strong><p>گزینه‌های کاربردی برای آشپزی هر روز</p></div><a class="mega-menu__all" href="store.html?category=cookware">مشاهده همه <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></a></div>
                <div class="mega-menu__columns"><section class="mega-menu__group"><h3>قابلمه و سرویس</h3><a href="store.html?category=cookware">سرویس قابلمه</a><a href="store.html?category=cookware">قابلمه‌های دسته‌دار</a><a href="store.html?category=cookware">ظروف پخت روزمره</a></section><section class="mega-menu__group"><h3>لوازم آشپزی</h3><a href="store.html?category=cookware">ابزارهای کاربردی</a><a href="store.html?category=cookware">لوازم آماده‌سازی</a><a href="store.html?category=cookware">محصولات پرفروش پخت‌وپز</a></section><section class="mega-menu__group"><h3>راهنمای انتخاب</h3><a href="blog.html">نکته‌های خرید بهتر</a><a href="store.html?category=cookware">مقایسه محصولات</a><a href="contact.html#partner-inquiry">استعلام قیمت همکاری</a></section></div>
                <a class="mega-menu__promo" href="contact.html#partner-inquiry"><span class="mega-menu__promo-icon"><svg class="icon" aria-hidden="true"><use href="#i-headset"/></svg></span><span class="mega-menu__promo-copy"><small>ویژه فروشگاه‌ها و همکاران</small><strong>برای سفارش عمده با ما در تماس باشید</strong></span><span class="mega-menu__promo-action">مشاوره خرید <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></span></a>
              </section>
              <section class="mega-menu__panel" id="mega-panel-tableware" role="tabpanel" aria-labelledby="mega-tab-tableware" tabindex="0" data-mega-panel="tableware" hidden>
                <div class="mega-menu__header"><div class="mega-menu__heading"><span>انتخاب سریع و آسان</span><strong>سرو و پذیرایی</strong><p>ظروف روزمره برای میز خانه و محل کار</p></div><a class="mega-menu__all" href="store.html?category=tableware">مشاهده همه <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></a></div>
                <div class="mega-menu__columns"><section class="mega-menu__group"><h3>ظروف سرو</h3><a href="store.html?category=tableware">کاسه و ظروف پذیرایی</a><a href="store.html?category=tableware">ظروف درب‌دار</a><a href="store.html?category=tableware">لوازم کاربردی میز</a></section><section class="mega-menu__group"><h3>انتخاب روزمره</h3><a href="store.html?category=tableware">محصولات سبک و کاربردی</a><a href="store.html?category=tableware">ظروف مناسب خانه</a><a href="store.html?category=tableware">محصولات پرفروش</a></section><section class="mega-menu__group"><h3>خرید همکاران</h3><a href="store.html?category=tableware">مشاهده محصولات</a><a href="contact.html#partner-inquiry">قیمت همکاری</a><a href="contact.html">پشتیبانی خرید</a></section></div>
                <a class="mega-menu__promo" href="contact.html#partner-inquiry"><span class="mega-menu__promo-icon"><svg class="icon" aria-hidden="true"><use href="#i-headset"/></svg></span><span class="mega-menu__promo-copy"><small>ویژه فروشگاه‌ها و همکاران</small><strong>برای سفارش عمده با ما در تماس باشید</strong></span><span class="mega-menu__promo-action">مشاوره خرید <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></span></a>
              </section>
              <section class="mega-menu__panel" id="mega-panel-utility" role="tabpanel" aria-labelledby="mega-tab-utility" tabindex="0" data-mega-panel="utility" hidden>
                <div class="mega-menu__header"><div class="mega-menu__heading"><span>انتخاب سریع و آسان</span><strong>سطل و لگن</strong><p>ابزارهای ساده و بادوام برای خانه و کار</p></div><a class="mega-menu__all" href="store.html?category=utility">مشاهده همه <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></a></div>
                <div class="mega-menu__columns"><section class="mega-menu__group"><h3>سطل‌ها</h3><a href="store.html?category=utility">سطل پدالی</a><a href="store.html?category=utility">سطل‌های چندمنظوره</a><a href="store.html?category=utility">سطل مناسب خانه</a></section><section class="mega-menu__group"><h3>لگن و کاربردی</h3><a href="store.html?category=utility">لگن و ظروف کمکی</a><a href="store.html?category=utility">محصولات نظافت</a><a href="store.html?category=utility">لوازم پرکاربرد</a></section><section class="mega-menu__group"><h3>انتخاب آسان</h3><a href="store.html?category=utility">مشاهده محصولات</a><a href="blog.html">راهنمای خرید</a><a href="contact.html#partner-inquiry">استعلام عمده</a></section></div>
                <a class="mega-menu__promo" href="contact.html#partner-inquiry"><span class="mega-menu__promo-icon"><svg class="icon" aria-hidden="true"><use href="#i-headset"/></svg></span><span class="mega-menu__promo-copy"><small>ویژه فروشگاه‌ها و همکاران</small><strong>برای سفارش عمده با ما در تماس باشید</strong></span><span class="mega-menu__promo-action">مشاوره خرید <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></span></a>
              </section>
              <section class="mega-menu__panel" id="mega-panel-drinkware" role="tabpanel" aria-labelledby="mega-tab-drinkware" tabindex="0" data-mega-panel="drinkware" hidden>
                <div class="mega-menu__header"><div class="mega-menu__heading"><span>انتخاب سریع و آسان</span><strong>بطری و نوشیدنی</strong><p>بطری‌های کاربردی برای نگهداری و همراه‌داشتن نوشیدنی</p></div><a class="mega-menu__all" href="store.html?category=drinkware">مشاهده همه <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></a></div>
                <div class="mega-menu__columns"><section class="mega-menu__group"><h3>بطری</h3><a href="store.html?category=drinkware">بطری درب‌دار</a><a href="store.html?category=drinkware">بطری روزمره</a><a href="store.html?category=drinkware">بطری‌های کاربردی</a></section><section class="mega-menu__group"><h3>نوشیدنی همراه</h3><a href="store.html?category=drinkware">قمقمه و بطری</a><a href="store.html?category=drinkware">نگهداری مایعات</a><a href="store.html?category=drinkware">مشاهده همه محصولات</a></section><section class="mega-menu__group"><h3>برای همکاران</h3><a href="contact.html#partner-inquiry">قیمت همکاری</a><a href="contact.html">پشتیبانی خرید</a><a href="blog.html">راهنمای انتخاب</a></section></div>
                <a class="mega-menu__promo" href="contact.html#partner-inquiry"><span class="mega-menu__promo-icon"><svg class="icon" aria-hidden="true"><use href="#i-headset"/></svg></span><span class="mega-menu__promo-copy"><small>ویژه فروشگاه‌ها و همکاران</small><strong>برای سفارش عمده با ما در تماس باشید</strong></span><span class="mega-menu__promo-action">مشاوره خرید <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></span></a>
              </section>
              <section class="mega-menu__panel" id="mega-panel-lunchbox" role="tabpanel" aria-labelledby="mega-tab-lunchbox" tabindex="0" data-mega-panel="lunchbox" hidden>
                <div class="mega-menu__header"><div class="mega-menu__heading"><span>انتخاب سریع و آسان</span><strong>ظروف غذا و همراه</strong><p>ظروف درب‌دار برای بردن و نگهداری غذا</p></div><a class="mega-menu__all" href="store.html?category=lunchbox">مشاهده همه <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></a></div>
                <div class="mega-menu__columns"><section class="mega-menu__group"><h3>ظروف غذا</h3><a href="store.html?category=lunchbox">ظرف غذا درب‌دار</a><a href="store.html?category=lunchbox">ظروف قفل‌دار</a><a href="store.html?category=lunchbox">ظروف چندخانه</a></section><section class="mega-menu__group"><h3>همراه روزانه</h3><a href="store.html?category=lunchbox">لانچ‌باکس</a><a href="store.html?category=drinkware">بطری و قمقمه</a><a href="store.html?category=lunchbox">مشاهده محصولات</a></section><section class="mega-menu__group"><h3>اطلاعات خرید</h3><a href="blog.html">نکته‌های نگهداری</a><a href="contact.html#partner-inquiry">استعلام خرید عمده</a><a href="contact.html">پشتیبانی</a></section></div>
                <a class="mega-menu__promo" href="contact.html#partner-inquiry"><span class="mega-menu__promo-icon"><svg class="icon" aria-hidden="true"><use href="#i-headset"/></svg></span><span class="mega-menu__promo-copy"><small>ویژه فروشگاه‌ها و همکاران</small><strong>برای سفارش عمده با ما در تماس باشید</strong></span><span class="mega-menu__promo-action">مشاوره خرید <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></span></a>
              </section>
            </div>
          </div>
        </div>
        <a class="nav-link" data-nav-link="bestsellers" href="store.html?sort=popular">پرفروش‌ترین‌ها</a>
        <a class="nav-link" data-nav-link="partner" href="contact.html#partner-inquiry">درخواست همکاری</a>
        <a class="nav-link" data-nav-link="blog" href="blog.html">مجله نورصادق</a>
        <a class="nav-link" data-nav-link="contact" href="contact.html">تماس با ما</a>
        <a class="nav-link nav-link--mobile-account" data-nav-link="login" href="login.html">ورود همکاران</a>
      </div>
      <span class="nav-spacer"></span>
      <span class="nav-note"><svg class="icon"><use href="#i-shield"/></svg> خرید مستقیم از پخش</span>
    </div>
  </nav>
</header>`;
  footerMount.innerHTML = `<footer class="site-footer">
  <div class="container footer-main">
    <div class="footer-about">
      <a class="brand brand--footer" href="index.html#top"><span class="brand__logo"><img src="assets/logo22.png" alt=""></span><span class="brand__copy"><strong>نورصادق</strong><small>تولید و پخش لوازم ریز آشپزخانه</small></span></a>
      <p>تجربه‌ای مطمئن در تأمین محصولات پلاستیکی خانه و آشپزخانه؛ همراه فروشگاه‌ها و همکاران در سراسر ایران.</p>
      <div class="social-links"><a href="contact.html" aria-label="اینستاگرام"><svg class="icon"><use href="#i-instagram"/></svg></a><a href="tel:02155501234" aria-label="تماس تلفنی"><svg class="icon"><use href="#i-phone"/></svg></a><a href="mailto:info@noorsadegh.ir" aria-label="ایمیل"><svg class="icon"><use href="#i-mail"/></svg></a></div>
    </div>
    <div class="footer-column"><h3>دسترسی سریع</h3><a href="store.html">فروشگاه</a><a href="store.html?sort=popular">پرفروش‌ترین‌ها</a><a href="contact.html#partner-inquiry">درخواست همکاری</a><a href="blog.html">مجله نورصادق</a></div>
    <div class="footer-column"><h3>راهنمای خرید</h3><a href="store.html">مشاهده محصولات</a><a href="cart.html">سبد خرید</a><a href="checkout.html">ثبت درخواست سفارش</a><a href="login.html">ورود همکاران</a><a href="contact.html">سؤالات و پشتیبانی</a></div>
    <div class="footer-column footer-contact"><h3>راه‌های ارتباطی</h3><a href="tel:02155501234"><svg class="icon"><use href="#i-phone"/></svg> ۰۲۱-۵۵۵۰۱۲۳۴</a><a href="mailto:info@noorsadegh.ir"><svg class="icon"><use href="#i-mail"/></svg> info@noorsadegh.ir</a><span><svg class="icon"><use href="#i-location"/></svg> تهران، بازار بزرگ تهران</span><span><svg class="icon"><use href="#i-clock"/></svg> شنبه تا پنجشنبه، ۹ تا ۱۷</span>
      <div class="footer-trust" aria-label="جایگاه نماد اعتماد الکترونیکی"><div class="footer-trust__slot" id="enamad-slot"><svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg><span>جایگاه اینماد</span></div><div class="footer-trust__copy"><strong>نماد اعتماد الکترونیکی</strong><small>نشان رسمی اینماد پس از دریافت، در این بخش قرار می‌گیرد.</small></div></div>
    </div>
  </div>
  <div class="container footer-bottom"><span>© <span id="year">۲۰۲۶</span> نورصادق. تمامی حقوق محفوظ است.</span><span>با افتخار، همراه کسب‌وکارهای ایرانی <b>✦</b></span></div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  const page = document.body.dataset.page || '';
  const activePage = page === 'article' || page === 'blog'
    ? 'blog'
    : page === 'login'
      ? 'login'
      : page === 'home'
      ? 'home'
      : page === 'store' || page === 'product'
        ? 'store'
        : page === 'contact'
          ? 'contact'
          : null;
  const activeLink = activePage && headerMount.querySelector(`[data-nav-link="${activePage}"]`);
  activeLink?.classList.add('is-active');
  activeLink?.setAttribute('aria-current', 'page');
  if (page === 'login') {
    const accountLink = headerMount.querySelector('.header-action--account');
    accountLink?.classList.add('is-active');
    accountLink?.setAttribute('aria-current', 'page');
  }
})();
