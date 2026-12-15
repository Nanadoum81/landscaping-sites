
const alma=document.querySelector('.alma'),panel=document.querySelector('.panel');
if(alma)alma.onclick=()=>panel.classList.toggle('open');
// Option A wizard
const wiz=document.getElementById('wizard');
if(wiz){
 const steps=[...wiz.querySelectorAll('.wstep')];let cur=0;const ans={};
 const ranges={'Property Maintenance':[180,450],'Tree & Palm Trimming':[250,900],'Pavers & Turf':[2500,9000],'Sod Installation':[1200,4500],'Irrigation':[350,1800],'Rock Refresh & Cleanup':[600,2800]};
 const mult={'Small / one area':1,'Medium property':1.6,'Large / commercial':2.6};
 function show(){steps.forEach((s,i)=>s.style.display=i===cur?'block':'none');
  wiz.querySelector('.bar i').style.width=((cur+1)/steps.length*100)+'%';
  const r=ranges[ans.service],m=mult[ans.size]||1;
  const el=document.getElementById('estimate');
  if(el)el.innerHTML=r?('<b>Demo estimate range: $'+Math.round(r[0]*m/10)*10+' – $'+Math.round(r[1]*m/10)*10+'</b><br><small>DEMO ESTIMATE ONLY — not an Ashfer price. Final quote confirmed free on site.</small>'):'<small>Answer a few questions and your demo estimate range appears here.</small>';
  const sum=document.getElementById('summary');
  if(sum)sum.textContent=[ans.service,ans.size,ans.timing,ans.type].filter(Boolean).join(' · ');
 }
 wiz.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{const k=o.dataset.k;ans[k]=o.dataset.v;
  o.parentElement.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));o.classList.add('sel');
  setTimeout(()=>{if(cur<steps.length-1){cur++;show()}},220)});
 wiz.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>{if(cur<steps.length-1){cur++;show()}});
 wiz.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{if(cur>0){cur--;show()}});
 const done=document.getElementById('wizdone');
 if(done)done.onclick=()=>{const n=document.getElementById('wname').value,p=document.getElementById('wphone').value;
  if(!n||!p){alert('Please add your name and phone.');return}
  document.getElementById('wizfinal').innerHTML='<h3>Request ready, '+n.split(' ')[0]+'.</h3><p style="text-align:center;margin:14px 0">'+[ans.service,ans.size,ans.timing].filter(Boolean).join(' · ')+'</p><p style="text-align:center">Send it to Ashfer on Instagram and they will confirm your free on-site quote. Nothing was submitted automatically from this demo.</p><p style="text-align:center;margin-top:18px"><a class="btn" target="_blank" rel="noopener" href="https://www.instagram.com/ashferlandscapingllc/">Message @ashferlandscapingllc</a></p>';
  steps.forEach(s=>s.style.display='none');document.getElementById('wizfinal').style.display='block';
  wiz.querySelector('.bar i').style.width='100%'};
 show();
}
