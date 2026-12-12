/**
 * Pharmawala Pharmacy — Classic (Non-Module) Storefront Fallback
 * Ensures products, categories, filters, product details, mega-menu,
 * prescription upload, and enquiry forms work seamlessly even when opened
 * directly via file:// (where <script type="module"> and fetch() are blocked by CORS).
 */
(function () {
  var CONFIG = {
    BRAND_NAME: 'Pharmawala Pharmacy',
    CLINIC_NAME: 'Pharmawala Polyclinic',
    PHONE_RAW: '8282082425',
    WHATSAPP_NUMBER: '918282082425',
    PHARMACY_EMAIL: 'pharmawalapharmacy@gmail.com',
    POLYCLINIC_EMAIL: 'pharmawalapolyclinic@gmail.com',
    CLINIC_URL: 'clinic.html',
    ITEMS_PER_PAGE: 24,
    CURRENCY_SYMBOL: '₹',
    API_ENDPOINT: 'api/save-enquiry.php',
  };

  var ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.484.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.5.219.563.344.063.141.063.797-.188 1.5z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
    droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.7 6.3 9.4A7.5 7.5 0 1 0 17.7 9.4L12 2.7Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    bandage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M10 10h.01M14 14h.01M14 10h.01M10 14h.01"/></svg>',
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatINR(amount) {
    var num = Number(amount) || 0;
    return CONFIG.CURRENCY_SYMBOL + num.toLocaleString('en-IN');
  }

  function buildWhatsAppUrl(message) {
    var encoded = encodeURIComponent(message || '');
    return 'https://wa.me/' + CONFIG.WHATSAPP_NUMBER + (encoded ? '?text=' + encoded : '');
  }

  function buildTelUrl() {
    return 'tel:+91' + CONFIG.PHONE_RAW;
  }

  function buildMailtoUrl(email, subject, body) {
    var params = new URLSearchParams();
    if (subject) params.set('subject', subject);
    if (body) params.set('body', body);
    var q = params.toString();
    return 'mailto:' + email + (q ? '?' + q : '');
  }

  function resolveApiUrl() {
    if (window.location && window.location.protocol === 'file:') {
      return 'http://localhost/pharma-wala-phamacy/' + CONFIG.API_ENDPOINT;
    }
    var prefix = (window.location && window.location.pathname || '').indexOf('/policies/') !== -1 ? '../' : '';
    return prefix + CONFIG.API_ENDPOINT;
  }

  function submitEnquiryAjax(payload, onDone) {
    var bodyPayload = Object.assign({}, payload, {
      page_url: (window.location && window.location.pathname) || '',
    });
    if (typeof window.fetch !== 'function') {
      if (typeof onDone === 'function') onDone({ ok: false, error: 'Fetch API unavailable' });
      return;
    }
    window.fetch(resolveApiUrl(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify(bodyPayload),
      keepalive: true,
    })
      .then(function (resp) {
        return resp.json().catch(function () { return {}; }).then(function (json) {
          if (!resp.ok || json.ok === false) {
            return { ok: false, error: json.error || 'Request failed (' + resp.status + ')' };
          }
          return json;
        });
      })
      .then(function (result) {
        if (typeof onDone === 'function') onDone(result);
      })
      .catch(function (err) {
        if (typeof onDone === 'function') onDone({ ok: false, error: (err && err.message) || 'Network error' });
      });
  }

  function buildProductWhatsAppUrl(product) {
    if (!product) {
      return buildWhatsAppUrl('Hello ' + CONFIG.BRAND_NAME + ', I would like to enquire about medicines.');
    }
    var pack = product.pack_size ? ' (' + product.pack_size + ')' : '';
    var priceText = product.price ? ' — ' + formatINR(product.price) : '';
    var action = product.in_stock === false
      ? 'is this currently back in stock or available on request?'
      : 'please confirm availability for home delivery / store pickup.';
    var rxNote = product.prescription_required ? ' (I have a valid prescription ready.)' : '';
    return buildWhatsAppUrl(
      'Hello ' + CONFIG.BRAND_NAME + ', I would like to order ' + product.name + pack + priceText + ' — ' + action + rxNote
    );
  }

  function isStoreOpenNow(date) {
    var d = date || new Date();
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(d);
      var hour = Number((parts.find(function (p) { return p.type === 'hour'; }) || {}).value || 0);
      var minute = Number((parts.find(function (p) { return p.type === 'minute'; }) || {}).value || 0);
      var mins = hour * 60 + minute;
      return mins >= 8 * 60 && mins <= 22 * 60 + 30;
    } catch (e) {
      var localMins = d.getHours() * 60 + d.getMinutes();
      return localMins >= 8 * 60 && localMins <= 22 * 60 + 30;
    }
  }

  function getCategoryIcon(categoryName) {
    var lower = String(categoryName || '').toLowerCase();
    if (lower.indexOf('ayurved') !== -1 || lower.indexOf('herbal') !== -1) return ICONS.leaf;
    if (lower.indexOf('baby') !== -1) return ICONS.heart;
    if (lower.indexOf('cosmetic') !== -1 || lower.indexOf('hygiene') !== -1) return ICONS.sun;
    if (lower.indexOf('food') !== -1 || lower.indexOf('nutrit') !== -1) return ICONS.droplet;
    if (lower.indexOf('otc') !== -1) return ICONS.shield;
    if (lower.indexOf('oral') !== -1) return ICONS.info || ICONS.pill;
    if (lower.indexOf('stationary') !== -1 || lower.indexOf('pad') !== -1 || lower.indexOf('diaper') !== -1) return ICONS.activity;
    if (lower.indexOf('surgical') !== -1 || lower.indexOf('ortho') !== -1) return ICONS.bandage;
    return ICONS.pill;
  }

  function normalizeProduct(raw, index) {
    var item = raw && typeof raw === 'object' ? raw : {};
    var id = String(item.id != null ? item.id : (item.sku != null ? item.sku : 'pw-item-' + (index + 1))).trim();
    var name = String(item.name || item.title || 'Healthcare Product').trim();
    var brand = String(item.brand || item.manufacturer || '').trim();
    var category = String(item.category || item.department || 'General Healthcare').trim();
    var composition = String(item.composition || item.salt || '').trim();
    var packSize = String(item.pack_size || item.packSize || '').trim();
    var mrpRaw = Number(item.mrp != null ? item.mrp : (item.price != null ? item.price : 0));
    var priceRaw = Number(item.price != null ? item.price : (item.mrp != null ? item.mrp : 0));
    var mrp = isFinite(mrpRaw) && mrpRaw > 0 ? Math.round(mrpRaw) : Math.max(0, Math.round(priceRaw));
    var price = isFinite(priceRaw) && priceRaw > 0 ? Math.round(priceRaw) : mrp;
    var safeMrp = mrp >= price ? mrp : price;
    var discount = Number(item.discount);
    if (!isFinite(discount) || discount < 0) {
      discount = safeMrp > price && safeMrp > 0 ? Math.round(((safeMrp - price) / safeMrp) * 100) : 0;
    } else {
      discount = Math.round(discount);
    }
    var rawImage = String(item.image || item.img || '').trim();
    var image = rawImage
      ? (rawImage.indexOf('http') === 0 || rawImage.indexOf('/') === 0 || rawImage.indexOf('images/') === 0
          ? rawImage
          : 'images/products/' + rawImage)
      : 'images/placeholder.svg';

    return {
      id: id,
      name: name,
      brand: brand,
      category: category,
      composition: composition,
      pack_size: packSize,
      price: price,
      mrp: safeMrp,
      discount: discount,
      image: image,
      description: String(item.description || '').trim(),
      uses: String(item.uses || '').trim(),
      dosage: String(item.dosage || '').trim(),
      side_effects: String(item.side_effects || '').trim(),
      storage: String(item.storage || '').trim(),
      prescription_required: item.prescription_required === true || String(item.prescription_required).toLowerCase() === 'true',
      in_stock: item.in_stock === undefined ? true : Boolean(item.in_stock),
      featured: Boolean(item.featured),
    };
  }

  function getCatalog() {
    var list = Array.isArray(window.__PHARMAWALA_PRODUCTS__) ? window.__PHARMAWALA_PRODUCTS__ : [];
    return list.map(normalizeProduct);
  }

  function extractCategories(products) {
    var counts = new Map();
    products.forEach(function (p) {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(function (entry) { return { name: entry[0], count: entry[1] }; })
      .sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
  }

  function extractBrands(products) {
    var set = new Set();
    products.forEach(function (p) {
      if (p.brand) set.add(p.brand);
    });
    return Array.from(set).sort(function (a, b) { return a.localeCompare(b); });
  }

  function filterProducts(products, filters) {
    var catLower = String(filters.category || '').trim().toLowerCase();
    var brandLower = String(filters.brand || '').trim().toLowerCase();
    var minPrice = filters.minPrice;
    var maxPrice = filters.maxPrice;
    var rxMode = filters.rxMode || 'all';
    var inStockOnly = Boolean(filters.inStockOnly);

    return products.filter(function (p) {
      if (catLower && p.category.toLowerCase() !== catLower) return false;
      if (brandLower && p.brand.toLowerCase() !== brandLower) return false;
      if (minPrice !== '' && minPrice != null && isFinite(Number(minPrice)) && p.price < Number(minPrice)) return false;
      if (maxPrice !== '' && maxPrice != null && isFinite(Number(maxPrice)) && p.price > Number(maxPrice)) return false;
      if (rxMode === 'rx' && !p.prescription_required) return false;
      if (rxMode === 'otc' && p.prescription_required) return false;
      if (inStockOnly && !p.in_stock) return false;
      return true;
    });
  }

  function sortProducts(products, sortBy) {
    var list = products.slice();
    switch (sortBy) {
      case 'price-asc':
        return list.sort(function (a, b) { return a.price - b.price || a.name.localeCompare(b.name); });
      case 'price-desc':
        return list.sort(function (a, b) { return b.price - a.price || a.name.localeCompare(b.name); });
      case 'discount-desc':
        return list.sort(function (a, b) { return b.discount - a.discount || a.price - b.price; });
      case 'name-asc':
        return list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      default:
        return list.sort(function (a, b) { return Number(b.featured) - Number(a.featured) || Number(b.in_stock) - Number(a.in_stock); });
    }
  }

  function paginateProducts(products, page, perPage) {
    var safePerPage = Math.max(1, Number(perPage) || 24);
    var totalItems = products.length;
    var totalPages = Math.max(1, Math.ceil(totalItems / safePerPage));
    var currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
    var start = (currentPage - 1) * safePerPage;
    return {
      items: products.slice(start, start + safePerPage),
      currentPage: currentPage,
      totalPages: totalPages,
      totalItems: totalItems,
    };
  }

  function renderProductCard(product) {
    var metaText = [product.brand, product.pack_size].filter(Boolean).join(' · ');
    var waUrl = buildProductWhatsAppUrl(product);

    return (
      '<article class="product-card" data-product-id="' + escapeHtml(product.id) + '">' +
        '<a class="product-card-media" href="' + waUrl + '" data-zoom-src="' + escapeHtml(product.image) + '" data-zoom-title="' + escapeHtml(product.name) + '" data-wa-url="' + waUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Zoom image of ' + escapeHtml(product.name) + '">' +
          '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=\'images/placeholder.svg\';" />' +
          '<span class="product-badge-row">' +
            (product.prescription_required
              ? '<span class="product-rx-flag" title="Valid doctor prescription required">Rx Required</span>'
              : '<span class="product-otc-flag">OTC</span>') +
            (product.discount > 0 ? '<span class="product-discount-pill tabular-nums">' + product.discount + '% OFF</span>' : '') +
          '</span>' +
          '<span class="product-cat-pill">' + escapeHtml(product.category) + '</span>' +
        '</a>' +
        '<div class="product-card-body">' +
          (metaText ? '<div class="product-card-meta">' + escapeHtml(metaText) + '</div>' : '') +
          '<h3 class="product-card-title"><a href="' + waUrl + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(product.name) + '</a></h3>' +
          (product.composition ? '<p class="product-card-salt">' + escapeHtml(product.composition) + '</p>' : '') +
          '<div class="product-card-footer">' +
            '<div class="price-block">' +
              '<div class="price-row tabular-nums">' +
                '<span class="price-current">' + formatINR(product.price) + '</span>' +
                (product.mrp > product.price ? '<span class="price-mrp">' + formatINR(product.mrp) + '</span>' : '') +
              '</div>' +
              '<span class="stock-status ' + (product.in_stock ? 'is-in-stock' : 'is-out') + '">' +
                (product.in_stock ? 'In Stock' : 'Out of stock') +
              '</span>' +
            '</div>' +
            '<a class="btn btn-whatsapp-soft btn-sm product-wa-btn" href="' + waUrl + '" target="_blank" rel="noopener noreferrer" aria-label="' + (product.in_stock ? 'Order ' : 'Enquire about ') + escapeHtml(product.name) + ' on WhatsApp">' +
              ICONS.whatsapp +
              '<span>' + (product.in_stock ? 'Order' : 'Enquire') + '</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function interleaveByImage(pool, limit) {
    var buckets = new Map();
    pool.forEach(function (p) {
      var key = p.image || 'default';
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(p);
    });
    var interleaved = [];
    var lists = Array.from(buckets.values());
    var added = true;
    while (interleaved.length < limit && added) {
      added = false;
      lists.forEach(function (list) {
        if (list.length && interleaved.length < limit) {
          interleaved.push(list.shift());
          added = true;
        }
      });
    }
    return interleaved;
  }

  function initAccordions() {
    document.querySelectorAll('[data-accordion]').forEach(function (list) {
      list.addEventListener('click', function (e) {
        var trigger = e.target.closest('.faq-trigger');
        if (!trigger) return;
        var item = trigger.closest('.faq-item');
        if (!item) return;
        var isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  function normalizeIndianMobile(raw) {
    var digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.indexOf('0') === 0) {
      digits = digits.slice(1);
    }
    return digits.slice(0, 10);
  }

  function initHomeServicePopup() {
    var popup = document.getElementById('home-service-popup');
    if (!popup || popup.dataset.initialized === '1') return;
    popup.dataset.initialized = '1';

    var backdrop = document.getElementById('home-service-popup-backdrop');
    var closeBtn = document.getElementById('home-popup-close');
    var skipBtn = document.getElementById('home-popup-skip');
    var doneBtn = document.getElementById('home-popup-done');
    var form = document.getElementById('home-service-popup-form');
    var successBox = document.getElementById('home-popup-success');
    var summaryEl = document.getElementById('home-popup-success-summary');
    var waLink = document.getElementById('home-popup-wa-link');

    var nameInput = document.getElementById('popup-customer-name');
    var mobileInput = document.getElementById('popup-customer-mobile');
    var serviceSelect = document.getElementById('popup-customer-service');
    var errName = document.getElementById('popup-err-name');
    var errMobile = document.getElementById('popup-err-mobile');
    var errService = document.getElementById('popup-err-service');
    var phoneWrap = mobileInput && mobileInput.closest ? mobileInput.closest('.phone-input-wrap') : null;

    var hideTimer = null;
    var lastTrigger = null;
    var userDismissed = false;

    function openPopup(triggerEl) {
      userDismissed = false;
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      lastTrigger = triggerEl || document.activeElement;
      var presetService = triggerEl && triggerEl.getAttribute ? triggerEl.getAttribute('data-popup-service') : '';
      if (presetService && serviceSelect) {
        serviceSelect.value = presetService;
        serviceSelect.classList.remove('is-invalid');
        if (errService) errService.textContent = '';
      }
      if (form && successBox) {
        form.hidden = false;
        successBox.hidden = true;
      }
      popup.hidden = false;
      popup.setAttribute('aria-hidden', 'false');
      document.body.classList.add('popup-open');
      window.requestAnimationFrame(function () {
        popup.classList.add('is-open');
        if (nameInput && typeof nameInput.focus === 'function') nameInput.focus();
      });
    }

    function closePopup() {
      userDismissed = true;
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      popup.classList.remove('is-open');
      popup.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('popup-open');
      document.body.classList.remove('home-popup-open');
      hideTimer = setTimeout(function () {
        if (!popup.classList.contains('is-open')) {
          popup.hidden = true;
        }
      }, 230);
      if (lastTrigger && typeof lastTrigger.focus === 'function' && lastTrigger !== document.body) {
        lastTrigger.focus();
      }
    }

    if (backdrop) backdrop.addEventListener('click', closePopup);
    if (closeBtn) closeBtn.addEventListener('click', closePopup);
    if (skipBtn) skipBtn.addEventListener('click', closePopup);
    if (doneBtn) doneBtn.addEventListener('click', closePopup);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && popup.classList.contains('is-open')) {
        closePopup();
      }
    });

    document.querySelectorAll('[data-open-service-popup]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openPopup(btn);
      });
    });

    if (mobileInput) {
      mobileInput.addEventListener('input', function () {
        mobileInput.value = normalizeIndianMobile(mobileInput.value);
        if (phoneWrap) phoneWrap.classList.remove('is-invalid');
        mobileInput.classList.remove('is-invalid');
        if (errMobile) errMobile.textContent = '';
      });
    }

    if (nameInput) {
      nameInput.addEventListener('input', function () {
        nameInput.classList.remove('is-invalid');
        if (errName) errName.textContent = '';
      });
    }

    if (serviceSelect) {
      serviceSelect.addEventListener('change', function () {
        serviceSelect.classList.remove('is-invalid');
        if (errService) errService.textContent = '';
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = String(nameInput ? nameInput.value : '').trim();
        var mobile = normalizeIndianMobile(mobileInput ? mobileInput.value : '');
        var service = String(serviceSelect ? serviceSelect.value : '').trim();

        if (mobileInput) mobileInput.value = mobile;

        var nameMsg = name.length < 2 ? 'Please enter your full name.' : '';
        var mobileMsg = mobile.length !== 10 ? 'Please enter a valid 10-digit mobile number.' : '';
        var serviceMsg = !service ? 'Please select a service.' : '';

        if (nameInput) nameInput.classList.toggle('is-invalid', Boolean(nameMsg));
        if (mobileInput) mobileInput.classList.toggle('is-invalid', Boolean(mobileMsg));
        if (phoneWrap) phoneWrap.classList.toggle('is-invalid', Boolean(mobileMsg));
        if (serviceSelect) serviceSelect.classList.toggle('is-invalid', Boolean(serviceMsg));

        if (errName) errName.textContent = nameMsg;
        if (errMobile) errMobile.textContent = mobileMsg;
        if (errService) errService.textContent = serviceMsg;

        if (nameMsg || mobileMsg || serviceMsg) {
          if (nameMsg && nameInput) nameInput.focus();
          else if (mobileMsg && mobileInput) mobileInput.focus();
          else if (serviceSelect) serviceSelect.focus();
          return;
        }

        var message = [
          'Hello ' + CONFIG.BRAND_NAME + ', I would like to request a service:',
          'Name: ' + name,
          'Mobile Number: +91 ' + mobile,
          'Service: ' + service
        ].join('\n');

        var waUrl = buildWhatsAppUrl(message);

        if (waLink) waLink.setAttribute('href', waUrl);
        if (summaryEl) {
          summaryEl.textContent = 'Thank you, ' + name + '. Saving your ' + service + ' enquiry (+91 ' + mobile + ') and opening WhatsApp...';
        }

        form.hidden = true;
        if (successBox) successBox.hidden = false;
        window.open(waUrl, '_blank', 'noopener,noreferrer');

        submitEnquiryAjax({
          form_type: 'home_popup',
          name: name,
          mobile: mobile,
          service: service,
          whatsapp_url: waUrl,
        }, function (res) {
          if (!summaryEl) return;
          if (res.ok) {
            summaryEl.textContent = 'Saved (Ref #' + res.id + ') for ' + name + ' — ' + service + ' (+91 ' + mobile + '). Tap below if WhatsApp did not open automatically.';
          } else {
            summaryEl.textContent = 'Thank you, ' + name + '. Your ' + service + ' enquiry (+91 ' + mobile + ') is ready on WhatsApp. Tap below if WhatsApp did not open automatically.';
          }
        });
      });
    }
  }

  function initHome(products) {
    initAccordions();
    initHomeServicePopup();
    var categories = extractCategories(products);
    var catGrid = document.getElementById('home-categories-grid');
    if (catGrid) {
      catGrid.innerHTML = categories
        .map(function (cat) {
          return (
            '<a class="category-card" href="shop.html?category=' + encodeURIComponent(cat.name) + '">' +
              '<span class="category-icon">' + getCategoryIcon(cat.name) + '</span>' +
              '<div>' +
                '<div class="category-name">' + escapeHtml(cat.name) + '</div>' +
                '<div class="category-meta tabular-nums">' + cat.count + ' ' + (cat.count === 1 ? 'item' : 'items') + '</div>' +
              '</div>' +
            '</a>'
          );
        })
        .join('');
    }

    var featuredTabs = document.getElementById('home-featured-tabs');
    var featuredGrid = document.getElementById('home-featured-grid');
    if (!featuredGrid) return;

    function renderFeatured(activeCat) {
      var filtered = activeCat
        ? products.filter(function (p) { return p.category === activeCat && p.in_stock; })
        : products.filter(function (p) { return p.featured && p.in_stock; });
      var pool = filtered.length >= 4 || activeCat ? filtered : products.filter(function (p) { return p.in_stock; });
      var items = activeCat ? pool.slice(0, 8) : interleaveByImage(pool, 8);
      featuredGrid.innerHTML = items.length
        ? items.map(renderProductCard).join('')
        : '<div class="state-card" style="grid-column: 1 / -1;"><p>No in-stock items in this category right now.</p></div>';
    }

    if (featuredTabs) {
      featuredTabs.innerHTML =
        '<button type="button" class="category-pill is-active" data-home-cat="">Featured</button>' +
        categories
          .map(function (cat) {
            return '<button type="button" class="category-pill" data-home-cat="' + escapeHtml(cat.name) + '">' + escapeHtml(cat.name) + '</button>';
          })
          .join('');

      featuredTabs.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-home-cat]');
        if (!btn) return;
        var selected = btn.getAttribute('data-home-cat') || '';
        featuredTabs.querySelectorAll('.category-pill').forEach(function (pill) {
          pill.classList.toggle('is-active', pill === btn);
        });
        renderFeatured(selected);
      });
    }

    renderFeatured('');
  }

  function initShop(allProducts) {
    var grid = document.getElementById('shop-products-grid');
    if (!grid) return;

    var countEl = document.getElementById('shop-results-count');
    var paginationEl = document.getElementById('shop-pagination');
    var headingEl = document.getElementById('shop-page-heading');
    var categoryPillsEl = document.getElementById('shop-category-pills');
    var catSelect = document.getElementById('shop-filter-category');
    var brandSelect = document.getElementById('shop-filter-brand');
    var minInput = document.getElementById('shop-filter-min');
    var maxInput = document.getElementById('shop-filter-max');
    var inStockCheck = document.getElementById('shop-filter-stock');
    var sortSelect = document.getElementById('shop-sort');
    var resetBtn = document.getElementById('shop-reset-filters');
    var rxBtns = Array.prototype.slice.call(document.querySelectorAll('[data-rx-filter]'));

    var params = new URLSearchParams(window.location.search);
    var state = {
      category: params.get('category') || '',
      brand: params.get('brand') || '',
      minPrice: params.get('min') || '',
      maxPrice: params.get('max') || '',
      rxMode: params.get('rx') || 'all',
      inStockOnly: params.get('stock') === '1',
      sortBy: params.get('sort') || 'featured',
      page: Math.max(1, Number(params.get('page')) || 1),
    };

    var categories = extractCategories(allProducts);
    var brands = extractBrands(allProducts);

    if (categoryPillsEl) {
      categoryPillsEl.innerHTML =
        '<button type="button" class="category-pill ' + (state.category === '' ? 'is-active' : '') + '" data-cat-pill="">All (' + allProducts.length + ')</button>' +
        categories
          .map(function (c) {
            return '<button type="button" class="category-pill ' + (state.category === c.name ? 'is-active' : '') + '" data-cat-pill="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + ' (' + c.count + ')</button>';
          })
          .join('');
    }

    if (catSelect) {
      catSelect.innerHTML =
        '<option value="">All Categories (' + allProducts.length + ')</option>' +
        categories.map(function (c) { return '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + ' (' + c.count + ')</option>'; }).join('');
      catSelect.value = state.category;
    }

    if (brandSelect) {
      brandSelect.innerHTML =
        '<option value="">All Brands (' + brands.length + ')</option>' +
        brands.map(function (b) { return '<option value="' + escapeHtml(b) + '">' + escapeHtml(b) + '</option>'; }).join('');
      brandSelect.value = state.brand;
    }

    if (minInput) minInput.value = state.minPrice;
    if (maxInput) maxInput.value = state.maxPrice;
    if (inStockCheck) inStockCheck.checked = state.inStockOnly;
    if (sortSelect) sortSelect.value = state.sortBy;

    function syncCategoryControls() {
      if (catSelect) catSelect.value = state.category;
      if (categoryPillsEl) {
        categoryPillsEl.querySelectorAll('[data-cat-pill]').forEach(function (pill) {
          pill.classList.toggle('is-active', (pill.getAttribute('data-cat-pill') || '') === state.category);
        });
      }
    }

    function syncRxButtons() {
      rxBtns.forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-rx-filter') === state.rxMode));
      });
    }
    syncRxButtons();

    function resetAll() {
      state.category = '';
      state.brand = '';
      state.minPrice = '';
      state.maxPrice = '';
      state.rxMode = 'all';
      state.inStockOnly = false;
      state.sortBy = 'featured';
      state.page = 1;
      syncCategoryControls();
      if (brandSelect) brandSelect.value = '';
      if (minInput) minInput.value = '';
      if (maxInput) maxInput.value = '';
      if (inStockCheck) inStockCheck.checked = false;
      if (sortSelect) sortSelect.value = 'featured';
      syncRxButtons();
      renderShop();
    }

    function renderShop() {
      var filtered = filterProducts(allProducts, state);
      var sorted = sortProducts(filtered, state.sortBy);
      var pageData = paginateProducts(sorted, state.page, CONFIG.ITEMS_PER_PAGE);
      state.page = pageData.currentPage;

      if (headingEl) headingEl.textContent = state.category || 'All Medicines & Health Products';
      if (countEl) {
        countEl.textContent = 'Showing ' + pageData.items.length + ' of ' + pageData.totalItems + ' ' + (pageData.totalItems === 1 ? 'product' : 'products');
      }

      if (!pageData.items.length) {
        grid.innerHTML =
          '<div class="state-card" style="grid-column: 1 / -1;">' +
            '<h3>No matching items in this filter</h3>' +
            '<p>Try resetting filters or upload your doctor\'s prescription and our Baruipur pharmacist will arrange your medicines.</p>' +
            '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-secondary" id="empty-reset-btn">Reset All Filters</button>' +
              '<a class="btn btn-primary" href="prescription.html">Upload Prescription</a>' +
            '</div>' +
          '</div>';
        var emptyBtn = document.getElementById('empty-reset-btn');
        if (emptyBtn) emptyBtn.addEventListener('click', resetAll);
      } else {
        grid.innerHTML = pageData.items.map(renderProductCard).join('');
      }

      if (paginationEl) {
        if (pageData.totalPages <= 1) {
          paginationEl.innerHTML = '';
        } else {
          paginationEl.innerHTML =
            '<button type="button" class="btn btn-secondary btn-sm" id="page-prev" ' + (pageData.currentPage <= 1 ? 'disabled' : '') + '>Previous</button>' +
            '<span class="tabular-nums" style="font-size:14px;color:var(--ink-secondary);">Page ' + pageData.currentPage + ' of ' + pageData.totalPages + '</span>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="page-next" ' + (pageData.currentPage >= pageData.totalPages ? 'disabled' : '') + '>Next</button>';
          var prevBtn = document.getElementById('page-prev');
          var nextBtn = document.getElementById('page-next');
          if (prevBtn) prevBtn.addEventListener('click', function () {
            state.page = Math.max(1, state.page - 1);
            renderShop();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
          if (nextBtn) nextBtn.addEventListener('click', function () {
            state.page = Math.min(pageData.totalPages, state.page + 1);
            renderShop();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        }
      }
    }

    if (categoryPillsEl) {
      categoryPillsEl.addEventListener('click', function (e) {
        var pill = e.target.closest('[data-cat-pill]');
        if (!pill) return;
        state.category = pill.getAttribute('data-cat-pill') || '';
        state.page = 1;
        syncCategoryControls();
        renderShop();
      });
    }
    if (catSelect) catSelect.addEventListener('change', function (e) { state.category = e.target.value; state.page = 1; syncCategoryControls(); renderShop(); });
    if (brandSelect) brandSelect.addEventListener('change', function (e) { state.brand = e.target.value; state.page = 1; renderShop(); });
    if (minInput) minInput.addEventListener('input', function (e) { state.minPrice = e.target.value; state.page = 1; renderShop(); });
    if (maxInput) maxInput.addEventListener('input', function (e) { state.maxPrice = e.target.value; state.page = 1; renderShop(); });
    if (inStockCheck) inStockCheck.addEventListener('change', function (e) { state.inStockOnly = e.target.checked; state.page = 1; renderShop(); });
    if (sortSelect) sortSelect.addEventListener('change', function (e) { state.sortBy = e.target.value; state.page = 1; renderShop(); });
    rxBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.rxMode = btn.getAttribute('data-rx-filter') || 'all';
        state.page = 1;
        syncRxButtons();
        renderShop();
      });
    });
    if (resetBtn) resetBtn.addEventListener('click', resetAll);

    renderShop();
  }

  function initPrescription() {
    var form = document.getElementById('prescription-form');
    var dropzone = document.getElementById('rx-dropzone');
    var fileInput = document.getElementById('rx-file-input');
    var previewEl = document.getElementById('rx-file-preview');
    var resultEl = document.getElementById('rx-submit-result');
    if (!form || !dropzone || !fileInput) return;

    var selectedFile = null;
    function handleFile(file) {
      if (!file) return;
      var allowed = ['image/jpeg', 'image/png', 'application/pdf'];
      if (allowed.indexOf(file.type) === -1 && !/\.(jpe?g|png|pdf)$/i.test(file.name)) return;
      selectedFile = file;
      if (!previewEl) return;
      var sizeKb = Math.max(1, Math.round(file.size / 1024));
      function showPreview(thumbHtml) {
        previewEl.innerHTML =
          '<div class="preview-card">' + thumbHtml +
            '<div style="flex:1;min-width:0;"><div style="font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escapeHtml(file.name) + '</div>' +
            '<div style="font-size:13px;color:var(--ink-muted);">' + sizeKb + ' KB · Ready to share on WhatsApp or Email</div></div>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-clear-file>Remove</button>' +
          '</div>';
        var clearBtn = previewEl.querySelector('[data-clear-file]');
        if (clearBtn) {
          clearBtn.addEventListener('click', function () {
            selectedFile = null;
            fileInput.value = '';
            previewEl.innerHTML = '';
          });
        }
      }
      if (file.type.indexOf('image/') === 0) {
        var reader = new FileReader();
        reader.onload = function () { showPreview('<img class="preview-thumb" src="' + reader.result + '" alt="Prescription preview" />'); };
        reader.readAsDataURL(file);
      } else {
        showPreview('<div class="preview-thumb">PDF</div>');
      }
    }

    dropzone.addEventListener('click', function () { fileInput.click(); });
    fileInput.addEventListener('change', function () { handleFile(fileInput.files && fileInput.files[0]); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('rx-patient-name');
      var phoneInput = document.getElementById('rx-patient-phone');
      var notesInput = document.getElementById('rx-patient-notes');
      var errName = document.getElementById('rx-err-name');
      var errPhone = document.getElementById('rx-err-phone');
      var name = String((nameInput && nameInput.value) || '').trim();
      var phone = String((phoneInput && phoneInput.value) || '').replace(/\D/g, '');
      var notes = String((notesInput && notesInput.value) || '').trim();
      var nameErr = name.length < 2 ? 'Please enter the patient name.' : '';
      var phoneErr = phone.length !== 10 ? 'Please enter a valid 10-digit mobile number.' : '';
      if (nameInput) nameInput.classList.toggle('is-invalid', Boolean(nameErr));
      if (phoneInput) phoneInput.classList.toggle('is-invalid', Boolean(phoneErr));
      if (errName) errName.textContent = nameErr;
      if (errPhone) errPhone.textContent = phoneErr;
      if (nameErr || phoneErr || !resultEl) return;

      var msg = [
        'Hello ' + CONFIG.BRAND_NAME + ', I am sending a prescription for medicine order.',
        'Patient Name: ' + name,
        'Phone: ' + phone,
        selectedFile ? 'File Selected: ' + selectedFile.name + ' (attaching in chat)' : 'Attaching prescription photo in chat',
        notes ? 'Notes: ' + notes : '',
      ].filter(Boolean).join('\n');

      var waUrl = buildWhatsAppUrl(msg);
      resultEl.hidden = false;
      resultEl.innerHTML =
        '<div class="info-panel" style="margin-top:20px;background:var(--color-primary-soft);border-color:var(--color-primary-border);">' +
          '<h3 style="color:var(--color-primary-dark);">Ready to send your prescription</h3>' +
          '<p data-db-status style="margin-bottom:8px;font-size:13.5px;color:var(--color-primary-dark);font-weight:600;">Saving prescription request...</p>' +
          '<p style="margin-bottom:14px;">Tap WhatsApp or Email below and attach your prescription file' + (selectedFile ? ' (<strong>' + escapeHtml(selectedFile.name) + '</strong>)' : '') + '. Our pharmacist will verify stock and call you with the exact bill before dispatch.</p>' +
          '<div style="display:flex;gap:12px;flex-wrap:wrap;">' +
            '<a class="btn btn-whatsapp" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>' +
            '<a class="btn btn-secondary" href="' + buildMailtoUrl(CONFIG.PHARMACY_EMAIL, 'Prescription Order - ' + name + ' (' + phone + ')', msg) + '">Send via Email (' + CONFIG.PHARMACY_EMAIL + ')</a>' +
          '</div>' +
        '</div>';

      window.open(waUrl, '_blank', 'noopener,noreferrer');
      submitEnquiryAjax({
        form_type: 'prescription_order',
        name: name,
        mobile: phone,
        service: 'Prescription Order',
        message: notes,
        attachment_name: selectedFile ? selectedFile.name : '',
        whatsapp_url: waUrl,
      }, function (res) {
        var dbStatusEl = resultEl.querySelector('[data-db-status]');
        if (!dbStatusEl) return;
        dbStatusEl.textContent = res.ok
          ? 'Saved to database (Ref #' + res.id + ') and sent to WhatsApp.'
          : 'Ready on WhatsApp (database offline — tap Send via WhatsApp above).';
      });
    });
  }

  function initEnquiryForm(formId, targetEmail, defaultSubject) {
    var form = document.getElementById(formId);
    if (!form) return;
    var output = document.getElementById(formId + '-result');
    var isClinic = formId === 'clinic-appointment-form';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = form.querySelector('[name="name"]');
      var phoneEl = form.querySelector('[name="phone"]');
      var msgEl = form.querySelector('[name="message"]');
      var errEl = form.querySelector('[data-form-error]');
      var name = String((nameEl && nameEl.value) || '').trim();
      var phone = String((phoneEl && phoneEl.value) || '').replace(/\D/g, '');
      var message = String((msgEl && msgEl.value) || '').trim();
      if (name.length < 2 || phone.length !== 10 || message.length < 5) {
        if (errEl) errEl.textContent = 'Please enter your name, a valid 10-digit phone number, and a short message.';
        return;
      }
      if (errEl) errEl.textContent = '';
      var body = defaultSubject + '\nName: ' + name + '\nPhone: ' + phone + '\nMessage: ' + message;
      var waUrl = buildWhatsAppUrl(body);
      if (output) {
        output.hidden = false;
        output.innerHTML =
          '<div class="info-panel" style="margin-top:16px;background:var(--color-primary-soft);border-color:var(--color-primary-border);">' +
            '<h3>Enquiry prepared</h3>' +
            '<p data-db-status style="margin-bottom:8px;font-size:13.5px;color:var(--color-primary-dark);font-weight:600;">Saving enquiry and opening WhatsApp...</p>' +
            '<p style="margin-bottom:12px;">Choose WhatsApp for fastest response or send via email to ' + escapeHtml(targetEmail) + '.</p>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
              '<a class="btn btn-whatsapp btn-sm" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>' +
              '<a class="btn btn-secondary btn-sm" href="' + buildMailtoUrl(targetEmail, defaultSubject + ' — ' + name, body) + '">Send via Email</a>' +
            '</div>' +
          '</div>';
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      submitEnquiryAjax({
        form_type: isClinic ? 'clinic_appointment' : 'contact_enquiry',
        name: name,
        mobile: phone,
        service: isClinic ? 'Polyclinic Appointment' : 'General Enquiry',
        message: message,
        whatsapp_url: waUrl,
      }, function (res) {
        var dbStatusEl = output && output.querySelector('[data-db-status]');
        if (!dbStatusEl) return;
        dbStatusEl.textContent = res.ok
          ? 'Saved to database (Ref #' + res.id + ') and sent to WhatsApp.'
          : 'Prepared for WhatsApp (database offline — tap Send on WhatsApp above).';
      });
    });
  }

  function initCarousel(carouselId, intervalMs) {
    var root = document.getElementById(carouselId);
    if (!root || root.dataset.carouselReady === '1') return;
    var track = root.querySelector('[data-carousel-track]');
    var slides = Array.prototype.slice.call(root.querySelectorAll('[data-carousel-slide]'));
    var dots = Array.prototype.slice.call(root.querySelectorAll('.carousel-dot'));
    var prevBtns = Array.prototype.slice.call(root.querySelectorAll('[data-carousel-prev]'));
    var nextBtns = Array.prototype.slice.call(root.querySelectorAll('[data-carousel-next]'));
    var progressEl = root.querySelector('[data-carousel-progress]');
    if (!track || slides.length <= 1) return;

    root.dataset.carouselReady = '1';
    var duration = intervalMs || 4500;
    root.style.setProperty('--carousel-interval', duration + 'ms');

    var index = 0;
    var timer = null;
    var isPaused = false;
    var touchStartX = 0;
    var touchStartY = 0;

    function restartProgress() {
      var els = [progressEl].concat(dots.map(function (d) { return d.querySelector('.carousel-dot-fill'); }));
      els.forEach(function (el) { if (el) el.classList.remove('is-running'); });
      void root.offsetWidth;
      if (!isPaused) {
        els.forEach(function (el) { if (el) el.classList.add('is-running'); });
      }
    }

    function scheduleNext() {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (isPaused || document.hidden) return;
      timer = setTimeout(function () {
        timer = null;
        goTo(index + 1);
      }, duration);
    }

    function goTo(nextIdx) {
      index = (nextIdx + slides.length) % slides.length;
      track.style.transform = 'translate3d(-' + index * 100 + '%, 0, 0)';
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        slide.inert = !active;
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-selected', String(i === index));
      });
      restartProgress();
      scheduleNext();
    }

    prevBtns.forEach(function (btn) { btn.addEventListener('click', function () { goTo(index - 1); }); });
    nextBtns.forEach(function (btn) { btn.addEventListener('click', function () { goTo(index + 1); }); });
    dots.forEach(function (dot, i) { dot.addEventListener('click', function () { goTo(i); }); });
    root.addEventListener('touchstart', function (e) {
      touchStartX = (e.changedTouches[0] && e.changedTouches[0].clientX) || 0;
      touchStartY = (e.changedTouches[0] && e.changedTouches[0].clientY) || 0;
      isPaused = true;
      scheduleNext();
    }, { passive: true });
    root.addEventListener('touchend', function (e) {
      var diffX = touchStartX - ((e.changedTouches[0] && e.changedTouches[0].clientX) || 0);
      var diffY = touchStartY - ((e.changedTouches[0] && e.changedTouches[0].clientY) || 0);
      isPaused = false;
      if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) goTo(diffX > 0 ? index + 1 : index - 1);
      else scheduleNext();
    }, { passive: true });
    root.addEventListener('mouseenter', function () { isPaused = true; scheduleNext(); });
    root.addEventListener('mouseleave', function () { isPaused = false; scheduleNext(); });
    document.addEventListener('visibilitychange', scheduleNext);
    goTo(0);
  }

  function initClinicSpecialities() {
    var deptTabs = document.getElementById('all-doctors-tabs');
    var deptGrid = document.getElementById('all-doctors-grid');
    if (deptTabs && deptGrid) {
      deptTabs.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-dept-filter]');
        if (!btn) return;
        var selected = btn.getAttribute('data-dept-filter') || '';
        deptTabs.querySelectorAll('.category-pill').forEach(function (pill) {
          pill.classList.toggle('is-active', pill === btn);
        });
        deptGrid.querySelectorAll('.doctor-card[data-department]').forEach(function (card) {
          var match = !selected || card.getAttribute('data-department') === selected;
          card.hidden = !match;
        });
      });
    }

    document.querySelectorAll('.doctor-book-link[data-doctor]').forEach(function (btn) {
      var doctor = btn.getAttribute('data-doctor');
      if (!doctor) return;
      var dept = btn.getAttribute('data-department') || 'Polyclinic';
      var schedule = btn.getAttribute('data-schedule') || '';
      var waText =
        'Hello ' +
        CONFIG.CLINIC_NAME +
        ', I would like to book an appointment with ' +
        doctor +
        ' (' +
        dept +
        ')' +
        (schedule ? ' — Available: ' + schedule : '') +
        '.';
      btn.setAttribute('href', buildWhatsAppUrl(waText));
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    });

    var form = document.getElementById('clinic-appointment-form');
    if (!form) return;

    var msgEl = form.querySelector('[name="message"]');
    var nameEl = form.querySelector('[name="name"]');

    document.querySelectorAll('.speciality-find-btn[data-specialty]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var href = btn.getAttribute('href') || '';
        if (href.indexOf('#') !== 0) return;
        var specialty = btn.getAttribute('data-specialty');
        if (!specialty) return;
        e.preventDefault();
        if (msgEl) {
          msgEl.value = 'Doctor appointment request for ' + specialty + ' specialist at Pharmawala Polyclinic. Preferred date/time: ';
        }
        if (typeof form.scrollIntoView === 'function') {
          form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setTimeout(function () {
          if (nameEl && typeof nameEl.focus === 'function') nameEl.focus();
        }, 350);
      });
    });
  }

  function initFooterAccordions() {
    var footerGrid = document.querySelector('#site-footer-root .footer-grid');
    if (!footerGrid || footerGrid.dataset.accordionReady === '1') return;
    footerGrid.dataset.accordionReady = '1';

    var plusSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path class="plus-v" d="M12 5v14"/></svg>';

    Array.prototype.slice.call(footerGrid.children).forEach(function (col, idx) {
      col.classList.add('footer-col');
      var heading = col.querySelector('.footer-heading');
      var panel = document.createElement('div');
      panel.className = 'footer-accordion-panel';

      if (heading && heading.parentNode === col) {
        var titleText = heading.textContent.trim();
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'footer-accordion-trigger';
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = '<span>' + escapeHtml(titleText) + '</span><span class="footer-accordion-plus" aria-hidden="true">' + plusSvg + '</span>';

        heading.textContent = '';
        heading.style.marginBottom = '0';
        heading.appendChild(btn);

        while (heading.nextSibling) {
          panel.appendChild(heading.nextSibling);
        }
        col.appendChild(panel);

        btn.addEventListener('click', function () {
          var isOpen = col.classList.toggle('is-open');
          btn.setAttribute('aria-expanded', String(isOpen));
        });
      } else if (idx === 0) {
        var firstRow = col.firstElementChild;
        if (firstRow) firstRow.classList.add('footer-brand-row--hide-mobile');
        while (col.firstChild) {
          panel.appendChild(col.firstChild);
        }

        var brandBtn = document.createElement('button');
        brandBtn.type = 'button';
        brandBtn.className = 'footer-accordion-trigger footer-accordion-trigger--mobile-only';
        brandBtn.setAttribute('aria-expanded', 'false');
        brandBtn.innerHTML = '<span>About ' + escapeHtml(CONFIG.BRAND_NAME) + '</span><span class="footer-accordion-plus" aria-hidden="true">' + plusSvg + '</span>';

        col.appendChild(brandBtn);
        col.appendChild(panel);

        brandBtn.addEventListener('click', function () {
          var isOpen = col.classList.toggle('is-open');
          brandBtn.setAttribute('aria-expanded', String(isOpen));
        });
      }
    });
  }

  function initImageZoomLightbox() {
    if (window.__PHARMAWALA_ZOOM_READY__) return;
    window.__PHARMAWALA_ZOOM_READY__ = true;

    var modal = document.getElementById('category-image-lightbox');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'category-image-lightbox';
      modal.className = 'image-lightbox-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'image-lightbox-title');
      modal.setAttribute('aria-hidden', 'true');
      modal.hidden = true;
      modal.innerHTML =
        '<div class="image-lightbox-topbar">' +
          '<h2 class="image-lightbox-title" id="image-lightbox-title">Category Image</h2>' +
          '<div class="image-lightbox-controls">' +
            '<button type="button" class="image-lightbox-btn" id="image-lightbox-zoom-out" aria-label="Zoom out">&minus;</button>' +
            '<span class="image-lightbox-zoom-badge" id="image-lightbox-zoom-label">100%</span>' +
            '<button type="button" class="image-lightbox-btn" id="image-lightbox-zoom-in" aria-label="Zoom in">+</button>' +
            '<button type="button" class="image-lightbox-btn" id="image-lightbox-reset" aria-label="Reset zoom to 100%">Reset</button>' +
            '<button type="button" class="image-lightbox-btn image-lightbox-close" id="image-lightbox-close" aria-label="Close image preview">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="image-lightbox-stage" id="image-lightbox-stage">' +
          '<img class="image-lightbox-img" id="image-lightbox-img" src="" alt="" />' +
        '</div>' +
        '<div class="image-lightbox-footer">' +
          '<span>Tap image or press + / &minus; to zoom in &amp; out · Esc to close</span>' +
          '<a class="btn btn-whatsapp btn-sm" id="image-lightbox-wa" href="' + buildWhatsAppUrl() + '" target="_blank" rel="noopener noreferrer">' +
            ICONS.whatsapp +
            '<span>Order on WhatsApp</span>' +
          '</a>' +
        '</div>';
      document.body.appendChild(modal);
    }

    var stage = document.getElementById('image-lightbox-stage');
    var img = document.getElementById('image-lightbox-img');
    var titleEl = document.getElementById('image-lightbox-title');
    var zoomLabel = document.getElementById('image-lightbox-zoom-label');
    var zoomInBtn = document.getElementById('image-lightbox-zoom-in');
    var zoomOutBtn = document.getElementById('image-lightbox-zoom-out');
    var resetBtn = document.getElementById('image-lightbox-reset');
    var closeBtn = document.getElementById('image-lightbox-close');
    var waLink = document.getElementById('image-lightbox-wa');

    var MIN_ZOOM = 1;
    var MAX_ZOOM = 3;
    var STEP = 0.5;
    var zoom = 1;
    var baseWidth = 0;
    var hideTimer = null;
    var lastTrigger = null;

    function applyZoom(nextZoom) {
      var clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(nextZoom * 100) / 100));
      zoom = clamped;
      if (zoom <= 1) {
        img.style.width = '';
        img.classList.remove('is-zoomed');
        if (stage) stage.classList.remove('is-zoomed');
      } else {
        if (!baseWidth) {
          var measured = img.getBoundingClientRect ? img.getBoundingClientRect().width : 0;
          baseWidth = measured > 120 ? measured : Math.min(760, Math.round((window.innerWidth || 960) * 0.88));
        }
        img.classList.add('is-zoomed');
        if (stage) stage.classList.add('is-zoomed');
        img.style.width = Math.round(baseWidth * zoom) + 'px';
      }
      if (zoomLabel) zoomLabel.textContent = Math.round(zoom * 100) + '%';
      if (zoomOutBtn) zoomOutBtn.disabled = zoom <= MIN_ZOOM;
      if (zoomInBtn) zoomInBtn.disabled = zoom >= MAX_ZOOM;
      if (resetBtn) resetBtn.disabled = zoom <= MIN_ZOOM;
    }

    function openLightbox(src, title, waUrl, triggerEl) {
      if (!src) return;
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      lastTrigger = triggerEl || document.activeElement;
      baseWidth = 0;
      img.src = src;
      img.alt = title || 'Category image preview';
      if (titleEl) titleEl.textContent = title || 'Category Image';
      if (waLink) waLink.setAttribute('href', waUrl || buildWhatsAppUrl());

      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('popup-open');
      applyZoom(1);
      window.requestAnimationFrame(function () {
        modal.classList.add('is-open');
        baseWidth = 0;
        if (closeBtn && typeof closeBtn.focus === 'function') closeBtn.focus();
      });
    }

    function closeLightbox() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('popup-open');
      hideTimer = setTimeout(function () {
        if (!modal.classList.contains('is-open')) {
          modal.hidden = true;
          applyZoom(1);
        }
      }, 200);
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    document.addEventListener('click', function (e) {
      var mediaTrigger = e.target && e.target.closest ? e.target.closest('#home-featured-grid .product-card-media, #shop-products-grid .product-card-media') : null;
      if (!mediaTrigger) return;
      e.preventDefault();
      var imgChild = mediaTrigger.querySelector('img');
      var src = mediaTrigger.getAttribute('data-zoom-src') || (imgChild && imgChild.getAttribute('src')) || '';
      var title = mediaTrigger.getAttribute('data-zoom-title') || (imgChild && imgChild.getAttribute('alt')) || 'Category Image';
      var waUrl = mediaTrigger.getAttribute('data-wa-url') || mediaTrigger.getAttribute('href') || '';
      openLightbox(src, title, waUrl, mediaTrigger);
    });

    if (img) {
      img.addEventListener('click', function (e) {
        e.stopPropagation();
        applyZoom(zoom > 1 ? 1 : 2);
      });
    }
    if (zoomInBtn) zoomInBtn.addEventListener('click', function () { applyZoom(zoom + STEP); });
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', function () { applyZoom(zoom - STEP); });
    if (resetBtn) resetBtn.addEventListener('click', function () { applyZoom(1); });
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    if (stage) {
      stage.addEventListener('click', function (e) {
        if (e.target === stage && zoom <= 1) {
          closeLightbox();
        }
      });
      stage.addEventListener('wheel', function (e) {
        e.preventDefault();
        var delta = e.deltaY < 0 ? 0.25 : -0.25;
        applyZoom(zoom + delta);
      }, { passive: false });
    }

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        applyZoom(zoom + STEP);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        applyZoom(zoom - STEP);
      } else if (e.key === '0') {
        e.preventDefault();
        applyZoom(1);
      }
    });
  }

  function bootstrapStorefront() {
    if (window.__PHARMAWALA_APP_READY__ || window.__PHARMAWALA_STOREFRONT_READY__) return;
    window.__PHARMAWALA_STOREFRONT_READY__ = true;

    initFooterAccordions();
    initImageZoomLightbox();

    var openNow = isStoreOpenNow();
    document.querySelectorAll('[data-store-status-card]').forEach(function (el) {
      el.classList.toggle('is-open', openNow);
      el.classList.toggle('is-closed', !openNow);
      el.innerHTML = '<span class="status-dot" aria-hidden="true"></span>' + (openNow ? 'Store Open Now · Until 10:30 PM' : 'Currently Closed · Opens 8:00 AM');
    });

    var page = document.body.getAttribute('data-page') || 'home';
    var basePrefix = (window.location.pathname || '').indexOf('/policies/') !== -1 ? '../' : '';

    if (!document.getElementById('floating-cta-dock')) {
      var dock = document.createElement('div');
      dock.id = 'floating-cta-dock';
      dock.className = 'floating-cta-dock';
      var isClinic = page === 'clinic';
      if (!isClinic) {
        var docLink = document.createElement('a');
        docLink.id = 'floating-doctor-cta';
        docLink.className = 'floating-doctor-btn';
        docLink.href = basePrefix + CONFIG.CLINIC_URL;
        docLink.setAttribute('aria-label', 'Book a Doctor at Pharmawala Polyclinic');
        docLink.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg><span>Book a Doctor</span>';
        dock.appendChild(docLink);
      }
      var waMsg = isClinic
        ? 'Hello ' + CONFIG.CLINIC_NAME + ', I would like to book a doctor appointment.'
        : 'Hello ' + CONFIG.BRAND_NAME + ', I would like to order medicines or enquire about availability.';
      var waLink = document.createElement('a');
      waLink.id = 'floating-whatsapp-cta';
      waLink.className = 'floating-wa-btn';
      waLink.href = buildWhatsAppUrl(waMsg);
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.setAttribute('aria-label', isClinic ? 'Chat with Pharmawala Polyclinic on WhatsApp' : 'Order Medicines on WhatsApp');
      waLink.innerHTML =
        '<span class="floating-wa-icon" aria-hidden="true">' + ICONS.whatsapp + '</span>' +
        '<span class="floating-wa-text">' +
          '<strong>' + (isClinic ? 'WhatsApp Clinic' : 'Order on WhatsApp') + '</strong>' +
          '<span>' + CONFIG.PHONE_RAW + ' · Fast Reply</span>' +
        '</span>';
      dock.appendChild(waLink);
      document.body.appendChild(dock);
    }

    var products = getCatalog();
    if (page === 'home') initHome(products);
    else if (page === 'shop') initShop(products);
    else if (page === 'prescription') initPrescription();
    else if (page === 'clinic') {
      initClinicSpecialities();
      initHomeServicePopup();
      initEnquiryForm('clinic-appointment-form', CONFIG.POLYCLINIC_EMAIL, 'Pharmawala Polyclinic Appointment Request');
    }
    else if (page === 'contact') initEnquiryForm('contact-enquiry-form', CONFIG.PHARMACY_EMAIL, 'Pharmawala Pharmacy Website Enquiry');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapStorefront);
  } else {
    bootstrapStorefront();
  }
})();
