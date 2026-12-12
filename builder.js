const form=document.querySelector('#builder-form');
if(form){
 const get=id=>document.getElementById(id);
 const update=()=>{
  const business=get('biz-name').value.trim()||'Your business name';
  const industry=get('industry').value||'Business website concept';
  const offer=get('offer').value.trim()||'Your services and business promise will appear here.';
  const style=get('style').value;
  get('preview-name').textContent=business;
  get('mock-brand').textContent=business.toUpperCase();
  get('mock-industry').textContent=industry.toUpperCase()+' / WEBSITE CONCEPT';
  get('mock-headline').textContent=business==='Your business name'?'Make your next move matter.':business+' — made easier to choose.';
  get('mock-offer').textContent=offer;
  document.getElementById('mock-site').dataset.style=style;
 };
 form.addEventListener('input',update);
 form.addEventListener('change',update);
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  update();
  document.getElementById('builder-status').textContent='Your local design concept is ready. This prototype does not yet generate or save a complete website.';
  document.querySelector('.preview-shell').scrollIntoView({behavior:'smooth',block:'start'});
 });
 form.addEventListener('reset',()=>setTimeout(()=>{update();document.getElementById('builder-status').textContent='Brief cleared.'},0));
 update();
}