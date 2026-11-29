(function(){
'use strict';
/* עץ השנה החדשה: עץ קטן בפינת הדשא במסך הבית, לכל הבתים.
   מופיע מסוף נובמבר ועד 15 בינואר, ואז נעלם לבד (וחוזר לבד בשנה הבאה).
   יושב בצד הרחוק מכפתור השליחה, מאחורי החיות, ולא חוסם לחיצות. גבוה: עובר מעל צד שדה ההודעה, והטקסט בשדה זז הצידה כדי שלא יוסתר. */
var d=new Date(), m=d.getMonth(), day=d.getDate();
if(!((m===10&&day>=25)||m===11||(m===0&&day<=15)))return;
var H=150; /* גובה העץ בפיקסלים: מגיע עד גובה התמונה בהודעה האחרונה (מעל שדה ההודעה) */
function find(n){ var gr=document.getElementById('dgGrass'); if(gr)build(gr); else if(n<30)setTimeout(function(){find(n+1)},300); }
function build(gr){
  if(document.getElementById('nyTree'))return;
  var ltr=document.documentElement.dir==='ltr'; /* באנגלית כפתור השליחה מימין, אז העץ עובר לשמאל */
  var st=document.createElement('style');
  st.textContent='#nyTree{position:absolute;bottom:-14px;'+(ltr?'left:6px':'right:6px')+';height:'+H+'px;width:auto;z-index:0;pointer-events:none;-webkit-user-drag:none;'
  +'animation:nyglow 2.6s ease-in-out infinite alternate}'
  +'@keyframes nyglow{from{filter:drop-shadow(0 0 2px rgba(255,214,90,.35))}to{filter:drop-shadow(0 0 7px rgba(255,214,90,.85))}}'
  +'body.nytree #qtext{padding-inline-start:'+Math.round(H*352/600+10)+'px}' /* הטקסט בשדה ההודעה מתחיל אחרי העץ ולא מתחתיו */
  +'@media (prefers-reduced-motion: reduce){#nyTree{animation:none}}@media print{#nyTree{display:none!important}}';
  document.head.appendChild(st);
  var im=document.createElement('img'); im.id='nyTree'; im.alt=''; im.draggable=false; im.src='icons/newyear-tree.webp';
  gr.insertBefore(im,gr.firstChild.nextSibling); document.body.classList.add('nytree');
}
find(0);
})();
