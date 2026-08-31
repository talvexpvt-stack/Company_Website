// Theme toggle and persistence
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const mobileBtn = document.getElementById('mobile-menu-button');
const nav = document.getElementById('nav');

function setTheme(theme){
  root.setAttribute('data-theme', theme);
  localStorage.setItem('talvex-theme', theme);
}
const saved = localStorage.getItem('talvex-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
setTheme(saved);

themeToggle?.addEventListener('click', ()=>{
  const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  setTheme(current);
});

// Mobile menu
mobileBtn?.addEventListener('click', ()=>{
  const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
  mobileBtn.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open');
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      // close mobile nav
      nav.classList.remove('open');
      mobileBtn?.setAttribute('aria-expanded','false');
    }
  });
});

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal, .card, .section');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('active');
      io.unobserve(e.target);
    }
  });
},{threshold:0.12});
reveals.forEach(r=>io.observe(r));

// Count-up numbers in stats
const nums = document.querySelectorAll('.num');
nums.forEach(node=>{
  const target = +node.dataset.number || 0;
  let started = false;
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting && !started){
        started = true;
        let cur = 0;const step = Math.max(1,Math.floor(target/40));
        const iv = setInterval(()=>{
          cur += step;
          if(cur >= target){
            node.textContent = node.textContent.includes('%') ? target+"%" : target+(node.textContent.includes('+')?'+':'');
            clearInterval(iv);
          } else node.textContent = cur+(node.textContent.includes('+')?'+':'');
        },24);
      }
    });
  },{threshold:0.2});
  obs.observe(node);
});

// Contact form handling
const form = document.getElementById('contact-form');
const success = document.getElementById('form-success');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    // basic validation
    if(!data.get('name') || !data.get('email')){
      alert('Please fill required fields: Name and Email');
      return;
    }
    // simulate success
    form.reset();
    success.hidden = false;
    setTimeout(()=> success.hidden = true,5000);
  });
}

// Reduce motion preference
if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('reduced-motion');
}
