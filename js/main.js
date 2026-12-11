// ========================================================================
// Wireless: PC Mouse & Keyboard - Landing Page Interactive Scripts
// ========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Showcase Tab Switcher
  const tabs = document.querySelectorAll('.showcase-tab');
  const showcaseTitle = document.getElementById('showcaseTitle');
  const showcaseDesc = document.getElementById('showcaseDesc');
  const showcaseList = document.getElementById('showcaseList');
  const showcaseImg = document.getElementById('showcaseImg');

  const showcaseData = {
    touchpad: {
      title: 'Precision Multi-Touch Trackpad',
      desc: 'Silky smooth cursor movement powered by fast UDP streaming. Features tap-to-click, two-finger right click, and a dedicated tactile vertical scrolling bar.',
      points: [
        'Zero-lag UDP fast mouse cursor injection',
        'Intuitive vertical scroll wheel for smooth page navigation',
        'Customizable cursor speed & pointer acceleration',
        'Haptic vibration feedback on clicks and taps'
      ],
      img: 'assets/img/screen_touchpad.png'
    },
    airmouse: {
      title: '3D Gyroscope Air Mouse',
      desc: 'Point and move your cursor in free space simply by tilting and waving your smartphone. Ideal for couch navigation, media PCs, and presentations.',
      points: [
        'Real-time 6-axis gyroscope & accelerometer fusion',
        'Instant "Recenter" calibration button',
        'Hold-to-drag button for effortless window moving',
        'Smooth low-pass sensor filter for jitter-free tracking'
      ],
      img: 'assets/img/screen_airmouse.png'
    },
    presentation: {
      title: 'Professional Presentation Clicker',
      desc: 'Command the room during your PowerPoint, Google Slides, or Keynote presentations. Large tactile buttons for slide transitions, fullscreen, and screen blanking.',
      points: [
        'Large Next & Previous slide buttons with tactile haptics',
        'Start Slideshow from beginning or current slide (F5 / Shift+F5)',
        'One-tap "Blank Screen" (B key) for audience focus',
        'Exit presentation shortcut'
      ],
      img: 'assets/img/screen_presentation.png'
    },
    keyboard: {
      title: 'Full PC Keyboard & Function Keys',
      desc: 'Type with speed and comfort. Access the complete set of desktop keys including Escape, Tab, Windows Key, Control, Alt, and F1 through F12.',
      points: [
        'Full desktop modifier keys (Ctrl, Alt, Shift, Win)',
        'Voice-to-Text input directly from phone microphone',
        'Dedicated NumPad mode for rapid financial and data entry',
        'Fast clipboard text sync between phone and PC'
      ],
      img: 'assets/img/screen_keyboard.png'
    },
    receiver: {
      title: 'Modern Windows Receiver Dashboard',
      desc: 'A lightweight native Windows service with deep dark UI, live network diagnostics, and 1-second instant pairing via high-contrast QR code.',
      points: [
        'Instant pairing via camera QR scan — zero IP typing',
        '6-digit pairing PIN code authentication with AES-256 token vault',
        'Dual Wi-Fi and Bluetooth RFCOMM active listening',
        'Minimizes to System Tray with zero background CPU load'
      ],
      img: 'assets/img/pc_receiver.png'
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetKey = tab.getAttribute('data-target');
      const data = showcaseData[targetKey];
      if (!data) return;

      // Animate transition
      showcaseImg.style.opacity = '0';
      setTimeout(() => {
        showcaseTitle.textContent = data.title;
        showcaseDesc.textContent = data.desc;
        showcaseList.innerHTML = data.points.map(pt => `<li>${pt}</li>`).join('');
        showcaseImg.src = data.img;
        showcaseImg.style.opacity = '1';
      }, 150);
    });
  });

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // 3. Mobile Navigation Drawer Toggle
  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navToggle.classList.toggle('open');
      navMobile.classList.toggle('open');
    });

    // Close when a link inside the mobile menu is clicked
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMobile.classList.remove('open');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMobile.contains(e.target) && !navToggle.contains(e.target)) {
        navToggle.classList.remove('open');
        navMobile.classList.remove('open');
      }
    });
  }

  // 4. Smooth scrolling for internal anchor links on current page
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 5. Persistent Click-Based Download Counter (localStorage + Cookie, no database)
  const DOWNLOAD_STATS_KEY = 'wpmc_download_counts_v1';
  const DOWNLOAD_COOKIE_NAME = 'wpmc_dl_counts';
  const elTotalDownloads = document.getElementById('statTotalDownloads');
  const elSetupCount = document.getElementById('statSetupCount');
  const elPortableCount = document.getElementById('statPortableCount');

  function readCookieCounts() {
    try {
      const prefix = DOWNLOAD_COOKIE_NAME + '=';
      const parts = (document.cookie || '').split(';');
      for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.startsWith(prefix)) {
          const parsed = JSON.parse(decodeURIComponent(trimmed.slice(prefix.length)));
          return {
            setup: Math.max(0, Number(parsed.setup) || 0),
            portable: Math.max(0, Number(parsed.portable) || 0)
          };
        }
      }
    } catch (_) {}
    return { setup: 0, portable: 0 };
  }

  function getDownloadCounts() {
    let ls = { setup: 0, portable: 0 };
    try {
      const raw = localStorage.getItem(DOWNLOAD_STATS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        ls = {
          setup: Math.max(0, Number(parsed.setup) || 0),
          portable: Math.max(0, Number(parsed.portable) || 0)
        };
      }
    } catch (_) {}

    const ck = readCookieCounts();
    return {
      setup: Math.max(ls.setup, ck.setup),
      portable: Math.max(ls.portable, ck.portable)
    };
  }

  function saveDownloadCounts(counts) {
    const payload = JSON.stringify({
      setup: Math.max(0, Number(counts.setup) || 0),
      portable: Math.max(0, Number(counts.portable) || 0)
    });
    try {
      localStorage.setItem(DOWNLOAD_STATS_KEY, payload);
    } catch (_) {}
    try {
      document.cookie = `${DOWNLOAD_COOKIE_NAME}=${encodeURIComponent(payload)}; max-age=31536000; path=/; SameSite=Lax`;
    } catch (_) {}
  }

  function renderDownloadCounts(counts) {
    const fmt = new Intl.NumberFormat('en-US');
    if (elSetupCount) elSetupCount.textContent = fmt.format(counts.setup);
    if (elPortableCount) elPortableCount.textContent = fmt.format(counts.portable);
    if (elTotalDownloads) elTotalDownloads.textContent = fmt.format(counts.setup + counts.portable);
  }

  if (elTotalDownloads || elSetupCount || elPortableCount) {
    renderDownloadCounts(getDownloadCounts());

    document.addEventListener(
      'click',
      (e) => {
        const target = e.target;
        if (!target || typeof target.closest !== 'function') return;
        const link = target.closest('a[href]');
        if (!link) return;

        const href = link.getAttribute('href') || '';
        const isSetup = href.includes('WirelessReceiverSetup.exe');
        const isPortable =
          href.includes('WirelessReceiver-Portable.zip') ||
          href.includes('1FfXnG2RXob0UIlerBjoZ9GtfdWJ1LGSu');

        if (!isSetup && !isPortable) return;

        const counts = getDownloadCounts();
        if (isSetup) {
          counts.setup += 1;
        } else {
          counts.portable += 1;
        }
        saveDownloadCounts(counts);
        renderDownloadCounts(counts);
      },
      true
    );
  }
});
