const ctx=(c,w,h)=>{c.width=w;c.height=h;return c.getContext('2d')}
function pix(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)}
const font={H:[17,17,17,31,17,17,17],E:[31,16,16,30,16,16,31],L:[16,16,16,16,16,16,31],O:[14,17,17,17,17,17,14],A:[14,17,17,31,17,17,17],N:[17,25,25,21,19,19,17],D:[30,17,17,17,17,17,30],W:[17,17,17,21,21,21,10],C:[15,16,16,16,16,16,15],M:[17,27,21,21,17,17,17],'*':[0,17,10,4,10,17,0]}
const g=ctx(title,258,66)
;[...'* HELLO AND *'].forEach((l,i)=>font[l]?.forEach((v,y)=>{for(let x=0;x<5;x++)if(v&(16>>x))pix(g,52+i*12+x*2,1+y*2,2,2,'#ffc3e4')}))
for(let d=7;d>=0;d--)[...'WELCOME'].forEach((l,i)=>font[l].forEach((v,y)=>{for(let x=0;x<5;x++)if(l==='O'?((x>0&&x<4)||(y>0&&y<6)):v&(16>>x))pix(g,4+i*36+x*6,24+y*5+d,7,6,d>5?'#642954':d?'#bd5084':['#fff6e8','#ffe2ed','#ffd4e8','#ffbbdb','#ffabcf','#ff94bf','#fa86b5'][y])}))
;[54,127,127,62,28,8].forEach((v,y)=>{for(let x=0;x<7;x++)if(v&(64>>x))pix(g,153+x*3,33+y*3,3,3,'#762450')})
const b=ctx(bot,32,34)
let colors=['','#48204c','#e65a93','#ffb7d5','#fff4eb','#853779','#ffdb83']
function box(x,y,w,h,k){pix(b,x,y,w,h,colors[k])}
function block(x,y,w,h,k){box(x,y,w,h,1);box(x+1,y+1,w-2,h-2,k)}
block(15,3,2,5,1);block(14,0,4,4,2);box(15,1,1,1,4)
block(2,11,28,7,2);block(5,6,22,15,3);box(7,5,18,2,1);box(7,6,18,2,4);box(6,8,2,9,4);block(8,9,16,10,1)
for(let x of [10,19]){box(x,13,3,1,4);box(x+1,12,1,1,4);box(x,15,2,1,2)}
box(15,15,2,1,3);block(9,20,14,10,4);block(6,23,4,6,3);block(22,23,4,6,3);block(9,29,6,4,3);block(17,29,6,4,3);block(7,19,18,5,2);box(8,20,15,1,3);block(23,21,5,9,2);box(24,27,3,1,3);box(14,25,1,1,2);box(16,25,1,1,2);box(14,26,3,1,2);box(15,27,1,1,2)
function landscape(){
let w=Math.max(180,Math.round(320*innerWidth/innerHeight)),c=ctx(sky,w,320),grad=c.createLinearGradient(0,0,0,320)
;['#211333','#482459','#965492','#fc95b4','#ffccaa','#533464','#241439'].forEach((v,i)=>grad.addColorStop([0,.32,.5,.64,.72,.74,1][i],v));c.fillStyle=grad;c.fillRect(0,0,w,320)
let seed=12,r=()=>((seed=seed*16807%2147483647)/2147483647)
for(let j=0;j<w*.55;j++){let x=r()*w,y=r()*194;pix(c,x,y,1,1,'#ffe2f5aa');if(j%13===0){pix(c,x-1,y,3,1,'#fff4cd');pix(c,x,y-2,1,5,'#fff4cd')}}
for(let j=0;j<45;j++){let x=r()*w,y=135+r()*78;for(let i=0;i<8;i++)pix(c,x+r()*40,y-r()*6,Math.floor(8+r()*23),2,'#ffd8df44')}
for(let n=0;n<3;n++)for(let x=0;x<w;x+=2){let y=204+n*10+Math.sin(x*.034+n)*7+Math.cos(x*.073)*3-36*Math.pow(Math.abs(2*x/w-1),2)+r()*2;pix(c,x,y,2,240-y,['#a45f99','#6d407e','#462957'][n]);if(n===2&&r()<.32){let h=4+r()*18;for(let j=0;j<h;j++)pix(c,x-Math.floor(j/5),y-h+j,1+2*Math.floor(j/5),2,'#462957')}}
pix(c,0,238,w,82,'#271637');c.strokeStyle='#aa548d99';c.lineWidth=.55
for(let i=-50;i<=50;i++){c.beginPath();c.moveTo(w/2+i*9,238);c.lineTo(w/2+i*54,320);c.stroke()}
for(let i=0;i<12;i++)pix(c,0,238+i*i,w,1,'#ac51966b')
}
onresize=landscape;landscape()
let names=['About Me','Projects','AI Lab','Contact'],idx=1,visited=new Set(),nav=document.querySelector('nav')
function select(i){idx=(i+names.length)%names.length;[...nav.children].forEach((el,j)=>el.classList.toggle('chosen',j===idx))}
function openTab(i){select(i);visited.add(i);nav.children[i].classList.add('seen');count.textContent='EXPLORED '+visited.size+' / '+names.length;caption.textContent=i===0?'about.txt - Notepad':names[i]==='AI Lab'?'ai-lab — build log':'♥ '+names[i]+'.exe';panel.querySelectorAll('section,footer').forEach(el=>el.hidden=el.id!==(i===0?"about":names[i].toLowerCase().replace(' ','-')));panel.showModal();panel.scrollTop=0}
names.forEach((name,i)=>{let el=document.createElement('button');el.textContent=name;el.onclick=()=>openTab(i);nav.append(el)})
select(1);start.onclick=()=>openTab(idx)
const lines=['Hi! ♥','Bip bop!','♥ ♥ ♥','Zero bugs today!','You found me!','Sending you a byte of love ♥','Beep! Need a hug?']
let line=0,hideSpeech
pet.onclick=()=>{
 clearTimeout(hideSpeech)
 speech.textContent=lines[line++ % lines.length]
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)bot.animate([{transform:'translateY(0)'},{transform:'translateY(-8px) rotate(6deg)'},{transform:'translateY(0)'}],320)
 hideSpeech=setTimeout(()=>speech.textContent='',3200)
}
saveNote.onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([paper.innerText],{type:'text/plain;charset=utf-8'}))
 a.download='about.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
copyNote.onclick=async()=>{
 try{await navigator.clipboard.writeText(paper.innerText);copyNote.textContent='Copied!'}
 catch{getSelection().selectAllChildren(paper);copyNote.textContent='Ctrl+C'}
 setTimeout(()=>copyNote.textContent='Copy',1800)
}
zoomNote.onclick=()=>{
 const big=paper.classList.toggle('big')
 zoomNote.textContent=big?'Zoom −':'Zoom +';zoomNote.setAttribute('aria-pressed',big)
}
onkeydown=e=>{if(panel.open||route.open||trip.open)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(idx+(e.key==='ArrowRight'?1:-1));nav.children[idx].focus()}else if(e.key==='Enter'&&e.target===document.body)openTab(idx)}
