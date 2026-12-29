import {names,initial,presets,factorial,rank,unrank,move,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied=[...initial],draft=[...initial],history=[],draftRank=0,tile=0;
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
const format=p=>p.map(i=>names[i]).join(" ");
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function map(id,p){
 const svg=$(id);svg.replaceChildren();
 if(!p)return;
 for(let symbol=0;symbol<6;symbol++){
  const x=30+60*symbol,y=30+60*p.indexOf(symbol);
  svg.append(node("path",{d:"M "+x+" 30 C "+x+" 85 "+y+" 75 "+y+" 130",
   class:"ribbon r-"+symbol,"data-tile":names[symbol],"data-slot":p.indexOf(symbol)}));
 }
 initial.forEach((v,i)=>{
  const x=30+60*i;
  const a=node("text",{x,y:22,"text-anchor":"middle"});a.textContent=names[v];svg.append(a);
  const b=node("text",{x,y:149,"text-anchor":"middle"});b.textContent=names[p[i]];svg.append(b);
 });
}
function tiles(id,p){
 $(id).replaceChildren();
 for(const i of p||[]){
  const t=document.createElement("span");t.className="tile r-"+i;
  t.textContent=names[i];$(id).append(t);
 }
}
function receipt(p,r){return format(p)+" · rank "+r.value+" · inversions "+r.inversions;}
function table(p,r){
 $("rows").replaceChildren();
 for(let i=0;i<6;i++){
  const tr=document.createElement("tr");
  for(const v of [names[p[i]],r.digits[i],factorial[5-i],r.digits[i]*factorial[5-i]]){
   const td=document.createElement("td");td.textContent=v;tr.append(td);
  }
  $("rows").append(tr);
 }
}
function sync(){$("rank").value=String(draftRank);$("tile").value=String(tile);}
function refresh(message){
 const a=rank(applied);map("map",applied);tiles("tiles",applied);table(applied,a);
 text("applied-receipt",receipt(applied,a));
 text("inverse-receipt","Unrank "+a.value+" → "+format(unrank(a.value)));
 const valid=Number.isInteger(draftRank)&&draftRank>=0&&draftRank<720;
 if(valid){
  const d=rank(draft);
  map("draft-map",draft);tiles("draft-tiles",draft);
  text("draft-receipt",receipt(draft,d));text("status",message);
  $("earlier").disabled=draft.indexOf(tile)===0;$("later").disabled=draft.indexOf(tile)===5;
  $("apply").disabled=equal(applied,draft);
 }else{
  map("draft-map",null);tiles("draft-tiles",null);text("draft-receipt","Invalid draft rank");
  text("status","Enter an integer from 0 through 719");
  $("apply").disabled=true;$("earlier").disabled=true;$("later").disabled=true;
 }
 $("undo").disabled=history.length===0;text("history",history.length);
}
names.forEach((n,i)=>{
 const o=document.createElement("option");o.value=String(i);o.textContent=n;$("tile").append(o);
});
$("rank").addEventListener("input",()=>{
 draftRank=$("rank").value===""?NaN:Number($("rank").value);
 if(Number.isInteger(draftRank)&&draftRank>=0&&draftRank<720)draft=unrank(draftRank);
 refresh("Draft unranked");
});
$("tile").addEventListener("change",()=>{tile=Number($("tile").value);refresh("Tile selected");});
for(const [id,delta] of [["earlier",-1],["later",1]]){
 $(id).addEventListener("click",()=>{
  draft=move(draft,tile,delta);draftRank=rank(draft).value;sync();refresh("Draft moved");
 });
}
presets.forEach((p,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;b.textContent=format(p);
 b.addEventListener("click",()=>{draft=[...p];draftRank=rank(draft).value;sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft=[...applied];draftRank=rank(draft).value;
 sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied=[...initial];draft=[...initial];history=[];draftRank=0;tile=0;sync();refresh("Reset");
});
sync();refresh("Ready");
