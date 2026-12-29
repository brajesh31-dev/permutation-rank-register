export const names=["A","B","C","D","E","F"];
export const initial=[0,1,2,3,4,5];
export const presets=[initial,[5,4,3,2,1,0],[1,0,2,3,4,5],[2,0,5,1,4,3]];
export const factorial=[1,1,2,6,24,120,720];
export const valid=p=>Array.isArray(p)&&p.length===6&&
 initial.every(i=>Object.hasOwn(p,i)&&Number.isInteger(p[i])&&p[i]>=0&&p[i]<=5)&&
 new Set(p).size===6;
export function rank(p){
 if(!valid(p))throw new RangeError("Use each of six tiles exactly once");
 let remaining=[...initial],value=0;
 const digits=[];
 for(let i=0;i<6;i++){
  const k=remaining.indexOf(p[i]);digits.push(k);
  value+=k*factorial[5-i];remaining.splice(k,1);
 }
 return {value,digits,inversions:digits.reduce((sum,d)=>sum+d,0)};
}
export function unrank(r){
 if(!Number.isInteger(r)||r<0||r>=720)throw new RangeError("Rank must be integer 0 through 719");
 const remaining=[...initial],p=[];
 for(let i=0;i<6;i++){
  const block=factorial[5-i],k=Math.floor(r/block);r%=block;
  p.push(remaining.splice(k,1)[0]);
 }
 return p;
}
export function move(p,tile,delta){
 if(!valid(p)||!Number.isInteger(tile)||tile<0||tile>5||![1,-1].includes(delta))
  throw new RangeError("Invalid tile move");
 const a=[...p],i=a.indexOf(tile),j=i+delta;
 if(j>=0&&j<6)[a[i],a[j]]=[a[j],a[i]];
 return a;
}
export const equal=(a,b)=>a.every((v,i)=>v===b[i]);
export function commit(applied,draft,history){
 rank(draft);
 return equal(applied,draft)?{applied,history}:
  {applied:[...draft],history:[...history,[...applied]].slice(-32)};
}
export function undo(applied,history){
 return history.length?{applied:[...history.at(-1)],history:history.slice(0,-1)}:
  {applied,history};
}
