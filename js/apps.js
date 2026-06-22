function initSkills(root) {
  // animate bars after the window paints
  requestAnimationFrame(() => {
    root.querySelectorAll('.skill__fill').forEach(fill => {
      fill.style.width = fill.getAttribute('data-width') + '%';
    });
  });
}

const projectsData = [
  { title: 'DHT11 Sensor Monitor', category: 'IoT', initials: 'DH', hue: 190, description: "A browser dashboard that reads live temperature and humidity from a DHT11 sensor — my first time wiring hardware data into a web page.", tech: ['HTML', 'JavaScript', 'DHT11'], codeUrl: 'https://github.com/2Bol-afk/dht11' },
  { title: 'Student Attendance System', category: 'Backend', initials: 'AS', hue: 210, description: 'A Django web app for managing student attendance, with admin accounts, attendance records, and a database-backed dashboard. Built as a class project.', tech: ['Python', 'Django', 'SQLite'], codeUrl: 'https://github.com/2Bol-afk/attendance-system' },
  { title: 'Clinic QR System', category: 'Backend', initials: 'CQ', hue: 160, description: 'A Django app for a school clinic that generates QR codes for patient records and exports visit data to Excel, using pandas for reporting.', tech: ['Python', 'Django', 'QR Codes', 'Pandas'], codeUrl: 'https://github.com/2Bol-afk/clinic' },
  { title: 'Web Dev Class Project', category: 'Frontend', initials: 'WD', hue: 280, description: 'A static HTML/CSS site built for a web development course requirement.', tech: ['HTML', 'CSS'], codeUrl: 'https://github.com/2Bol-afk/web-project-kay-maam-bulnes' },
  { title: 'Gesture Squadron — Neural Shooter', category: 'AI/ML', initials: 'GS', hue: 340, description: "A retro arcade shooter built for a DICT AI training program. Controlled by webcam hand gestures or keyboard, using JavaScript Canvas for rendering and TensorFlow.js for real-time gesture recognition.", tech: ['JavaScript', 'Canvas', 'TensorFlow.js'], codeUrl: 'https://github.com/2Bol-afk/DICT_AI_sadiang-abay_8bit_game' },
  { title: 'Teachable Machine Classifier', category: 'AI/ML', initials: 'TM', hue: 30, description: "An image classifier built during a DICT AI training program using Google's Teachable Machine, wired into a working browser demo.", tech: ['Teachable Machine', 'JavaScript'], codeUrl: 'https://github.com/2Bol-afk/DICT_Teachable-machine' }
];

function initProjects(root) {
  const filterBtns = root.querySelectorAll('.projects__filter-btn');
  const cards = root.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach(c => { c.style.display = (f === 'all' || c.dataset.category === f) ? '' : 'none'; });
    });
  });

  const modal = root.querySelector('#pmodal');
  const mbody = modal.querySelector('.pmodal__body');
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  const openModal = (i) => {
    const p = projectsData[i];
    if (!p) return;
    mbody.innerHTML =
      `<span class="project-card__tag">${p.category}</span>` +
      `<h2 class="app__title" style="margin:8px 0">${p.title}</h2>` +
      `<p class="app__text">${p.description}</p>` +
      `<div class="pmodal__tech">${p.tech.map(t => '<span>' + t + '</span>').join('')}</div>` +
      `<a href="${p.codeUrl}" class="app__btn" target="_blank" rel="noopener noreferrer">View on GitHub</a>`;
    modal.classList.add('open');
    const closeBtn = modal.querySelector('.pmodal__close');
    if (closeBtn) closeBtn.focus();
    document.addEventListener('keydown', onKey);
  };
  const close = () => {
    modal.classList.remove('open');
    document.removeEventListener('keydown', onKey);
  };
  root.querySelectorAll('.project-card__view').forEach(btn => {
    btn.addEventListener('click', () => openModal(parseInt(btn.dataset.project, 10)));
  });
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', close));
}

function initContact(root) {
  const form = root.querySelector('#contactForm');
  const validators = {
    cName:    { ok: v => v.trim().length >= 2,  msg: 'Please enter your name (at least 2 characters).' },
    cEmail:   { ok: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email address.' },
    cSubject: { ok: v => v.trim().length >= 3,  msg: 'Please enter a subject (at least 3 characters).' },
    cMessage: { ok: v => v.trim().length >= 10, msg: 'Please enter a message (at least 10 characters).' },
  };
  const validate = (input) => {
    const span = input.parentElement.querySelector('.form__error');
    const v = validators[input.id];
    const ok = v.ok(input.value);
    if (!ok) {
      input.classList.add('error');
      span.textContent = v.msg;
      input.style.animation = 'shake 0.3s ease';
      setTimeout(() => { input.style.animation = ''; }, 400);
    } else {
      input.classList.remove('error');
      span.textContent = '';
    }
    return ok;
  };
  Object.keys(validators).forEach(id => {
    const input = root.querySelector('#' + id);
    input.addEventListener('blur', () => validate(input));
    input.addEventListener('input', () => { if (input.classList.contains('error')) validate(input); });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allOk = true;
    Object.keys(validators).forEach(id => { if (!validate(root.querySelector('#' + id))) allOk = false; });
    if (!allOk) { const f = form.querySelector('.error'); if (f) f.focus(); return; }
    const btn = form.querySelector('.form__submit');
    btn.textContent = 'Message sent';
    btn.disabled = true;
    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send message';
      btn.disabled = false;
      root.querySelectorAll('.form__error').forEach(s => s.textContent = '');
    }, 2000);
  });
}

export const APPS = [
  { id: 'about',      name: 'About',      fragment: 'apps/about.html' },
  { id: 'skills',     name: 'Skills',     fragment: 'apps/skills.html',   init: initSkills },
  { id: 'projects',   name: 'Projects',   fragment: 'apps/projects.html', init: initProjects },
  { id: 'experience', name: 'Experience', fragment: 'apps/experience.html' },
  { id: 'contact',    name: 'Contact',    fragment: 'apps/contact.html', init: initContact },
];
