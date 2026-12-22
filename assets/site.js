function toggleServicesMenu(e){
  e.preventDefault();
  e.stopPropagation();
  var d=document.getElementById('svcDropdown');
  var arrow=document.getElementById('svcArrow');
  var isOpen=d.classList.contains('open');
  if(isOpen){
    d.classList.remove('open');
    arrow.classList.remove('open');
  } else {
    d.classList.add('open');
    arrow.classList.add('open');
  }
}
document.addEventListener('click',function(){
  var d=document.getElementById('svcDropdown');
  var arrow=document.getElementById('svcArrow');
  if(d){d.classList.remove('open');}
  if(arrow){arrow.classList.remove('open');}
});


function toggleCat(el){
  e_stop=event;e_stop.stopPropagation();
  var sub=el.nextElementSibling;
  var arrow=el.querySelector('.ndl-cat-arrow');
  var isOpen=sub.classList.contains('open');
  // close all first
  document.querySelectorAll('.ndl-sublist.open').forEach(function(s){s.classList.remove('open');});
  document.querySelectorAll('.ndl-cat-arrow.open').forEach(function(a){a.classList.remove('open');});
  // open clicked one if it was closed
  if(!isOpen){sub.classList.add('open');arrow.classList.add('open');}
}


function toggleMenu(){document.getElementById('mMenu').showModal();}
function closeMenu(){var m=document.getElementById('mMenu');if(m.open)m.close();}
function initReveal(){
  var page=document.querySelector('.page.active');
  if(!page)return;
  var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');obs.unobserve(e.target);}});},{threshold:0.1});
  page.querySelectorAll('.reveal').forEach(function(el){obs.observe(el);});
}
// Web3Forms access key: requests are emailed to info@kzshield.com.
// This key is designed to be public. If it is ever removed, the form falls back to opening the visitor's email app.
var WEB3FORMS_KEY='7b35a258-f9c4-4c65-9596-fdd750d21d8c';
function submitForm(){
  function v(id){var el=document.getElementById(id);return el&&el.value?el.value.trim():'';}
  var err=document.getElementById('formError');
  err.style.display='none';
  var fname=v('fname'),email=v('email');
  if(!fname||!email){err.textContent='Please enter your name and email address.';err.style.display='block';return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Please enter a valid email address.';err.style.display='block';return;}
  var data={'First name':fname,'Last name':v('lname'),'Email':email,'Company':v('company'),'Company size':v('size'),'Industry':v('industry'),'Primary concern':v('concern'),'Message':v('message')};
  if(v('phone'))data['Phone']=v('phone');
  function done(msg){
    if(msg){document.getElementById('formSuccessMsg').textContent=msg;}
    document.getElementById('contactFormWrap').style.display='none';
    document.getElementById('formSuccess').style.display='block';
  }
  if(!WEB3FORMS_KEY){
    var body=Object.keys(data).map(function(k){return k+': '+data[k];}).join('\n');
    window.location.href='mailto:info@kzshield.com?subject='+encodeURIComponent('Free security check request - '+(data.Company||fname))+'&body='+encodeURIComponent(body);
    done('Your email app should open with your request filled in. Just press Send. If it did not open, email info@kzshield.com or call (267) 904-2959.');
    return;
  }
  var btn=document.getElementById('formSubmitBtn');
  btn.disabled=true;btn.textContent='Sending...';
  var payload={access_key:WEB3FORMS_KEY,subject:'Free security check request - '+(data.Company||fname),from_name:'KZShield website',replyto:email,botcheck:''};
  Object.keys(data).forEach(function(k){payload[k]=data[k];});
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)})
    .then(function(r){return r.json();})
    .then(function(j){if(!j||!j.success)throw new Error('send failed');done();})
    .catch(function(){
      btn.disabled=false;btn.innerHTML='Submit Request &rarr;';
      err.textContent='Sorry, your request could not be sent. Please email info@kzshield.com or call (267) 904-2959.';
      err.style.display='block';
    });
}
document.querySelectorAll('.cy').forEach(function(el){el.textContent=new Date().getFullYear();});
(function(){
  var c=document.getElementById('cyberBg'),ctx=c.getContext('2d'),W,H,nodes,cols,radar=0;
  var hex='0123456789ABCDEF'.split('');
  function resize(){W=c.width=window.innerWidth;H=c.height=window.innerHeight;init();}
  function init(){
    var n=Math.floor(W*H/25000);nodes=[];
    for(var i=0;i<n;i++)nodes.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.6+.6,p:Math.random()*Math.PI*2,ps:Math.random()*.02+.007,g:Math.random()>.72,sh:Math.random()>.9});
    var nc=Math.floor(W/22);cols=[];
    for(var j=0;j<nc;j++)cols.push({x:j*22+11,y:Math.random()*H,sp:Math.random()*.5+.12,ch:Array.from({length:16},function(){return hex[Math.floor(Math.random()*16)];}),op:Math.random()*.045+.01,on:Math.random()>.55});
  }
  function draw(){
    if(window.innerWidth<=900){setTimeout(draw,1000);return;} // background is hidden on phones; save battery
    ctx.clearRect(0,0,W,H);
    cols.forEach(function(col){
      if(!col.on)return;col.y+=col.sp;if(col.y>H+180)col.y=-180;
      col.ch.forEach(function(ch,i){
        var a=i===0?col.op*3.2:col.op*(1-i/col.ch.length);if(a<.002)return;
        ctx.fillStyle=i===0?'rgba(0,212,184,'+Math.min(a*2.5,.15)+')':'rgba(0,212,184,'+a+')';
        ctx.font=i===0?'bold 10px monospace':'9px monospace';ctx.fillText(ch,col.x,col.y-i*13);
        if(Math.random()<.003)col.ch[i]=hex[Math.floor(Math.random()*16)];
      });
    });
    for(var i=0;i<nodes.length;i++){for(var j=i+1;j<nodes.length;j++){var dx=nodes[i].x-nodes[j].x,dy=nodes[i].y-nodes[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<155){ctx.beginPath();ctx.moveTo(nodes[i].x,nodes[i].y);ctx.lineTo(nodes[j].x,nodes[j].y);ctx.strokeStyle='rgba(26,77,139,'+(1-d/155)*.15+')';ctx.lineWidth=.5;ctx.stroke();}}}
    nodes.forEach(function(n){
      n.x+=n.vx;n.y+=n.vy;n.p+=n.ps;
      if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;
      var g=(Math.sin(n.p)+1)/2,col=n.g?'rgba(91,138,245,':'rgba(0,212,184,';
      if(n.sh){var s=n.r*4;ctx.save();ctx.globalAlpha=.08+g*.08;ctx.strokeStyle=col+'1)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(n.x,n.y-s);ctx.lineTo(n.x-s*.75,n.y-s*.35);ctx.lineTo(n.x-s*.75,n.y+s*.15);ctx.quadraticCurveTo(n.x,n.y+s,n.x,n.y+s);ctx.quadraticCurveTo(n.x,n.y+s,n.x+s*.75,n.y+s*.15);ctx.lineTo(n.x+s*.75,n.y-s*.35);ctx.closePath();ctx.stroke();ctx.restore();}
      else{var gr=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r*5);gr.addColorStop(0,col+(0.22+g*.12)+')');gr.addColorStop(1,col+'0)');ctx.beginPath();ctx.arc(n.x,n.y,n.r*5,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,Math.PI*2);ctx.fillStyle=col+(0.45+g*.4)+')';ctx.fill();}
    });
    var rx=W*.87,ry=H*.14,rr=80;radar+=.013;
    ctx.beginPath();ctx.arc(rx,ry,rr,0,Math.PI*2);ctx.strokeStyle='rgba(0,212,184,0.06)';ctx.lineWidth=.7;ctx.stroke();
    [.35,.7].forEach(function(f){ctx.beginPath();ctx.arc(rx,ry,rr*f,0,Math.PI*2);ctx.strokeStyle='rgba(0,212,184,0.04)';ctx.stroke();});
    ctx.strokeStyle='rgba(0,212,184,0.04)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(rx-rr,ry);ctx.lineTo(rx+rr,ry);ctx.stroke();ctx.beginPath();ctx.moveTo(rx,ry-rr);ctx.lineTo(rx,ry+rr);ctx.stroke();
    ctx.save();ctx.translate(rx,ry);ctx.rotate(radar);
    var sg=ctx.createLinearGradient(0,0,rr,0);sg.addColorStop(0,'rgba(0,212,184,0.18)');sg.addColorStop(.5,'rgba(0,212,184,0.05)');sg.addColorStop(1,'rgba(0,212,184,0)');
    ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,rr,-.4,0);ctx.closePath();ctx.fillStyle=sg;ctx.fill();
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(rr,0);ctx.strokeStyle='rgba(0,212,184,0.35)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize',resize);resize();draw();
})();
window.addEventListener('load',initReveal);
