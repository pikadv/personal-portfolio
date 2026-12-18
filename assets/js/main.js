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

