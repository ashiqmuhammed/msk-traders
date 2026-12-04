document.addEventListener('DOMContentLoaded', () => {
  // Dynamic copyright year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Product category filter & search
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const productSearch = document.getElementById('productSearch');
  const emptyState = document.getElementById('emptyState');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  let activeCategory = 'all';
  let searchQuery = '';

  function applyProductFilters() {
    let visibleCount = 0;

    productCards.forEach((card) => {
      const cardCategory = card.dataset.category || '';
      const cardSearchText = (card.dataset.name || '').toLowerCase();

      const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
      const matchesSearch = !searchQuery || cardSearchText.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = '';
        visibleCount += 1;
      } else {
        card.style.display = 'none';
      }
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeCategory = btn.dataset.category || 'all';
      applyProductFilters();
    });
  });

  if (productSearch) {
    productSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyProductFilters();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      if (productSearch) productSearch.value = '';
      filterBtns.forEach((b) => {
        const isAll = b.dataset.category === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-selected', String(isAll));
      });
      applyProductFilters();
    });
  }

  // Pre-fill RFQ form when clicking "Request Wholesale Quote" or "Get Quote"
  const rfqProductSelect = document.getElementById('rfqProduct');
  const rfqSection = document.getElementById('rfq');
  const rfqQuantity = document.getElementById('rfqQuantity');

  document.querySelectorAll('.quote-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const selectedProduct = trigger.dataset.product;
      if (rfqProductSelect && selectedProduct) {
        rfqProductSelect.value = selectedProduct;
      }
      if (rfqSection) {
        rfqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
          if (rfqQuantity) rfqQuantity.focus();
        }, 450);
      }
    });
  });

  // RFQ Form submission -> formats WhatsApp & Email dispatch links
  const rfqForm = document.getElementById('rfqForm');
  const rfqSuccess = document.getElementById('rfqSuccess');
  const rfqSummaryProduct = document.getElementById('rfqSummaryProduct');
  const whatsappSendLink = document.getElementById('whatsappSendLink');
  const emailSendLink = document.getElementById('emailSendLink');

  if (rfqForm) {
    rfqForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('rfqName').value.trim();
      const phone = document.getElementById('rfqPhone').value.trim();
      const email = document.getElementById('rfqEmail').value.trim();
      const product = document.getElementById('rfqProduct').value;
      const quantity = document.getElementById('rfqQuantity').value.trim();
      const destination = document.getElementById('rfqDestination').value.trim();
      const message = document.getElementById('rfqMessage').value.trim();

      const inquiryBody = [
        'Hello MSK Traders,',
        '',
        'I would like to request a wholesale quote:',
        `- Buyer / Company: ${name}`,
        `- Phone / WhatsApp: ${phone}`,
        email ? `- Email: ${email}` : null,
        `- Product: ${product}`,
        `- Quantity: ${quantity}`,
        destination ? `- Delivery Location: ${destination}` : null,
        message ? `- Notes: ${message}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      const whatsappUrl = `https://wa.me/919744868765?text=${encodeURIComponent(inquiryBody)}`;

      if (rfqSummaryProduct) {
        rfqSummaryProduct.textContent = `${product} (${quantity})`;
      }

      if (whatsappSendLink) {
        whatsappSendLink.href = whatsappUrl;
      }

      if (emailSendLink) {
        const subject = `Wholesale Quote Inquiry: ${product} - ${name}`;
        emailSendLink.href = `mailto:sakeermsk@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(inquiryBody)}`;
      }

      if (rfqSuccess) {
        rfqSuccess.hidden = false;
      }

      // Open WhatsApp directly with the user's entered inquiry
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
