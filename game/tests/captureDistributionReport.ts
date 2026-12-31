import {writeFileSync} from "node:fs";
import {worlds} from "../src/worlds";
import {dist,water,pt} from "../src/map";
import {oldCaptureSave} from "./captureDistributionFixture";
const cases=[];
for(const id of ["frontier","district"] as const){
 const w=worlds[id],old=oldCaptureSave(id).state.supply!.nodes;
 const coverage=(nodes:typeof old)=>{const a=[];for(let x=-w.bound;x<=w.bound;x+=w.extent/16)for(let z=-w.bound;z<=w.bound;z+=w.extent/16)if(!water(x,z,0,w))a.push(Math.min(...nodes.map(n=>dist(pt(x,z),n))));return {samples:a.length,mean:a.reduce((a,b)=>a+b,0)/a.length,max:Math.max(...a)};};
 cases.push({id,name:w.name,extent:w.extent,river:w.river,roads:w.roads,crossings:w.crossings,sites:w.sites,nodes:w.sectors,links:w.links,resourceScale:w.sectorScale,coverage:{before:coverage(old),after:coverage(w.sectors! as typeof old)}});
}
writeFileSync("reports/capture-distribution-layout.json",JSON.stringify(cases,null,2));
