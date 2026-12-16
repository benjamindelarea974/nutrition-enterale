const fs=require("node:fs");
const vm=require("node:vm");
const test=require("node:test");
const assert=require("node:assert/strict");
const path=require("node:path");
const html=fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
const box={};
for(const id of ["nutrition-core","calculations-core"])
 vm.runInNewContext(html.match(new RegExp('<script id="'+id+'">([\\s\\S]*?)<\\/script>'))[1],box);
const {schofield,intake,compositions}=box.NutritionCalc;
const base={sex:"male",years:8,months:6,weight:30,mode:"weight",height:null,ulna:null};
const calc=(changes={})=>schofield({...base,...changes});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
test("Schofield poids seul, bornes d’âge et sexe",()=>{
 close(calc({years:2,months:11,weight:12}).bmr,59.5*12-30.3);
 close(calc({years:3,months:0,weight:15,sex:"female"}).bmr,20.3*15+486);
 close(calc({years:10,months:0,weight:35}).bmr,17.7*35+658);
 close(calc({years:17,months:11,weight:50,sex:"female"}).bmr,13.4*50+692);
});
test("taille mesurée et estimation par ulna",()=>{
 const r=calc({mode:"ulna",ulna:20});
 const h=4.605*20+1.308*8.5+28.003;
 close(r.height,h);close(r.bmr,19.59*30+1.303*h+414.9);assert.equal(r.estimated,true);
 const f=calc({sex:"female",mode:"ulna",ulna:20,years:5,months:4});
 close(f.height,4.459*20+1.315*(5+4/12)+31.485);
 close(calc({mode:"height",height:135,years:10,months:0}).bmr,16.25*30+1.372*135+515.5);
 close(calc({mode:"height",height:75,years:1,months:0,sex:"female",weight:10}).bmr,16.252*10+10.232*75-413.5);
});
test("saisie invalide et limites de Gauld",()=>{
 assert.ok(calc({mode:"ulna",ulna:20,years:5,months:3}).error);
 assert.ok(calc({mode:"ulna",ulna:0}).error);
 assert.ok(calc({years:18}).error);
 assert.ok(calc({weight:null}).error);
 assert.ok(calc({sex:""}).error);
 assert.ok(calc({mode:"height",height:NaN}).error);
 assert.ok(calc({months:12}).error);
});
test("apports à partir du volume et de la composition",()=>{
 const r=intake(800,compositions["Peptamen"].v);
 assert.deepEqual(Array.from(r.values),[800,101.6,32,29.6]);
 assert.deepEqual(Array.from(intake(0,[100,10,3,4]).values),[0,0,0,0]);
 assert.ok(intake(null,[100,10,3,4]).error);
 assert.ok(intake(100,[100,null,3,4]).error);
 assert.ok(intake(100,[0,10,3,4]).error);
 assert.ok(intake(-1,[100,10,3,4]).error);
});
test("composition documentée pour chaque référence préremplie",()=>{
 const names=new Set(box.NutritionNE.catalog.flatMap(r=>r.items.map(p=>p.name)));
 for(const [name,record] of Object.entries(compositions)){
  assert.ok(names.has(name),name);
  assert.equal(record.v.length,4);
  assert.ok(record.v.every(n=>Number.isFinite(n)&&n>=0),name);
  assert.ok(record.v[0]>0&&record.url.startsWith("https://"),name);
 }
 assert.ok(names.has("Peptamen Junior Energy"));
 assert.equal(compositions["Peptamen Junior Energy"],undefined);
});
