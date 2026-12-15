
document.querySelectorAll('.menu-btn').forEach(b=>b.addEventListener('click',()=>document.querySelector('.links').classList.toggle('open')));
document.querySelectorAll('form[data-quote-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
 const endpoint=f.dataset.formEndpoint; const ok=f.querySelector('.success');
 if(endpoint && !endpoint.includes('TO_WIRE')){fetch(endpoint,{method:'POST',body:new FormData(f)}).catch(()=>{});}
 ok.style.display='block'; ok.scrollIntoView({behavior:'smooth',block:'center'}); f.reset();}));

document.querySelectorAll('img[data-img]').forEach(i=>{const s=window.__IMGS&&window.__IMGS[i.dataset.img];if(s)i.src=s;});
