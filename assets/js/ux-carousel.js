'use strict';
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pad = n => String(n).padStart(2, '0');
  document.querySelectorAll('[data-carousel]').forEach(region => {
    const track = region.querySelector('.carousel-track'), top = region.querySelector('.carousel-top'), bottom = region.querySelector('.carousel-bottom');
    const previous = region.querySelector('[data-prev]'), next = region.querySelector('[data-next]');
    const counter = region.querySelector('.carousel-count'), progress = region.querySelector('.carousel-progress span'), dots = region.querySelector('.carousel-dots');
    const all = [...track.children];
    let cards = [], stops = [], buttons = [], scheduled = false, requested = null;
    const en = () => document.documentElement.lang === 'en';
    const bounds = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const left = card => card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    const current = () => stops.reduce((best, stop, i) => Math.abs(stop-track.scrollLeft) < Math.abs(stops[best]-track.scrollLeft) ? i : best, 0);
    function go(i, instant = false) {
      if (!stops.length) return;
      const index = Math.max(0, Math.min(stops.length - 1, i));
      requested = index;
      track.scrollTo({left: stops[index], behavior: instant || motion.matches ? 'instant' : 'smooth'});
      schedule();
    }
    function update() {
      scheduled = false;
      const i = current();
      if (requested !== null && Math.abs(track.scrollLeft - stops[requested]) < 2) requested = null;
      previous.disabled = track.scrollLeft < 2;
      next.disabled = bounds() - track.scrollLeft < 2;
      const shown = cards.map((card, idx) => ({idx, start:left(card), end:left(card)+card.getBoundingClientRect().width})).filter(card => card.start >= track.scrollLeft - 3 && card.end <= track.scrollLeft+track.clientWidth+3);
      const first = shown.length ? shown[0].idx+1 : Math.min(cards.length, i+1);
      const last = shown.length ? shown[shown.length-1].idx+1 : first;
      const value = `${first === last ? pad(first) : `${pad(first)}–${pad(last)}`} / ${pad(cards.length)}`;
      if(value !== counter.textContent) counter.textContent=value;
      counter.setAttribute('aria-label', en() ? `Items ${first} to ${last} of ${cards.length}` : `Elementos ${first} a ${last} de ${cards.length}`);
      progress.style.transform = `scaleX(${bounds() > 1 ? Math.max(0.08, (track.scrollLeft+track.clientWidth)/track.scrollWidth) : 1})`;
      buttons.forEach((button, idx) => button.setAttribute('aria-current', String(i===idx)));
    }
    function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
    function labels() {
      region.setAttribute('aria-label', en() ? region.dataset.labelEn : region.dataset.labelEs);
      track.setAttribute('aria-label', en() ? 'Scrollable cards' : 'Tarjetas desplazables');
      previous.setAttribute('aria-label', en() ? 'Previous' : 'Anterior');
      next.setAttribute('aria-label', en() ? 'Next' : 'Siguiente');
      dots.setAttribute('aria-label', en() ? 'Carousel positions' : 'Posiciones del carrusel');
      buttons.forEach((button,i)=>button.setAttribute('aria-label', en() ? `Go to position ${i+1}` : `Ir a la posición ${i+1}`));
      schedule();
    }
    function measure(reset = false) {
      cards = all.filter(card => !card.hidden); requested = null;
      region.dataset.count = String(cards.length);
      const max = bounds();
      const values = cards.map(card => Math.min(max, Math.max(0,left(card))));
      stops = [...values, max].filter((value, idx, list) => idx === 0 || value - list[idx-1] > 2);
      if (!stops.length) stops = [0];
      if (buttons.length !== stops.length) {
        dots.replaceChildren();
        buttons = stops.map((_, i) => {
          const button = document.createElement('button');
          button.type = 'button'; button.className = 'carousel-dot';
          button.setAttribute('aria-controls', track.id);
          button.addEventListener('click', () => go(i));
          dots.append(button); return button;
        });
      }
      const single = stops.length <= 1;
      top.classList.toggle('is-static', single); bottom.classList.toggle('is-static', single);
      track.tabIndex = single ? -1 : 0;
      if(reset) go(0,true);
      labels();
    }
    region.classList.add('is-ready'); top.hidden = false; bottom.hidden = false;
    previous.addEventListener('click',()=>go((requested ?? current())-1));
    next.addEventListener('click',()=>go((requested ?? current())+1));
    track.addEventListener('scroll',schedule,{passive:true});
    track.addEventListener('pointerdown',()=>{requested=null;},{passive:true});
    track.addEventListener('wheel',()=>{requested=null;},{passive:true});
    track.addEventListener('keydown', e => {
      if(e.target!==track) return;
      const position = requested ?? current();
      const keys = {ArrowLeft:position-1,ArrowRight:position+1,Home:0,End:stops.length-1};
      if(Object.hasOwn(keys,e.key)){e.preventDefault();go(keys[e.key]);}
    });
    track.addEventListener('portfolio:filter',()=>measure(true));
    document.addEventListener('portfolio:language',()=>requestAnimationFrame(()=>measure()));
    if('ResizeObserver' in window){new ResizeObserver(()=>measure()).observe(track);}else window.addEventListener('resize',()=>measure());
    document.fonts?.ready.then(()=>measure());
    measure(true);
  });
})();
