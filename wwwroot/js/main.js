const menuButton = document.querySelector('.menu-toggle');
const siteHeader = document.querySelector('[data-header]');

if (siteHeader) {
  const updateHeader = () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

if (menuButton && siteHeader) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    document.body.classList.toggle('menu-open', !isOpen);
  });

  siteHeader.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

document.querySelectorAll('[data-placeholder-link]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});

const contactForm = document.querySelector('[data-contact-form]');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => event.preventDefault());
}

document.querySelectorAll('.work-layout[aria-roledescription="carousel"]').forEach((projectSlider) => {
  const slides = projectSlider.querySelectorAll('.project-slide');
  const stage = projectSlider.querySelector('.project-stage');
  const artwork = stage.querySelectorAll('[data-mode]');
  const previousButton = projectSlider.querySelector('[data-project-prev]');
  const nextButton = projectSlider.querySelector('[data-project-next]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;
  let transitionTimer;

  const applySlide = (index) => {
    const visual = artwork[index];
    slides.forEach((slide, i) => {
      slide.inert = i !== index;
      artwork[i].setAttribute('aria-hidden', String(i !== index));
    });
    stage.dataset.projectMode = visual.dataset.mode;
    stage.querySelector('[data-frame-label]').textContent = visual.dataset.frame;
    stage.querySelector('figcaption').textContent = visual.dataset.caption;
    projectSlider.querySelector('[data-project-current]').textContent = String(index + 1).padStart(2, '0');
    previousButton.setAttribute('aria-label', 'Previous: ' + artwork[(index + slides.length - 1) % slides.length].dataset.frame);
    nextButton.setAttribute('aria-label', 'Next: ' + artwork[(index + 1) % slides.length].dataset.frame);
  };

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    // Load long screenshots only when the visitor asks for that presentation.
    artwork[activeIndex].querySelectorAll('[data-background]').forEach((panel) => {
      panel.style.backgroundImage = `url("${panel.dataset.background}")`;
      delete panel.dataset.background;
    });
    window.clearTimeout(transitionTimer);

    if (!reduceMotion.matches) {
      projectSlider.classList.add('is-changing');
      transitionTimer = window.setTimeout(() => {
        applySlide(activeIndex);
        window.requestAnimationFrame(() => projectSlider.classList.remove('is-changing'));
      }, 180);
      return;
    }

    applySlide(activeIndex);
    projectSlider.classList.remove('is-changing');
  };

  previousButton.addEventListener('click', () => showSlide(activeIndex - 1));
  nextButton.addEventListener('click', () => showSlide(activeIndex + 1));

  projectSlider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showSlide(activeIndex - 1);
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  });

  applySlide(activeIndex);
});

const dashboard = document.querySelector('.capabilities-body');
if (dashboard) {
  const features = dashboard.querySelectorAll('.capability button');
  const previews = dashboard.querySelectorAll('.dashboard-view');
  const dialog = document.querySelector('.dashboard-dialog');
  const scrollArea = dialog.querySelector('.dashboard-scroll');
  const zoom = scrollArea.querySelector('button');

  features.forEach((button) => {
    button.addEventListener('click', () => {
      const expand = button.getAttribute('aria-expanded') !== 'true';
      features.forEach((item) => {
        const selected = expand && item === button;
        item.setAttribute('aria-expanded', String(selected));
        document.getElementById(item.getAttribute('aria-controls')).inert = !selected;
      });
      if (expand) {
        const selectedPreview = document.getElementById(button.dataset.preview);
        previews.forEach((preview) => preview.hidden = preview !== selectedPreview);
        // On stacked layouts the selected screen can be behind the fixed header.
        if (window.matchMedia('(max-width: 900px)').matches) {
          const top = selectedPreview.getBoundingClientRect().top;
          const header = siteHeader?.getBoundingClientRect().bottom ?? 0;
          const room = window.innerHeight - dashboard.offsetHeight;
          if (top < header && room >= header) {
            selectedPreview.scrollIntoView({ block: 'start' });
          }
        }
      }
    });
  });

  previews.forEach((preview) => {
    preview.addEventListener('click', () => {
      dialog.querySelector('#dashboard-dialog-title').textContent = preview.querySelector('.dashboard-label').textContent;
      zoom.replaceChildren(preview.querySelector('img').cloneNode());
      zoom.setAttribute('aria-pressed', 'false');
      dialog.showModal();
      scrollArea.scrollTo(0, 0);
    });
  });

  zoom.addEventListener('click', (event) => {
    const enlarge = zoom.getAttribute('aria-pressed') !== 'true';
    const bounds = zoom.getBoundingClientRect();
    const x = event.detail ? (event.clientX - bounds.left) / bounds.width : .5;
    const y = event.detail ? (event.clientY - bounds.top) / bounds.height : .5;
    zoom.setAttribute('aria-pressed', String(enlarge));
    scrollArea.scrollTo(x * zoom.offsetWidth - scrollArea.clientWidth / 2,
                        y * zoom.offsetHeight - scrollArea.clientHeight / 2);
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
