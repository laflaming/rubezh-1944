import { chromium } from "playwright";
import { createServer } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const server=await createServer({server:{host:"127.0.0.1",port:5328,hmr:false},logLevel:"error"});await server.listen();
let browser;const rows=[];
try{
  browser=await chromium.launch({executablePath:"/usr/bin/chromium",args:["--no-sandbox","--enable-unsafe-swiftshader"]});await mkdir("reports",{recursive:true});
  for(const [world,ally,player,width,height]of[["farmland",2,0,740,360],["railway",0,1,390,844]]){
    const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});const errors=[];p.setDefaultTimeout(45000);
    p.on("pageerror",e=>errors.push(e.message));p.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
    await p.addInitScript(()=>localStorage.setItem("rubezh.preferences.v1",JSON.stringify({quality:0,muted:true})));
    await p.goto(server.resolvedUrls.local[0]);await p.waitForSelector("#boot",{state:"detached"});
    const prepared=await p.evaluate(async({world,ally,player})=>{
      const {combinedArmy}=await import("/tests/combinedArmsFixture.ts"),{snapshot,storeMatch}=await import("/src/save.ts"),{alive,center}=await import("/src/units.ts");
      const config={world,ally,player,mode:"supply",profile:"long",seed:19440903};const {g,view}=combinedArmy(config);
      for(let tick=0;tick<1600;tick++){if(tick%25===0)g.think(player);g.step();if(g.winner>=0)throw new Error("Бой закончился до контрольной точки");}
      const contacts=g.contacts(player),own=g.side(player),point=contacts.length?center(contacts[0]):center(own.slice().sort((a,b)=>Math.abs(center(a).z)-Math.abs(center(b).z))[0]);
      view.x=point.x;view.z=point.z;view.zoom=55;view.selected=[own.find(s=>s.engineer)?.id??own[0].id];
      await storeMatch("manual",snapshot(g,view));
      return {time:g.time,records:g.squads.length,live:own.flatMap(alive).length,roles:g.squads.filter(s=>s.mortar||s.atGun||s.engineer).length};
    },{world,ally,player});
    const load=async()=>{await p.reload();await p.tap("#manual");await p.waitForSelector("#pause",{state:"visible"});};
    const save=async()=>{await p.tap("#pause");await p.tap("#save");await p.waitForFunction(()=>document.getElementById("save").textContent==="Сохранено");return p.evaluate(async()=>(await import("/src/save.ts")).readMatch("manual"));};
    await load();await p.screenshot({path:`reports/combined-arms-${world}-${width}.png`});const saved=await save();
    assert.equal(saved.state.worldId,world);assert(saved.state.time>=prepared.time);assert(saved.state.squads.length>=prepared.records);
    assert(saved.state.squads.some(s=>s.mortar));assert(saved.state.squads.some(s=>s.atGun));assert(saved.state.squads.some(s=>s.engineer));
    await load();const restored=await save();assert.equal(restored.state.worldId,world);assert(restored.state.time>=saved.state.time);assert(restored.state.squads.length>=saved.state.squads.length);
    for(const bank of restored.state.supply.teams)assert(bank.men>=0&&bank.ammo>=0&&bank.fuel>=0);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);
    rows.push({world,ally,player,width,height,prepared,loaded:true,saved:true,reloaded:true,errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
  }
  await writeFile("reports/combined-arms-browser.json",JSON.stringify(rows,null,2));
}finally{await browser?.close();await server.close();}
