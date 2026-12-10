/* Keep the original dark-first identity, without blocking the page on storage failures. */
(function(){try{const theme=localStorage.getItem('andrade-theme');if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme;}catch(_){} document.documentElement.classList.add('js');window.setTimeout(function(){document.getElementById('loader')?.classList.add('done');},2600);})();
