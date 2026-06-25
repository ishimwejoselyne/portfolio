/* ===== PORTFOLIO — main.js ===== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. MOBILE MENU ── */
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const headerNav = document.querySelector('.header-nav');

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenuToggle.classList.toggle('active');
      headerNav.classList.toggle('active');
    });
  }

  document.querySelectorAll('.nav-header').forEach(header => {
    header.addEventListener('click', () => {
      mobileMenuToggle?.classList.remove('active');
      headerNav?.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (headerNav && mobileMenuToggle &&
        !headerNav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
      mobileMenuToggle.classList.remove('active');
      headerNav.classList.remove('active');
    }
  });

  /* ── 2. DARK / LIGHT MODE ── */
  const themeToggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') enableDark();

  themeToggle?.addEventListener('click', () => {
    document.body.classList.contains('dark-mode') ? enableLight() : enableDark();
  });

  function enableDark() {
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  }
  function enableLight() {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
  }

  /* ── 3. ACTIVE NAV ON SCROLL ── */
  const sections = document.querySelectorAll('section[id]');
  const navHeaders = document.querySelectorAll('.nav-header');

  function updateNav() {
    const scrollY = window.scrollY + window.innerHeight / 3;
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        navHeaders.forEach(h => h.classList.remove('active'));
        const header = document.querySelector(`.nav-header[href="#${sec.id}"]`);
        if (header) header.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── 4. BLOG READ MORE ── */
  const blogContents = {
    'Getting Started with Full-Stack Development in 2026': `
      <div class="blog-full-content-inner">
        <p>Start with HTML, CSS, and JavaScript fundamentals, then pick one backend (Node.js or Python) and one database (PostgreSQL or MySQL).</p>
        <h4>Build Real Projects</h4>
        <p>Deploy early on Vercel or Netlify. Version control with Git from day one. A live project beats ten unfinished tutorials.</p>
      </div>`,
    'Building for Rwanda: Local Payment APIs & Mobile Money': `
      <div class="blog-full-content-inner">
        <p>Rwanda's digital economy runs on mobile money. Integrating MTN MoMo or Airtel Money opens your app to millions of users.</p>
        <h4>Key Steps</h4>
        <p>Register for developer APIs, use sandbox environments for testing, and always confirm payment webhooks server-side.</p>
      </div>`,
    'From Intern to Builder: Lessons from K-Lab Tech Up-Skills': `
      <div class="blog-full-content-inner">
        <p>Intensive programs accelerate growth when you pair structured learning with personal projects.</p>
        <h4>Takeaways</h4>
        <p>Collaborate early, ask for code reviews, and document what you build — your portfolio is your best résumé.</p>
      </div>`
  };

  document.querySelectorAll('.blog-read-more').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.blog-card');
      const title = card.querySelector('.blog-title').textContent;
      const existing = card.querySelector('.blog-full-content');

      if (existing) {
        existing.style.display = 'none';
        btn.textContent = 'READ MORE →';
      } else {
        const div = document.createElement('div');
        div.className = 'blog-full-content';
        div.innerHTML = blogContents[title] ||
          '<div class="blog-full-content-inner"><p>Full content coming soon.</p></div>';
        card.querySelector('.blog-body').appendChild(div);
        btn.textContent = 'READ LESS ←';
        setTimeout(() => div.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
      }
    });
  });

  /* ── 5. AOS-LITE ── */
  const aosObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('aos-animate'); aosObs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-aos]').forEach(el => aosObs.observe(el));

  /* ── 6. STAT COUNTERS ── */
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target, target = +el.dataset.target, dur = 1400;
        const start = performance.now();
        const tick = now => {
          const p = Math.min((now - start) / dur, 1);
          el.textContent = Math.round(p * target);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num[data-target]').forEach(n => counterObs.observe(n));

  /* ── 7. SKILL BARS ── */
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-fill').forEach(f => barObs.observe(f));

  /* ── 8. SKILL FILTER ── */
  document.querySelectorAll('.skill-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.skill-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.skill-bar-item').forEach(item => {
        item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter);
      });
    });
  });

  /* ── 9. PORTFOLIO & BLOG FILTERS ── */
  setupFilter('.portfolio-filters .filter-btn', '#portfolioGrid .project-card');
  setupFilter('.blog-filters .filter-btn', '#blogGrid .blog-card');

  function setupFilter(btnSel, cardSel) {
    document.querySelectorAll(btnSel).forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll(btnSel).forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll(cardSel).forEach(card => {
          card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
        });
      });
    });
  }

  /* ── 10. PROJECT MODAL ── */
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');

  const modalDescriptions = {
    'Salive — Livestock Marketplace': 'A web & mobile PWA connecting livestock farmers directly with consumers, hotels, and restaurants across Rwanda. Features deposit-based ordering, MTN MoMo & Airtel Money payments, delivery tracking, and automatic invoice generation.',
    'FinoRise — Finance Web App': 'A financial literacy platform with learner and partner portals. Features modules, XP rewards, AI coaching, simulations, and a clean responsive UI deployed on Vercel.',
    'Ambulance Booking System': 'Web-based emergency ambulance booking platform with real-time booking, location tracking, driver management, and user notifications.',
    'Driving Permit Exam Prep': 'Practice platform for Rwanda\'s Category B provisional driving permit exam with mock exams, categorised questions, and instant scoring.',
    'Portfolio Website': 'Personal portfolio designed and built with HTML, CSS, and JavaScript. Fully responsive with dark/light mode toggle.'
  };

  document.querySelectorAll('.project-card').forEach(card => {
    card.querySelectorAll('.project-links a').forEach(link => {
      link.addEventListener('click', e => e.stopPropagation());
    });

    card.addEventListener('click', () => {
      const title = card.querySelector('.project-title').textContent;
      const placeholder = card.querySelector('.project-img-placeholder');
      const img = card.querySelector('.project-img img');
      const tags = [...card.querySelectorAll('.project-tags .tag')].map(t => t.textContent);
      const gh = card.dataset.gh || '#';
      const live = card.dataset.live || '#';

      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalDesc').textContent = modalDescriptions[title] || card.querySelector('.project-desc').textContent;
      document.getElementById('modalImgText').textContent =
        placeholder?.textContent || img?.alt?.slice(0, 2).toUpperCase() || 'PR';
      document.getElementById('modalTags').innerHTML = tags.map(t => `<span class="tag">${t}</span>`).join('');
      document.getElementById('modalLinks').innerHTML =
        `<a href="${gh}" class="btn btn-outline btn-sm" target="_blank" rel="noopener">GitHub</a>
         <a href="${live}" class="btn btn-primary btn-sm" target="_blank" rel="noopener">Live Site</a>`;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal?.classList.remove('active');
    document.body.style.overflow = '';
  }
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ── 11. CONTACT FORM ── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      [
        { id: 'firstName', errId: 'firstNameError', msg: 'First name is required.' },
        { id: 'lastName',  errId: 'lastNameError',  msg: 'Last name is required.' },
        { id: 'subject',   errId: 'subjectError',   msg: 'Subject is required.' },
        { id: 'message',   errId: 'messageError',   msg: 'Message is required.' }
      ].forEach(r => {
        const el = document.getElementById(r.id);
        const err = document.getElementById(r.errId);
        if (!el.value.trim()) { err.textContent = r.msg; valid = false; }
        else err.textContent = '';
      });

      const emailEl = document.getElementById('email');
      const emailErr = document.getElementById('emailError');
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
      if (!emailEl.value.trim()) { emailErr.textContent = 'Email is required.'; valid = false; }
      else if (!emailOk) { emailErr.textContent = 'Please enter a valid email.'; valid = false; }
      else emailErr.textContent = '';

      if (valid) {
        const success = document.getElementById('formSuccess');
        form.reset();
        success.classList.add('visible');
        setTimeout(() => success.classList.remove('visible'), 5000);
      }
    });

    form.querySelectorAll('input, textarea').forEach(el => {
      el.addEventListener('input', () => {
        const err = document.getElementById(el.id + 'Error');
        if (err) err.textContent = '';
      });
    });
  }

  /* ── 12. SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ── 13. BACK TO TOP ── */
  const btt = document.getElementById('backToTop');
  if (btt) {
    btt.style.opacity = '0';
    btt.style.transition = 'opacity 0.3s';
    window.addEventListener('scroll', () => {
      btt.style.opacity = window.scrollY > 400 ? '1' : '0';
    }, { passive: true });
  }

});
