(()=>{
const c=town.getContext('2d'),walls=[8,9,11,12,22,23,25,26],friends=[1,17,5],home=34
let pos,steps,left,trail,won,record,queue
const x=i=>i%7*32,y=i=>Math.floor(i/7)*32
const rect=(a,b,w,h,k)=>pix(c,a,b,w,h,k)
function path(a,z){
let q=[[a]],seen=new Set([a])
while(q.length){let p=q.shift(),v=p.at(-1);if(v===z)return p.slice(1)
for(let n of [v+1,v-1,v+7,v-7])if(n>=0&&n<35&&Math.abs(x(v)-x(n))<=32&&!walls.includes(n)&&!seen.has(n)){seen.add(n);q.push([...p,n])}}
return []}
const optimum=Math.min(...friends.flatMap(a=>friends.filter(i=>i!==a).map(b=>{let d=friends.find(i=>i!==a&&i!==b);return path(28,a).length+path(a,b).length+path(b,d).length+path(d,home).length})))
function draw(){
rect(0,0,224,160,'#b7dcbb')
for(let i=0;i<35;i++){
let a=x(i),b=y(i)
if(walls.includes(i)){
for(let j=0;j<2;j++){let u=a+3+14*j,v=b+4+j*6;rect(u+5,v+10,3,8,'#87536b');rect(u,v+5,13,9,'#438879');rect(u+2,v,9,11,'#6eb87f');rect(u+3,v+2,4,3,'#c5ed87');rect(u+8,v+7,3,3,'#ff9ab9')}continue}
rect(a,b,32,32,'#ffc8b9');rect(a+1,b+1,30,30,'#ffecd0')
if(trail.has(i))rect(a+14,b+14,4,4,'#e2809c')
if(i===home){rect(a+6,b+14,20,15,'#af628e');rect(a+8,b+14,16,13,'#fff8ea');rect(a+13,b+19,6,10,'#874784');for(let j=0;j<7;j++)rect(a+14-2*j,b+2*j+2,4+4*j,2,'#d34270');rect(a+14,b+10,4,4,'#ffe684')}
if(left.has(i)){let k=['#ff88ae','#a994ec','#ffbf4a'][friends.indexOf(i)]
rect(a+6,b+9,20,17,'#532650');rect(a+8,b+11,16,13,k);for(let j of [8,20]){rect(a+j,b+5,4,6,'#532650');rect(a+j+1,b+7,2,5,k);rect(a+j+1,b+16,2,3,'#532650')}rect(a+15,b+19,2,2,'#532650')}
}
c.imageSmoothingEnabled=false;c.drawImage(bot,x(pos)+2,y(pos)+1,28,30)
stats.textContent='♥ '+(3-left.size)+'/3  ·  '+steps+' steps'+(record?'  ·  Best '+record:'')
}
function reset(){clearInterval(queue);pos=28;steps=0;left=new Set(friends);trail=new Set();won=false;msg.textContent='Tap the paths or use arrow keys. Pick up all three kittens and take them home.';again.textContent='Restart';draw()}
function move(n){
if(won||path(pos,n).length!==1)return
trail.add(pos);pos=n;steps++
if(left.delete(n))msg.textContent=['Everyone’s aboard! Head for the pink roof.','Two friends on board. One more to find!','A tiny passenger! Let’s find the others.'][left.size]
if(pos===home){
if(left.size)msg.textContent='Someone’s still waiting. Let’s go back for them!'
else{won=true;record=Math.min(record||Infinity,steps);msg.textContent='Everyone’s home. Thanks for leaving no one behind. ♥ '+(steps===optimum?'Shortest route!':'Shortest possible route: '+optimum+' steps.');again.textContent='Play again'}}
draw()}
play.onclick=()=>{reset();trip.showModal()};again.onclick=reset;trip.onclose=()=>clearInterval(queue)
story.onclick=()=>{trip.close();route.showModal()}
town.onclick=e=>{let r=town.getBoundingClientRect(),i=Math.floor((e.clientX-r.left)*7/r.width)+7*Math.floor((e.clientY-r.top)*5/r.height);clearInterval(queue);let p=path(pos,i);queue=setInterval(()=>{if(p.length)move(p.shift());if(!p.length||won)clearInterval(queue)},95)}
trip.onkeydown=e=>{let d={ArrowUp:-7,ArrowDown:7,ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();clearInterval(queue);move(pos+d)}}
})()
