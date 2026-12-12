const menu=document.querySelector('.menu-toggle'),tabs=document.querySelector('.nav-tabs');
if(menu&&tabs){menu.addEventListener('click',()=>{const open=tabs.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});tabs.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{tabs.classList.remove('open');menu.setAttribute('aria-expanded','false')}))}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const current=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('[data-nav]').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('pointermove',e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;el.style.transform='translate('+x*.09+'px,'+y*.12+'px) translateY(-2px)'});el.addEventListener('pointerleave',()=>el.style.transform='')});
const form=document.querySelector('#project-form');
if(form){
 const status=document.querySelector('#form-status');
 const recipient='gaunyaephraim@gmail.com';
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const data=Object.fromEntries(new FormData(form).entries());
  const subject=encodeURIComponent('New KAIROX DIGITAL project enquiry');
  const body=encodeURIComponent('Name: '+data.name+'\nEmail: '+data.email+'\nBusiness: '+(data.business||'Not provided')+'\nService: '+data.service+'\nBudget: '+(data.budget||'Not specified')+'\nProject clarity: '+(data.rating||'Not rated')+'\n\nProject details:\n'+data.details);
  status.textContent='Opening your email app with the completed enquiry. Review it and press Send to contact KAIROX DIGITAL.';
  window.location.href='mailto:'+recipient+'?subject='+subject+'&body='+body;
 });
}
document.querySelectorAll('[data-cancel-form]').forEach(btn=>btn.addEventListener('click',()=>{const f=document.querySelector('#project-form');if(f)f.reset();const s=document.querySelector('#form-status');if(s)s.textContent='Your draft has been cleared. Nothing was submitted.'}));