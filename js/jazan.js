/* Jazan only: the climb on the home page, the month buds on nature.html, the garland on people.html */
(function(){
'use strict';
var d=document,$=function(i){return d.getElementById(i)},all=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
function press(L,b){L.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))})}
var c=$('climb');
if(c){var hs=all('[data-h]',c),box=c.querySelector('.clc');hs.forEach(function(b){b.addEventListener('click',function(){press(hs,b);box.innerHTML=$('h-'+b.dataset.h).innerHTML;if(innerWidth<900)box.scrollIntoView({block:'nearest',behavior:'smooth'})})})}
var k=$('cal');
if(k){var M=JSON.parse(k.dataset.months),ms=all('[data-m]',k),set=function(n){press(ms,ms[n]);$('ca-d').textContent=M[n][0]+'°';$('ca-n').textContent=M[n][1]+'°';$('ca-f').textContent=M[n][2];$('ca-t').textContent=M[n][3]};
 ms.forEach(function(b,n){b.addEventListener('click',function(){set(n)})});set(new Date(Date.now()+108e5).getUTCMonth())}
var g=$('gg');
if(g){var t=$('thr'),N=34,A=[],NM={f:'فل',k:'كادي',b:'بعيثران'},NS='http://www.w3.org/2000/svg',
 S={f:'<g><ellipse cx="0" cy="-13" rx="8.4" ry="15" fill="#fffdf3" stroke="#bcd191" stroke-width="1.6"/><ellipse cx="0" cy="13" rx="8.4" ry="15" fill="#fffdf3" stroke="#bcd191" stroke-width="1.6"/><path d="M-3 -4h6v8h-6z" fill="#a9c47a"/></g>',k:'<g><path d="M0 -28L7 -4 5 26H-5L-7 -4Z" fill="#ffd257" stroke="#d99a12" stroke-width="1.6"/><path d="M0 -24V24" stroke="#d99a12" stroke-width="1.4"/></g>',b:'<g fill="#6fbf4a" stroke="#2f7a2c" stroke-width="1.4"><circle cx="-7" cy="-9" r="7"/><circle cx="7" cy="-9" r="7"/><circle cx="-7" cy="7" r="7"/><circle cx="7" cy="7" r="7"/><circle r="7"/></g>'},
 place=function(n){var L=t.getTotalLength?t.getTotalLength():900,p=t.getPointAtLength?t.getPointAtLength(L*(n+.5)/N):{x:220,y:220},q=t.getPointAtLength?t.getPointAtLength(L*(n+.5)/N+2):{x:221,y:220};return'translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') rotate('+(Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI).toFixed(0)+')'},
 say=function(){var n=A.length,x={};A.forEach(function(a){x[a]=(x[a]||0)+1});var s=Object.keys(x).map(function(a){return x[a]+' '+NM[a]}).join('، ');$('gs').textContent=!n?'الخيط فاضي.':n<N?'نظمت '+n+' من '+N+': '+s+'.':'عقدك جاهز: '+s+'. ريحته تقوى بعد المغرب.'};
 all('[data-g]').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.g;if(v==='x'){A=[];g.innerHTML=''}else for(var i=0;i<(v==='f'?2:1)&&A.length<N;i++){var e=d.createElementNS(NS,'g');e.setAttribute('transform',place(A.length));e.innerHTML='<g class="pop">'+S[v]+'</g>';g.appendChild(e);A.push(v)}say()})})}
})();
