const fs = require("node:fs");
const vm = require("node:vm");
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const core = html.match(/<script id="nutrition-core">([\s\S]*?)<\/script>/)[1];
const sandbox = {};
vm.runInNewContext(core, sandbox);
const {evaluate, catalog, eligible} = sandbox.NutritionNE;
const base = {years:4,months:0,weight:16,gut:"healthy",context:"usual",density:"iso",fiber:"no",family:""};
const run = changes => evaluate({...base,...changes});
const names = r => Array.from(r.items || [], p=>p.name);
test("branche pédiatrique standard",()=>assert.deepEqual(names(run({})),["Nutrini","Sondalis Junior Standard"]));
test("nourrisson et situations non couvertes",()=>{
 assert.deepEqual(names(run({years:0,months:8,weight:8})),["Infatrini","Infasource"]);
 assert.equal(run({years:0,months:8,weight:8,density:"hyper"}).stage,"review");
 assert.equal(run({years:0,months:8,weight:8,gut:"altered"}).stage,"review");
});
test("seuils de poids et concordance avec l’âge",()=>{
 for (const weight of [8,20]) assert.equal(run({weight}).family,"pediatric");
 for (const weight of [7.9,20.1,21,21.1,null]) assert.equal(run({weight}).stage,"family");
 assert.equal(run({years:7,weight:21}).stage,"family");
 assert.equal(run({years:7,weight:21.1}).family,"adult");
 assert.equal(run({years:7,weight:null,family:"pediatric"}).family,"pediatric");
 assert.equal(run({years:4,weight:null,family:"adult"}).stage,"family");
});
test("âges stricts des références adultes",()=>{
 const adult = {years:10,weight:35};
 assert.deepEqual(names(run(adult)),["Fresubin Original"]);
 assert.deepEqual(names(run({...adult,years:11})),["Fresubin Original","Sondalis Standard"]);
 assert.equal(eligible({min:17,max:null},16),false);
 assert.equal(eligible({min:17,max:null},17),true);
});
test("situations particulières",()=>{
 assert.equal(run({context:"glycemia",years:10,weight:35}).stage,"review");
 assert.deepEqual(names(run({context:"glycemia",years:11,weight:35})),["Sondalis G"]);
 assert.deepEqual(names(run({context:"diarrhea",years:11,weight:35})),["Sondalis T Energy"]);
 assert.equal(run({context:"other"}).stage,"review");
 assert.equal(run({gut:"unknown"}).stage,"review");
});
test("tube altéré, indisponibilités et âge incertain",()=>{
 const r=run({gut:"altered",density:"hyper"});
 assert.equal(r.items.length,2);
 assert.ok(Array.from(r.items).every(p=>p.unavailable));
 const adult=run({gut:"altered",density:"hyper",years:17,weight:60});
 assert.equal(adult.items[1].review,true);
 assert.equal(adult.items[1].name,"Peptamen HN");
});
test("toutes les catégories et références sont définies",()=>{
 const keys=new Set();
 for(const row of catalog){
  const key=row.key+"|"+row.family;
  assert.ok(!keys.has(key),key);keys.add(key);
  assert.ok(row.items.length);
  for(const p of row.items){assert.ok(p.name&&p.age);assert.ok(p.max===null||p.max>=p.min)}
 }
 for(const gut of ["healthy","altered"])for(const density of ["iso","hyper"])
  for(const fiber of ["yes","no"])for(const [years,weight] of [[4,16],[12,40],[20,60]]){
   const r=run({gut,density,fiber,years,weight});
   assert.equal(r.stage,"done");
   assert.ok(Array.from(r.items).every(p=>eligible(p,years)));
  }
});
test("saisie incomplète ou invalide",()=>{
 assert.equal(run({years:null}).stage,"age");
 assert.equal(run({months:12}).stage,"age");
 assert.equal(run({weight:-1}).stage,"weight");
 assert.equal(run({density:"unknown"}).stage,"review");
 assert.equal(run({fiber:"unknown"}).stage,"review");
});
