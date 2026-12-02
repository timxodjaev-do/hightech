document.querySelector('.burger').addEventListener('click',function(){document.querySelector('nav').classList.toggle('open')});
document.querySelectorAll('.photo img,.hero-visual img,.cardimg img').forEach(function(i){i.addEventListener('error',function(){i.remove()})});
var lb=document.getElementById('lb');
if(lb){document.querySelectorAll('.gallery .photo').forEach(function(p){p.addEventListener('click',function(){lb.innerHTML='';lb.appendChild(p.cloneNode(true));lb.classList.add('open')})});
lb.addEventListener('click',function(){lb.classList.remove('open')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')})}
var f=document.getElementById('form');
if(f){f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').style.display='block';f.reset()})}
