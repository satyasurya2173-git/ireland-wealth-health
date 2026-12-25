{
const D=__DATA__;
const Y=[...Array(12)].map((_,i)=>1952+i*5),$=i=>document.getElementById(i),N=D.length;
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),sg=(v,d=1)=>(+v.toFixed(d)<0?'−':'+')+Math.abs(v).toFixed(d),usd=v=>'$'+Math.round(v).toLocaleString('en-IE');
const ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
const lx=D.map(d=>d[2].map(Math.log10)); // d = [name, life, gdp, pop in millions]
const mix=(a,t)=>{const i=Math.min(10,Math.floor(t));return a[i]+(a[i+1]-a[i])*(t-i)};
function fit(t){let sx=0,sy=0,xx=0,xy=0;D.forEach((d,i)=>{const x=mix(lx[i],t),y=mix(d[1],t);sx+=x;sy+=y;xx+=x*x;xy+=x*y});const b=(N*xy-sx*sy)/(N*xx-sx*sx);return{b,a:(sy-b*sx)/N}}
const F=Y.map((_,i)=>fit(i)),gap=(c,y)=>D[c][1][y]-F[y].a-F[y].b*lx[c][y],rank=(c,k,y)=>1+D.filter(d=>d[k][y]>D[c][k][y]).length;
const IE=D.findIndex(d=>d[0]==='Ireland');let sel=IE,t=11,goal=11,log=true,raf=0,playing=false,pts=[];
const still=matchMedia('(prefers-reduced-motion:reduce)');
$('country').innerHTML=D.map((d,i)=>`<option value="${i}">${esc(d[0])}</option>`).join('');$('country').value=sel;
const order=D.map((_,i)=>i).sort((a,b)=>D[b][3][11]-D[a][3][11]);
const svg=$('main');svg.innerHTML='<g id="ax"></g><g id="dots">'+order.map(()=>'<circle/>').join('')+'</g><g id="over"></g>';const cs=[...$('dots').children];

function draw(){
 const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;
 const L=34,R=W-14,T=14,B=H-46,l0=Math.log10(220),l1=Math.log10(125000);
 const X=v=>log?L+(v-l0)/(l1-l0)*(R-L):L+10**v/118000*(R-L),V=y=>B-(y-20)/(88-20)*(B-T),f=fit(t);
 const tk=log?(W<520?[300,3000,30000]:[300,1000,3000,10000,30000,100000]):(W<520?[0,50000,100000]:[0,20000,40000,60000,80000,100000]);
 $('ax').innerHTML=[30,40,50,60,70,80].map(y=>`<line x1="${L}" x2="${R}" y1="${V(y)}" y2="${V(y)}" stroke="var(--rule)"/><text x="0" y="${V(y)+4}">${y}</text>`).join('')
  +tk.map(v=>`<text x="${v?X(Math.log10(v)):L}" y="${B+20}" text-anchor="${v?'middle':'start'}">$${v>=1000?v/1000+'k':v}</text>`).join('')
  +`<text x="${R}" y="${H-6}" text-anchor="end">Income per person${log?', log scale':''}</text><text x="${L+6}" y="${T+4}">Life expectancy, years</text>`;
 const k=Math.min(W,900)/900;pts=[];
 order.forEach((c,j)=>{const x=X(mix(lx[c],t)),y=V(mix(D[c][1],t)),r=3+Math.sqrt(mix(D[c][3],t))*1.05*k,e=cs[j];pts.push([x,y,c]);
  e.setAttribute('cx',x);e.setAttribute('cy',y);e.setAttribute('r',r);e.setAttribute('fill','var(--dot)');e.setAttribute('fill-opacity',.42);e.setAttribute('stroke','var(--bg)');e.setAttribute('visibility',c===sel?'hidden':'visible')});
 let line='';for(let i=0;i<=80;i++){const g=log?l0+(l1-l0)*i/80:Math.log10(220+115000*(i/80)**2),y=f.a+f.b*g;if(y>=20&&y<=88)line+=(line?'L':'M')+X(g).toFixed(1)+' '+V(y).toFixed(1)}
 const d=D[sel],sx=X(mix(lx[sel],t)),sy=V(mix(d[1],t)),ey=V(f.a+f.b*mix(lx[sel],t));
 let tr='',td='';for(let i=0;i<=Math.floor(t+1e-6);i++){const x=X(lx[sel][i]),y=V(d[1][i]);tr+=(tr?'L':'M')+x+' '+y;td+=`<circle cx="${x}" cy="${y}" r="2.6" fill="var(--hot)"/>`}tr+='L'+sx+' '+sy;
 const end=sx>W*.6,hal='paint-order="stroke" stroke="var(--bg)" stroke-width="5" stroke-linejoin="round"',up=sy<=ey;
 $('over').innerHTML=`<path d="${line}" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="${tr}" fill="none" stroke="var(--hot)" stroke-width="2" stroke-linejoin="round"/>${td}<line x1="${sx}" x2="${sx}" y1="${sy}" y2="${ey}" stroke="var(--hot)" stroke-width="2" stroke-dasharray="3 3"/><circle cx="${sx}" cy="${sy}" r="8" fill="var(--hot)" stroke="var(--bg)" stroke-width="2"/><text x="${end?Math.min(sx+10,R):Math.max(sx-6,L)}" y="${up?Math.max(sy-15,T+18):Math.min(sy+27,B-4)}" text-anchor="${end?'end':'start'}" ${hal} style="font-weight:700;font-size:16px;fill:var(--ink)">${esc(d[0])}</text>`;
}
function facts(){
 const y=Math.round(t),d=D[sel],g=gap(sel,y),up=y?d[2][y]/d[2][0]:0;
 $('yout').textContent=Y[y];$('year').value=Math.round(goal);$('year').setAttribute('aria-valuetext',Y[y]);
 $('f1').textContent=usd(d[2][y]);$('s1').textContent=y?up.toFixed(1)+' times the 1952 level':'in 1952';
 $('f2').textContent=d[1][y].toFixed(1);$('s2').textContent=y?sg(d[1][y]-d[1][0])+' years since 1952':'years in 1952';
 $('f3').textContent=sg(g);$('s3').textContent=`years; ${(d[1][y]-g).toFixed(1)} expected`;
}
function ranks(){
 const s=$('ranks'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const a=Y.map((_,i)=>rank(sel,2,i)),b=Y.map((_,i)=>rank(sel,1,i));
 const all=[...a,...b],lo=Math.max(1,Math.min(...all)-2),hi=Math.max(Math.max(...all)+3,lo+12),L=44,R=W-122,X=i=>L+(R-L)*i/11,V=r=>18+(r-lo)/(hi-lo)*(H-62);
 const st=[5,10,20,25,50].find(q=>(hi-lo)/q<=6);let g='';for(let r=1;r<=hi;r=r===1?st:r+st)if(r>=lo)g+=`<line x1="${L}" x2="${R}" y1="${V(r)}" y2="${V(r)}" stroke="var(--rule)"/><text x="0" y="${V(r)+4}">${ord(r)}</text>`;
 const P=(v,c,w)=>`<path d="M${v.map((r,i)=>X(i)+' '+V(r)).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`+v.map((r,i)=>`<circle cx="${X(i)}" cy="${V(r)}" r="4" fill="${c}" stroke="var(--bg)" stroke-width="2"><title>${Y[i]}: ${ord(r)}</title></circle>`).join('');
 let ya=V(a[11]),yb=V(b[11]);if(Math.abs(ya-yb)<36){const m=(ya+yb)/2,q=a[11]<=b[11]?-18:18;ya=m+q;yb=m-q}
 const lab=(y,n,r,c)=>`<text x="${R+12}" y="${y}" style="font-weight:700;font-size:15px;fill:var(--ink)">${ord(r)}</text><text x="${R+12}" y="${y+16}">${n}</text>`;
 s.innerHTML=g+P(b,'var(--dot)',2.5)+P(a,'var(--hot)',3)+lab(ya,'Income',a[11])+lab(yb,'Life expectancy',b[11])+[0,W<480?11:5,11].filter((v,i,q)=>q.indexOf(v)===i).map(i=>`<text x="${X(i)}" y="${H-8}" text-anchor="middle">${Y[i]}</text>`).join('');
 s.setAttribute('aria-label',`${D[sel][0]}: income rank ${a[0]} to ${a[11]}, life expectancy rank ${b[0]} to ${b[11]}, 1952 to 2007`);
 const mv=(p,q)=>p===q?`held at ${ord(p)}`:`${q<p?'climbed':'slipped'} from ${ord(p)} to ${ord(q)}`;
 $('h2b').textContent=`${D[sel][0]} ${mv(a[0],a[11])} on income and ${mv(b[0],b[11])} on life expectancy`;
}
function story(){
 const n=D[sel][0],g=Y.map((_,i)=>gap(sel,i)),w=v=>`${Math.abs(v).toFixed(1)} years ${v>=0?'above':'below'}`;
 $('h2a').textContent=`${n} went from ${w(g[0])} the line to ${w(g[11])} it`;
 const mx=Math.max(0,...g),mn=Math.min(0,...g),sp=Math.max(mx-mn,4),box=$('gaps').clientHeight-84,z=26+mx/sp*box;
 $('gaps').innerHTML=g.map((v,i)=>{const h=Math.abs(v)/sp*box;return`<div><i style="top:${v>=0?z-h:z}px;height:${h}px;border-radius:${v>=0?'4px 4px 0 0':'0 0 4px 4px'}"></i><b style="top:${v>=0?z-h-27:z+h+1}px">${sg(v)}</b><span>${Y[i]}</span></div>`}).join('');
 $('gaps').setAttribute('aria-label',g.map((v,i)=>Y[i]+': '+sg(v)+' years').join(', '));
 $('tsum').textContent='Numbers behind the charts: '+n;
 $('tb').innerHTML=Y.map((y,i)=>`<tr><td>${y}</td><td>${usd(D[sel][2][i])}</td><td>${D[sel][1][i].toFixed(1)}</td><td>${sg(g[i])}</td></tr>`).join('');
}
const top20=D.map((_,i)=>i).sort((a,b)=>D[b][2][11]-D[a][2][11]).slice(0,20),under=top20.filter(c=>gap(c,11)<0).length;
$('rich').textContent=`Life expectancy levels off among the wealthiest countries, so the line asks a lot of them. In 2007, ${under} of the 20 richest sat below it. Ireland's 2.5-year shortfall is partly that effect.`;
function all(){facts();draw();story();ranks()}
function pick(c){sel=c;$('country').value=c;$('tip').hidden=true;all()}
function stop(){playing=false;$('play').textContent='Play'}
let last=0;function step(now){const dt=Math.min(50,now-last)/1000;last=now;const s=playing?1.7:9,d=goal-t;t=Math.abs(d)<=s*dt?goal:t+Math.sign(d)*s*dt;draw();facts();if(t!==goal)raf=requestAnimationFrame(step);else{raf=0;stop()}}
function go(g){goal=g;if(still.matches&&!playing){t=g;draw();facts();return}if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
$('play').onclick=()=>{if(playing){goal=Math.round(t);stop();go(goal);return}if(t>10.9)t=0;playing=true;$('play').textContent='Pause';go(11)};
$('year').oninput=e=>{stop();go(+e.target.value)};
$('country').onchange=e=>pick(+e.target.value);
for(const id of['log','lin'])$(id).onclick=()=>{log=id==='log';$('log').setAttribute('aria-pressed',log);$('lin').setAttribute('aria-pressed',!log);draw()};
const near=e=>{const b=svg.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let m=30,h=null;for(const p of pts){const q=Math.hypot(p[0]-x,p[1]-y);if(q<m){m=q;h=p}}return h};
svg.onpointermove=e=>{const h=near(e),tip=$('tip');tip.hidden=!h;if(!h)return;const d=D[h[2]],y=Math.round(t);tip.innerHTML=`<b>${esc(d[0])}</b><br>${usd(d[2][y])}, ${d[1][y].toFixed(1)} years<br>${sg(gap(h[2],y))} against trend`;const w=tip.offsetWidth,q=tip.offsetHeight;tip.style.transform=`translate(${Math.max(0,Math.min(svg.clientWidth-w,h[0]-w/2))}px,${h[1]-q-14<0?h[1]+16:h[1]-q-14}px)`};
svg.onpointerleave=()=>$('tip').hidden=true;svg.onclick=e=>{const h=near(e);if(h)pick(h[2])};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('code').textContent);$('copy').textContent='Copied'}catch{$('copy').textContent='Select the code to copy it'}setTimeout(()=>$('copy').textContent='Copy code',1800)};
all();const ro=new ResizeObserver(()=>{draw();story();ranks()});ro.observe(svg);ro.observe($('ranks'));
}
