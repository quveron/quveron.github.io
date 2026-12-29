// Language, theme and page navigation
const $=s=>document.querySelector(s),R=document.documentElement,S=[...document.querySelectorAll('[data-p]')],n=$('nav');
function lang(l){R.lang=R.dataset.l=l;try{localStorage.l=l}catch(e){}}
let l=navigator.language.startsWith('id')?'id':'en';try{l=localStorage.l||l}catch(e){}lang(l);
$('#lg').onclick=()=>lang(R.dataset.l=='id'?'en':'id');
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',n.classList.toggle('open'));
function go(){const h=location.hash.slice(1);if(h=='start'&&!S[0].hidden){$('#start').scrollIntoView();return}const k=S.some(s=>s.dataset.p==h)?h:'home';S.forEach(s=>s.hidden=s.dataset.p!=k);n.querySelectorAll('a').forEach(a=>a.hash=='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));n.classList.remove('open');
$('#menu').setAttribute('aria-expanded',false);scrollTo(0,0)}
onhashchange=go;go();
const dm=matchMedia('(prefers-color-scheme: dark)');
function saved(){try{return localStorage.t}catch(e){}}
function icon(){const d=(R.dataset.theme||(dm.matches?'dark':'light'))=='dark',b=$('#th');b.innerHTML=d?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>':'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/></svg>';b.setAttribute('aria-label',d?'Mode terang / Light mode':'Mode gelap / Dark mode')}
new MutationObserver(icon).observe(R,{attributes:true,attributeFilter:['data-theme']});
dm.addEventListener('change',()=>{if(!saved())R.dataset.theme=dm.matches?'dark':'light'});
R.dataset.theme=saved()||R.dataset.theme||(dm.matches?'dark':'light');icon();
$('#th').onclick=()=>{const v=R.dataset.theme=='dark'?'light':'dark';
R.dataset.theme=v;try{localStorage.t=v}catch(e){}};
