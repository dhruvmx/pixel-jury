const base={Plus:[3,10,17,21,22,23,24,25,26,27,31,38,45],Cross:[0,6,8,12,16,18,24,30,32,36,40,42,48],Box:[8,9,10,11,12,15,19,22,26,29,33,36,37,38,39,40]}
const data=Object.entries(base).flatMap(([label,x])=>[x,x.slice(1),x.slice(0,-1)].map(a=>({label,x:a})))
const examples=[{title:'Bent plus',x:[...base.Plus.slice(1),2,4],limit:4},{title:'Strict gate',x:[...base.Plus.slice(1),2,4],limit:1},{title:'Unknown',x:[0,1,2,3,4,5,6,13,20,27,34,41,48],limit:4},{title:'Open box',x:base.Box.slice(2),limit:4},{title:'Cross',x:base.Cross,limit:4}]
function vote(x,bank,limit){
 const near=bank.map(r=>({...r,d:x.filter(n=>!r.x.includes(n)).length+r.x.filter(n=>!x.includes(n)).length})).sort((a,b)=>a.d-b.d).slice(0,3)
 const best=near.find(r=>near.filter(e=>e.label===r.label).length>=2)
 return {near,label:x.length&&best&&best.d<=limit?best.label:'Unsure'}
}
function grid(x,color='#3631c0'){
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 350">'
 for(let i=0;i<49;i++)s+='<rect x="'+(i%7*50+2)+'" y="'+(Math.floor(i/7)*50+2)+'" width="46" height="46" rx="7" fill="'+(x.includes(i)?color:'#E8E9F3')+'"/>'
 return s+'</svg>'
}
if(typeof module!=='undefined')module.exports={data,examples,vote,grid}
