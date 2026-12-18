// Live date and time (footer)
function updateDateTime(){var el=document.getElementById('liveDateTime');if(!el)return;
 el.textContent=new Date().toLocaleString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});}
updateDateTime();setInterval(updateDateTime,1000);

// Simple form validation with success message
document.querySelectorAll('form[data-validate]').forEach(function(form){
 form.addEventListener('submit',function(e){e.preventDefault();
  var ok=true;
  form.querySelectorAll('[required]').forEach(function(f){
   var bad=!f.value.trim()||(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
   f.classList.toggle('is-invalid',bad);if(bad)ok=false;});
  var msg=form.querySelector('.form-message');
  if(!ok){if(msg){msg.className='form-message alert alert-danger mt-3';msg.textContent='Please fill in all required fields correctly.';}return;}
  if(form.id==='contactForm'&&document.getElementById('confirmDialog')){
   document.getElementById('confirmDialog').showModal();form.reset();return;}
  if(msg){msg.className='form-message alert alert-success mt-3';msg.textContent='Thank you. Your submission has been received.';}
  form.reset();});});

// Filter cards by select values: data-filter-target + data-* on cards
document.querySelectorAll('[data-filter]').forEach(function(sel){
 sel.addEventListener('change',function(){
  var selects=document.querySelectorAll('[data-filter]');
  document.querySelectorAll('.filter-card').forEach(function(card){
   var show=true;
   selects.forEach(function(s){if(s.value!=='all'&&card.dataset[s.dataset.filter]!==s.value)show=false;});
   card.style.display=show?'':'none';});});});

// Detail modal from button data attributes
var detailModal=document.getElementById('detailModal');
if(detailModal){detailModal.addEventListener('show.bs.modal',function(e){
 var b=e.relatedTarget;if(!b)return;
 document.getElementById('detailTitle').textContent=b.dataset.title||'';
 document.getElementById('detailBody').innerHTML=b.dataset.body||'';});}

// Interview listen button (text to speech)
document.querySelectorAll('[data-listen]').forEach(function(btn){
 btn.addEventListener('click',function(){
  var u=new SpeechSynthesisUtterance(btn.dataset.listen);speechSynthesis.cancel();speechSynthesis.speak(u);});});

// Gallery zoom
var zoomModal=document.getElementById('zoomModal');
if(zoomModal){zoomModal.addEventListener('show.bs.modal',function(e){
 var b=e.relatedTarget;if(!b)return;
 document.getElementById('zoomImg').src=b.dataset.img;
 document.getElementById('zoomTitle').textContent=b.dataset.title||'';});}
