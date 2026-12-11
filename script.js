'use strict';

/* ---------- Data (edit these to make the site yours) ---------- */
const projects = [
  { title: 'Orbit Tasks', type: 'fullstack', accent: '#cfc6ff', tags: ['React', 'Node', 'PostgreSQL'],
    text: 'A team task board with real-time updates and role-based access.', link: '#' },
  { title: 'Paylane', type: 'backend', accent: '#7be0c3', tags: ['Express', 'Redis', 'Stripe'],
    text: 'Payments API handling 20k requests a day with idempotent retries.', link: '#' },
  { title: 'Bloom UI', type: 'frontend', accent: '#ffd84a', tags: ['TypeScript', 'CSS', 'Storybook'],
    text: 'An accessible component library used across three products.', link: '#' },
  { title: 'Trailmap', type: 'fullstack', accent: '#ffb199', tags: ['Next.js', 'MongoDB', 'Mapbox'],
    text: 'Trek planner that saves routes and works offline on mobile.', link: '#' },
  { title: 'Queue Doctor', type: 'backend', accent: '#a8d8ff', tags: ['Node', 'RabbitMQ', 'Docker'],
    text: 'Dashboard and CLI for finding stuck jobs in message queues.', link: '#' },
  { title: 'Pulse Charts', type: 'frontend', accent: '#cfc6ff', tags: ['D3', 'React', 'Vite'],
    text: 'Interactive analytics charts that render 100k points smoothly.', link: '#' }
];
const skills = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Git', 'REST', 'GraphQL'];

/* ---------- Render projects and skills ---------- */
const grid = document.getElementById('projects');
grid.innerHTML = projects.map(p => `
  <article class="project" data-type="${p.type}" style="--accent:${p.accent}">
    <div class="swatch" aria-hidden="true">${p.title[0]}</div>
    <h3>${p.title}</h3>
    <p>${p.text}</p>
    <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    <a href="${p.link}">View project</a>
  </article>`).join('');
document.getElementById('skills').innerHTML = skills.map(s => `<li>${s}</li>`).join('');
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Project filter ---------- */
const chips = document.querySelectorAll('.chip');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => { c.classList.remove('active'); c.setAttribute('aria-pressed', 'false'); });
  chip.classList.add('active');
  chip.setAttribute('aria-pressed', 'true');
  const f = chip.dataset.filter;
  document.querySelectorAll('.project').forEach(card =>
    card.classList.toggle('hide', f !== 'all' && card.dataset.type !== f));
}));

/* ---------- Hero: letters get bolder near the cursor ---------- */
const headline = document.getElementById('headline');
const text = headline.textContent;
headline.innerHTML = text.split(' ').map(word =>
  `<span class="w" aria-hidden="true">${[...word].map(ch => `<span class="l">${ch}</span>`).join('')}</span>`
).join(' ');
const letters = [...headline.querySelectorAll('.l')];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function setWeights(x, y) {
  letters.forEach(l => {
    const r = l.getBoundingClientRect();
    const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
    const w = Math.round(300 + 500 * Math.max(0, 1 - d / 220));
    l.style.fontVariationSettings = `"wght" ${w}`;
  });
}
if (!reduceMotion) {
  let ticking = false;
  window.addEventListener('pointermove', e => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { setWeights(e.clientX, e.clientY); ticking = false; });
  });
  // Intro sweep so touch users see the effect too
  const start = performance.now();
  (function sweep(now) {
    const t = (now - start) / 1600;
    if (t > 1) { letters.forEach(l => l.style.fontVariationSettings = '"wght" 300'); return; }
    const r = headline.getBoundingClientRect();
    setWeights(r.left + r.width * t, r.top + r.height / 2);
    requestAnimationFrame(sweep);
  })(start);
}

/* ---------- Contact form validation ---------- */
const form = document.getElementById('form');
const error = document.getElementById('error');
const success = document.getElementById('success');
form.addEventListener('submit', e => {
  e.preventDefault();
  success.hidden = true;
  error.textContent = '';
  form.querySelectorAll('input, textarea').forEach(i => i.classList.remove('invalid'));

  const { name, email, message } = form.elements;
  const problems = [];
  if (!name.value.trim()) problems.push([name, 'Enter your name.']);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) problems.push([email, 'Enter a valid email address.']);
  if (message.value.trim().length < 10) problems.push([message, 'Write a message of at least 10 characters.']);

  if (problems.length) {
    problems.forEach(([field]) => field.classList.add('invalid'));
    error.textContent = problems[0][1];
    problems[0][0].focus();
    return;
  }
  // Demo only: connect this to your backend or a form service.
  form.reset();
  success.hidden = false;
});
