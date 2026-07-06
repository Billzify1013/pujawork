/* ============================================================
   Seva Satkar — Shared JS
   Injects SVG icon defs, header, footer, mobile nav & WhatsApp.
   Set <body data-page="pujas"> to highlight the active nav link.
   ============================================================ */

/* ---------- SVG icon library ---------- */
var SVG_DEFS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="om" viewBox="0 0 64 64">
    <path fill="currentColor" d="M40 20c-4 0-7 2-8 5 1-4 4-8 9-9l-1-4c-7 2-11 8-11 15 0 6 4 11 10 11 5 0 8-3 8-7 0-4-3-6-6-6-2 0-4 1-4 3 0 1 1 2 2 2 0-1 1-2 2-2 1 0 2 1 2 3 0 2-2 4-5 4-4 0-6-4-6-8 0-1 0-2 1-3zm-24 6c-5 0-9 4-9 10s4 10 9 10c3 0 5-1 7-3 2 2 5 3 8 3v-4c-2 0-4-1-5-2 1-2 2-4 2-6h-4c0 1 0 2-1 4-1-1-2-3-2-6 0-4 2-7 5-7v-4c-5 0-9 4-9 11 0 2 0 4 1 5-1 1-2 1-3 1-3 0-5-2-5-6s2-6 5-6z"/>
    <circle cx="47" cy="14" r="3" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="2" d="M40 10c4-3 9-1 9 3"/>
  </symbol>
  <symbol id="diya" viewBox="0 0 64 64">
    <path fill="#ffd54f" d="M32 8c-2 6-6 8-6 13a6 6 0 0012 0c0-5-4-7-6-13z"/>
    <path fill="#ff8f00" d="M32 14c-1 4-3 5-3 8a3 3 0 006 0c0-3-2-4-3-8z"/>
    <path fill="#fff" d="M50 40c0 6-8 11-18 11S14 46 14 40c0-2 2-3 4-3h28c2 0 4 1 4 3z" opacity=".95"/>
    <path fill="#e0e0e0" d="M50 40c0 6-8 11-18 11S14 46 14 40h36z"/>
    <ellipse cx="32" cy="40" rx="18" ry="4" fill="#ffe0b2"/>
  </symbol>
  <symbol id="lotus" viewBox="0 0 64 64">
    <path fill="#fff" d="M32 14c-3 6-3 14 0 22 3-8 3-16 0-22z"/>
    <path fill="#ffe0b2" d="M32 20c-6 4-9 11-9 18 5-4 8-11 9-18zm0 0c6 4 9 11 9 18-5-4-8-11-9-18z"/>
    <path fill="#fff" d="M20 26c-6 2-11 8-13 15 7-1 12-6 15-12zm24 0c6 2 11 8 13 15-7-1-12-6-15-12z" opacity=".9"/>
    <path fill="#ffcc80" d="M12 36c8 0 16 3 20 8 4-5 12-8 20-8-4 6-12 10-20 10s-16-4-20-10z"/>
  </symbol>
  <symbol id="kalash" viewBox="0 0 64 64">
    <path fill="#4caf50" d="M32 6c-3 4-8 5-8 5s5 1 8 6c3-5 8-6 8-6s-5-1-8-5z"/>
    <circle cx="32" cy="16" r="5" fill="#8d6e63"/>
    <path fill="#ffd54f" d="M22 20h20l-2 6H24z"/>
    <path fill="#ffca28" d="M22 26c-4 3-6 8-6 14 0 8 7 14 16 14s16-6 16-14c0-6-2-11-6-14H22z"/>
    <path fill="none" stroke="#e65100" stroke-width="2" d="M18 36h28M20 44h24"/>
  </symbol>
  <symbol id="beads" viewBox="0 0 64 64">
    <g fill="#ce93d8"><circle cx="32" cy="12" r="5"/><circle cx="46" cy="16" r="5"/><circle cx="54" cy="28" r="5"/><circle cx="54" cy="42" r="5"/><circle cx="46" cy="52" r="5"/><circle cx="32" cy="56" r="5"/><circle cx="18" cy="52" r="5"/><circle cx="10" cy="42" r="5"/><circle cx="10" cy="28" r="5"/><circle cx="18" cy="16" r="5"/></g>
    <circle cx="32" cy="34" r="7" fill="#ffd54f"/>
  </symbol>
  <symbol id="temple" viewBox="0 0 120 90">
    <g fill="#5a0a0c" opacity=".9"><path d="M60 4l8 14H52z"/><rect x="56" y="16" width="8" height="6"/><path d="M40 22h40l-4 10H44z"/><path d="M36 32h48l-3 9H39z"/><rect x="34" y="41" width="52" height="30"/><rect x="20" y="52" width="16" height="19"/><rect x="84" y="52" width="16" height="19"/><path d="M28 44l-8 8h16z"/><path d="M92 44l-8 8h16z"/></g>
    <rect x="54" y="52" width="12" height="19" fill="#ffd54f"/><rect x="10" y="71" width="100" height="6" fill="#7b1113"/>
  </symbol>
  <symbol id="mandala" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke="#c9a227" stroke-width="1.5"/><circle cx="32" cy="32" r="24" fill="#7b1113"/><use href="#om" x="12" y="12" width="40" height="40" style="color:#f4d160"/></symbol>
  <symbol id="scroll" viewBox="0 0 64 64"><rect x="14" y="12" width="36" height="40" rx="3" fill="#fff8e1"/><path fill="none" stroke="#e65100" stroke-width="2" d="M20 22h24M20 30h24M20 38h16"/><circle cx="32" cy="8" r="4" fill="#ffd54f"/></symbol>
  <symbol id="wa" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C9 3 3 9 3 16c0 2 1 5 2 7l-2 6 6-2c2 1 4 2 7 2 7 0 13-6 13-13S23 3 16 3zm0 24c-2 0-4-1-6-2l-1-1-4 1 1-3-1-1c-1-2-2-4-2-6 0-6 5-11 12-11s11 5 11 11-5 11-10 11zm6-8c-1 0-2-1-3-1-1 0-1 0-1 1l-1 1s-1 0-2-1c-1 0-2-2-3-3 0-1 0-1 1-2v-1s0-1-1-2c0-1-1-1-1-1h-1s-1 0-1 1c-1 1-1 2-1 3 0 2 1 4 3 6 3 3 6 3 8 3 1 0 2-1 2-2v-1s0-1-1-1z"/></symbol>
</defs></svg>`;

/* ---------- Header ---------- */
function buildHeader(page){
  var links = [
    ['index.html','Home','home'],
    ['pujas.html','Pujas','pujas'],
    ['chadawa.html','Chadawa','chadawa'],
    ['store.html','Store','store'],
    ['blogs.html','Blogs','blogs'],
    ['temples.html','Temples','temples']
  ];
  var nav = links.map(function(l){
    var active = (l[2]===page)?' class="active"':'';
    return '<a href="'+l[0]+'"'+active+'>'+l[1]+'</a>';
  }).join('');
  return `
  <div class="topbar"><div class="container">
    <a href="#" class="app-link">📲 Download Our Mobile App — GET</a>
    <div class="lang"><span>English</span><span class="deva">हिन्दी</span></div>
  </div></div>
  <header class="site"><div class="container header-inner">
    <a href="index.html" class="logo"><svg class="mark" viewBox="0 0 64 64"><use href="#mandala"/></svg><span class="txt"><b>Seva Satkar</b><small>Divine Services</small></span></a>
    <nav class="main">`+nav+`</nav>
    <div class="header-actions"><a href="login.html" class="login-btn">Login</a><button class="hamburger" aria-label="Menu">☰</button></div>
  </div></header>`;
}

/* ---------- Footer ---------- */
function buildFooter(){
  return `
  <footer class="site"><div class="container">
    <div class="foot-grid">
      <div class="foot-col foot-about">
        <div class="logo-w"><svg class="mark" viewBox="0 0 64 64"><use href="#mandala"/></svg><b>Seva Satkar</b></div>
        <p>Seva Satkar is a trusted spiritual platform connecting devotees with authentic pujas, sacred offerings, astrology guidance, and spiritual products across India.</p>
        <div class="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="YouTube">▶</a><a href="#" aria-label="Instagram">◉</a></div>
      </div>
      <div class="foot-col"><h4>Useful Links</h4><ul><li><a href="pujas.html">Pujas</a></li><li><a href="chadawa.html">Chadawa</a></li><li><a href="temples.html">Temples</a></li></ul></div>
      <div class="foot-col"><h4>Quick Links</h4><ul><li><a href="blogs.html">Blogs</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li><li><a href="#">Privacy Policy</a></li><li><a href="#">Terms &amp; Conditions</a></li></ul></div>
      <div class="foot-col"><h4>About Company</h4><div class="company-info"><strong>QUANTUM HORIZON PRIVATE LIMITED</strong><br>Registered Office: 09, Swati Vihar, Kothi Ujjain, Ujjain, MP - 456010<br><br>Email: support@sevasatkar.com<br>Phone: +91 9403 893633</div></div>
    </div>
    <div class="foot-bottom"><span>© 2026 Seva Satkar. All rights reserved.</span><span class="links"><a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a><a href="#">Refund Policy</a></span></div>
  </div></footer>
  <a href="#" class="wa-float" aria-label="WhatsApp"><svg viewBox="0 0 32 32"><use href="#wa"/></svg></a>
  <nav class="mobile-nav"><a href="pujas.html"><span class="ic">🪔</span>Puja</a><a href="chadawa.html"><span class="ic">🌸</span>Chadawa</a><a href="#"><span class="ic">💬</span>Support</a><a href="store.html"><span class="ic">🛍️</span>Store</a><a href="login.html"><span class="ic">👤</span>Login</a></nav>`;
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded',function(){
  var page = document.body.getAttribute('data-page') || '';
  document.body.insertAdjacentHTML('afterbegin', SVG_DEFS + buildHeader(page));
  document.body.insertAdjacentHTML('beforeend', buildFooter());

  /* Mobile menu toggle */
  var burger = document.querySelector('.hamburger');
  if(burger){
    burger.addEventListener('click',function(){
      var nav=document.querySelector('nav.main');
      var open=nav.style.display==='flex';
      nav.style.display=open?'none':'flex';
      if(!open){nav.style.cssText='display:flex;position:absolute;top:118px;right:18px;flex-direction:column;background:#fff;padding:18px 26px;border-radius:14px;box-shadow:0 8px 24px rgba(123,17,19,.18);border:1px solid #c9a227;gap:14px;z-index:120;';}
    });
  }

  /* Package selector (detail page) */
  document.querySelectorAll('.pkg').forEach(function(p){
    p.addEventListener('click',function(){
      document.querySelectorAll('.pkg').forEach(function(x){x.classList.remove('sel');});
      p.classList.add('sel');
    });
  });

  /* Filter chips (listing pages) — visual only demo */
  document.querySelectorAll('.chips').forEach(function(group){
    group.querySelectorAll('.chip').forEach(function(c){
      c.addEventListener('click',function(){
        group.querySelectorAll('.chip').forEach(function(x){x.classList.remove('active');});
        c.classList.add('active');
      });
    });
  });

  /* Simple form demo handler */
  document.querySelectorAll('form[data-demo]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var note=f.querySelector('.form-note');
      if(note){note.textContent='✓ Thank you! This is a demo form — connect it to your backend to go live.';note.style.display='block';}
      f.reset();
    });
  });
});
