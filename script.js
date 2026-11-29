const whatsapp='https://wa.me/5534999813838?text='+encodeURIComponent('Olá! Gostaria de informações sobre uma consulta por telemedicina com a Dra. Claudine Souza.');
document.querySelectorAll('[data-whatsapp]').forEach(link=>{link.href=whatsapp;link.target='_blank';link.rel='noopener noreferrer';});
document.getElementById('year').textContent=new Date().getFullYear();
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!reducedMotion.matches){document.documentElement.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}
const progress=document.querySelector('.scroll-progress');const portrait=document.querySelector('.hero-photo img');let ticking=false;
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';if(!reducedMotion.matches&&innerWidth>760&&scrollY<1000){portrait.style.transform=`translateY(${Math.min(scrollY*.055,35)}px) scale(1.09)`;}ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});updateScroll();
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>document.getElementById(button.dataset.dialog).showModal()));
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});});
