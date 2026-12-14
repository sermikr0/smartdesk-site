(() => {
  const d = document;
  d.documentElement.classList.add('js');

  // Header state
  const hdr = d.getElementById('hdr');
  const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const burger = d.getElementById('burger');
  const mnav = d.getElementById('mnav');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    mnav.hidden = !open;
  };
  burger.addEventListener('click', () => setMenu(mnav.hidden));
  mnav.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  d.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

  // Product tour tabs
  const tabs = [...d.querySelectorAll('.tab')];
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      t.parentElement.classList.toggle('on', on);
      d.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    tab.parentElement.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      select(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });

  const deep = tabs.find((t) => '#' + t.id === location.hash);
  if (deep) select(deep);

  // Reveal on scroll
  const items = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('in');
          io.unobserve(en.target);
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    items.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 70}ms`;
      io.observe(el);
    });
  } else items.forEach((el) => el.classList.add('in'));

  // Demo request form
  const form = d.getElementById('lead');
  const msg = d.getElementById('lead-msg');
  const say = (text, cls) => {
    msg.textContent = text;
    msg.className = 'form-msg ' + cls;
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const bad = [];
    if (!data.name.trim()) bad.push('name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) bad.push('email');
    if (!data.company.trim()) bad.push('company');
    form.querySelectorAll('.bad').forEach((el) => el.classList.remove('bad'));
    if (bad.length) {
      bad.forEach((n) => form.elements[n].classList.add('bad'));
      form.elements[bad[0]].focus();
      return say(form.dataset.invalid, 'no');
    }
    const btn = form.querySelector('button[type=submit]');
    const label = btn.querySelector('span');
    const text = label.textContent;
    btn.disabled = true;
    label.textContent = form.dataset.sending;
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say(form.dataset.ok, 'ok');
    } catch {
      say(form.dataset.err, 'no');
    } finally {
      btn.disabled = false;
      label.textContent = text;
    }
  });
})();
