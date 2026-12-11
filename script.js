(function () {
  'use strict';

  // Mobile menu drawer toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Service card quick-select into quote form dropdown
  const serviceSelect = document.getElementById('q-service');
  document.querySelectorAll('[data-select-service]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const val = trigger.getAttribute('data-select-service');
      if (serviceSelect && val) {
        serviceSelect.value = val;
      }
      const formEl = document.getElementById('site-quote-form');
      const confirmEl = document.getElementById('quote-confirmation');
      if (formEl && confirmEl && !confirmEl.hidden) {
        confirmEl.hidden = true;
        formEl.hidden = false;
      }
    });
  });

  // Interactive Request a Site Quote builder (zero external endpoints, works offline & under strict CSP)
  const form = document.getElementById('site-quote-form');
  const errorBox = document.getElementById('form-error');
  const confirmBox = document.getElementById('quote-confirmation');
  const confirmPreview = document.getElementById('confirm-preview');
  const waLink = document.getElementById('confirm-wa-link');
  const mailLink = document.getElementById('confirm-mail-link');
  const copyBtn = document.getElementById('copy-summary-btn');
  const editBtn = document.getElementById('edit-quote-btn');

  let lastSummaryText = '';

  if (form && confirmBox) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = (document.getElementById('q-name').value || '').trim();
      const company = (document.getElementById('q-company').value || '').trim();
      const contact = (document.getElementById('q-contact').value || '').trim();
      const location = (document.getElementById('q-location').value || '').trim();
      const service = (document.getElementById('q-service').value || '').trim();
      const scope = (document.getElementById('q-scope').value || '').trim();

      if (!name || !contact || !location || !service || !scope) {
        if (errorBox) {
          errorBox.textContent = 'Please complete your name, phone or email, NY/NJ location, site type, and scope notes.';
          errorBox.hidden = false;
        }
        return;
      }

      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = '';
      }

      const lines = [
        'RUNSITE — SITE QUOTE REQUEST',
        '----------------------------',
        'Name: ' + name,
        company ? 'Company: ' + company : null,
        'Contact: ' + contact,
        'Site Type: ' + service,
        'Location: ' + location,
        'Scope & Timing: ' + scope
      ].filter(Boolean);

      lastSummaryText = lines.join('\n');

      if (confirmPreview) {
        confirmPreview.textContent = lastSummaryText;
      }

      if (waLink) {
        waLink.href = 'https://wa.me/18453923805?text=' + encodeURIComponent(lastSummaryText);
      }

      if (mailLink) {
        const subject = 'Runsite Site Quote — ' + service + ' (' + location + ')';
        mailLink.href = 'mailto:joseph@runsiteteam.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lastSummaryText);
      }

      form.hidden = true;
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (editBtn && form && confirmBox) {
    editBtn.addEventListener('click', function () {
      confirmBox.hidden = true;
      form.hidden = false;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (!lastSummaryText) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastSummaryText).then(function () {
          copyBtn.textContent = 'Copied to clipboard';
          setTimeout(function () {
            copyBtn.textContent = 'Copy Summary';
          }, 2200);
        }).catch(function () {
          copyBtn.textContent = 'Select text above to copy';
        });
      }
    });
  }

  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
