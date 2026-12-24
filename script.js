const $=s=>document.querySelector(s);
const canvas=$('canvas'), ctx=canvas.getContext('2d');
canvas.width=canvas.height=1000;
const points=[],tau=2*Math.PI;
for(let i=0;i<360;i++){
 const t=tau*i/360, r=2+Math.cos(3*t);
 for(let j=0;j<42;j++){
  const a=tau*j/42, d=r+.58*Math.cos(a);
  points.push([d*Math.cos(2*t),d*Math.sin(2*t),Math.sin(3*t)+.58*Math.sin(a),i%6===0||j%6===0]);
 }
}
let angle=.12, tilt=.45, running=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw(){
 ctx.clearRect(0,0,1000,1000);
 const light=document.body.classList.contains('light');
 const gradient=ctx.createLinearGradient(120,200,850,760);
 gradient.addColorStop(0,light?'#1269ac':'#67eeff');
 gradient.addColorStop(.5,light?'#5424c8':'#9682ff');
 gradient.addColorStop(1,light?'#aa2098':'#f0aeff');
 ctx.fillStyle=gradient;
 const c=Math.cos(angle),s=Math.sin(angle),u=Math.cos(tilt),v=Math.sin(tilt);
 for(const [x,y,z,b] of points){
  const a=x*s+y*c,depth=a*v+z*u,size=(b?3.7:2.2)+depth*.54;
  ctx.globalAlpha=Math.max(.1,.58+depth*.16);
  ctx.fillRect(500+125*(x*c-y*s),460+125*(a*u-z*v),size,size);
 }
}
function sync(){
 $('#motion').textContent=running?'Ⅱ':'▶';
 $('#motion').setAttribute('aria-label',running?'Pause animation':'Play animation');
 draw();
}
sync();
setInterval(()=>{if(running&&!document.hidden&&canvas.getBoundingClientRect().bottom>0){angle+=.004;draw()}},50);
$('#motion').onclick=()=>{running=!running;sync()};
canvas.onpointermove=e=>{if(running)tilt=.15+e.offsetY/canvas.clientHeight*.8};
$('#theme').onclick=()=>{document.body.classList.toggle('light');draw()};
$('form').onsubmit=async e=>{
 e.preventDefault();
 const form=e.currentTarget,button=form.querySelector('button');
 button.disabled=true;
 $('output').textContent='Sending…';
 try{
  const result=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:'service_l45pkaj',template_id:'template_how6s16',user_id:'e3HrOXBh35PDR-EDP',template_params:Object.fromEntries(new FormData(form))}),signal:AbortSignal.timeout(12000)});
  if(!result.ok)throw Error();
  $('output').textContent='Message sent. Thank you!';
  form.reset();
 }catch{$('output').textContent='Could not send. Please use the email link above.'}
 finally{button.disabled=false}
};
