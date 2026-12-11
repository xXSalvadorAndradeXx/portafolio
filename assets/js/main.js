'use strict';
(() => {
  const root=document.documentElement, $=(id)=>document.getElementById(id);
  const read=(k,f)=>{try{return localStorage.getItem(k)||f;}catch{return f;}};
  const write=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
  // The 2027 edition keeps its starting year until the calendar reaches it.
  const syncCopyright=()=>{const year=$('copyright-year');if(year)year.textContent=String(Math.max(2027,new Date().getFullYear()));};
  syncCopyright();
  window.addEventListener('focus',syncCopyright);
  document.addEventListener('visibilitychange',syncCopyright);
  window.setInterval(syncCopyright,60000);
  const openLegal=(hash)=>{if(!/^#legal-(terms|privacy|rights)$/.test(hash))return;const el=$(hash.slice(1));if(el)el.open=true;};
  document.querySelectorAll('[data-legal-link]').forEach(link=>link.addEventListener('click',()=>openLegal(link.hash)));
  window.addEventListener('hashchange',()=>openLegal(window.location.hash));
  openLegal(window.location.hash);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loader=$('loader');
  const finish=()=>loader?.classList.add('done');
  window.setTimeout(finish,reduced?0:1200);
  const textNodes=[...document.querySelectorAll('[data-en]')].map(el=>({el,es:el.textContent,en:el.dataset.en}));
  let lang=read('andrade-lang','es')==='en'?'en':'es';
  const updateLabels=()=>{
    const english=lang==='en', light=root.dataset.theme==='light';
    $('lang').textContent=english?'ES':'EN';
    $('lang').setAttribute('aria-label',english?'Cambiar a español':'Switch to English');
    $('lang').title=english?'Español':'English';
    const themeLabel=english?(light?'Enable dark theme':'Enable light theme'):(light?'Activar modo oscuro':'Activar modo claro');
    $('theme').setAttribute('aria-label',themeLabel);$('theme').title=themeLabel;
    $('theme').setAttribute('aria-pressed',String(light));
    const open=$('menu').getAttribute('aria-expanded')==='true';
    $('menu').setAttribute('aria-label',english?(open?'Close menu':'Open menu'):(open?'Cerrar menú':'Abrir menú'));
    $('nav').setAttribute('aria-label',english?'Main navigation':'Navegación principal');
    document.querySelector('.footer-legal')?.setAttribute('aria-label',english?'Legal information':'Información legal');
    document.querySelector('.skip').textContent=english?'Skip to content':'Saltar al contenido';
    document.querySelectorAll('[data-filter-group]').forEach(el=>el.setAttribute('aria-label',english?'Filters':'Filtros'));
    document.querySelector('.portrait-frame img').alt=english?'Portrait of Salvador Andrade':'Retrato de Salvador Andrade';
    document.querySelector('meta[name=theme-color]').content=light?'#FAFAFA':'#09090B';
  };
  const setLanguage=(next)=>{lang=next;root.lang=lang;for(const entry of textNodes)entry.el.textContent=entry[lang];write('andrade-lang',lang);updateLabels();document.dispatchEvent(new CustomEvent('portfolio:language'));};
  setLanguage(lang);
  $('lang').addEventListener('click',()=>setLanguage(lang==='es'?'en':'es'));
  $('theme').addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';write('andrade-theme',root.dataset.theme);updateLabels();});
  const nav=$('nav'), menu=$('menu');
  function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));updateLabels();}
  menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus();}});
  document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))setMenu(false);});
  const mq=window.matchMedia('(min-width: 1001px)');mq.addEventListener?.('change',e=>{if(e.matches)setMenu(false);});
  const reveals=[...document.querySelectorAll('.reveal:not(.carousel-track > article)')];
  let observer;
  if(!reduced&&'IntersectionObserver' in window){
    observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.remove('pending');e.target.classList.add('visible');observer.unobserve(e.target);}}},{threshold:.08});
    reveals.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight+50){el.classList.add('pending');observer.observe(el);}else el.classList.add('visible');});
  }else reveals.forEach(el=>el.classList.add('visible'));
  document.querySelectorAll('[data-filter-group]').forEach(group=>{
    const target=document.querySelector(`[data-filter-target="${group.dataset.filterGroup}"]`);
    const buttons=[...group.querySelectorAll('button')];
    buttons.forEach(button=>button.addEventListener('click',()=>{
      const value=button.dataset.filter;
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      [...target.children].forEach(card=>{const show=value==='all'||card.dataset.category===value;card.hidden=!show;if(show){observer?.unobserve(card);card.classList.remove('pending');card.classList.add('visible');}});
      target.dispatchEvent(new CustomEvent('portfolio:filter'));
    }));
  });
  const sections=[...document.querySelectorAll('main section[id]')];
  const links=[...nav.querySelectorAll('a')];
  let ticking=false;
  const syncScroll=()=>{
    ticking=false;
    const limit=Math.max(1,root.scrollHeight-window.innerHeight);
    $('progress').style.transform=`scaleX(${Math.max(0,Math.min(1,window.scrollY/limit))})`;
    let active='hero';for(const section of sections){if(section.getBoundingClientRect().top<=150)active=section.id;}
    if(window.scrollY>0&&window.scrollY+window.innerHeight>=root.scrollHeight-5)active='contact';
    links.forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
  };
  const schedule=()=>{if(!ticking){ticking=true;requestAnimationFrame(syncScroll);}};
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);syncScroll();
})();
