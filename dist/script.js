const search=document.querySelector('#search');
const cards=[...document.querySelectorAll('.chapter-card')];
const filterButtons=[...document.querySelectorAll('[data-filter]')];
let currentFilter='all';
function filter(){
 const query=(search?.value||'').toLowerCase().trim();
 let matches=0;
 for(const card of cards){const match=(currentFilter==='all'||card.dataset.arc===currentFilter)&&('chapter '+card.dataset.chapter+' '+card.dataset.title).includes(query);card.hidden=!match;if(match)matches++;}
 document.querySelectorAll('[data-arc-section]').forEach(s=>s.hidden=![...s.querySelectorAll('.chapter-card')].some(c=>!c.hidden));
 document.querySelector('#empty').hidden=matches>0;
}
search?.addEventListener('input',filter);
filterButtons.forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.filter;for(const x of filterButtons){x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))}filter()}));
function showContinue(){
 try{const last=localStorage.getItem('amit-last-chapter');const card=cards.find(c=>c.dataset.chapter===last);const a=document.querySelector('#continue');if(card&&a){a.href=card.href;a.textContent='Continue: Chapter '+last+' · '+card.querySelector('h3').textContent;a.hidden=false}}catch{}
}
for(const a of document.querySelectorAll('[data-chapter],[data-open-chapter]'))a.addEventListener('click',()=>{try{localStorage.setItem('amit-last-chapter',a.dataset.chapter||a.dataset.openChapter);showContinue()}catch{}});
showContinue();
const contactForm=document.querySelector('#contact-form');
if(contactForm&&new URLSearchParams(location.search).get('submitted')==='1'){
 document.querySelector('#form-status').textContent='Thank you! Your message was submitted.';
 history.replaceState(null,'',location.pathname+location.hash);
}
