import test from "node:test";
import assert from "node:assert/strict";
import {initial,valid,rank,unrank,move,commit,undo} from "../site/model.mjs";
function enumeration(){
 const out=[];
 for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++)
  for(let d=0;d<6;d++)for(let e=0;e<6;e++)for(let f=0;f<6;f++){
   const p=[a,b,c,d,e,f];if(new Set(p).size===6)out.push(p);
  }
 return out;
}
test("All 720 ranks and inverse permutations against independent enumeration",()=>{
 const all=enumeration();assert.equal(all.length,720);
 all.forEach((p,index)=>{
  const r=rank(p);
  assert.equal(r.value,index);assert.deepEqual(unrank(index),p);
  assert.deepEqual(unrank(r.value),p);assert.equal(rank(unrank(index)).value,index);
  const digits=p.map((v,i)=>p.slice(i+1).filter(x=>x<v).length);
  assert.deepEqual(r.digits,digits);
  assert.equal(r.inversions,digits.reduce((sum,x)=>sum+x,0));
  for(let i=0;i<6;i++)for(const delta of [-1,1]){
   const a=[...p],j=i+delta;
   if(j>=0&&j<6)[a[i],a[j]]=[a[j],a[i]];
   assert.deepEqual(move(p,p[i],delta),a);
  }
 });
});
test("Boundary ranks and dense/null validation",()=>{
 assert.deepEqual(unrank(0),initial);
 assert.deepEqual(unrank(719),[5,4,3,2,1,0]);assert.equal(rank([5,4,3,2,1,0]).inversions,15);
 assert.equal(rank([1,0,2,3,4,5]).value,120);
 for(const p of [null,undefined,Array(6),[0,1,,3,4,5],[0,0,2,3,4,5],[0,1,2,3,4,6]]){
  assert.equal(valid(p),false);assert.throws(()=>rank(p),RangeError);
 }
 for(const r of [null,undefined,-1,720,1.5])assert.throws(()=>unrank(r),RangeError);
 assert.throws(()=>move(initial,6,1),RangeError);
});
test("Snapshot isolation, distinct Apply and bounded history",()=>{
 let applied=[...initial],history=[],draft=unrank(120);
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 draft[0]=5;assert.deepEqual(applied,unrank(120));
 ({applied,history}=commit(applied,unrank(120),history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,unrank(i),history));
 assert.equal(history.length,32);
});
