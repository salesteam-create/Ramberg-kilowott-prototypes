/* Ramberg prototype, shared behaviour. Kilowott 2026. */
(function(){
  const IMG = 'assets/img/';
  window.RIMG = IMG;

  /* ---------- Icon sprite ---------- */
  const sprite = `
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-right" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
<symbol id="i-truck" viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="6" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="17.5" r="2" fill="#fff" stroke="currentColor" stroke-width="2"/></symbol>
<symbol id="i-box" viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5M12 12v9" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-swap" viewBox="0 0 24 24"><path d="M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-handshake" viewBox="0 0 24 24"><path d="m3 11 4-4 5 2 5-2 4 4-7 7-2-2-2 2-7-7Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m12 9-3 3 2 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2.5l2.2 11h10.6L20.5 8H7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="19.5" r="1.5" fill="currentColor"/><circle cx="17" cy="19.5" r="1.5" fill="currentColor"/></symbol>
<symbol id="i-factory" viewBox="0 0 24 24"><path d="M3 20V10l6 3V10l6 3V6h6v14H3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-rail" viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 10h12M9 20l-2 2m8-2 2 2M9 13h.01M15 13h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-leaf" viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15M5 19l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-plug" viewBox="0 0 24 24"><path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-doc" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6V3Zm8 0v4h4M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3 2 20h20L12 3Zm0 6v5m0 3h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2Zm4 4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1-4.5 4.5-6 8-6s7 1.5 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4m8-4v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 21c-4 0-7-2.8-7-6.7C5 9.5 10 7 10 3c3 2 7 5.5 7 11.3 0 3.9-2 6.7-5 6.7Zm0 0c-1.7 0-3-1.3-3-3 0-2 2-3 2-5 1.5 1 4 2.6 4 5 0 1.7-1.3 3-3 3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
<symbol id="i-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
<symbol id="i-invoice" viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 6h6m-6 4h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4V5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
</svg>`;
  document.body.insertAdjacentHTML('afterbegin', sprite);

  /* ---------- Header + footer ---------- */
  const page = document.body.dataset.page || '';
  const navItems = [
    ['leveringstid.html','Leveringstid','Delivery times','lead'],
    ['driftsmeldinger.html','Driftsmeldinger','Service notices','notices'],
    ['partner.html','Kjør for oss','Drive for us','partner'],
    ['kontakt.html','Kontakt','Contact','contact'],
  ];
  const svcList = [
    ['vareeiere.html#stykkgods','svc-partload','Stykk- og partigods','Part-load freight','Faste ruter, opptil 2 000 kg via terminal','Fixed routes, up to 2,000 kg via terminal','t'],
    ['vareeiere.html#crossdock','svc-crossdock','Cross-docking','Cross-docking','Mange leverandører, én levering','Many suppliers, one delivery','t'],
    ['nettbutikk.html','svc-warehouse','Lager og 3PL','Warehouse and 3PL','AutoStore og lagerstyring','AutoStore and warehouse management','l'],
    ['nettbutikk.html#fit','svc-ecom','Lager for nettbutikker','E-commerce fulfilment','Plukk, pakk og levering samme kveld','Pick, pack, same-evening delivery','l'],
    ['vareeiere.html#container','svc-container','Container','Containers','Dør til dør med bil, bane og båt','Door to door by road, rail and sea','t'],
  ];
  const forList = [
    ['vareeiere.html','i-factory','Vareeiere','Shippers','Produsenter og grossister','Manufacturers and wholesalers','shippers'],
    ['speditorer.html','i-handshake','Speditører','Forwarders','Nøytral partner med egne terminaler','Neutral partner with own terminals','forwarders'],
    ['nettbutikk.html','i-cart','Nettbutikk og 3PL','E-commerce and 3PL','Lager, plukk og hjemlevering','Warehouse, picking and home delivery','ecom'],
  ];
  const svcItem = x=>`<a class="mg-svc" href="${x[0]}"><span class="mg-th"><img src="${IMG}${x[1]}.webp" alt="" loading="lazy"></span><span><b data-en="${x[3]}">${x[2]}</b><small data-en="${x[5]}">${x[4]}</small></span></a>`;
  const inSvc = ['shippers','forwarders','ecom','services'].includes(page);
  const mega = `
      <div class="nav-dd">
        <button type="button" class="nav-trig" aria-expanded="false" aria-controls="mega" ${inSvc?'aria-current="page"':''}><span data-en="Services">Tjenester</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <div class="mega" id="mega">
          <div class="mega-in">
            <div class="mega-col mega-svc">
              <div class="mega-group">
                <span class="mega-h" data-en="Transport solutions">Transportløsninger</span>
                ${svcList.filter(x=>x[6]==='t').map(svcItem).join('')}
              </div>
              <div class="mega-group">
                <span class="mega-h" data-en="Warehouse solutions">Lagerløsninger</span>
                ${svcList.filter(x=>x[6]==='l').map(svcItem).join('')}
                <a class="mg-all-link" href="tjenester.html" ${page==='services'?'aria-current="page"':''}><svg><use href="#i-grid"/></svg><span data-en="All services">Alle tjenester</span></a>
              </div>
            </div>
            <div class="mega-col mega-for">
              <span class="mega-h" data-en="Solutions for">Løsninger for</span>
              ${forList.map(x=>`<a class="mg-for" href="${x[0]}" ${page===x[6]?'aria-current="page"':''}><span class="mg-ic"><svg><use href="#${x[1]}"/></svg></span><span><b data-en="${x[3]}">${x[2]}</b><small data-en="${x[5]}">${x[4]}</small></span></a>`).join('')}
              <div class="mg-links">
                <a href="sporing.html"><svg><use href="#i-search"/></svg><span data-en="Track a shipment">Spor sending</span></a>
                <a href="https://portal.ramberg.no/"><svg><use href="#i-user"/></svg><span data-en="Customer portal">Kundeportal</span></a>
              </div>
            </div>
            <a class="mega-feat" href="leveringstid.html">
              <img src="${IMG}ramberg-scania-road.webp" alt="" loading="lazy">
              <span class="mf-c"><span class="mf-k" data-en="Delivery times">Leveringstid</span><b data-en="How long does your route take?">Hvor lang tid tar din rute?</b><span class="mf-go"><span data-en="Check now">Sjekk nå</span><span class="dot"><svg><use href="#i-arrow"/></svg></span></span></span>
            </a>
          </div>
        </div>
      </div>`;
  const header = `
<a class="skip" href="#main" data-en="Skip to content">Hopp til innhold</a>
<header class="header" id="top">
  <div class="wrap-wide">
    <a class="brand" href="index.html" aria-label="Ramberg, forsiden"><video class="brand-vid" muted playsinline autoplay preload="auto" poster="assets/img/logo-anim-poster.webp" aria-hidden="true"><source src="assets/video/logo-anim.mp4" type="video/mp4"></video></a>
    <nav class="nav" id="nav" aria-label="Hovedmeny">
      ${mega}
      ${navItems.map(n=>`<a href="${n[0]}" data-en="${n[2]}" ${page===n[3]?'aria-current="page"':''}>${n[1]}</a>`).join('')}
      <div class="nav-extra">
        <form class="nav-track" action="sporing.html" method="get" role="search">
          <label class="sr-only" for="mb-track" data-en="Track a shipment">Spor sending</label>
          <svg aria-hidden="true"><use href="#i-search"/></svg>
          <input id="mb-track" name="n" inputmode="numeric" autocomplete="off" placeholder="Sendingsnummer" data-en-ph="Tracking number">
          <button type="submit" data-en="Track">Spor</button>
        </form>
        <a class="btn" href="bli-kunde.html"><span data-en="Become a customer">Bli kunde</span><span class="dot"><svg><use href="#i-arrow"/></svg></span></a>
      </div>
    </nav>
    <div class="head-actions">
      <form class="track-mini" action="sporing.html" method="get" role="search">
        <label class="sr-only" for="hd-track" data-en="Track a shipment">Spor sending</label>
        <input id="hd-track" name="n" inputmode="numeric" autocomplete="off" placeholder="Spor sending" data-en-ph="Track shipment">
        <button type="submit" aria-label="Spor"><svg><use href="#i-search"/></svg></button>
      </form>
      <a class="track-link" href="sporing.html" title="Sporing"><svg><use href="#i-search"/></svg><span data-en="Track">Sporing</span></a>
      <div class="lang" role="group" aria-label="Språk / Language">
        <button type="button" data-lang="no" aria-pressed="true">NO</button>
        <button type="button" data-lang="en" aria-pressed="false">EN</button>
      </div>
      <a class="btn" href="bli-kunde.html"><span data-en="Become a customer">Bli kunde</span><span class="dot"><svg><use href="#i-arrow"/></svg></span></a>
      <button class="menu-btn" aria-controls="nav" aria-expanded="false" aria-label="Meny"><span></span><span></span></button>
    </div>
  </div>
</header>`;
  document.body.insertAdjacentHTML('afterbegin', header);

  const footer = `
<footer class="footer">
  <div class="ft-hero">
    <video class="ft-bg" muted loop playsinline preload="none" poster="assets/img/road-truck-poster.webp" aria-hidden="true"><source src="assets/video/road-truck.mp4" type="video/mp4"></video>
    <div class="ft-hero-c">
      <span class="ft-trust" data-en="Winner of the Environmental Prize 2025">Vinner av Miljøprisen 2025</span>
      <h2 data-en="Get service notices for your region">Få driftsmeldinger for din region</h2>
      <form class="subscribe" onsubmit="event.preventDefault();this.innerHTML='<span class=&quot;ft-thanks&quot;>'+t('Takk! Du får neste melding.','Thank you! You will get the next notice.')+'</span>'">
        <label class="sr-only" for="f-mail">E-post</label>
        <input id="f-mail" type="email" required placeholder="Din e-postadresse" data-en-ph="Enter your email">
        <button class="btn" type="submit"><span data-en="Subscribe">Abonner</span><span class="dot"><svg><use href="#i-arrow"/></svg></span></button>
      </form>
    </div>
  </div>
  <div class="wrap">
    <div class="foot-top">
      <div class="ft-brand">
        <img class="ft-logo" src="assets/img/logo-reg.png" alt="Ramberg" width="150" height="40">
        <p data-en="97 years of freight across Norway, with own terminals and local partners from Tana to Arendal.">97 år med gods over hele Norge, med egne terminaler og lokale partnere fra Tana til Arendal.</p>
        <div class="ft-pills">
          <a href="https://www.linkedin.com/company/bh.ramberg-transport-as">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="https://portal.ramberg.no/" data-en="Customer portal <span aria-hidden=&quot;true&quot;>↗</span>">Kundeportal <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div><h4 data-en="Customers">Kunder</h4><ul>
        <li><a href="tjenester.html" data-en="All services">Alle tjenester</a></li>
        <li><a href="vareeiere.html" data-en="Shippers">Vareeiere</a></li>
        <li><a href="speditorer.html" data-en="Forwarders">Speditører</a></li>
        <li><a href="nettbutikk.html" data-en="E-commerce">Nettbutikk</a></li>
        <li><a href="bli-kunde.html" data-en="Become a customer">Bli kunde</a></li>
      </ul></div>
      <div><h4 data-en="Tools">Verktøy</h4><ul>
        <li><a href="sporing.html" data-en="Tracking">Sporing</a></li>
        <li><a href="leveringstid.html" data-en="Delivery times">Leveringstid</a></li>
        <li><a href="https://portal.ramberg.no/" data-en="Customer portal">Kundeportal</a></li>
        <li><a href="driftsmeldinger.html" data-en="Service notices">Driftsmeldinger</a></li>
      </ul></div>
      <div><h4 data-en="Company">Selskapet</h4><ul>
        <li><a href="partner.html" data-en="Drive for us">Kjør for oss</a></li>
        <li><a href="partner.html#jobb" data-en="Jobs">Jobb</a></li>
        <li><a href="index.html#baerekraft" data-en="Sustainability">Bærekraft</a></li>
        <li><a href="index.html#aktuelt" data-en="News">Aktuelt</a></li>
      </ul></div>
      <div><h4><a href="kontakt.html" data-en="Get in touch">Kontakt</a></h4><ul class="ft-contact">
        <li>Orhusveien 1, Sande</li>
        <li><a href="tel:+4732267400">32 26 74 00</a></li>
        <li><a href="mailto:kundeservice@ramberg.no">kundeservice@ramberg.no</a></li>
        <li><a href="kontakt.html" data-en="All terminals">Alle terminaler</a></li>
      </ul></div>
    </div>
    <div class="foot-bottom">
      <span data-en="B.H. Ramberg AS · Org. no. 987 655 364 · All assignments under <b>NSAB 2015</b> and the Road Freight Contracts Act">B.H. Ramberg AS · Org.nr. 987 655 364 · Alle oppdrag etter <b>NSAB 2015</b> og lov om vegfraktavtaler</span>
      <span class="ft-legal"><a href="#" data-en="Privacy and cookies">Personvern og cookies</a><a href="https://www.ramberg.no/wp-content/uploads/2026/08/2025-Arsrapport-Apenhetsloven-Ramberg.pdf" data-en="Transparency Act (PDF)">Åpenhetsloven (PDF)</a></span>
      <span data-en="Prototype by <b>KILOWOTT</b>">Prototype av <b>KILOWOTT</b></span>
    </div>
  </div>
</footer>`;
  document.body.insertAdjacentHTML('beforeend', footer);
  { const fv=document.querySelector('.ft-bg');
    if(fv && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
      new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ fv.play().catch(()=>{}); } else fv.pause(); }),{rootMargin:'200px 0px'}).observe(fv);
    } }

  /* Image fallback: mark the frame so a missing photo reads as intentional */
  const markImg = img => { const box = img.closest('.hero-card,.photo,.img,.im,.thumb,.proof-photo,.cta-band,.ctabox,.proc-photo') || img.parentElement; box.classList.add('noimg'); };
  document.querySelectorAll('main img').forEach(img=>{ if(img.complete && img.naturalWidth===0 && img.src) markImg(img); img.addEventListener('error',()=>markImg(img)); img.addEventListener('load',()=>{ const b=img.closest('.noimg'); if(b) b.classList.remove('noimg'); }); });

  /* sticky header shadow */
  const hdr = document.querySelector('.header');
  const onScroll = () => hdr.classList.toggle('is-stuck', scrollY > 12);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  const setHdr = () => document.documentElement.style.setProperty('--hdr-h', hdr.offsetHeight + 'px');
  setHdr(); addEventListener('resize', setHdr);

  /* mobile menu */
  const mb = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });

  /* animated logo: plays once, replays on hover */
  { const lv=document.querySelector('.brand-vid');
    if(lv){ if(matchMedia('(prefers-reduced-motion: reduce)').matches){ lv.removeAttribute('autoplay'); lv.pause(); }
      else { lv.play().catch(()=>{});
        /* home page: loop, holding the finished logo for a moment between runs */
        if(page==='home') lv.addEventListener('ended',()=>setTimeout(()=>{ if(document.hidden) return; lv.currentTime=0; lv.play().catch(()=>{}); },2500));
        document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&page==='home'&&lv.ended){ lv.currentTime=0; lv.play().catch(()=>{}); } });
        lv.closest('.brand').addEventListener('mouseenter',()=>{ if(lv.ended||lv.currentTime>lv.duration-.05){ lv.currentTime=0; lv.play().catch(()=>{}); } }); } } }

  /* services mega menu */
  { const dd=document.querySelector('.nav-dd'), trig=dd.querySelector('.nav-trig');
    const scrim=document.createElement('div'); scrim.className='mega-scrim'; document.body.appendChild(scrim);
    const desk=()=>matchMedia('(min-width:1081px)').matches; let tm;
    const set=o=>{ clearTimeout(tm); dd.classList.toggle('open',o); trig.setAttribute('aria-expanded',o); hdr.classList.toggle('mega-on',o&&desk()); scrim.classList.toggle('on',o&&desk()); };
    trig.addEventListener('click',()=>set(!dd.classList.contains('open')));
    dd.addEventListener('mouseenter',()=>{ if(desk()){ clearTimeout(tm); tm=setTimeout(()=>set(true),90);} });
    dd.addEventListener('mouseleave',()=>{ if(desk()){ clearTimeout(tm); tm=setTimeout(()=>set(false),220);} });
    scrim.addEventListener('click',()=>set(false));
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&dd.classList.contains('open')){ set(false); trig.focus(); } });
    document.addEventListener('click',e=>{ if(!dd.contains(e.target)&&dd.classList.contains('open')) set(false); });
  }

  /* ---------- Language toggle ---------- */
  function store(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v);}catch(e){ return null; } }
  function setLang(l){
    document.documentElement.lang = l === 'en' ? 'en' : 'nb';
    document.querySelectorAll('[data-en]').forEach(el=>{
      if(!el.dataset.no) el.dataset.no = el.innerHTML;
      el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.no;
    });
    document.querySelectorAll('[data-en-ph]').forEach(el=>{
      if(!el.dataset.noPh) el.dataset.noPh = el.placeholder;
      el.placeholder = l === 'en' ? el.dataset.enPh : el.dataset.noPh;
    });
    document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.lang === l));
    window.LANG = l; store('rb-lang', l);
    document.dispatchEvent(new CustomEvent('langchange', {detail:l}));
  }
  window.t = (no, en) => (window.LANG === 'en' ? en : no);
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
  window.LANG = 'no';
  const saved = store('rb-lang') || (new URLSearchParams(location.search).get('lang'));
  if (saved === 'en') setLang('en');

  /* ---------- Reveal on scroll (section groups only) ---------- */
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = !rm && 'IntersectionObserver' in window ? new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.12}) : null;
  document.querySelectorAll('.reveal,.stagger').forEach(el=> io ? io.observe(el) : el.classList.add('in'));

  /* ---------- Count-up for proof figures ---------- */
  const fmt = n => n.toLocaleString('nb-NO');
  const cio = !rm && 'IntersectionObserver' in window ? new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(!e.isIntersecting) return; cio.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, t0 = performance.now(), d = 1400;
      const tick = now => { const p = Math.min(1,(now-t0)/d), v = Math.round(end*(1-Math.pow(1-p,3))); el.textContent = fmt(v); if(p<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  },{threshold:.6}) : null;
  document.querySelectorAll('[data-count]').forEach(el=>{ if(cio){ el.textContent='0'; cio.observe(el);} else el.textContent = fmt(+el.dataset.count); });

  /* ---------- CTA: full-bleed photo shrinks into the card on scroll ---------- */
  (function(){
    const sec=document.querySelector('.cta-sec'); if(!sec) return;
    const stick=sec.querySelector('.cta-stick'), box=sec.querySelector('.ctabox'), grid=box.querySelector('.grid2'), wrap=stick.querySelector('.wrap');
    const mq=matchMedia('(min-width:901px) and (min-height:600px)'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let on=false, P=0, T=0, raf=0, fw=0, fh=0;
    const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, cl=x=>Math.max(0,Math.min(1,x)), lerp=(a,b,t)=>a+(b-a)*t;
    function measure(){ const cs=getComputedStyle(wrap); fw=wrap.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      const pad=parseFloat(getComputedStyle(box).paddingLeft)||24; grid.style.width=(fw-2*pad)+'px'; fh=grid.offsetHeight+2*pad; }
    function set(){ const W=stick.clientWidth, H=stick.clientHeight, q=ease(cl(P/.7)), c=cl((P-.58)/.3);
      const w=lerp(W,fw,q), h=lerp(H,Math.min(fh,H),q);
      Object.assign(box.style,{width:w+'px',height:h+'px',left:(W-w)/2+'px',top:(H-h)/2+'px',borderRadius:lerp(0,22,q)+'px'});
      grid.style.opacity=c; grid.style.transform=`translate(-50%,calc(-50% + ${(1-c)*28}px))`; grid.style.pointerEvents=c>.5?'auto':'none'; }
    function target(){ const span=sec.offsetHeight-stick.offsetHeight, top=stick.offsetTop-sec.offsetTop;
      T=cl(-(sec.getBoundingClientRect().top-stick.getBoundingClientRect().top+top)/Math.max(1,span)); T=cl(-sec.getBoundingClientRect().top/Math.max(1,span)); }
    function tick(){ P+=(T-P)*.14; if(Math.abs(T-P)<.0005) P=T; set(); raf=P!==T?requestAnimationFrame(tick):0; }
    function onScroll(){ if(!on) return; target(); if(!raf) raf=requestAnimationFrame(tick); }
    function mode(){ const want=mq.matches&&!reduce;
      if(want&&!on){ on=true; sec.classList.add('pinned'); box.classList.remove('reveal'); box.classList.add('in'); measure(); target(); P=T; set(); }
      else if(!want&&on){ on=false; sec.classList.remove('pinned'); ['width','height','left','top','borderRadius'].forEach(k=>box.style[k]=''); ['width','opacity','transform','pointerEvents'].forEach(k=>grid.style[k]=''); }
      else if(on){ measure(); target(); P=T; set(); } }
    addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',mode); mq.addEventListener('change',mode); mode();
  })();
})();

/* ================= Delivery-time checker (shared by home + leveringstid) =================
   DEMO DATA. Regions keyed by the first two postcode digits. Day counts are indicative
   for groupage from Eastern Norway hubs; rail lead times follow ramberg.no/containertransport.
   Real values should come from Ramberg's route plans via the portal API. */
window.RB_REGIONS = [
  {id:'ost',  no:'Oslo og Østlandet', en:'Oslo and Eastern Norway', from:0,  to:29, days:1, rail:false, stop:4},
  {id:'drm',  no:'Buskerud, Vestfold og Telemark', en:'Buskerud, Vestfold and Telemark', from:30, to:39, days:1, rail:false, stop:3},
  {id:'sor',  no:'Agder', en:'Agder', from:45, to:49, days:1, rail:true, stop:0, railNote:'Kristiansand'},
  {id:'rog',  no:'Rogaland', en:'Rogaland', from:40, to:44, days:1, rail:true, stop:1, railNote:'Stavanger'},
  {id:'vest', no:'Vestland', en:'Vestland', from:50, to:59, days:1, rail:true, stop:2, railNote:'Bergen'},
  {id:'more', no:'Møre og Romsdal', en:'Møre og Romsdal', from:60, to:69, days:2, rail:true, stop:5, railNote:'Åndalsnes'},
  {id:'trd',  no:'Trøndelag', en:'Trøndelag', from:70, to:79, days:1, rail:true, stop:6, railNote:'Trondheim'},
  {id:'nord', no:'Nordland', en:'Nordland', from:80, to:89, days:3, rail:true, stop:7, railNote:'Mo i Rana, Fauske, Bodø'},
  {id:'troms',no:'Troms', en:'Troms', from:90, to:94, days:3, rail:true, stop:8, railNote:'Narvik'},
  {id:'fin',  no:'Finnmark', en:'Finnmark', from:95, to:99, days:4, rail:false, stop:9},
];
window.RB_STOPS = [
  {n:'Arendal', term:false},{n:'Stavanger', term:true},{n:'Bergen', term:true},{n:'Sande', term:true},{n:'Langhus', term:true},
  {n:'Ålesund', term:false},{n:'Trondheim', term:true},{n:'Bodø', term:false},{n:'Tromsø', term:false},{n:'Tana', term:false}
];
window.rbRegion = pc => { const p = parseInt(String(pc).slice(0,2),10); return RB_REGIONS.find(r=>p>=r.from&&p<=r.to); };
window.rbEstimate = (a,b) => {
  const A = rbRegion(a), B = rbRegion(b); if(!A||!B) return null;
  const east = r => r.id==='ost'||r.id==='drm';
  let days;
  if (A.id===B.id) days = 1;
  else if (east(A)) days = B.days;
  else if (east(B)) days = A.days;
  else days = Math.max(A.days,B.days) + 1;
  const railLeg = east(A) ? B : east(B) ? A : null;
  return {A,B,days,rail: !!(railLeg && railLeg.rail), railNote: railLeg && railLeg.railNote};
};
/* CO2 ESTIMATE (demo). Rough road km per region from the Eastern Norway hubs, and
   GLEC-style factors: road truck ~75 g CO2e per tonne-km, Norwegian electric rail ~12 g.
   Per 400 kg pallet; on rail routes ~85 % of the distance goes by train, the rest by truck. */
window.RB_KM = {ost:40, drm:110, sor:330, rog:560, vest:470, more:520, trd:500, nord:1150, troms:1650, fin:1950};
window.rbCO2 = r => {
  const east = x => x.id==='ost'||x.id==='drm', K = RB_KM;
  const km = r.A.id===r.B.id ? 60 : (east(r.A)&&east(r.B)) ? 90 : east(r.A) ? K[r.B.id] : east(r.B) ? K[r.A.id] : K[r.A.id]+K[r.B.id];
  const t = .4, road = km*t*.075, rail = km*t*(.85*.012 + .15*.075);
  return {km, road:Math.round(road), rail: r.rail ? Math.round(rail) : null};
};
window.rbCO2Text = r => { const c = rbCO2(r);
  return c.rail!=null
    ? t(`CO₂ per pall: ca. ${c.road} kg med bil, ${c.rail} kg med bane.`,`CO₂ per pallet: about ${c.road} kg by road, ${c.rail} kg by rail.`)
    : t(`CO₂ per pall: ca. ${c.road} kg med bil.`,`CO₂ per pallet: about ${c.road} kg by road.`); };

/* Build the Norway line SVG into a container. Returns an api to highlight a route. */
window.rbLine = function(el){
  const W = 1000, H = 250, x0 = 40, x1 = 960, y = 120, n = RB_STOPS.length;
  const xs = RB_STOPS.map((s,i)=> x0 + (x1-x0)*i/(n-1));
  let html = `<svg class="line-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Rambergs nettverk fra sør til nord">
    <line class="track" x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/>
    <path class="rail" d="M${x0} ${y+34} H${x1}"/>
    <path class="hl" d="M${x0} ${y} H${x0}"/>`;
  RB_STOPS.forEach((s,i)=>{
    const up = i%2===0;
    html += `<g class="stop ${s.term?'term':''}" data-i="${i}">
      <line x1="${xs[i]}" y1="${y}" x2="${xs[i]}" y2="${up?y-34:y+34}" stroke="#4a494e" stroke-width="1"/>
      <circle cx="${xs[i]}" cy="${y}" r="${s.term?9:6}" fill="${s.term?'#A90533':'#1D1C1F'}" stroke="${s.term?'#A90533':'#8f8d93'}" stroke-width="2"/>
      <text x="${xs[i]}" y="${up?y-46:y+62}" text-anchor="middle">${s.n}</text>
    </g>`;
  });
  html += `<text x="${x0}" y="${H-6}" fill="#6b696e" font-size="16" font-family="Schibsted Grotesk,sans-serif">Sør</text><text x="${x1}" y="${H-6}" text-anchor="end" fill="#6b696e" font-size="16" font-family="Schibsted Grotesk,sans-serif">Nord</text></svg>`;
  el.innerHTML = html;
  const hl = el.querySelector('.hl'), rail = el.querySelector('.rail');
  return {
    show(iA,iB,isRail){
      const a = Math.min(iA,iB), b = Math.max(iA,iB);
      const d = `M${xs[a]} ${y} H${xs[b]}`; hl.setAttribute('d', d);
      const len = Math.max(1, xs[b]-xs[a]);
      hl.style.transition='none'; hl.style.strokeDasharray = len; hl.style.strokeDashoffset = len;
      hl.getBoundingClientRect(); hl.style.transition=''; hl.style.strokeDashoffset = 0;
      rail.setAttribute('d', `M${xs[a]} ${y+34} H${xs[b]}`); rail.classList.toggle('show', !!isRail && a!==b);
      el.querySelectorAll('.stop').forEach(g=>{ const i=+g.dataset.i; const on = i===a||i===b; g.classList.toggle('on',on); g.querySelector('circle').setAttribute('r', on?12:(RB_STOPS[i].term?9:6)); if(on) g.querySelector('circle').setAttribute('fill','#fff'); else g.querySelector('circle').setAttribute('fill', RB_STOPS[i].term?'#A90533':'#1D1C1F'); });
    }
  };
};

window.rbChecker = function(root){
  const f = root.querySelector('[name=from]'), to = root.querySelector('[name=to]'), out = root.querySelector('.result'), err = root.querySelector('.err');
  const lineEl = document.querySelector(root.dataset.line || '#line'); const line = lineEl ? rbLine(lineEl) : null;
  function render(){
    err.textContent = '';
    const a = f.value.trim(), b = to.value.trim();
    if(!/^\d{4}$/.test(a) || !/^\d{4}$/.test(b)){
      if(a||b) err.textContent = t('Skriv inn to gyldige postnumre med fire siffer.','Enter two valid four-digit postcodes.');
      out.classList.remove('has'); out.innerHTML = `<p class="empty">${t('Skriv inn fra- og til-postnummer for å se forventet fremføringstid.','Enter a from and to postcode to see the expected transit time.')}</p>`; return;
    }
    const r = rbEstimate(a,b);
    if(!r){ err.textContent = t('Vi fant ikke det postnummeret. Sjekk sifrene og prøv igjen.','We could not find that postcode. Check the digits and try again.'); return; }
    const L = window.LANG==='en'?'en':'no';
    const dayWord = r.days===1 ? t('virkedag','working day') : t('virkedager','working days');
    out.classList.add('has');
    out.innerHTML = `<div class="days">${r.days}<small>${dayWord}</small></div>
      <div class="route">${r.A[L]} <svg style="width:14px;height:14px;vertical-align:-2px"><use href="#i-right"/></svg> ${r.B[L]}</div>
      <div class="pills"><span class="pill"><svg><use href="#i-truck"/></svg>${t('Stykkgods på fast rute','Groupage on fixed route')}</span>
      ${r.rail?`<span class="pill rail"><svg><use href="#i-rail"/></svg>${t('Jernbane mulig via ','Rail possible via ')}${r.railNote}</span>`:''}
      <span class="pill">${t('Sporing på kollinivå','Parcel-level tracking')}</span></div>
      <p class="co2"><svg><use href="#i-leaf"/></svg>${rbCO2Text(r)} <small>${t('Estimat for 400 kg, beregnet med GLEC-faktorer.','Estimate for 400 kg, using GLEC factors.')}</small></p>`;
    if(line) line.show(r.A.stop, r.B.stop, r.rail);
  }
  [f,to].forEach(i=>{ i.addEventListener('input', ()=>{ i.value = i.value.replace(/\D/g,'').slice(0,4); if(f.value.length===4 && to.value.length===4) render(); }); });
  root.querySelector('form').addEventListener('submit', e=>{ e.preventDefault(); render(); });
  const sw = root.querySelector('.swap'); if(sw) sw.addEventListener('click', ()=>{ [f.value,to.value]=[to.value,f.value]; render(); });
  document.addEventListener('langchange', render);
  render();
};
