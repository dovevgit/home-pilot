(function(){
'use strict';
/* עץ השנה החדשה: עץ בפינת הדשא במסך הבית, לכל הבתים.
   מופיע מסוף נובמבר ועד 15 בינואר, ואז נעלם לבד (וחוזר לבד בשנה הבאה).
   יושב בצד הרחוק מכפתור השליחה, מאחורי החיות, ולא חוסם לחיצות. גבוה: עובר מעל צד שדה ההודעה, והטקסט בשדה זז הצידה כדי שלא יוסתר.
   נצנוצים: נקודות אור על שרשראות האורות שמהבהבות כל אחת בזמן אחר, וניצוץ על הכוכב שבראש העץ. */
var d=new Date(), m=d.getMonth(), day=d.getDate();
if(!((m===10&&day>=25)||m===11||(m===0&&day<=15)))return;
var MIN=150, MAX=260; /* גובה העץ בפיקסלים: מחושב כך שראש העץ מגיע לגובה התמונה (העיגול) בהודעה האחרונה */
/* מיקומי האורות בתמונה (אחוזים מהרוחב ומהגובה), נמצאו אוטומטית לפי הנקודות הבוהקות בציור */
var LIGHTS='32.5,52.6;27.0,77.3;57.3,58.5;47.6,67.8;73.9,66.8;37.3,20.4;44.4,41.9;57.8,66.2;68.6,71.5;39.0,62.1;15.7,69.2;29.6,37.1;58.5,75.3;73.6,39.6;63.3,22.9;45.2,60.1;30.3,63.5;37.0,78.0;51.5,43.0;51.9,77.2;73.8,52.7;67.6,63.0;48.8,35.7;84.6,79.0;62.1,31.5;65.5,36.4';
function find(n){ var gr=document.getElementById('dgGrass'); if(gr)build(gr); else if(n<30)setTimeout(function(){find(n+1)},300); }
function build(gr){
  if(document.getElementById('nyTree'))return;
  var ltr=document.documentElement.dir==='ltr'; /* באנגלית כפתור השליחה מימין, אז העץ עובר לשמאל */
  var st=document.createElement('style');
  st.textContent='#nyTree{position:absolute;bottom:-14px;'+(ltr?'left:6px':'right:6px')+';height:var(--nyh,'+MIN+'px);width:var(--nyw,'+Math.round(MIN*352/600)+'px);z-index:0;pointer-events:none;direction:ltr}'
  +'#nyTree img{position:absolute;inset:0;width:100%;height:100%;-webkit-user-drag:none;animation:nyglow 2.6s ease-in-out infinite alternate}'
  +'@keyframes nyglow{from{filter:drop-shadow(0 0 2px rgba(255,214,90,.35))}to{filter:drop-shadow(0 0 7px rgba(255,214,90,.85))}}'
  +'#nyTree .s{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;opacity:0;will-change:transform,opacity;'
  +'background:radial-gradient(circle,#fff 0,#FFF6C8 28%,rgba(255,212,90,.7) 52%,rgba(255,200,60,0) 72%);animation:nytw var(--d) ease-in-out var(--dl) infinite}'
  +'#nyTree .s.x::before,#nyTree .s.x::after{content:"";position:absolute;left:50%;top:50%;background:linear-gradient(90deg,rgba(255,255,255,0),#fff,rgba(255,255,255,0))}'
  +'#nyTree .s.x::before{width:18px;height:1.5px;margin:-.75px 0 0 -9px}#nyTree .s.x::after{width:1.5px;height:18px;margin:-9px 0 0 -.75px;background:linear-gradient(rgba(255,255,255,0),#fff,rgba(255,255,255,0))}'
  +'@keyframes nytw{0%,100%{opacity:0;transform:scale(.4)}45%,55%{opacity:1;transform:scale(1.15)}}'
  +'#nyTree .star{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;opacity:0;animation:nystar 3.8s ease-in-out 1s infinite;'
  +'background:radial-gradient(circle,#fff 0,rgba(255,250,210,.9) 14%,rgba(255,220,100,0) 42%)}'
  +'#nyTree .star::before,#nyTree .star::after{content:"";position:absolute;left:50%;top:50%;width:30px;height:2px;margin:-1px 0 0 -15px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff,rgba(255,255,255,0))}'
  +'#nyTree .star::after{transform:rotate(90deg)}'
  +'@keyframes nystar{0%,62%,100%{opacity:0;transform:scale(.3) rotate(0)}74%{opacity:1;transform:scale(1.1) rotate(25deg)}86%{opacity:0;transform:scale(.5) rotate(45deg)}}'
  +'body.nytree #qtext{padding-inline-start:var(--nypad,'+(Math.round(MIN*352/600)+10)+'px)}' /* הטקסט בשדה ההודעה מתחיל אחרי העץ ולא מתחתיו */
  +'@media (prefers-reduced-motion: reduce){#nyTree img,#nyTree .s,#nyTree .star{animation:none}#nyTree .s{opacity:.85}}@media print{#nyTree{display:none!important}}';
  document.head.appendChild(st);
  var box=document.createElement('div'); box.id='nyTree'; box.setAttribute('aria-hidden','true');
  var h='<img alt="" draggable="false" src="icons/newyear-tree.webp">';
  LIGHTS.split(';').forEach(function(p,i){
    var xy=p.split(','), dur=(1.4+Math.random()*1.8).toFixed(2), dl=(-Math.random()*3).toFixed(2);
    h+='<span class="s'+(i%4===0?' x':'')+'" style="left:'+xy[0]+'%;top:'+xy[1]+'%;--d:'+dur+'s;--dl:'+dl+'s"></span>';
  });
  h+='<span class="star" style="left:50.5%;top:6.6%"></span>';
  box.innerHTML=h;
  gr.insertBefore(box,gr.firstChild.nextSibling); document.body.classList.add('nytree');
  /* הגובה נקבע לפי מיקום העיגול של ההודעה האחרונה, ומתעדכן כשמגיעה הודעה חדשה או כשהמסך משתנה */
  var fit=function(){
    var av=document.querySelectorAll('#feed .msg .avatar'), a=av[av.length-1], h=MIN;
    if(a){ var bottom=gr.getBoundingClientRect().bottom+14; h=Math.round(bottom-a.getBoundingClientRect().top); }
    h=Math.max(MIN,Math.min(MAX,h)); var w=Math.round(h*352/600), r=document.documentElement.style;
    r.setProperty('--nyh',h+'px'); r.setProperty('--nyw',w+'px'); r.setProperty('--nypad',(w+10)+'px');
  };
  fit(); var f=document.getElementById('feed'); if(f&&window.MutationObserver)new MutationObserver(function(){requestAnimationFrame(fit)}).observe(f,{childList:true,subtree:true});
  addEventListener('resize',fit); setTimeout(fit,1500);
}
find(0);
})();
