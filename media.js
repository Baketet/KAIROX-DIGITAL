// KAIROX image-first discovery interactions
const cards=[...document.querySelectorAll('[data-story-grid] .story-card')];
let activeCategory='all';
const searchInput=document.querySelector('#story-search')||document.querySelector('[data-story-search]');
function applyFilters(){
 const q=(searchInput?.value||'').trim().toLowerCase();
 cards.forEach(card=>{
  const category=card.dataset.category||'all';
  const categoryMatch=activeCategory==='all'||category===activeCategory;
  const textMatch=!q||card.textContent.toLowerCase().includes(q);
  card.hidden=!(categoryMatch&&textMatch);
 });
}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 activeCategory=button.dataset.filter||'all';
 document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b===button));
 applyFilters();
}));
searchInput?.addEventListener('input',applyFilters);
document.querySelectorAll('[data-story-search]').forEach(input=>input.addEventListener('input',()=>{
 const q=input.value.trim().toLowerCase();
 document.querySelectorAll('[data-story-grid] .story-card').forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(q));
}));
document.querySelectorAll('[data-share-story]').forEach(button=>button.addEventListener('click',async()=>{
 const url=location.href,title=document.title;
 const status=button.parentElement.querySelector('.share-status');
 try{
  if(navigator.share){await navigator.share({title,url});if(status)status.textContent='Share sheet opened.';}
  else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);if(status)status.textContent='Story link copied.';}
  else{if(status)status.textContent='Copy this page URL from your browser address bar.';}
 }catch(error){if(error.name!=='AbortError'&&status)status.textContent='Sharing is unavailable on this device.';}
}));
