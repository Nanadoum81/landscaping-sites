
/* Published build ships photos as base64 (images.js); swap in when present */
if(window.__IMGS){document.querySelectorAll('img[src*="assets/"]').forEach(function(im){var m=im.getAttribute('src').match(/assets\/([a-z0-9-]+)\.jpg/);if(m&&window.__IMGS[m[1]])im.src=window.__IMGS[m[1]];});var fv=document.querySelector('link[rel="icon"]');if(fv&&window.__IMGS.logo)fv.href=window.__IMGS.logo;}
document.querySelectorAll('.menu-btn').forEach(b=>b.addEventListener('click',()=>document.querySelector('.links').classList.toggle('open')));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
/* Florax video hero: real crew photos in motion. Video ships as a data URI in
   hero-video.js (UTF-8, snapshot-publishable) and lazy-loads after page load;
   the animated photo slides underneath are the instant poster/fallback. */
(function(){
 var v=document.querySelector('.hero-video'); if(!v)return;
 if(window.__IMGS&&window.__IMGS['photo-06'])v.poster=window.__IMGS['photo-06'];
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(navigator.connection&&navigator.connection.saveData)return;
 function load(){
  window.__HERO_VIDEO_PARTS=[];
  var parts=[1,2,3].map(function(n){return new Promise(function(res,rej){
   var sc=document.createElement('script'); sc.src='assets/hero-video-'+n+'.js';
   sc.onload=res; sc.onerror=rej; document.body.appendChild(sc);});});
  Promise.all(parts).then(function(){
   window.__HERO_VIDEO_B64=(window.__HERO_VIDEO_PARTS||[]).join('');
   if(!window.__HERO_VIDEO_B64)return;
   try{var bin=atob(window.__HERO_VIDEO_B64),arr=new Uint8Array(bin.length);
   for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
   v.src=URL.createObjectURL(new Blob([arr],{type:'video/mp4'}));}catch(e){return;}
   v.addEventListener('playing',function(){v.classList.add('playing');},{once:true});
   var pr=v.play(); if(pr)pr.catch(function(){});
  }).catch(function(){});
 }
 if(document.readyState==='complete')setTimeout(load,350);
 else window.addEventListener('load',function(){setTimeout(load,350);});
})();

/* Sage panel: try the live chat widget, never fake it */
(function(){
 var modal=document.querySelector('.sage-modal'); if(!modal)return;
 var note=modal.querySelector('.sage-note');
 function open(){modal.classList.add('open');}
 function close(){modal.classList.remove('open');}
 document.querySelectorAll('[data-sage-open]').forEach(b=>b.addEventListener('click',open));
 modal.querySelector('.sage-close').addEventListener('click',close);
 modal.addEventListener('click',e=>{if(e.target===modal)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 modal.querySelector('[data-sage-chat]').addEventListener('click',function(){
  var sels=['#lc_chat_widget button','.lc_text-widget--btn','[class*="chat-widget"] button','iframe[title*="chat" i]'];
  for(var i=0;i<sels.length;i++){var el=document.querySelector(sels[i]);
   if(el && !modal.contains(el)){try{el.click();close();return;}catch(e){}}}
  note.textContent='Sage chat is still loading on this page. You can call (480) 725-2616 now, or use the quote wizard and we will follow up.';
  note.classList.add('show');
 });
})();

/* Option A multi-step quote wizard */
document.querySelectorAll('.wizard').forEach(function(wiz){
 var TOTAL=6, step=1, state={};
 var steps=[].slice.call(wiz.querySelectorAll('.wiz-step'));
 var fill=wiz.querySelector('.wiz-fill'), label=wiz.querySelector('.wiz-step-label');
 var back=wiz.querySelector('.wiz-back'), next=wiz.querySelector('.wiz-next');
 var rangeEl=wiz.querySelector('.est-range'), chips=wiz.querySelector('.wiz-chips');
 var alertBox=wiz.querySelector('.wiz-alert'), err=wiz.querySelector('.wiz-err');
 /* DEMO ranges only - not Phoenix Tree Service prices */
 var BASE={'Emergency Tree Services':[350,850],'Tree Removal & Felling':[450,1200],
  'Tree Trimming & Pruning':[250,650],'Crown Reduction':[300,750],
  'Stump Grinding & Removal':[150,450],'Hedge Trimming & Maintenance':[150,400],
  'Not sure — please advise':[250,900]};
 var MULT={size:{small:.8,medium:1,large:1.55,multiple:1.9,unsure:1.15},
  timing:{emergency:1.25,week:1.05,flexible:.95},
  access:{easy:1,backyard:1.15,near:1.3,commercial:1.2}};
 function money(n){return '$'+(Math.round(n/25)*25).toLocaleString('en-US');}
 function estimate(){
  if(!state.service||!BASE[state.service])return null;
  var m=1;['size','timing','access'].forEach(function(k){
   if(state[k]&&MULT[k][state[k+'_key']])m*=MULT[k][state[k+'_key']];});
  return [BASE[state.service][0]*m,BASE[state.service][1]*m];
 }
 function refresh(){
  var est=estimate();
  rangeEl.textContent=est?money(est[0])+' – '+money(est[1]):'Select a service';
  rangeEl.classList.remove('pulse');void rangeEl.offsetWidth;rangeEl.classList.add('pulse');
  var items=[state.service,state.size,state.timing,state.access].filter(Boolean);
  chips.innerHTML=items.map(function(t){return '<span>'+t+'</span>';}).join('');
  var emerg=state.service==='Emergency Tree Services'||state.timing_key==='emergency';
  alertBox.classList.toggle('show',!!emerg);
 }
 function show(n){
  step=n;
  steps.forEach(function(s){s.classList.toggle('active',+s.dataset.step===n);});
  fill.style.width=(Math.min(n,TOTAL)/TOTAL*100)+'%';
  label.textContent=n>TOTAL?'Done':'Step '+n+' of '+TOTAL;
  back.style.visibility=n>1&&n<=TOTAL?'visible':'hidden';
  next.style.display=(n===5||n===6)?'inline-flex':'none';
  next.textContent=n===6?'Send My Quote Request':'Continue';
  err.classList.remove('show');
 }
 wiz.querySelectorAll('.opt').forEach(function(opt){
  opt.addEventListener('click',function(){
   var key=opt.dataset.key;
   wiz.querySelectorAll('.opt[data-key="'+key+'"]').forEach(function(o){
    o.classList.toggle('sel',o===opt);o.setAttribute('aria-checked',o===opt?'true':'false');});
   state[key]=opt.dataset.value; state[key+'_key']=opt.dataset.mult||'';
   if(key==='service')adaptSize();
   refresh();
   setTimeout(function(){if(step<TOTAL)show(step+1);},280);
  });
 });
 function adaptSize(){
  var stump=state.service==='Stump Grinding & Removal';
  var q=wiz.querySelector('[data-size-q]'), hint=wiz.querySelector('[data-size-hint]');
  if(q)q.textContent=stump?'How wide is the stump?':'How big is the tree?';
  if(hint)hint.textContent=stump?'Across the top, roughly. A guess is fine.':'Roughly, top to bottom. A guess is fine.';
  var labels=stump?{small:['Under 12 in','Small stump'],medium:['12–24 in','Medium stump'],
    large:['Over 24 in','Large stump'],multiple:['Multiple stumps','More than one']}
   :{small:['Small','Under about 20 ft'],medium:['Medium','About 20–40 ft'],
    large:['Large','Over about 40 ft'],multiple:['Multiple trees','More than one']};
  wiz.querySelectorAll('.opt[data-key="size"]').forEach(function(o){
   var l=labels[o.dataset.mult]; if(!l)return;
   o.querySelector('b').textContent=l[0]; o.querySelector('small').textContent=l[1];
   if(o.classList.contains('sel'))state.size=l[0];
  });
 }
 back.addEventListener('click',function(){if(step>1)show(step-1);});
 function val(id){var el=wiz.querySelector('#'+id);return el?el.value.trim():'';}
 function summary(){
  var est=estimate(), lines=['Free quote request — Phoenix Tree Service LLC','',
   'Service: '+(state.service||'—'),'Size: '+(state.size||'—'),
   'Timing: '+(state.timing||'—'),'Access: '+(state.access||'—')];
  if(val('wiz-details'))lines.push('Details: '+val('wiz-details'));
  lines.push('','Name: '+val('wiz-name'),'Phone: '+val('wiz-phone'));
  if(val('wiz-email'))lines.push('Email: '+val('wiz-email'));
  if(val('wiz-city'))lines.push('Property city / area: '+val('wiz-city'));
  if(est)lines.push('','Demo estimate shown on website: '+money(est[0])+' – '+money(est[1])+
   ' (demo estimate only — final quote confirmed on site)');
  return lines.join('\n');
 }
 next.addEventListener('click',function(){
  if(step===5){show(6);return;}
  if(step!==6)return;
  var name=val('wiz-name'), phone=val('wiz-phone'), email=val('wiz-email');
  if(!name||phone.replace(/\D/g,'').length<7){
   err.textContent='Please add your name and a phone number so the crew can reach you.';
   err.classList.add('show');return;}
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
   err.textContent='That email does not look complete — check it, or leave it blank.';
   err.classList.add('show');return;}
  var body=summary();
  var mailto='mailto:phoenixtreeservice@yahoo.com?subject='+
   encodeURIComponent('Free quote request — '+(state.service||'Tree service'))+
   '&body='+encodeURIComponent(body);
  var endpoint=wiz.dataset.formEndpoint||'';
  var done=function(msg){
   wiz.querySelector('.wiz-summary').textContent=body;
   wiz.querySelector('.wiz-done-msg').textContent=msg;
   var openBtn=wiz.querySelector('.wiz-open-email'); openBtn.href=mailto;
   show(7);
  };
  if(endpoint&&endpoint.indexOf('TO_WIRE')===-1){
   var fd=new FormData(); fd.append('summary',body);
   ['service','size','timing','access'].forEach(function(k){fd.append(k,state[k]||'');});
   fd.append('name',name);fd.append('phone',phone);fd.append('email',email);
   fetch(endpoint,{method:'POST',body:fd}).then(function(r){
    if(r.ok)done('Your request was sent. For anything urgent, call (480) 725-2616 now.');
    else throw new Error('bad response');
   }).catch(function(){
    done('The online form could not send just now, so nothing was submitted. Use the button below to email your request instead, or call (480) 725-2616.');
    window.location.href=mailto;
   });
  }else{
   /* Honest state: CRM endpoint not wired yet - compose email, claim nothing sent */
   done('Our online form is not connected yet, so nothing has been submitted automatically. Your email app should open with your request ready to send to phoenixtreeservice@yahoo.com — just press send. For anything urgent, call (480) 725-2616 now.');
   window.location.href=mailto;
  }
 });
 var copyBtn=wiz.querySelector('.wiz-copy');
 if(copyBtn)copyBtn.addEventListener('click',function(){
  var text=wiz.querySelector('.wiz-summary').textContent;
  var doneCopy=function(){copyBtn.textContent='Copied ✓';
   setTimeout(function(){copyBtn.textContent='Copy my request';},2200);};
  if(navigator.clipboard&&navigator.clipboard.writeText)
   navigator.clipboard.writeText(text).then(doneCopy).catch(doneCopy);
  else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);
   ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();doneCopy();}
 });
 var restart=wiz.querySelector('.wiz-restart');
 if(restart)restart.addEventListener('click',function(){show(1);});
 refresh(); show(1);
});
