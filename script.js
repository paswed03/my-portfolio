// Konfigurasi tema Tailwind CSS
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "secondary-fixed-dim": "#c3c0ff",
        "tertiary-fixed": "#d3e4fe",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f2f4f6",
        "error-container": "#ffdad6",
        "inverse-primary": "#bec6e0",
        "on-background": "#191c1e",
        "background": "#f7f9fb",
        "on-secondary-container": "#fffbff",
        "on-tertiary-fixed-variant": "#38485d",
        "surface-variant": "#e0e3e5",
        "surface-bright": "#f7f9fb",
        "on-secondary-fixed": "#0f0069",
        "secondary-container": "#645efb",
        "primary-fixed-dim": "#bec6e0",
        "tertiary-fixed-dim": "#b7c8e1",
        "on-surface-variant": "#45464d",
        "on-tertiary-container": "#75859d",
        "primary-container": "#131b2e",
        "on-primary-fixed": "#131b2e",
        "outline-variant": "#c6c6cd",
        "on-primary-container": "#7c839b",
        "surface-container-highest": "#e0e3e5",
        "tertiary-container": "#0b1c30",
        "on-surface": "#191c1e",
        "tertiary": "#000000",
        "inverse-surface": "#2d3133",
        "on-primary": "#ffffff",
        "secondary": "#4b41e1",
        "surface-container": "#eceef0",
        "surface-container-high": "#e6e8ea",
        "surface": "#f7f9fb",
        "error": "#ba1a1a",
        "secondary-fixed": "#e2dfff",
        "on-tertiary-fixed": "#0b1c30",
        "on-tertiary": "#ffffff",
        "surface-tint": "#565e74",
        "outline": "#76777d",
        "inverse-on-surface": "#eff1f3",
        "primary-fixed": "#dae2fd",
        "on-secondary-fixed-variant": "#3323cc",
        "surface-dim": "#d8dadc",
        "on-error-container": "#93000a",
        "on-primary-fixed-variant": "#3f465c",
        "primary": "#000000",
        "on-secondary": "#ffffff",
        "on-error": "#ffffff"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "section-gap": "120px",
        "stack-md": "16px",
        "stack-lg": "32px",
        "gutter": "24px",
        "stack-sm": "8px",
        "container-max": "1280px",
        "margin-x": "32px"
      },
      "fontFamily": {
        "body-lg": ["Plus Jakarta Sans"],
        "display": ["Plus Jakarta Sans"],
        "label-md": ["Plus Jakarta Sans"],
        "headline-lg": ["Plus Jakarta Sans"],
        "headline-sm": ["Plus Jakarta Sans"],
        "headline-lg-mobile": ["Plus Jakarta Sans"],
        "body-md": ["Plus Jakarta Sans"],
        "headline-md": ["Plus Jakarta Sans"]
      },
      "fontSize": {
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "display": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "label-md": ["14px", { "lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "600" }],
        "headline-lg": ["48px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "headline-sm": ["24px", { "lineHeight": "1.4", "fontWeight": "600" }],
        "headline-lg-mobile": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "headline-md": ["30px", { "lineHeight": "1.3", "fontWeight": "600" }]
      }
    },
  },
};

document.addEventListener('DOMContentLoaded', () => {
  // Efek navbar saat halaman di-scroll
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 20) {
      nav.classList.add('shadow-md');
      nav.classList.remove('shadow-sm');
    } else {
      nav.classList.remove('shadow-md');
      nav.classList.add('shadow-sm');
    }
  });

  // Menandai menu sesuai section yang sedang terlihat.
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.toggle('hidden');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    menuToggle.querySelector('.material-symbols-outlined').textContent = isOpen ? 'close' : 'menu';
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
      menuToggle.querySelector('.material-symbols-outlined').textContent = 'menu';
    });
  });

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

    if (visibleSection) {
      setActiveNav(visibleSection.target.id);
    }
  }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.25, 0.5, 1] });

  sections.forEach((section) => sectionObserver.observe(section));

  // Menampilkan section dan kartu proyek dengan efek slide saat terlihat.
  const slideObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('main section, .project-card').forEach((element) => {
    element.classList.add('slide-in');
    slideObserver.observe(element);
  });

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent.trim();
    const submitUrl = new URL(contactForm.action);
    submitUrl.pathname = `/ajax${submitUrl.pathname}`;

    submitButton.disabled = true;
    submitButton.textContent = 'Mengirim...';
    formStatus.textContent = '';
    formStatus.classList.remove('is-success', 'is-error');

    try {
      const response = await fetch(submitUrl, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();

      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error(result.message || 'Pesan belum berhasil dikirim.');
      }

      contactForm.reset();
      formStatus.textContent = 'Pesan berhasil dikirim. Terima kasih telah menghubungi saya!';
      formStatus.classList.add('is-success');
    } catch (error) {
      formStatus.textContent = error.message || 'Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.';
      formStatus.classList.add('is-error');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  });
});
