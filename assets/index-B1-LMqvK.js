(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ip=["Южный склад","Северный склад","Брод З","Мост","Брод В"],Lp=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],Bt={farmland:Qu("farmland",120,72),railway:Qu("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:Ip},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function Qu(n,e,t){const i=e-24,r=e===120?52:68;return{id:n,name:n==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:n==="farmland",crossings:[-t,0,t],bridges:n==="farmland"?[-t,t]:[],allies:2,roads:[[0,-e+8,0,e-8],[-t,-i,-t,i],[t,-i,t,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-t,0,t,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-t-15,r],[t+15,-r],[-t+20,-r],[t-20,r],[-22,i-7],[22,-i+7],[-t-15,-22],[t+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-t,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:t,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:Lp.map(([s,o])=>[s,o]),description:n==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const Vh=new WeakMap,nt=n=>Vh.get(n)??Bt.crossing;function ps(n,e){return Vh.set(n,typeof e=="string"?Bt[e]:e),n}const po=(n,e)=>ps(e,nt(n)),Dp=n=>[{x:0,z:n.base},{x:0,z:-n.base}];class Up{items=[];serial=0;get length(){return this.items.length}less(e,t){return e.value.f<t.value.f||e.value.f===t.value.f&&e.serial<t.serial}push(e){const t={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(t);r>0;){const s=r-1>>1;if(!this.less(t,i[s]))break;i[r]=i[s],r=s}i[r]=t}pop(){const e=this.items,t=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return t.value}}const V=(n,e)=>({x:n,z:e}),I=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function De(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function Gh(n,e,t=0,i=Bt.crossing){return i.river&&Math.abs(e)<2.7+t&&!i.crossings.some(r=>Math.abs(n-r)<=(i.bridges.includes(r)?3.4:3)-t)}function Wh(n){let e=De(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,De(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function Xh(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const di=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function dt(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const h of t){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||i&&t[i.index]===h&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===h&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const f=h.x-n.x,u=h.z-n.z,d=h.w/2,m=h.d/2;if(!s&&Math.abs(f)>=d||!o&&Math.abs(u)>=m)continue;const v=s?(f-Math.sign(s)*d)/s:0,g=s?(f+Math.sign(s)*d)/s:1,p=o?(u-Math.sign(o)*m)/o:0,_=o?(u+Math.sign(o)*m)/o:1;if(Math.max(0,v,p)<Math.min(1,g,_))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(I(n,e)*2),l=De(n.x,n.z)+1.5,c=De(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(De(n.x+f*s,n.z+f*o)>l+(c-l)*f)return!1}return!0}const ef=new WeakMap,Np=[];function tu(n,e,t){if(t>2||e.length<12)return e;let i=ef.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},ef.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??Np}function Et(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=nt(e).bound&&!Gh(n.x,n.z,t,nt(e))&&!tu(n,e,t).some(i=>i.hp>0&&di(n,i,t))}function za(n,e){return e.some(t=>I(t,n)<(t.clearance??.95))}function ms(n,e,t=[],i=.32,r){const s=Math.round(n.x),o=Math.round(n.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;const f=V(s+c,o+h);Et(f,e,i)&&!za(f,t)&&(!l||I(f,n)<I(l,n)||r&&I(f,n)===I(l,n)&&I(f,r)<I(l,r))&&(l=f)}if(l)return l}return n}function Lr(n,e,t,i=.32,r=1/0){const s=d=>d.z*1024+d.x,o=ms(n,t,[],i),a=r===1/0?0:I(n,o);if(a>r)return[];e=ms(e,t,[],i);const l=new Up,c=new Map,h=new Map([[s(o),a]]);let f=o;for(l.push({p:o,g:a,f:a});l.length;){const{p:d,g:m}=l.pop();if(!(m>h.get(s(d)))){if(I(d,e)<I(f,e)&&(f=d),I(f,e)<.72||i<1&&m>I(n,e)+22&&I(f,e)<6)break;for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++){const p=V(d.x+v,d.z+g),_=m+Math.hypot(v,g);r!==1/0&&_+I(p,e)>r||(h.get(s(p))??1/0)<=_||!Et(p,t,i)||v*g&&(!Et(V(d.x,p.z),t,i)||!Et(V(p.x,d.z),t,i))||(c.set(s(p),d),h.set(s(p),_),l.push({p,g:_,f:_+I(p,e)}))}}}let u=[];for(;c.has(s(f));)u.unshift(f),f=c.get(s(f));return I(n,o)>.42&&u.unshift(o),u}function qh(n,e,[t,i,r,s]){const o=r-t,a=s-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-l*o,e-i-l*a)}function Fp(n){if(n==="crossing")return[];const e=[];for(const t of Bt[n].crossings)for(const i of[-1,1]){const r=n==="railway"&&t===0?20:0;e.push({x:t+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:t+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:t+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const zp=n=>JSON.stringify(n.map(({kind:e,x:t,z:i,w:r,d:s})=>[e,t,i,r,s]));function nu(n="crossing"){if(n==="crossing")return ps(Xh(),n);const e=Bt[n],t=ps([],n);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723}[n];const r=()=>(i=i*16807%2147483647)/2147483647,s=(f,u,d=4.5)=>e.roads.some(m=>qh(f,u,m)<d),o=(f,u)=>n==="railway"&&Math.abs(f)<25&&Math.abs(u)<94||!!e.sectors?.some(d=>Math.hypot(d.x-f,d.z-u)<9)||Math.abs(f)<12&&Math.abs(u)>e.hub-4&&Math.abs(u)<e.base+2||Math.hypot(f,u-e.hub)<8||Math.hypot(f,u+e.hub)<8||Math.hypot(f,u-e.base)<10||Math.hypot(f,u+e.base)<10||e.crossings.some(d=>Math.hypot(f-d,u)<7),a=(f,u,d,m,v,g)=>t.push({...V(u,d),kind:f,w:m,d:v,hp:g});for(const[f,u]of e.villages)for(const[d,m]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const v=f+d,g=u+m;s(v,g,7)||o(v,g)||Math.max(Math.abs(v),Math.abs(g))>e.bound-7||(a("house",v,g,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(v,g+6,3)||a("wall",v,g+6,6,.6,105),s(v-6,g,3)||a("fence",v-6,g,.32,7,42))}const l=Fp(n),c=l.filter(f=>f.kind==="house");for(let f=t.length-1;f>=0;f--){const u=t[f];(u.kind==="wall"||u.kind==="fence")&&c.some(d=>Math.abs(d.x-u.x)<(d.w+u.w)/2+2&&Math.abs(d.z-u.z)<(d.d+u.d)/2+2)&&t.splice(f,1)}t.push(...l);const h={valley:190,forest:330,farmland:250,railway:420}[n];for(let f=0,u=0;f<h&&u<8e3;u++){const d=Math.round((r()*2-1)*(e.bound-3)),m=Math.round((r()*2-1)*(e.bound-3));s(d,m)||o(d,m)||e.river&&Math.abs(m)<7||t.some(v=>di(V(d,m),v,2.4))||(a("tree",d,m,1,1,65),f++)}return t}const da=["США","Германия","СССР"];function Xe(n){return n.army??n.team}function Vl(n,e){return n===2||e===(n===1?"heavy":"destroyer")}const ji=9,iu=79,fi={min:.74,width:.55},Js=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],Op=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],kp=n=>n===1?"heavy":"destroyer",Oa=(n,e)=>e==="carrier"||n===2&&e==="scout",Bp={armor:Op,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function it(n,e="armor"){return n===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:n===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:Bp[e][n]}const Yh=n=>n==="scout"?40:30,pt=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,Hs={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4},$h={heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},oi={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},Pn=oi.spread+$h.barrage.splash,Hp={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},Vp=1.2;function jh(n="armor",e){const t=Hp[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=Vp}const tf=new WeakMap;function Fr(n,e="armor"){let t=tf.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},tf.set(n,t));let i=t.types.get(e);return i||(i=po(n,n.filter(r=>!jh(e,r))),t.types.set(e,i)),i}function Qi(n,e,t,i,r,s=1/0){return Lr(n,e,Fr(t,i),r,s)}function nr(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function nf(n,e,t){return po(e,[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=pt(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function rf(n,e,t){nr(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??Qi(n.men[0],n.goal,e,n.vehicle.kind,pt(n.vehicle.kind))}function Gp(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=pt(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+pt(e.vehicle.kind)+.7),h=r.filter(p=>p!==n&&p!==e&&p.team===n.team&&p.vehicle),f=po(t,[...t,...h.map(p=>({x:p.men[0].x,z:p.men[0].z,w:2*pt(p.vehicle.kind),d:2*pt(p.vehicle.kind),kind:"hull",hp:1}))]),u=p=>h.some(_=>{const x=a+pt(_.vehicle.kind)+.3;return I(p,_.men[0])<x||_.vehicle.traffic&&I(p,_.vehicle.traffic.bay)<x});let d,m=[],v=1/0;for(const p of[-1,1])for(const _ of[5,7,9,11]){const x=V(i+p*c,l*_);if(u(x)||!Et(x,Fr(t,s.kind),a))continue;const M=Qi(o,x,f,s.kind,a);if(I(M.at(-1)??o,x)>.5||M.some(E=>E.z*l<0))continue;const b=M.length+I(o,x);b<v&&(v=b,d=x,m=M)}if(!d)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:d,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=m;const g=m[0]??d;return s.reverse=(g.x-o.x)*Math.sin(o.angle)+(g.z-o.z)*Math.cos(o.angle)<0,!0}function Wp(n,e,t,i){const r=n.vehicle,s=n.men[0],o=pt(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(I(r.recovery,n.goal)>.1||I(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!r.repair&&r.trafficDelay<=0&&(s.route=Qi(s,n.goal,nf(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const d=e.find(m=>m.id===a.other&&m.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,I(n.goal,a.goal)>.1||!d||d.men[0].hp<=0||r.repair||a.elapsed>28)return rf(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&I(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const m=d.men[0].z*a.sign>=a.bay.z*a.sign+pt(d.vehicle.kind)-.1;if(a.retry<=0&&(m||!d.men[0].route.length)&&I(s,d.men[0])>o+pt(d.vehicle.kind)+.3){a.retry=.35;const v=Qi(s,n.goal,nf(n,t,e),r.kind,o),g=v.find(p=>Math.abs(p.z)<3);if(g&&Math.abs(g.x-a.lane)<3&&I(v.at(-1)??s,n.goal)<.75)return rf(n,t,v),!1}return!0}return!1}if(e.find(d=>d.men[0].hp>0&&d.vehicle?.traffic?.other===n.id&&d.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0||Math.abs(s.z)>7)return!1;const c=nt(t).crossings.find(d=>Math.abs(s.x-d)<2);if(c==null)return!1;const h=e.find(d=>d!==n&&d.team===n.team&&d.vehicle&&!d.vehicle.traffic&&(d.vehicle.trafficDelay??0)<=0&&!d.vehicle.repair&&d.men[0].hp>0&&d.men[0].route.length&&Math.abs(d.men[0].x-c)<2&&d.men[0].z*s.z<0&&s.z*n.goal.z<0&&d.men[0].z*d.goal.z<0&&(n.goal.z-s.z)*(d.goal.z-d.men[0].z)<0&&I(s,d.men[0])<o+pt(d.vehicle.kind)+3);if(!h)return!1;const f=n.id>h.id?n:h,u=f===n?h:n;return Gp(f,u,t,c,e)?n===u:(f.vehicle.trafficDelay=1,!1)}const ru={range:23,damage:15,mag:24,delay:1.75},br=1.6,Gl=3.7;function Ss(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function su(n){return n.setup>=br&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function Qn(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function Xp(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=Ss(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(Qn(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){Qn(n);return}if(n.setup<br){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,br-n.setup))}return n.setup=Math.min(br,n.setup+e),n.setup>=br&&(n.retrieval=void 0),su(n)?i:void 0}const Kh=Math.PI/4;function Zh(n,e,t){const i=I(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(Kh)-1e-9}function Wl(n,e){const t=n.men.filter(a=>a.hp>0),i=Ss(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||I(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&Qn(n),n.axis=o,!0}function qp(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*Kh/32,o=Math.sin(s),a=Math.cos(s),l=h=>V(n.x+h*o,n.z+h*a);let c=ru.range;if(!dt(n,l(c),t)){let h=0;for(let f=0;f<9;f++){const u=(h+c)/2;dt(n,l(u),t)?h=u:c=u}c=h}i.push(l(c))}return i}function pa(n){return n.xp>=12?2:n.xp>=5?1:0}function Yp(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=pa(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function $p(n){return(1+.045*pa(n))*(.7+.3*n.morale)}function Rn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function jp(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){Rn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&I(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function Jh(n,e){const t=ce(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&I(t,i)<17).sort((i,r)=>I(t,i)-I(t,r))[0]}function Er(n,e){return V(n.x+e*(n.w/2+1),n.z)}function ou(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.carrier!=null||e.house!=null||!j(e).length)return"Вход недоступен";if(n.squads.some(l=>l.house===i&&j(l).length&&l.team===e.team))return"Дом занят";const r=ce(e),s=[1,-1].filter(l=>Et(Er(t,l),n.blocks)).sort((l,c)=>I(r,Er(t,l))-I(r,Er(t,c)))[0];if(!s)return"Вход закрыт";const o=Er(t,s),a=j(e).map(l=>Lr(l,o,n.blocks));return a.some((l,c)=>I(l.at(-1)??j(e)[c],o)>1.3)?"Нет пути":(Rn(e),e.mg&&Qn(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,j(e).forEach((l,c)=>l.route=a[c]),"")}function gs(n,e,t){if(n.house==null)return;n.mg&&Qn(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;Et(Er(i,o),e)&&(n.entry=o)}for(const o of j(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=ms(Er(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=ce(n)}function sf(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=j(e);if(!t||t.hp<=0||!i.length){gs(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>I(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&j(s).length)){gs(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Wh(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=ce(e))}}function Kp(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>j(e).some(a=>j(o).some(l=>I(a,l)<17&&dt(a,l,n.blocks)))))?!0:(gs(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||j(e).length<3)return!1;const r=ce(e);if(I(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||I(o,i)>13||I(r,o)>8||![1,-1].some(c=>I(r,Er(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&j(c).some(h=>I(l,h)<15&&dt(l,h,n.blocks)))&&!ou(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function Zp(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=tu(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&di(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),h=Math.cos(n.angle);e.men.some(f=>f!==n&&f.hp>0&&Math.abs((f.x-n.x)*h-(f.z-n.z)*c)<.48&&Math.abs((f.x-n.x)*c+(f.z-n.z)*h)<1.85)&&(o=1);for(const f of[-1,-.5,.5])if(!Et(V(n.x+f*c,n.z+f*h),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function Qh(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function Jp(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function Zo(n){return Jp(n.pose)+(n.port?n.port.floor-De(n.x,n.z):0)}function of(n){return n.port?{...V(n.x,n.z),port:n.port}:V(n.x,n.z)}function Qp(n,e,t,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(n.level!==2)return o.coverMove=void 0,!1;const l=t.filter(x=>x.vehicle&&it(Xe(x),x.vehicle.kind).penetration>0),c=x=>l.some(M=>{const b=M.men[0],E=pt(o.kind)+.4;return[x,V(x.x+E,x.z),V(x.x-E,x.z),V(x.x,x.z+E),V(x.x,x.z-E)].some(A=>dt(A,b,n.blocks))}),h=o.coverMove;if(h){if(!h.service&&h.until>n.time&&n.blocks[h.block]?.hp>0&&I(e.goal,h.point)<1.3&&s(h.point)&&!a.route.some(x=>n.shells.some(M=>M.kind==="barrage"&&M.age>0&&I(x,M.from)<Pn+1))&&!c(h.point)&&(a.route.length||I(a,h.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||n.time<(o.coverAfter??0))return!1;const f=it(Xe(e),o.kind),u=f.penetration*(fi.min+fi.width*.5),d=l.filter(x=>{const M=x.men[0],b=it(Xe(x),x.vehicle.kind);return M.hp>f.damage&&I(a,M)<b.range+2&&dt(a,M,n.blocks)&&b.armor[go(M,a)]>u}).sort((x,M)=>I(a,x.men[0])-I(a,M.men[0]))[0];if(!d)return!1;o.coverAfter=n.time+5;const m=n.blocks.map((x,M)=>({b:x,index:M})).filter(({b:x})=>x.kind==="house"&&x.hp>0&&I(a,x)<24).sort((x,M)=>I(a,x.b)-I(a,M.b)).slice(0,6),v=[];for(const{b:x,index:M}of m){const b=[];for(const A of[pt(o.kind)+1.5,pt(o.kind)+4])for(const w of[-1,0,1])for(const y of[-1,0,1])(w||y)&&b.push(V(x.x+w*(x.w/2+A),x.z+y*(x.d/2+A)));const E=I(x,d.men[0]);if(E>.1)for(const A of[1.5,4,7]){const w=Math.hypot(x.w,x.d)*.5+pt(o.kind)+A;b.push(V(x.x+(x.x-d.men[0].x)*w/E,x.z+(x.z-d.men[0].z)*w/E))}for(const A of b){const w=V(Math.round(A.x),Math.round(A.z)),y=I(a,w);y<2||y>22||I(w,d.men[0])<8||c(w)||!s(w)||t.some(S=>!S.vehicle&&j(S).some(C=>I(w,C)<ji+1.5))||v.push({point:w,block:M,cost:y+I(w,e.goal)*.15})}}v.sort((x,M)=>x.cost-M.cost);let g=0,p=!1;const _=v.slice(0,3).find(x=>{const M=Qi(a,x.point,n.blocks,o.kind,pt(o.kind),24);if(!M.length||I(M.at(-1),x.point)>.1)return!1;let b=0,E=0,A=0,w=a.angle,y=a;const S=Math.cos(Math.atan2(M[0].x-a.x,M[0].z-a.z)-a.angle)<-.5;for(const C of M){const D=Math.atan2(C.x-y.x,C.z-y.z)+(S?Math.PI:0),O=Math.abs(jn(D-w));if(w=D,A+=O/f.turn,O>.1&&E++,b+=I(y,C),y=C,I(C,d.men[0])<Math.min(I(a,d.men[0]),8)-.25||n.shells.some(B=>B.kind==="barrage"&&B.age>0&&I(C,B.from)<Pn+1))return!1}return g=Math.max(8,4+b/(f.speed*(S?.53:1))+A+E*.6),p=S,b<=24&&g<=22});return _?(St(e,_.point,n.blocks),o.reverse=p,o.coverMove={point:{...e.goal},block:_.block,until:n.time+g},o.coverAfter=n.time+g+10,!0):!1}function ma(n,e,t){const i=e.vehicle,r=j(e)[0];if(!n.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=it(Xe(e),i.kind),a=pt(i.kind),l=Fr(n.blocks,i.kind),c=n.shells.filter(_=>_.kind==="barrage"&&_.age>0).map(_=>_.from),h=_=>Et(_,l,a)&&!c.some(x=>I(_,x)<Pn+1)&&!n.squads.some(x=>x!==e&&(x.vehicle?I(_,x.men[0])<a+pt(x.vehicle.kind)+.3:j(x).some(M=>I(_,M)<a+.5))),f=_=>{if(!h(_))return!1;const x=Math.ceil(I(r,_)*2);for(let M=1;M<=x;M++){const b=V(r.x+(_.x-r.x)*M/x,r.z+(_.z-r.z)*M/x);if(!Et(b,l,a)||c.some(E=>I(b,E)<Pn+1))return!1}return!0};if(Qp(n,e,t,f,!s,h))return!0;if(s)return!1;const u=t.filter(_=>{const x=j(_)[0];if(!_.vehicle||!x||!dt(r,x,n.blocks)||I(r,x)>o.range+3)return!1;const M=it(Xe(_),_.vehicle.kind);return M.penetration>0&&M.armor[go(x,r)]<=o.penetration*(fi.min+fi.width)}).sort((_,x)=>I(r,_.men[0])-I(r,x.men[0]))[0];if(!u)return!1;const d=u.men[0],m=I(r,d),v=o.range-1;if(m<.1)return!1;let g,p=!1;if(m<v-2){const _=Math.min(6,v-m);g=V(r.x+(r.x-d.x)*_/m,r.z+(r.z-d.z)*_/m),p=!0}else m>o.range-.8&&(g=V(d.x+(r.x-d.x)*v/m,d.z+(r.z-d.z)*v/m));if(g&&f(g))(I(e.goal,g)>1.3||!r.route.length)&&St(e,g,n.blocks),i.reverse=p;else{if(m>o.range)return!1;r.route=[],e.goal=V(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(d.x-r.x,d.z-r.z),e.target=u.id,!0}function ed(n){return V(0,n.player?-12:12)}function em(n){const e=_a(n.player,n.squads.length,0,n.player?-30:30,"carrier",n.armies[n.player]);n.squads.push(e),n.transportCourse={step:0,infantry:n.player*2,carrier:e.id},n.tutorial=0,n.level=0}function tm(n){const e=n.transportCourse;if(!e||e.step===0||e.step===6)return;const t=n.squads[e.infantry],i=n.squads[e.carrier],r=i.vehicle;if(!j(i).length||!t.men.some(o=>o.hp>0))return;e.step===1&&t.boarding===i.id&&(e.step=2),e.step===2&&(t.carrier===i.id?e.step=3:t.boarding==null&&(e.step=1));const s=ed(n);if(e.step===3||e.step===4){if(r.passenger!==t.id){e.step=1;return}e.step===3&&I(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=I(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===t.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||I(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&t.carrier==null&&r.passenger==null&&I(ce(t),s)<8&&(e.step=6,n.tutorial=2)}function Ys(n,e){const t=n.player?-1:1,i=e==="hull"?V(-6,9):e==="reverse"?V(5,18):V(-2,11);return V(i.x*t,i.z*t)}function nm(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=V(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function Qa(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&I(i,Ys(n,t))<2&&r.step++}function im(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=Ys(n,"hull");e.step=Math.abs(jn(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=I(r,Ys(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&I(s.from,r)<1&&I(s.to,Ys(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}const cs=.62,au=1.06;function rm(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>I(i,o)-I(i,a))){const o=I(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const h=V(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!Et(h,e,.25)||t.some(f=>f.vehicle&&I(f.men[0],h)<1.85)){l=!1;break}}if(l){Qn(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[V(i.x,i.z)];return}}}function sm(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),Qn(n);return}if(I(i,t)>.16){(!i.route.length||t.lifting)&&Qn(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function td(n,e,t){const i=Math.ceil(I(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!Et(V(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function nd(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!j(e).length||t.house!=null||t.vehicle||!j(t).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(n.squads.some(s=>s!==t&&s.boarding===e.id))return"Уже идёт посадка";if(t.stress>.75)return"Отряд подавлен";const r=e.men[0];return r.route=[],e.goal=V(r.x,r.z),i.reverse=!1,St(t,V(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function lu(n,e){const t=e.vehicle;if(t?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let h=0;h<20&&a.length<o.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,u=V(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!Et(u,n.blocks,.32)||!td(i,u,n.blocks)||a.some(d=>I(d,u)<.96)||l.some(d=>d.vehicle?I(d.men[0],u)<pt(d.vehicle.kind)+.45:j(d).some(m=>I(m,u)<.88))||a.push(u)}return!r&&a.length<o.length?"Нет места для высадки":(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=ce(s),"")}function af(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!j(r).length||!j(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of j(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!j(e).every(a=>I(a,o)<4.3&&td(a,o,n.blocks)))continue;s.riders=j(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&lu(n,t)}}function om(n,e){const t=n.contacts(e),i=e?-1:1,r=nt(n.blocks),s=n.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){const c=ce(l),h=d=>I(ce(d),c)-(d.vehicle&&l.vehicle?18:0)+(d.vehicle&&!l.vehicle?6:0),f=t.slice().sort((d,m)=>h(d)-h(m))[0],u=r.id==="crossing"?[V(0,i*2),V(0,-i*19),V(20,-i*23),V(23,0),V(20,i*24),V(0,i*28),V(-24,i*23),V(-23,0),V(-23,-i*22),V(-3,-i*30)]:[V(0,i*2),V(0,-i*r.hub),V(r.crossings[2],-i*(r.hub+6)),V(r.crossings[2],0),V(r.crossings[2],i*r.hub),V(0,i*(r.base-2)),V(r.crossings[0],i*r.hub),V(r.crossings[0],0),V(r.crossings[0],-i*r.hub),V(0,-i*r.base)];if(!(l.vehicle?.coverMove&&ma(n,l,t))){if(n.level>0&&it(n.armies[e]).penetration<it(n.armies[1-e]).penetration&&n.time<40&&l.vehicle&&c.z*i>-8&&(!f||I(c,ce(f))>it(Xe(l),l.vehicle?.kind).range)){const d=V(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(I(l.goal,d)>1||!j(l)[0].route.length)&&St(l,d,n.blocks);continue}if(f){if(ma(n,l,t))continue;l.target=f.id;const d=ce(f),m=l.vehicle?it(Xe(l),l.vehicle?.kind).range:f.vehicle?9:Js[Xe(l)].range,v=I(c,d),p=(!l.vehicle&&f.vehicle?j(l).slice(0,1):j(l)).some(_=>j(f).some(x=>I(_,x)<m&&dt(_,x,n.blocks)));if(!l.vehicle&&n.level>0&&a===1&&v>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const _=V(c.x<0?r.crossings[0]:r.crossings[2],-i*12);I(l.goal,_)>2&&St(l,_,n.blocks);continue}if(n.level>0&&!l.vehicle&&a===0&&o&&n.time<23&&v>19&&(I(c,ce(o))>6||t.some(_=>_.vehicle&&_.men[0].hp>45))){for(const _ of j(l))_.route=[];l.goal=c;continue}if(p&&v<m+1){for(const _ of j(l))_.route=[];l.goal=c}else{const _=l.vehicle&&n.level>0&&n.time<80?V(d.x+(c.x-d.x)*.46,d.z+(c.z-d.z)*.46):d;(I(_,l.goal)>3||!j(l).some(x=>x.route.length))&&St(l,_,n.blocks),l.target=f.id}}else j(l).some(d=>d.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),St(l,u[l.patrol%u.length],n.blocks),l.patrol++)}}}function am(n){n.supplyCourse={step:0,firstNew:n.squads.length,unit:-1,enemyScore:n.score[1-n.player]},n.tutorial=0,n.level=0}function lm(n){const e=n.supplyCourse,t=n.supply;if(!e||!t||e.step===7)return;const i=t.teams[n.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=n.squads.find(a=>a.id>=e.firstNew&&a.team===n.player&&!a.vehicle&&!a.mg&&j(a).length);o&&(e.unit=o.id,e.step=3)}const r=n.squads[e.unit],s=t.nodes[3];!r||!j(r).length||(e.step===4&&I(r.goal,s)<2&&(e.step=5),e.step===5&&zt(t,n.player,3)&&j(r).some(o=>I(o,s)<=4.4)&&(e.enemyScore=n.score[1-n.player],e.step=6),e.step===6&&(zt(t,n.player,3)?n.score[1-n.player]<e.enemyScore-1&&(e.step=7,n.tutorial=2):e.step=5))}const lf=n=>Bt[n?.worldId??"crossing"].sites,Jn=n=>Dp(Bt[n?.worldId??"crossing"]),id=4.4,rd=30,Ai={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function Or(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function cf(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function cm(n="crossing"){const e=Bt[n];return{worldId:n,nodes:e.sectors?.map((t,i)=>({...Or(t.x,t.z,i<2?i:-1),resource:t.resource}))??[Or(0,e.hub,0),Or(0,-e.hub,1),Or(e.crossings[0],0),Or(0,0),Or(e.crossings[2],0)],teams:[cf(),cf()]}}function zt(n,e,t){const i=Bt[n.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=n.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[h,f]of i){const u=h===l?f:f===l?h:-1;u>=0&&!o.has(u)&&a.push(u)}}}return o.has(t)}const r=n.nodes[e];if(r.owner!==e||r.contested)return!1;const s=n.nodes[t];return s.owner!==e||s.contested?!1:t===e||t>=2||n.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function Ri(n,e,t){return I(t,Jn(n)[e])<=6||n.nodes.some((i,r)=>zt(n,e,r)&&I(i,t)<=id+1)}function Jo(n,e){return Bt[n.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function ga(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{if(zt(n,e,a))if(a<2)t+=1.1,i+=.22,r+=.2;else{const l=Jo(n,a);(!Bt[n.worldId??"crossing"].links||l==="victory")&&s++,t+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:t,ammo:i,fuel:r,flags:s}}function sd(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?Hs[r.vehicle.kind??"armor"]:r.mg?Hs.mg:Hs.infantry),0)+(t?Hs[t.unit]:0)}function cu(n,e,t,i){if(!n.supply||n.winner>=0)return"Бой завершён";const r=n.supply.teams[e],s=Ai[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&!Vl(n.armies[e],t))return"Другая армия";if(r.queue)return"Штаб занят";if(sd(n,e)+Hs[t]>rd)return"Лимит армии";if(t!=="mg"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return"Максимум две машины"}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!j(i).length)return"Выберите подразделение";if(t==="replace"&&i.house!=null)return"Покиньте дом";if(t==="replace"&&(i.vehicle||j(i).length===i.men.length))return"Нужен неполный отряд";if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!Ri(n.supply,e,ce(i)))return"Нужна база или связанный сектор"}return t==="barrage"&&(r.nextBarrage??0)>n.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-n.time)+" с":t==="rally"&&r.nextRally>n.time?"Связь восстанавливается":t==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function vn(n,e,t,i,r){const s=cu(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=Ai[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>nt(n.blocks).bound||!Ci(r,n.side(e),n.blocks))return"Нужна видимая цель";o.nextBarrage=n.time+oi.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<oi.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*oi.spread;n.shells.push({kind:"barrage",team:e,from:V(r.x,r.z),to:V(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:oi.delay+c*oi.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=ms(ce(i),n.blocks,n.squads.flatMap(j));i.mg&&i.men[i.gunner]?.hp<=0&&(Qn(i),i.gunner=i.men.indexOf(Ss(i))),i.men[l]={...Tr(e,c.x,c.z,i.id,!1,n.armies[e]).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=j(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(nr(i),i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function um(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=V(o*r,Jn(n.supply)[e].z),l=i.unit!=="infantry"&&i.unit!=="mg"?_a(e,s,a.x,a.z,i.unit,n.armies[e]):Tr(e,a.x,a.z,s,i.unit==="mg",n.armies[e]);if(l.men.every(c=>Et(c,n.blocks,l.vehicle?pt(l.vehicle.kind):.32))&&!n.squads.some(c=>c.men.some(h=>(h.hp>0||c.vehicle)&&l.men.some(f=>I(f,h)<(l.vehicle?pt(l.vehicle.kind)+.06:.45)+(c.vehicle?pt(c.vehicle.kind)+.06:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function fm(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(j));for(const o of t.nodes){const[a,l]=i.map(h=>h.some(f=>I(o,f)<=id));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[ga(t,0),ga(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),um(n,o);for(const h of n.side(o))h.vehicle?.repair&&!Ri(t,o,ce(h))&&(h.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}lm(n),Lm(n),n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function hm(n,e,t){const i=e.vehicle,r=j(e)[0],s=i?.coverMove,o=n.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(n.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<Ai.repair.fuel||Ri(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=pt(i.kind),c=Fr(n.blocks,i.kind),h=[...n.squads.filter(p=>p!==e&&p.team===e.team),...t],f=p=>{if(!Et(p,c,l)||n.shells.some(x=>x.kind==="barrage"&&x.age>0&&I(p,x.from)<Pn+1)||h.some(x=>x.vehicle&&I(p,x.men[0])<l+pt(x.vehicle.kind)+.3))return!1;const _=[p,V(p.x+l+.4,p.z),V(p.x-l-.4,p.z),V(p.x,p.z+l+.4),V(p.x,p.z-l-.4)];return!t.some(x=>{const M=x.vehicle&&it(Xe(x),x.vehicle.kind);return M&&M.penetration<=0?!1:j(x).some(b=>I(p,b)<(M?M.range+2:ji+1.5)&&_.some(E=>dt(E,b,n.blocks)))})},u=p=>{let _=r,x=0;if(!f(_))return!1;for(const M of p){if(x+=I(_,M),x>40)return!1;const b=Math.ceil(I(_,M)*2);for(let E=1;E<=b;E++)if(!f(V(_.x+(M.x-_.x)*E/b,_.z+(M.z-_.z)*E/b)))return!1;_=M}return!0},d=p=>f(p)&&!h.some(_=>!_.vehicle&&j(_).some(x=>I(p,x)<l+.5));if(s.service)return s.until>n.time&&I(e.goal,s.point)<1.3&&Ri(o,e.team,s.point)&&d(s.point)&&u(r.route)&&(r.route.length||i.traffic||I(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=n.time||I(r,s.point)>1.5||I(e.goal,s.point)>1.3||(s.serviceAfter??0)>n.time)return!1;s.serviceAfter=n.time+5;const v=[Jn(o)[e.team],...o.nodes.filter((p,_)=>zt(o,e.team,_))].flatMap(p=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([_,x])=>V(p.x+_,p.z+x))).filter(p=>I(r,p)<=40&&Ri(o,e.team,p)&&d(p)).sort((p,_)=>I(r,p)-I(r,_)),g=it(Xe(e),i.kind);for(const p of v.slice(0,4)){const _=Qi(r,p,n.blocks,i.kind,l,40);if(!_.length||I(_.at(-1),p)>.1||!u(_))continue;const x=Math.cos(Math.atan2(_[0].x-r.x,_[0].z-r.z)-r.angle)<-.5;let M=0,b=0,E=r.angle,A=r;for(const y of _){M+=I(A,y);const S=Math.atan2(y.x-A.x,y.z-A.z)+(x?Math.PI:0);b+=Math.abs(jn(S-E))/(g.turn*(i.tracks?.42:1)),E=S,A=y}const w=Math.max(8,6+M/(g.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(x?.53:1))+b);if(!(M>40||w>40))return St(e,p,n.blocks),i.reverse=x,i.coverMove={...s,point:{...e.goal},until:n.time+w,service:!0},!0}return!1}function el(n,e,t,i){const r=n.supply.nodes[e],s=n.supply.nodes[t],o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a);return l>.1?V(r.x+o*i/l,r.z+a*i/l):V(r.x,r.z)}function od(n,e,t,i){const r=n.supply,s=nt(n.blocks),o=j(e),a=r?.nodes[i];if(n.level!==2||!r||!s.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||o.length<3||e.stress>.65||e.morale<.35||!zt(r,e.team,e.team))return!1;const l=ce(e);if(I(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=hu(n,a,t,o);if(!c.length)return!1;const h=o[0],f=c.find(b=>I(h,b.men[0])<=ji&&h.cool<=.5&&dt(h,b.men[0],n.blocks)&&it(Xe(b),b.vehicle.kind).armor[go(b.men[0],h)]<iu*(fi.min+fi.width));if(f){Rn(e);for(const b of o)b.route=[];return e.goal=l,e.target=f.id,!0}const u=[...n.squads.filter(b=>b!==e&&b.team===e.team),...t],d=ps([...n.blocks,...u.filter(b=>b.vehicle&&(b.team!==e.team||b.men[0].walk<.1)).map(b=>({x:b.men[0].x,z:b.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],s.id),m=n.shells.filter(b=>b.kind==="barrage"&&b.age>0).map(b=>b.from),v=b=>!m.some(E=>I(E,b)<Pn+1),g=b=>v(b)&&c.every(E=>I(b,E.men[0])>it(Xe(E),E.vehicle.kind).range+1||!dt(b,E.men[0],n.blocks)),p=r.nodes[e.team],_=Math.atan2(p.x-l.x,p.z-l.z),x=[l];for(const b of[0,-.6,.6,-1.2,1.2])for(const E of[6,10,14,18])x.push(V(l.x+Math.sin(_+b)*E,l.z+Math.cos(_+b)*E));const M=x.filter(b=>Et(b,d,1.7)&&g(b)).sort((b,E)=>I(l,b)-I(l,E));for(const b of M.slice(0,2)){const E=u.filter(y=>!y.vehicle).flatMap(j).map(y=>({...V(y.x,y.z),clearance:.9})),A=mu(e,b,n.blocks,E),w=[];for(const{m:y,dest:S}of A){if(!g(S)||!Et(S,d))break;const C=Lr(y,S,d,.32,28),D=C.at(-1)??y;if(I(D,S)>.75||!g(D))break;let O=y,B=!0;for(const X of C){const $=Math.max(1,Math.ceil(I(O,X)*2));for(let J=1;J<=$;J++){const W=V(O.x+(X.x-O.x)*J/$,O.z+(X.z-O.z)*J/$);if(!Et(W,d)||!v(W)||c.some(re=>dt(W,re.men[0],n.blocks)&&I(W,re.men[0])<I(y,re.men[0])-1.5)){B=!1;break}}if(!B)break;O=X}if(!B)break;w.push({m:y,route:C})}if(w.length===o.length){Rn(e),e.goal=V(b.x,b.z),e.target=-1;for(const{m:y,route:S}of w)y.route=S;return e.regroupUntil=n.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:n.time+22}),du(n,e,t),!0}}return!1}const uf=new WeakMap;function dm(n,e){let t=uf.get(n);return(!t||t.time!==n.time||t.used.has(e))&&(t={time:n.time,used:new Set,contacts:[0,1].map(i=>n.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==n.time).map(s=>({...s}))})).filter(r=>r.men.length))},uf.set(n,t)),t.used.add(e),t.contacts[e]}function pm(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!zt(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=v=>v.fordTask&&v.fordTask.until>n.time&&v.house==null&&v.boarding==null&&j(v).length>=3&&s.nodes[v.fordTask.index].owner!==o,c=e.vehicle,h=c?t.filter(v=>l(v)&&!r.has(v.fordTask.index)).sort((v,g)=>I(ce(e),s.nodes[v.fordTask.index])-I(ce(e),s.nodes[g.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,u=s.nodes[f],d=f>=5?hu(n,u,i,j(h))[0]:va(n,u,i),m=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||I(ce(e),u)>25)return;if(r.add(f),d){const v=ce(d);return I(v,ce(e))<it(Xe(e),c.kind).range-.4&&dt(v,ce(e),n.blocks)?(e.men[0].route=[],e.goal=ce(e),{index:f,target:d.id}):{index:f,point:f>=5?el(n,f,o,6):V(u.x,a*6),target:d.id}}return{index:f,point:f>=5?el(n,f,o,m?8:1.5):V(u.x,a*(m?8:1.5))}}if(d){if(f>=5){if(!od(n,e,i,f)&&I(e.goal,u)<5){for(const v of j(e))v.route=[];e.goal=ce(e)}return{index:f}}if(I(e.goal,u)<5&&!ql(n,e,i,u)){for(const v of j(e))v.route=[];e.goal=ce(e)}return{index:f}}return m?{index:f}:e.stress>.55?{index:f}:{index:f,point:f>=5?el(n,f,o,1.1):V(u.x,a*1.1)}}function ad(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function mm(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!zt(i,t,t)||e.stress>.45)return;const r=ad(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=nt(n.blocks).id==="crossing"?n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):n.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<nt(n.blocks).hub).sort((a,l)=>I(a,V(0,s*10))-I(l,V(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function ld(n,e,t,i){const r=t.length?t.reduce((s,o)=>I(s,n)<=I(o,n)?s:o):V(n.x,n.z+(e?5:-5));return Qs(n,r,i)}function mo(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,pt(i.vehicle.kind)+.5);t.push({...V(s.x,s.z),clearance:o}),s!==r&&t.push({...V(r.x,r.z),clearance:o})}else for(const r of j(i)){const s=r.route.at(-1)??r;t.push({...V(s.x,s.z),clearance:s===r?.82:.95})}return t}function cd(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!uu(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>nt(t).bound||t.some(a=>a.hp>0&&a.kind==="house"&&di(e,a)))return;const o=mo(s,r);return s.flatMap((a,l)=>mu(a,ud(a,e,l,t),t,o).map(({dest:c})=>({squad:a.id,dest:c,quality:ld(c,a.team,i,t)})))}function uu(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&j(e).length>0)}function ud(n,e,t,i){if(t===0||i.some(l=>l.kind==="wall"&&l.hp>0&&I(l,e)<3.8))return e;const r=ce(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=nt(i).bound?V(e.x,a):V(e.x,e.z-s*o*t)}function ff(n,e,t,i=[]){const r=mo(n,i);n.forEach((s,o)=>St(s,ud(s,e,o,t),t,s.byRush,r))}function gm(n){const e=new Map;for(const t of n.shells)t.kind==="barrage"&&t.age>0&&e.set(`${t.from.x}/${t.from.z}`,t.from);return[...e.values()]}function vm(n,e,t){const i=ce(e),r=Pn+(e.vehicle?.passenger!=null?6.5:0),s=t.reduce((d,m)=>!d||I(i,m)<I(i,d)?m:d,void 0);if(!n.level||!s||I(i,s)>=r)return!1;const o=d=>t.every(m=>I(d,m)>r),a=e.vehicle?pt(e.vehicle.kind):.32,l=e.vehicle?Fr(n.blocks,e.vehicle.kind):n.blocks;if(!e.vehicle?.repair&&j(e).every(d=>{const m=d.route.at(-1)??d;return o(m)&&Et(m,l,a)}))return!0;const c=mo([e],n.squads),h=c.map(d=>({...d,clearance:(d.clearance??.95)+(e.vehicle?a:0)})),f=Math.atan2(i.x-s.x,i.z-s.z),u=[];for(const d of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let m=0;m<16;m++){const v=f+m*Math.PI/8,g=V(Math.round(s.x+d*Math.sin(v)),Math.round(s.z+d*Math.cos(v)));o(g)&&Et(g,l,a)&&!za(g,h)&&u.push(g)}u.sort((d,m)=>I(i,d)-I(i,m));for(const d of u.slice(0,8)){const m=Lr(i,d,l,a);if(!(!m.length||I(m.at(-1),d)>.01))return St(e,d,n.blocks,!1,[...c,...t.map(v=>({...v,clearance:Pn+.25}))]),!0}return e.vehicle&&(St(e,i,n.blocks),e.men[0].route=[]),!0}function tl(n){const e=n.vehicle;return n.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function _m(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=dm(n,e);ad(n,e);const a=r.filter(m=>m.vehicle),l=r.filter(m=>!m.vehicle);if(n.level>0&&i.ammo>=45&&(i.nextBarrage??0)<=n.time){const m=o.flatMap(j),v=r.flatMap(j),g=m.filter(p=>p.walk<.35&&!v.some(_=>I(p,_)<Pn+.2)).map(p=>({m:p,count:m.filter(_=>I(p,_)<4&&_.walk<.35).length})).sort((p,_)=>_.count-p.count)[0];g&&g.count>=4&&vn(n,e,"barrage",void 0,g.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const m=(Math.imul(n.seed^e*9973,48271)>>>0)%3,v=o.some(p=>p.vehicle)?"light":["carrier","light","scout"][m],g=!zt(t,e,e)||a[0].men[0].hp<70||tl(a[0])?Ai.repair.fuel:0;i.fuel-Ai[v].fuel>=g?vn(n,e,v):i.fuel-Ai.scout.fuel>=g&&vn(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(m=>I(ce(m),Jn(t)[e])<11)&&i.produced>0&&vn(n,e,"carrier"),!i.queue){const m=n.level>0&&!a.length&&l.length>=2,v=m&&i.fuel>48&&zt(t,e,4)&&l.length>=3;if(!(m&&(n.breakthrough||o.some(p=>p.vehicle))&&!vn(n,e,kp(n.armies[e])))&&(!m||vn(n,e,"armor")&&!v)){const p=n.level>0&&l.length>=2&&!n.squads.some(_=>_.team===e&&_.mg&&_.men.some(x=>x.hp>0))&&o.some(_=>!_.vehicle);vn(n,e,p?"mg":"infantry")}}n.level&&r.some(m=>m.stress>.6||m.morale<.35)&&vn(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&vn(n,e,"drill");const c=gm(n),h=new Set(r.filter(m=>vm(n,m,c)).map(m=>m.id)),f=new Map;for(const m of a.filter(v=>v.vehicle?.kind==="carrier")){if(h.has(m.id))continue;const v=ce(m);if(m.vehicle.passenger!=null){o.some(p=>I(v,ce(p))<13)||I(v,m.goal)<4||n.time>=m.holdUntil?(m.men[0].route=[],lu(n,m)):m.men[0].route.length||St(m,m.goal,n.blocks);continue}const g=l.find(p=>!h.has(p.id)&&I(ce(p),v)<11&&I(v,Jn(t)[e])<10&&p.boarding==null&&(!n.level||j(p).length>(p.mg?1:2)));g&&!l.some(p=>p.boarding===m.id)&&!nd(n,m,g)&&(m.goal=V(t.nodes[2].owner!==e?t.nodes[2].x:t.nodes[4].x,s*5),m.holdUntil=n.time+32)}const u=new Set;for(const m of l){const v=m.fordTask;v&&du(n,m,o),v&&(v.until<=n.time||t.nodes[v.index].owner===e||!zt(t,e,e)||m.boarding!=null||m.house!=null||j(m).length<3)&&(v.until<=n.time&&(m.fordAvoid={index:v.index,until:n.time+10}),m.fordTask=void 0)}let d=!1;for(const m of[...l,...a]){let v=function(w){m.vehicle?.traffic&&I(m.goal,w)<1.35||(I(m.goal,w)>1.35||!j(m).some(y=>y.route.length)&&I(g,w)>4.3)&&St(m,w,n.blocks,n.level===2&&!m.vehicle&&m.stress>.22&&m.morale>=.4&&j(m).length>=3&&I(g,w)>7&&o.length>0&&!n.shells.some(y=>y.kind==="barrage"&&y.age>0&&I(g,y.from)<Pn))};if(h.has(m.id)||m.boarding!=null||m.vehicle?.passenger!=null||l.some(w=>w.boarding===m.id))continue;m.vehicle&&(m.vehicle.facing=void 0);const g=ce(m),p=o.slice().sort((w,y)=>I(g,ce(w))-I(g,ce(y)))[0];n.level&&Ri(t,e,g)&&(!m.vehicle&&j(m).length<m.men.length&&vn(n,e,"replace",m),m.vehicle&&(m.men[0].hp<64||tl(m))&&vn(n,e,"repair",m));const _=!m.vehicle&&j(m).length<=(m.mg?1:2);if(n.level&&r.length>1&&_&&m.house==null&&Ri(t,e,g)){Rn(m);for(const w of j(m))w.route=[];m.goal=g;continue}if(m.vehicle?.repair||hm(n,m,o)||n.level&&m.stress>.65&&Ri(t,e,g)&&j(m).length<3)continue;if(n.level&&r.length>1&&(m.vehicle?(m.men[0].hp<32||tl(m)&&(!p||I(g,ce(p))>it(Xe(m),m.vehicle.kind).range+2))&&i.fuel>=Ai.repair.fuel:_)&&!Ri(t,e,g)){v(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:Jn(t)[e]),m.vehicle&&(m.vehicle.reverse=!0);continue}if(m.retrieval)continue;if(m.mg&&n.level&&m.boarding==null&&m.house==null&&j(m).length>=2){const w=Ss(m),y=o.find(S=>!S.vehicle&&j(S).some(C=>I(w,C)<22.5&&dt(w,C,n.blocks)));if(y){for(const C of j(m))C.route=[];Rn(m),m.goal=g,m.target=y.id;const S=j(y).filter(C=>I(w,C)<22.5&&dt(w,C,n.blocks));S.some(C=>Zh(m.axis,w,C))||Wl(m,S[0]);continue}}if(ma(n,m,o))continue;if(n.level&&m.vehicle?.kind==="heavy"){const w=o.filter(y=>y.vehicle?.kind==="destroyer"&&dt(g,ce(y),n.blocks)).sort((y,S)=>I(g,ce(y))-I(g,ce(S)))[0];if(w){const y=ce(w),S=I(g,y),C=it(Xe(m),"heavy").range-5;S>C+.5?St(m,V(y.x+(g.x-y.x)*C/S,y.z+(g.z-y.z)*C/S),n.blocks):(m.men[0].route=[],m.goal=g),m.vehicle.facing=Math.atan2(y.x-g.x,y.z-g.z),m.target=w.id;continue}}if(m.vehicle?.kind==="destroyer"){const w=o.filter(y=>y.vehicle&&dt(g,ce(y),n.blocks)).sort((y,S)=>I(g,ce(y))-I(g,ce(S)))[0];if(w){const y=ce(w),S=I(g,y);if(S>.1&&S<it(Xe(m),"destroyer").range+2){const C=it(Xe(m),"destroyer").range-.8;S<C-1.1?(v(V(g.x+(g.x-y.x)*(C-S)/S,g.z+(g.z-y.z)*(C-S)/S)),m.vehicle.reverse=!0):S<=C+.6?(m.men[0].route=[],m.goal=g):St(m,V(y.x+(g.x-y.x)*C/S,y.z+(g.z-y.z)*C/S),n.blocks),m.target=w.id;continue}}}if(m.id===4+e&&m.vehicle&&(d||n.breakthrough&&n.level&&n.time<8&&m.vehicle.kind==="heavy"&&i.opening==="bridge"&&zt(t,e,e)&&l.some(w=>w.house==null&&w.boarding==null&&!w.mg&&w.stress<=.45&&j(w).length>=3&&I(w.goal,t.nodes[3])<7))){v(V(-s*2,s*10));continue}if(n.time<m.regroupUntil&&zt(t,e,e))continue;const x=pm(n,m,l,o,u);if(x){x.point&&v(x.point),x.target!=null&&(m.target=x.target),f.set(x.index,(f.get(x.index)??0)+1);continue}if(n.level&&!m.vehicle&&!m.mg&&m.house==null&&zt(t,e,e)&&j(m).length>=3){const w=t.nodes.find((y,S)=>(S===2||S===4)&&y.owner===e&&I(y,g)<5.5&&va(n,y,o));if(w){const y=t.nodes.indexOf(w);f.set(y,(f.get(y)??0)+1);const S=va(n,w,o),C=j(m)[0];if(I(C,ce(S))<=ji&&dt(C,ce(S),n.blocks)){Rn(m);for(const D of j(m))D.route=[];m.goal=g,m.target=S.id}else v(V(w.x,s*2.7));continue}}const M=mm(n,m);if(M){if(M.index!==3&&ql(n,m,o,M.point))continue;M.index===3&&(d=!0),f.set(M.index,(f.get(M.index)??0)+1),(M.index===3||I(g,M.point)<7||!hf(n,m,o,M.point))&&v(M.point);continue}let b=-1/0,E=3;t.nodes.forEach((w,y)=>{let S=0;y===e?S=zt(t,e,y)?-30:100:y===1-e?S=n.level===2&&t.nodes.slice(2).filter(D=>D.owner===e).length>=2&&w.owner!==e?35:-50:(S=w.owner===e?4:w.owner===-1?32:40,m.vehicle?.kind==="scout"&&y!==3&&(S+=10),y===3&&(S+=n.level?5:14),n.level===2&&(m.vehicle?.kind==="armor"||m.vehicle?.kind==="heavy"||m.vehicle?.kind==="destroyer")&&y===3&&w.owner===-1&&l.some(D=>I(D.goal,w)<7)&&(S+=12),Jo(t,y)==="fuel"&&!a.length&&(S+=6),n.level===2&&y!==3&&Math.sign(w.x)===Math.sign(g.x)&&Math.abs(g.x)>3&&(S+=5),n.level===2&&Jo(t,y)==="ammo"&&i.ammo<25&&(S+=5),n.level===2&&w.owner===e&&o.some(D=>I(ce(D),w)<10)&&(S+=21),m.vehicle&&l.some(D=>I(D.goal,w)<7)&&!a.some(D=>D!==m&&I(D.goal,w)<8)&&(S+=n.level?20:0));const C=nt(n.blocks).links;if(C&&w.owner!==e&&y>=2){const D=C.some(([O,B])=>O===y&&zt(t,e,B)||B===y&&zt(t,e,O));S+=D?22:-18,Jo(t,y)==="victory"&&(S+=8)}w.contested&&(S+=13),m.fordAvoid?.index===y&&m.fordAvoid.until>n.time&&(S-=100),S-=I(w,g)*.51,S-=(f.get(y)??0)*(n.level?24:11),n.level===2&&(S-=o.filter(D=>I(ce(D),w)<8).length*3),I(m.goal,w)<4.5&&(S+=7),S>b&&(b=S,E=y)}),f.set(E,(f.get(E)??0)+1);const A=t.nodes[E];(E===2||E===4)&&ql(n,m,o,A)||od(n,m,o,E)||Kp(n,m,o,A)||hf(n,m,o,A)||(m.vehicle&&E>=2&&l.some(w=>I(w.goal,A)<7)&&A.owner!==1-e?v(V(A.x,A.z+s*6)):v(V(A.x+s*(f.get(E)-1)*1.5,A.z+s*1.1)),p&&(m.target=o.find(w=>w.vehicle&&m.vehicle)?.id??p.id))}}function Qs(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=I(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=V(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of tu(o,t,.08))if(di(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function Ci(n,e,t){return e.some(i=>j(i).some(r=>I(r,n)<Yh(i.vehicle?.kind)&&dt(r,n,t)))}class fu{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=nt(e).id){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,ps(e,c);const h=nt(e);for(const f of this.squads){const d=(f.team?-1:1)*(h.hub+(f.id%2?7:4)),m=d-f.men[0].z;for(const v of f.men)v.z+=m;f.goal.z=d,f.army=l[f.team];for(const v of f.men)v.ammo=Js[f.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=cm(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(_a(0,4,4,h.hub+5,a?"destroyer":"armor",l[0]),_a(1,5,-4,-h.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[Tr(0,0,19,0),Tr(0,-5,22,1),Tr(1,0,-19,2),Tr(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&j(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:j(i).filter(r=>Ci(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&Ci(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return j(e).some(i=>Ci(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return om(this,e);if(this.supply)return _m(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.vehicle){Rm(this,o);continue}let a=ce(o),l=t.slice().sort((h,f)=>I(ce(h),a)-I(ce(f),a))[0],c=V(0,r*1.6);this.level&&s>0&&(c=V(-6*r,6*r)),this.level&&s===0&&this.time<4&&(c=V(1*r,5*r)),s>0&&this.level&&l&&j(o).length<=2&&i.length>1&&this.time<36?c=V(0,r*(nt(this.blocks).hub+3)):this.level==2&&l&&s>0&&this.time<30&&Qs(ce(l),a,this.blocks)>0?c=V(nt(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(c=V(2*r,r*2)),(I(o.goal,c)>1.1||!j(o).some(h=>h.route.length)&&I(a,c)>3)&&St(o,c,this.blocks),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]);for(const s of Pm(this.squads,this.blocks,e))this.revision++,this.shots.push({from:V(s.x,s.z),to:V(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});sf(this),af(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(Am(this,s),!1)),sf(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){j(s).length&&wm(this,s,e);continue}Yp(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.mg&&(rm(s,this.blocks,this.squads),sm(s,e));const o=Xp(s,e),a=this.side(1-s.team).map(l=>({f:l,men:j(l)}));for(let l of j(s)){const c=l===o,h=c?ru:Js[Xe(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,u,d;for(let{f:_,men:x}of a)for(let M of x){if(M.hp<=0||c&&!Zh(s.axis,l,M))continue;let b=I(l,M),E=b-(s.target==_.id?35:0);_.vehicle&&(s.mg||l!==j(s)[0]||b>ji)||b<h.range&&E<f&&dt(l,M,this.blocks)&&(f=E,u=M,d=_)}if(!u||!d){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let m=u;if(l.angle=Math.atan2(m.x-l.x,m.z-l.z),d.vehicle){const _=hd(d,l,iu,29,this.random);this.shots.push({from:of(l),to:V(m.x,m.z),kind:"rocket",muzzle:Zo(l),age:0,hit:_}),_&&(s.xp+=2),l.cool=6;continue}let v=Qs(m,l,this.blocks),g=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*I(l,m))*(1-.62*s.stress)*(1-v)*Qh(m)*(1-.12*l.fatigue)*$p(s)*(c?.69:1),p=this.random()<g;if(m.alert=3.5,d.stress=Math.min(1,d.stress+(c?.108:.062)*(1-v)),p&&(m.hp-=h.damage*(1-v*.52),m.hit=.18,s.xp++),this.shots.push({from:of(l),muzzle:Zo(l),chest:Zo(m)-.1,to:V(m.x+(p?0:this.random()*2-1),m.z),age:0,hit:p}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=Gl);continue}l.cool=(h.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if(af(this),tm(this),im(this),this.supply)return fm(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>j(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(j).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function va(n,e,t){return t.find(i=>i.vehicle&&I(ce(i),e)<it(Xe(i),i.vehicle.kind).range&&dt(ce(i),e,n.blocks))}function hu(n,e,t,i=[]){const r=[...i];for(const s of[-3,0,3])for(const o of[-3,0,3])r.push(V(e.x+s,e.z+o));return t.filter(s=>s.vehicle&&r.some(o=>I(ce(s),o)<it(Xe(s),s.vehicle.kind).range&&dt(ce(s),o,n.blocks)))}function du(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=i.index>=5?hu(n,n.supply.nodes[i.index],t,j(e))[0]:va(n,n.supply.nodes[i.index],t);if(r){const o=ce(r);i.last={...V(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||Ci(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function Xl(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function xm(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=Xl(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==Xl(i)&&n.revision++}!Gh(e.x,e.z,0,nt(n.blocks))&&(!nt(n.blocks).river||Math.abs(e.z)>3.6)&&!n.craters.some(i=>I(e,i)<1.45)&&(n.craters.push(V(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function pu(n,e,t){const i=Math.ceil(I(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=V(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&di(o,a,.06))||De(o.x,o.z)>De(n.x,n.z)*(1-s)+De(e.x,e.z)*s+1.4)return o}return V(e.x,e.z)}function fd(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||Oa(Xe(n),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>nt(t).bound)return;const s=pu(r,e,t),o=I(r,s);return{hit:s,distance:o,blocked:I(s,e)>.01,valid:o>=3&&o<=it(Xe(n),i.kind).range}}function Mm(n,e,t){const i=n.vehicle,r=n.men[0],s=fd(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return nr(n),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function ym(n,e,t,i){const r=ce(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||I(r,a)>8||I(a,i)>12)continue;const l=a.w>a.d?V(a.x,a.z+Math.sign(r.z-a.z)):V(a.x+Math.sign(r.x-a.x),a.z);if(!Et(l,n.blocks)||!dt(l,t,n.blocks)||I(l,t)>Js[Xe(e)].range-1||Qs(l,t,n.blocks)<.35)continue;const c=I(r,l)+I(l,i)*.4;c<o&&(s=a,o=c)}return s}function hf(n,e,t,i){if(!n.level||!t.length||e.vehicle)return!1;const r=ce(e);let s,o=1/0;for(const c of t){const h=ce(c),f=I(r,h);if(f>(c.vehicle?8:15)||!j(e).some(d=>dt(d,h,n.blocks)))continue;const u=f+(c.vehicle?-5:j(c).length);u<o&&(o=u,s=c)}if(!s)return!1;const a=ce(s);if(n.time<e.holdUntil)return e.target=s.id,!0;if(n.time<e.nextHold||I(r,i)<3.4)return!1;const l=s.vehicle?void 0:ym(n,e,a,i);if(l)St(e,l,n.blocks);else{if(s.vehicle&&I(a,r)>7)return!1;for(const c of j(e))c.route=[];e.goal=r}return e.target=s.id,e.holdUntil=n.time+(l?6:3),e.nextHold=e.holdUntil+4,!0}function Sm(n,e,t){const i=pu(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&j(r).some(s=>I(s,i)<3.4))}function ql(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=ce(e),s=e.team?-1:1;if(I(r,i)>13||r.z*s<-2)return!1;const o=j(e),a=o[0],l=t.filter(v=>{if(!v.vehicle)return!1;const g=v.men[0],p=it(Xe(v),v.vehicle.kind).range;return I(g,i)<p&&dt(g,i,n.blocks)||o.some(_=>I(_,g)<p&&dt(_,g,n.blocks))});if(!l.length)return!1;const c=l.filter(v=>it(Xe(v),v.vehicle.kind).armor[go(v.men[0],a)]<iu*(fi.min+fi.width)),h=c.find(v=>I(a,v.men[0])<=ji&&dt(a,v.men[0],n.blocks));if(h&&a.cool<=.5){Rn(e);for(const v of o)v.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&I(a,c[0].men[0])<ji+4&&I(i,c[0].men[0])<ji-1)return!1;let f,u=-1/0;for(const v of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const g of[14,18,22]){const p=V(Math.sign(i.x)*v,s*g);if(!Et(p,n.blocks,1.5))continue;const x=Math.min(...l.map(M=>{const b=M.men[0],E=I(b,p);return E+(dt(b,p,n.blocks)?E>it(Xe(M),M.vehicle.kind).range?12:0:30)}))-I(p,r)*1.1;x>u&&(f=p,u=x)}if(!f)return!1;St(e,f,n.blocks),e.regroupUntil=n.time+5;const d=i.x<0?2:4,m=n.supply?.nodes[e.team];return m?.owner===e.team&&!m.contested&&n.supply?.nodes[d].owner!==e.team&&o.length>=3&&e.fordTask?.index!==d&&(e.fordTask={index:d,until:n.time+22}),du(n,e,t),!0}function _a(n,e,t,i,r="armor",s=n){const o=Tr(n,t,i,e,!1,s);return o.men=[{...o.men[0],x:t,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function jn(n){return Math.atan2(Math.sin(n),Math.cos(n))}function Qo(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function bm(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||I(i,e)<.75?!1:(nr(n),t.coverMove=void 0,i.route=[],n.goal=V(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function Em(n,e,t,i){const r=n.vehicle,s=n.men[0],o=it(Xe(n),r.kind);r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const a=Wp(n,t,e,i);for(;s.route.length&&I(s,s.route[0])<.19;)s.route.shift();let l=s.route[0],c=0;if(!l&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=Qo(s.angle,s.angle+jn(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(jn(r.facing-s.angle))<1e-6&&(r.facing=void 0),l&&!a){const v=Math.atan2(l.x-s.x,l.z-s.z)+(r.reverse?Math.PI:0),g=jn(v-s.angle);s.angle=Qo(s.angle,s.angle+g,o.turn*i*(r.tracks?.42:1));const p=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);Math.abs(g)<.35&&(c=Math.min(p,Math.sqrt(8*Cm(s)))*(r.reverse?-1:1))}Xe(n)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,jn(r.turret-s.angle)))),r.speed=Qo(r.speed,c,i*(Math.abs(c)>Math.abs(r.speed)?2.2:6));const h=r.speed*i,f=V(s.x+Math.sin(s.angle)*h,s.z+Math.cos(s.angle)*h),u=pt(r.kind),d=t.find(v=>v!==n&&v.vehicle&&I(v.men[0],f)<u+pt(v.vehicle.kind)+.12&&I(v.men[0],f)<I(v.men[0],s));if(s.walk=0,!Et(f,Fr(e,r.kind),u-.12)||d){if(r.speed=0,++r.blocked>=6){const v=d?po(e,[...e,{...V(d.men[0].x,d.men[0].z),w:3.5,d:3.5,kind:"hull",hp:1}]):e;d&&(r.recovery={...n.goal}),s.route=Qi(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,v,r.kind,u),r.blocked=0}return[]}r.blocked=0;const m=[];if(Math.abs(h)>1e-4)for(const v of e)v.hp>0&&jh(r.kind,v)&&di(f,v,u-.12)&&(v.hp=0,m.push(v));return Object.assign(s,f),s.walk=Math.abs(r.speed),s.phase+=h,m}function go(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function hd(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=it(Xe(n),o.kind).armor[go(s,e)];if(t*(fi.min+r()*fi.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const dd=n=>Math.max(.1,n/55);function Tm(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=dd(I(n,o));o=V(e.x+r*l,e.z+s*l)}return o}function wm(n,e,t){const i=e.vehicle,r=e.men[0],s=it(Xe(e),i.kind);if(i.repair)return;const o=Oa(Xe(e),i.kind),a=Xe(e)===2&&i.kind==="destroyer";let l,c,h=1/0,f;for(const g of n.side(1-e.team))for(const p of j(g)){if(o&&g.vehicle)continue;const _=I(r,p),x=_-(g.vehicle?18:0)-(g.id===e.target?40:0);_<s.range&&x<h&&dt(r,p,n.blocks)&&(h=x,f=p,l=p,c=g)}if(i.aim?f=i.aim:l&&!o&&l.walk>.1&&(f=Tm(r,l,(c?.vehicle?.speed??0)<0)),!f)return;const u=Math.atan2(f.x-r.x,f.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=u),i.turret=r.angle+Math.max(-.14,Math.min(.14,jn(i.turret-r.angle))));const d=jn(u-i.turret);if(i.turret=Qo(i.turret,i.turret+d,s.slew*t*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,jn(i.turret-r.angle)))),Math.abs(a?jn(u-i.turret):d)>.07||r.cool>0)return;if(o&&c&&l){const g=Qs(l,r,n.blocks),p=n.random()<(r.walk>.2?.24:.51)*(1-g)*Qh(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-g)),p&&(l.hp-=s.damage,l.hit=.16),n.shots.push({from:V(r.x,r.z),to:V(l.x,l.z),muzzle:1.98,chest:Zo(l)-.1,age:0,hit:p}),r.cool=s.delay*(i.gun?1.7:1);return}const m=(.012+r.walk*.012)*I(r,f);let v=V(f.x+m*(n.random()*2-1),f.z+m*(n.random()*2-1));if(!(!i.aim&&Sm(n,e,v))){if(i.aim){if(r.walk>.1)return;v=i.aim,i.aim=void 0}v=pu(r,v,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:V(r.x,r.z),to:v,age:0,kind:i.kind,duration:dd(I(r,v)),team:e.team,army:Xe(e)}),n.shots.push({from:V(r.x,r.z),to:v,hit:!1,age:0,kind:"cannon"})}}function Am(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage",o=$h[e.kind??"armor"],a=it(e.army??n.armies[r],e.kind==="barrage"?void 0:e.kind);let l=!1;for(let h of n.squads)for(let f of j(h)){const u=I(f,i);h.vehicle?s&&u<oi.armorRadius?(f.hp=Math.max(0,f.hp-Math.round(oi.armorDamage*(1-u/oi.armorRadius))),f.hit=.45,h.vehicle.repair=!1,u<oi.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!s&&u<pt(h.vehicle.kind)+.04&&(l=!hd(h,t,a.penetration,a.damage,n.random)):u<o.splash&&dt(i,f,n.blocks)&&(f.hp-=(1-u/o.splash)*o.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=n.revision;xm(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function Rm(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1;if(ma(n,e,s))return;const a=o?V(0,r*(nt(n.blocks).hub+3)):V(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&I(i,a)<3){t.repair=!0,i.route=[];return}I(e.goal,a)>1.2&&(St(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}function Cm(n){const[e,t]=n.route;let i=I(n,e);if(!t)return i;const r=t.x-e.x,s=t.z-e.z;for(let o=1;o<n.route.length;o++){const a=n.route[o-1],l=n.route[o];if(l.x-a.x!==r||l.z-a.z!==s)break;i+=I(a,l)}return i}function Tr(n,e,t,i,r=!1,s=n){return{team:n,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,id:i,goal:V(e,t),target:-1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(n?-1:1)*(a%3-1)*1.35,z:t+(n?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:Js[s].mag,hit:0,reload:0,kick:0}))}}const j=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function ce(n){let e=j(n);return e.length?e.reduce((t,i)=>V(t.x+i.x/e.length,t.z+i.z/e.length),V(0,0)):n.goal}function St(n,e,t,i=!1,r=[]){if(n.carrier==null){if(e=V(e.x,e.z),n.mg){Qn(n);const s=ce(n);I(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(gs(n,t,e),Rn(n),n.bounding=i&&!n.vehicle&&j(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){nr(n),n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Qi(n.men[0],e,t,n.vehicle.kind,pt(n.vehicle.kind));return}for(const{m:s,dest:o}of mu(n,e,t,r))s.route=Lr(s,o,t)}}function mu(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&I(e,o)<3.8),s=ce(n);return j(n).map((o,a)=>{let l=V(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const c=a-(n.mg?1:2),h=r.w>r.d,f=(h?s.z-r.z:s.x-r.x)>0?1:-1;l=h?V(r.x+c,r.z+f):V(r.x+f,r.z+c);for(let u=0;u<6&&za(l,i);u++)l=h?V(l.x,l.z+f):V(l.x+f,l.z)}return l=ms(l,t,i),i.push(l),{m:o,dest:l}})}function Pm(n,e,t){const i=[];for(const o of n)o.vehicle&&j(o).length&&i.push(...Em(o,e,n,t));for(const o of n)o.bounding&&jp(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap(j);for(let o of n)for(let a of j(o)){if(o.vehicle||(Zp(a,o,e,t),o.inside||a.covering))continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const g of r)if(I(a,g)<1.72){let _=Math.atan2(a.x-g.x,a.z-g.z),x=V(a.x+Math.sin(_)*.24,a.z+Math.cos(_)*.24);Et(x,e,.22)&&Object.assign(a,x)}for(;a.route.length&&I(a,a.route[0])<(a.route.length>1?.34:.13);)a.route.shift();const l=a.route[0];if(l&&a.detour!==l&&r.some(g=>g.walk<.1&&I(g,l)<1.76)){const g=r.filter(x=>x.walk<.1).map(x=>({x:x.x,z:x.z,kind:"hull",hp:1,w:2.96,d:2.96})),p=a.route.at(-1),_=Lr(a,p,po(e,[...e,...g]));_.length&&I(_.at(-1),p)<.01&&(a.route=_),a.detour=a.route[0]}const c=a.route[0];if(a.walk=0,!c)continue;const h=I(a,c);let f=(c.x-a.x)/h,u=(c.z-a.z)/h;for(let g of s)if(g!==a){let p=I(a,g);p<.82&&p>.001&&(f+=(a.x-g.x)*(.82-p)*1.7/p,u+=(a.z-g.z)*(.82-p)*1.7/p)}const d=(f*(c.x-a.x)+u*(c.z-a.z))/h;d<.48&&(f+=(.48-d)*(c.x-a.x)/h+(c.z-a.z)*.35/h,u+=(.48-d)*(c.z-a.z)/h-(c.x-a.x)*.35/h);let m=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.bounding?1.19:o.stance?.78:1),v=V(a.x+f*m*t,a.z+u*m*t);if((!Et(v,e,.24)||I(v,c)>=h)&&(v=V(a.x+(c.x-a.x)/h*Math.min(m*t,h),a.z+(c.z-a.z)/h*Math.min(m*t,h))),!Et(v,e,.21)){a.route=Lr(a,a.route.at(-1)??o.goal,e);continue}a.walk=I(a,v)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(f,u),Object.assign(a,v)}return i}function xa(n,e){const t=n.player?-1:1;return e==="infantry"?V(-t,15*t):V(4*t,14*t)}function Im(n){const e=n.squads[n.player*2],t=n.squads[4+n.player],i=n.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=ce(e),t.men[0].hp=60,t.vehicle.engine=!0,n.recoveryCourse={step:0,infantry:e.id,armor:t.id,replacements:n.supply.teams[n.player].replaced,repairStarted:!1},n.tutorial=0,n.level=0}function wo(n,e,t){return zt(n.supply,n.player,n.player)&&e.carrier==null&&e.house==null&&!j(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&I(ce(e),xa(n,t))<(t==="infantry"?1.8:.8)}function Lm(n){const e=n.recoveryCourse;if(!e||!n.supply||e.step===9)return;const t=n.squads[e.infantry],i=n.squads[e.armor],r=i.vehicle;if(!(!t.men.some(s=>s.hp>0)||!j(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&I(t.goal,xa(n,"infantry"))<1&&(e.step=2),e.step===2&&(wo(n,t,"infantry")?e.step=3:j(t).some(s=>s.route.length)||(e.step=1)),e.step===3&&(wo(n,t,"infantry")?j(t).length===t.men.length&&n.supply.teams[n.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&I(i.goal,xa(n,"armor"))<1&&(e.step=6),e.step===6&&(wo(n,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!wo(n,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,n.tutorial=2;return}e.step=r.repair?8:7}}function Dm(n,e,t=0){return e===4?"":n===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?n?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?n?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(t===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":n?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function Um(n){return n.breakthrough?5:n.tutorial>=0?4:n.annihilation?3:n.supply?2:n.mechanized?0:1}function Nm(n){return n.recoveryCourse?"recovery":n.transportCourse?"transport":n.supplyCourse?"supply":n.armorCourse?"armor":"infantry"}function pd(n,e,t,i,r){const s=i===4;s&&nt(n).id!=="crossing"&&(n=nu("crossing"));const o=e===1?1:0,a=new fu(n,o,t,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?nt(n).allies:0,1]);return a.annihilation=i===3,a.tutorial=s?0:-1,s&&(a.level=0,r==="armor"&&nm(a),r==="supply"&&am(a),r==="transport"&&em(a),r==="recovery"&&Im(a)),a}const md="rubezh.preferences.v1",gd=()=>localStorage;function Fm(n=gd){const e={quality:1,muted:!1};try{const t=JSON.parse(n().getItem(md)??"null");t&&typeof t=="object"&&!Array.isArray(t)&&(Number.isInteger(t.quality)&&t.quality>=0&&t.quality<=4&&(e.quality=t.quality===4?1:t.quality),typeof t.muted=="boolean"&&(e.muted=t.muted))}catch{}return e}function df(n,e=gd){try{e().setItem(md,JSON.stringify({quality:n.quality,muted:n.muted}))}catch{}}function zm(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];n.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const pf=new WeakMap;function Om(n,e){const t=pf.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((u,d)=>u!==t?.ids[d]),s=r?(t?e.find(u=>!t.ids.includes(u)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=document.activeElement,l=a instanceof HTMLElement&&n.contains(a),c=l&&!e.includes(Number(a.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&!c)return;(r||c)&&l&&o.focus({preventScroll:!0}),pf.set(n,{ids:[...e],width:i,target:o});const h=o.getBoundingClientRect(),f=n.getBoundingClientRect();h.left<f.left?n.scrollLeft+=h.left-f.left:h.right>f.right&&(n.scrollLeft+=h.right-f.right)}function km(n,e,t,i=[]){const r=mo(n,i),s=n.filter(f=>!f.vehicle),o=n.filter(f=>f.vehicle),a=[...s,...o],l=a.length?ce(a[0]).z-e.z:0,c=Math.abs(l)>1?Math.sign(l):n[0]?.team?-1:1;let h=0;for(const[f,u]of a.entries()){if(!j(u).length)continue;const d=u.vehicle?(s.length?(s.length-1)*3+5:0)+(f-s.length)*4.5:f*3,m=e.z+c*d,v=V(e.x,Math.abs(m)<=nt(t).bound?m:e.z-c*d);if(!u.vehicle){St(u,v,t,u.byRush,r);continue}const g=pt(u.vehicle.kind),p=Fr(t,u.vehicle.kind),_=Math.max(2,g+.5),x=r.map(b=>({...b,clearance:(b.clearance??.95)+g})),M=ms(v,p,x,g,ce(u));if(Et(M,p,g)&&!za(M,x))St(u,M,t),r.push({...M,clearance:_});else{h++;const b=u.men[0];r.push({...V(b.x,b.z),clearance:_});const E=b.route.at(-1);E&&r.push({...E,clearance:_})}}return h}const vd=9;function Ma(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function Bm(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=ce(a),c=a.men.reduce((h,f)=>I(h,l)<=I(f,l)?h:f);n.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of n)s.has(a)||(r<l.time||r-l.time>=vd||Ci(l,t,i)?n.delete(a):o.push(l));return o}const Wi=document.createElementNS("http://www.w3.org/2000/svg","svg");Wi.id="sight";Wi.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const Cs=(n,e,t)=>V(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),Hn=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function sr(n,e){const t=Wi.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function Hm(n,e,t,i,r){if(!n?.vehicle){Wi.style.display="none";return}Wi.parentNode||document.getElementById("hud").prepend(Wi),Wi.style.display="block";const s=n.men[0],o=n.vehicle,a=it(Xe(n),o.kind).range,l=g=>r(g,.22),c=l(s),h=(g,p=0,_=Math.PI,x=96)=>{let M="",b=!1;for(let E=0;E<=x;E++){const A=Cs(s,g,p+_*(2*E/x-1)),w=l(A);if(!Number.isFinite(w.x+w.z)||Math.abs(w.z)>innerHeight*4||Math.abs(w.x)>innerWidth*4||Math.max(Math.abs(A.x),Math.abs(A.z))>nt(i).bound){b=!1;continue}M+=(b?"L":"M")+Hn(w),b=!0}return M};sr(0,e?h(a):""),sr(1,e?h(3,0,Math.PI,36):"");const f=Cs(s,4,s.angle);sr(2,h(3.35,s.angle,Math.acos(.64),24)+"M"+Hn(l(Cs(s,3.35,s.angle-.18)))+"L"+Hn(l(f))+"L"+Hn(l(Cs(s,3.35,s.angle+.18)))),sr(3,e?"M"+Hn(c)+"L"+Hn(l(Cs(s,6,o.turret))):"");const u=t&&e?fd(n,t,i):void 0,d=!!t&&(e?!u?.valid:I(s,t)<.75);Wi.dataset.state=d?"invalid":u?.blocked?"blocked":"clear";const m=t&&l(u?.hit??t);return sr(4,m?"M"+Hn(c)+"L"+Hn(m):""),sr(5,u?.blocked&&m&&t?"M"+Hn(m)+"L"+Hn(l(t)):""),sr(6,m?"M"+Hn(m)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?e?u?(d?u.distance<3?"Слишком близко":"Вне дальности":u.blocked?"Преграда":"До цели")+" · "+u.distance.toFixed(1)+" м":"За границей карты":d?"Слишком близко":"Отпустите для разворота":void 0}function Yl(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function _d(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&j(s).length&&t.add(s.id)}return[...t]}function Vm(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+da[n.armies[0]]+"</td><td>"+(n.armies[1]===1?"ГЕР":da[n.armies[1]])+"</td></tr></thead><tbody>"+(n.annihilation?"":i("Очки",n.score.map(Math.ceil)))+(n.supply?i("Захваты",n.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(n.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+t+"</small>":"")+"</section>"}function Gm(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}const mf=new WeakMap;function Nn(n,e){mf.get(n)!==e&&(mf.set(n,e),n.innerHTML=e)}const gu="180",Wm=0,gf=1,Xm=2,qm=0,ka=1,Ym=2,Si=3,er=0,xn=1,ai=2,Ki=0,us=1,vf=2,_f=3,xf=4,$m=5,gr=100,jm=101,Km=102,Zm=103,Jm=104,Qm=200,e0=201,t0=202,n0=203,$l=204,jl=205,i0=206,r0=207,s0=208,o0=209,a0=210,l0=211,c0=212,u0=213,f0=214,Kl=0,Zl=1,Jl=2,vs=3,Ql=4,ec=5,tc=6,nc=7,vu=0,h0=1,d0=2,Zi=0,p0=1,m0=2,g0=3,v0=4,_0=5,x0=6,M0=7,xd=300,_s=301,xs=302,ic=303,rc=304,Ba=306,sc=1e3,wr=1001,oc=1002,Cn=1003,y0=1004,Ao=1005,Kn=1006,nl=1007,Ar=1008,hi=1009,Md=1010,yd=1011,eo=1012,_u=1013,Dr=1014,li=1015,vo=1016,xu=1017,Mu=1018,to=1020,Sd=35902,bd=35899,Ed=1021,Td=1022,Zn=1023,no=1026,io=1027,Ha=1028,yu=1029,wd=1030,Su=1031,bu=1033,ea=33776,ta=33777,na=33778,ia=33779,ac=35840,lc=35841,cc=35842,uc=35843,fc=36196,hc=37492,dc=37496,pc=37808,mc=37809,gc=37810,vc=37811,_c=37812,xc=37813,Mc=37814,yc=37815,Sc=37816,bc=37817,Ec=37818,Tc=37819,wc=37820,Ac=37821,Rc=36492,Cc=36494,Pc=36495,Ic=36283,Lc=36284,Dc=36285,Uc=36286,S0=3200,b0=3201,Eu=0,E0=1,Xi="",_n="srgb",Ms="srgb-linear",ya="linear",yt="srgb",kr=7680,Mf=519,T0=512,w0=513,A0=514,Ad=515,R0=516,C0=517,P0=518,I0=519,yf=35044,L0=35048,Sf="300 es",ci=2e3,Sa=2001;class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bf=1234567;const $s=Math.PI/180,ro=180/Math.PI;function Es(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Tu(n,e){return(n%e+e)%e}function D0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function U0(n,e,t){return n!==e?(t-n)/(e-n):0}function js(n,e,t){return(1-t)*n+t*e}function N0(n,e,t,i){return js(n,e,1-Math.exp(-t*i))}function F0(n,e=1){return e-Math.abs(Tu(n,e*2)-e)}function z0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function O0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function k0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function B0(n,e){return n+Math.random()*(e-n)}function H0(n){return n*(.5-Math.random())}function V0(n){n!==void 0&&(bf=n);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function G0(n){return n*$s}function W0(n){return n*ro}function X0(n){return(n&n-1)===0&&n!==0}function q0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Y0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $0(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),u=o((e-i)/2),d=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ns(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const j0={DEG2RAD:$s,RAD2DEG:ro,generateUUID:Es,clamp:et,euclideanModulo:Tu,mapLinear:D0,inverseLerp:U0,lerp:js,damp:N0,pingpong:F0,smoothstep:z0,smootherstep:O0,randInt:k0,randFloat:B0,randFloatSpread:H0,seededRandom:V0,degToRad:G0,radToDeg:W0,isPowerOfTwo:X0,ceilPowerOfTwo:q0,floorPowerOfTwo:Y0,setQuaternionFromProperEuler:$0,normalize:hn,denormalize:ns};class Je{constructor(e=0,t=0){Je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _o{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const u=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(f!==v||l!==u||c!==d||h!==m){let g=1-a;const p=l*u+c*d+h*m+f*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const b=Math.sqrt(x),E=Math.atan2(b,p*_);g=Math.sin(g*E)/b,a=Math.sin(a*E)/b}const M=a*_;if(l=l*g+u*M,c=c*g+d*M,h=h*g+m*M,f=f*g+v*M,g===1-a){const b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],u=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ef.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const il=new z,Ef=new _o;class Ye{constructor(e,t,i,r,s,o,a,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],v=r[0],g=r[3],p=r[6],_=r[1],x=r[4],M=r[7],b=r[2],E=r[5],A=r[8];return s[0]=o*v+a*_+l*b,s[3]=o*g+a*x+l*E,s[6]=o*p+a*M+l*A,s[1]=c*v+h*_+f*b,s[4]=c*g+h*x+f*E,s[7]=c*p+h*M+f*A,s[2]=u*v+d*_+m*b,s[5]=u*g+d*x+m*E,s[8]=u*p+d*M+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*s,d=c*s-o*l,m=t*f+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(r*c-h*i)*v,e[2]=(a*i-r*o)*v,e[3]=u*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rl.makeScale(e,t)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rl=new Ye;function Rd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function K0(){const n=ba("canvas");return n.style.display="block",n}const Tf={};function so(n){n in Tf||(Tf[n]=!0,console.warn(n))}function Z0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const wf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){const n={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=fs(r.r),r.g=fs(r.g),r.b=fs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xi?ya:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ms]:{primaries:e,whitePoint:i,transfer:ya,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const ut=J0();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Br;class Q0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=ba("canvas")),Br.width=e.width,Br.height=e.height;const r=Br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ba("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pi(t[i]/255)*255):t[i]=Pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eg=0;class wu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sl(r[o].image)):s.push(sl(r[o]))}else s=sl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Q0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tg=0;const ol=new z;class cn extends bs{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=wr,r=wr,s=Kn,o=Ar,a=Zn,l=hi,c=cn.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Es(),this.name="",this.source=new wu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sc:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sc:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=xd;cn.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,t=0,i=0,r=1){Ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(d+1)/2,b=(p+1)/2,E=(h+u)/4,A=(f+v)/4,w=(m+g)/4;return x>M&&x>b?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=A/i):M>b?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=w/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=A/s,r=w/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ng extends bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new cn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new wu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends ng{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Cd extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ig extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class un{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Co.subVectors(this.max,Ps),Hr.subVectors(e.a,Ps),Vr.subVectors(e.b,Ps),Gr.subVectors(e.c,Ps),Ui.subVectors(Vr,Hr),Ni.subVectors(Gr,Vr),or.subVectors(Hr,Gr);let t=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-or.z,or.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,or.z,0,-or.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-or.y,or.x,0];return!al(t,Hr,Vr,Gr,Co)||(t=[1,0,0,0,1,0,0,0,1],!al(t,Hr,Vr,Gr,Co))?!1:(Po.crossVectors(Ui,Ni),t=[Po.x,Po.y,Po.z],al(t,Hr,Vr,Gr,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vi=[new z,new z,new z,new z,new z,new z,new z,new z],Vn=new z,Ro=new un,Hr=new z,Vr=new z,Gr=new z,Ui=new z,Ni=new z,or=new z,Ps=new z,Co=new z,Po=new z,ar=new z;function al(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ar.fromArray(n,s);const a=r.x*Math.abs(ar.x)+r.y*Math.abs(ar.y)+r.z*Math.abs(ar.z),l=e.dot(ar),c=t.dot(ar),h=i.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const rg=new un,Is=new z,ll=new z;class Di{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):rg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);const t=Is.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Is,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(ll)),this.expandByPoint(Is.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _i=new z,cl=new z,Io=new z,Fi=new z,ul=new z,Lo=new z,fl=new z;class Au{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cl.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(cl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=Fi.dot(this.direction),l=-Fi.dot(Io),c=Fi.lengthSq(),h=Math.abs(1-o*o);let f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){const v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(cl).addScaledVector(Io,u),d}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const i=_i.dot(this.direction),r=_i.dot(_i)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,r,s){ul.subVectors(t,e),Lo.subVectors(i,e),fl.crossVectors(ul,Lo);let o=this.direction.dot(fl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);const l=a*this.direction.dot(Lo.crossVectors(Fi,Lo));if(l<0)return null;const c=a*this.direction.dot(ul.cross(Fi));if(c<0||l+c>o)return null;const h=-a*Fi.dot(fl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,t,i,r,s,o,a,l,c,h,f,u,d,m,v,g){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,u,d,m,v,g)}set(e,t,i,r,s,o,a,l,c,h,f,u,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Wr.setFromMatrixColumn(e,0).length(),s=1/Wr.setFromMatrixColumn(e,1).length(),o=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const u=o*h,d=o*f,m=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,d=l*f,m=c*h,v=c*f;t[0]=u+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,d=l*f,m=c*h,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,d=o*f,m=a*h,v=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-v*f}else if(e.order==="XZY"){const u=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,og)}lookAt(e,t,i){const r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),zi.crossVectors(i,Sn),zi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),zi.crossVectors(i,Sn)),zi.normalize(),Do.crossVectors(Sn,zi),r[0]=zi.x,r[4]=Do.x,r[8]=Sn.x,r[1]=zi.y,r[5]=Do.y,r[9]=Sn.y,r[2]=zi.z,r[6]=Do.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],_=i[3],x=i[7],M=i[11],b=i[15],E=r[0],A=r[4],w=r[8],y=r[12],S=r[1],C=r[5],D=r[9],O=r[13],B=r[2],X=r[6],$=r[10],J=r[14],W=r[3],re=r[7],ue=r[11],ye=r[15];return s[0]=o*E+a*S+l*B+c*W,s[4]=o*A+a*C+l*X+c*re,s[8]=o*w+a*D+l*$+c*ue,s[12]=o*y+a*O+l*J+c*ye,s[1]=h*E+f*S+u*B+d*W,s[5]=h*A+f*C+u*X+d*re,s[9]=h*w+f*D+u*$+d*ue,s[13]=h*y+f*O+u*J+d*ye,s[2]=m*E+v*S+g*B+p*W,s[6]=m*A+v*C+g*X+p*re,s[10]=m*w+v*D+g*$+p*ue,s[14]=m*y+v*O+g*J+p*ye,s[3]=_*E+x*S+M*B+b*W,s[7]=_*A+x*C+M*X+b*re,s[11]=_*w+x*D+M*$+b*ue,s[15]=_*y+x*O+M*J+b*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*f-r*c*f-s*a*u+i*c*u+r*a*d-i*l*d)+v*(+t*l*d-t*c*u+s*o*u-r*o*d+r*c*h-s*l*h)+g*(+t*c*f-t*a*d-s*o*f+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-t*l*f+t*a*u+r*o*f-i*o*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=f*g*c-v*u*c+v*l*d-a*g*d-f*l*p+a*u*p,x=m*u*c-h*g*c-m*l*d+o*g*d+h*l*p-o*u*p,M=h*v*c-m*f*c+m*a*d-o*v*d-h*a*p+o*f*p,b=m*f*l-h*v*l-m*a*u+o*v*u+h*a*g-o*f*g,E=t*_+i*x+r*M+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=_*A,e[1]=(v*u*s-f*g*s-v*r*d+i*g*d+f*r*p-i*u*p)*A,e[2]=(a*g*s-v*l*s+v*r*c-i*g*c-a*r*p+i*l*p)*A,e[3]=(f*l*s-a*u*s-f*r*c+i*u*c+a*r*d-i*l*d)*A,e[4]=x*A,e[5]=(h*g*s-m*u*s+m*r*d-t*g*d-h*r*p+t*u*p)*A,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*p-t*l*p)*A,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*d+t*l*d)*A,e[8]=M*A,e[9]=(m*f*s-h*v*s-m*i*d+t*v*d+h*i*p-t*f*p)*A,e[10]=(o*v*s-m*a*s+m*i*c-t*v*c-o*i*p+t*a*p)*A,e[11]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*d-t*a*d)*A,e[12]=b*A,e[13]=(h*v*r-m*f*r+m*i*u-t*v*u-h*i*g+t*f*g)*A,e[14]=(m*a*r-o*v*r-m*i*l+t*v*l+o*i*g-t*a*g)*A,e[15]=(o*f*r-h*a*r+h*i*l-t*f*l-o*i*u+t*a*u)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,u=s*c,d=s*h,m=s*f,v=o*h,g=o*f,p=a*f,_=l*c,x=l*h,M=l*f,b=i.x,E=i.y,A=i.z;return r[0]=(1-(v+p))*b,r[1]=(d+M)*b,r[2]=(m-x)*b,r[3]=0,r[4]=(d-M)*E,r[5]=(1-(u+p))*E,r[6]=(g+_)*E,r[7]=0,r[8]=(m+x)*A,r[9]=(g-_)*A,r[10]=(1-(u+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Wr.set(r[0],r[1],r[2]).length();const o=Wr.set(r[4],r[5],r[6]).length(),a=Wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gn.copy(this);const c=1/s,h=1/o,f=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,t.setFromRotationMatrix(Gn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ci,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r);let m,v;if(l)m=s/(o-s),v=o*s/(o-s);else if(a===ci)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Sa)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ci,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,v;if(l)m=1/(o-s),v=o/(o-s);else if(a===ci)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===Sa)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Wr=new z,Gn=new xt,sg=new z(0,0,0),og=new z(1,1,1),zi=new z,Do=new z,Sn=new z,Rf=new xt,Cf=new _o;class kn{constructor(e=0,t=0,i=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ag=0;const Pf=new z,Xr=new _o,xi=new xt,Uo=new z,Ls=new z,lg=new z,cg=new _o,If=new z(1,0,0),Lf=new z(0,1,0),Df=new z(0,0,1),Uf={type:"added"},ug={type:"removed"},qr={type:"childadded",child:null},hl={type:"childremoved",child:null};class Gt extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new z,t=new kn,i=new _o,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ye}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(If,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(Df,e)}translateOnAxis(e,t){return Pf.copy(e).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(If,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(Df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uo.copy(e):Uo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ls,Uo,this.up):xi.lookAt(Uo,Ls,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Xr.setFromRotationMatrix(xi),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uf),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ug),hl.child=e,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uf),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Gt.DEFAULT_UP=new z(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new z,Mi=new z,dl=new z,yi=new z,Yr=new z,$r=new z,Nf=new z,pl=new z,ml=new z,gl=new z,vl=new Ot,_l=new Ot,xl=new Ot;class Yn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Wn.subVectors(e,t),r.cross(Wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Wn.subVectors(r,t),Mi.subVectors(i,t),dl.subVectors(e,t);const o=Wn.dot(Wn),a=Wn.dot(Mi),l=Wn.dot(dl),c=Mi.dot(Mi),h=Mi.dot(dl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return vl.setScalar(0),_l.setScalar(0),xl.setScalar(0),vl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,i),xl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(vl,s.x),o.addScaledVector(_l,s.y),o.addScaledVector(xl,s.z),o}static isFrontFacing(e,t,i,r){return Wn.subVectors(i,t),Mi.subVectors(e,t),Wn.cross(Mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Wn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Yn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Yr.subVectors(r,i),$r.subVectors(s,i),pl.subVectors(e,i);const l=Yr.dot(pl),c=$r.dot(pl);if(l<=0&&c<=0)return t.copy(i);ml.subVectors(e,r);const h=Yr.dot(ml),f=$r.dot(ml);if(h>=0&&f<=h)return t.copy(r);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Yr,o);gl.subVectors(e,s);const d=Yr.dot(gl),m=$r.dot(gl);if(m>=0&&d<=m)return t.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector($r,a);const g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Nf.subVectors(s,r),a=(f-h)/(f-h+(d-m)),t.copy(r).addScaledVector(Nf,a);const p=1/(g+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(Yr,o).addScaledVector($r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},No={h:0,s:0,l:0};function Ml(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=Tu(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ml(o,s,e+1/3),this.g=Ml(o,s,e),this.b=Ml(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=_n){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=Pd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return ut.workingToColorSpace(on.copy(this),e),Math.round(et(on.r*255,0,255))*65536+Math.round(et(on.g*255,0,255))*256+Math.round(et(on.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(on.copy(this),t);const i=on.r,r=on.g,s=on.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=_n){ut.workingToColorSpace(on.copy(this),e);const t=on.r,i=on.g,r=on.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(No);const i=js(Oi.h,No.h,t),r=js(Oi.s,No.s,t),s=js(Oi.l,No.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Ke;Ke.NAMES=Pd;let fg=0;class Ts extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=us,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=jl,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(i.blending=this.blending),this.side!==er&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==jl&&(i.blendDst=this.blendDst),this.blendEquation!==gr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mn extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new z,Fo=new Je;let hg=0;class On{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yf,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ns(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),r=hn(r,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yf&&(e.usage=this.usage),e}}class Id extends On{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ld extends On{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends On{constructor(e,t,i){super(new Float32Array(e),t,i)}}let dg=0;const Dn=new xt,yl=new Gt,jr=new z,bn=new un,Ds=new un,Jt=new z;class nn extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rd(e)?Ld:Id)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(bn.min,Ds.min),bn.expandByPoint(Jt),Jt.addVectors(bn.max,Ds.max),bn.expandByPoint(Jt)):(bn.expandByPoint(Ds.min),bn.expandByPoint(Ds.max))}bn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(e,c),Jt.add(jr)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new z,l[w]=new z;const c=new z,h=new z,f=new z,u=new Je,d=new Je,m=new Je,v=new z,g=new z;function p(w,y,S){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,S),u.fromBufferAttribute(s,w),d.fromBufferAttribute(s,y),m.fromBufferAttribute(s,S),h.sub(c),f.sub(c),d.sub(u),m.sub(u);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[w].add(v),a[y].add(v),a[S].add(v),l[w].add(g),l[y].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,y=_.length;w<y;++w){const S=_[w],C=S.start,D=S.count;for(let O=C,B=C+D;O<B;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const x=new z,M=new z,b=new z,E=new z;function A(w){b.fromBufferAttribute(r,w),E.copy(b);const y=a[w];x.copy(y),x.sub(b.multiplyScalar(b.dot(y))).normalize(),M.crossVectors(E,y);const C=M.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,C)}for(let w=0,y=_.length;w<y;++w){const S=_[w],C=S.start,D=S.count;for(let O=C,B=C+D;O<B;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new On(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new On(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ff=new xt,lr=new Au,zo=new Di,zf=new z,Oo=new z,ko=new z,Bo=new z,Sl=new z,Ho=new z,Of=new z,Vo=new z;class Xt extends Gt{constructor(e=new nn,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(Sl.fromBufferAttribute(f,e),o?Ho.addScaledVector(Sl,h):Ho.addScaledVector(Sl.sub(t),h))}t.add(Ho)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),lr.copy(e.ray).recast(e.near),!(zo.containsPoint(lr.origin)===!1&&(lr.intersectSphere(zo,zf)===null||lr.origin.distanceToSquared(zf)>(e.far-e.near)**2))&&(Ff.copy(s).invert(),lr.copy(e.ray).applyMatrix4(Ff),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,b=x;M<b;M+=3){const E=a.getX(M),A=a.getX(M+1),w=a.getX(M+2);r=Go(this,p,e,i,c,h,f,E,A,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);r=Go(this,o,e,i,c,h,f,_,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,b=x;M<b;M+=3){const E=M,A=M+1,w=M+2;r=Go(this,p,e,i,c,h,f,E,A,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,x=g+1,M=g+2;r=Go(this,o,e,i,c,h,f,_,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function pg(n,e,t,i,r,s,o,a){let l;if(e.side===xn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===er,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:n}}function Go(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Oo),n.getVertexPosition(l,ko),n.getVertexPosition(c,Bo);const h=pg(n,e,t,i,Oo,ko,Bo,Of);if(h){const f=new z;Yn.getBarycoord(Of,Oo,ko,Bo,f),r&&(h.uv=Yn.getInterpolatedAttribute(r,a,l,c,f,new Je)),s&&(h.uv1=Yn.getInterpolatedAttribute(s,a,l,c,f,new Je)),o&&(h.normal=Yn.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new z,materialIndex:0};Yn.getNormal(Oo,ko,Bo,u.normal),h.face=u,h.barycoord=f}return h}class pi extends nn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function m(v,g,p,_,x,M,b,E,A,w,y){const S=M/A,C=b/w,D=M/2,O=b/2,B=E/2,X=A+1,$=w+1;let J=0,W=0;const re=new z;for(let ue=0;ue<$;ue++){const ye=ue*C-O;for(let Oe=0;Oe<X;Oe++){const lt=Oe*S-D;re[v]=lt*_,re[g]=ye*x,re[p]=B,c.push(re.x,re.y,re.z),re[v]=0,re[g]=0,re[p]=E>0?1:-1,h.push(re.x,re.y,re.z),f.push(Oe/A),f.push(1-ue/w),J+=1}}for(let ue=0;ue<w;ue++)for(let ye=0;ye<A;ye++){const Oe=u+ye+X*ue,lt=u+ye+X*(ue+1),ft=u+(ye+1)+X*(ue+1),tt=u+(ye+1)+X*ue;l.push(Oe,lt,tt),l.push(lt,ft,tt),W+=6}a.addGroup(d,W,y),d+=W,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ys(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function dn(n){const e={};for(let t=0;t<n.length;t++){const i=ys(n[t]);for(const r in i)e[r]=i[r]}return e}function mg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const gg={clone:ys,merge:dn};var vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ud extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new z,kf=new Je,Bf=new Je;class Un extends Ud{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,kf,Bf),t.subVectors(Bf,kf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Kr=-90,Zr=1;class xg extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Un(Kr,Zr,e,t);r.layers=this.layers,this.add(r);const s=new Un(Kr,Zr,e,t);s.layers=this.layers,this.add(s);const o=new Un(Kr,Zr,e,t);o.layers=this.layers,this.add(o);const a=new Un(Kr,Zr,e,t);a.layers=this.layers,this.add(a);const l=new Un(Kr,Zr,e,t);l.layers=this.layers,this.add(l);const c=new Un(Kr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Nd extends cn{constructor(e=[],t=_s,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mg extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Nd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new pi(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Ki});s.uniforms.tEquirect.value=t;const o=new Xt(r,s),a=t.minFilter;return t.minFilter===Ar&&(t.minFilter=Kn),new xg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class ss extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yg={type:"move"};class bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ss;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Cu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new Cu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pu extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fd extends cn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Cn,h=Cn,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hf extends On{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Jr=new xt,Vf=new xt,Wo=[],Gf=new un,Sg=new xt,Us=new Xt,Ns=new Di;class mi extends Xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Sg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),Gf.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Gf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),Ns.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(i),e.ray.intersectsSphere(Ns)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Jr),Vf.multiplyMatrices(i,Jr),Us.matrixWorld=Vf,Us.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){const l=Wo[o];l.instanceId=s,l.object=this,t.push(l)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fd(new Float32Array(r*this.count),r,this.count,Ha,li));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const El=new z,bg=new z,Eg=new Ye;class Hi{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=El.subVectors(i,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(El),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Eg.getNormalMatrix(e),r=this.coplanarPoint(El).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new Di,Tg=new Je(.5,.5),Xo=new z;class Va{constructor(e=new Hi,t=new Hi,i=new Hi,r=new Hi,s=new Hi,o=new Hi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],m=s[8],v=s[9],g=s[10],p=s[11],_=s[12],x=s[13],M=s[14],b=s[15];if(r[0].setComponents(c-o,d-h,p-m,b-_).normalize(),r[1].setComponents(c+o,d+h,p+m,b+_).normalize(),r[2].setComponents(c+a,d+f,p+v,b+x).normalize(),r[3].setComponents(c-a,d-f,p-v,b-x).normalize(),i)r[4].setComponents(l,u,g,M).normalize(),r[5].setComponents(c-l,d-u,p-g,b-M).normalize();else if(r[4].setComponents(c-l,d-u,p-g,b-M).normalize(),t===ci)r[5].setComponents(c+l,d+u,p+g,b+M).normalize();else if(t===Sa)r[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);const t=Tg.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xo.x=r.normal.x>0?e.max.x:e.min.x,Xo.y=r.normal.y>0?e.max.y:e.min.y,Xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ga extends cn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Iu extends cn{constructor(e,t,i=Dr,r,s,o,a=Cn,l=Cn,c,h=no,f=1){if(h!==no&&h!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class zd extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xo extends nn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],u=[],d=[];let m=0;const v=[],g=i/2;let p=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function _(){const M=new z,b=new z;let E=0;const A=(t-e)/i;for(let w=0;w<=s;w++){const y=[],S=w/s,C=S*(t-e)+e;for(let D=0;D<=r;D++){const O=D/r,B=O*l+a,X=Math.sin(B),$=Math.cos(B);b.x=C*X,b.y=-S*i+g,b.z=C*$,f.push(b.x,b.y,b.z),M.set(X,A,$).normalize(),u.push(M.x,M.y,M.z),d.push(O,1-S),y.push(m++)}v.push(y)}for(let w=0;w<r;w++)for(let y=0;y<s;y++){const S=v[y][w],C=v[y+1][w],D=v[y+1][w+1],O=v[y][w+1];(e>0||y!==0)&&(h.push(S,C,O),E+=3),(t>0||y!==s-1)&&(h.push(C,D,O),E+=3)}c.addGroup(p,E,0),p+=E}function x(M){const b=m,E=new Je,A=new z;let w=0;const y=M===!0?e:t,S=M===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;const C=m;for(let D=0;D<=r;D++){const B=D/r*l+a,X=Math.cos(B),$=Math.sin(B);A.x=y*$,A.y=g*S,A.z=y*X,f.push(A.x,A.y,A.z),u.push(0,S,0),E.x=X*.5+.5,E.y=$*.5*S+.5,d.push(E.x,E.y),m++}for(let D=0;D<r;D++){const O=b+D,B=C+D;M===!0?h.push(B,B+1,O):h.push(B+1,B,O),w+=3}c.addGroup(p,w,M===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mo extends nn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(s.slice(),3)),this.setAttribute("uv",new wt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new z,M=new z,b=new z;for(let E=0;E<t.length;E+=3)d(t[E+0],x),d(t[E+1],M),d(t[E+2],b),l(x,M,b,_)}function l(_,x,M,b){const E=b+1,A=[];for(let w=0;w<=E;w++){A[w]=[];const y=_.clone().lerp(M,w/E),S=x.clone().lerp(M,w/E),C=E-w;for(let D=0;D<=C;D++)D===0&&w===E?A[w][D]=y:A[w][D]=y.clone().lerp(S,D/C)}for(let w=0;w<E;w++)for(let y=0;y<2*(E-w)-1;y++){const S=Math.floor(y/2);y%2===0?(u(A[w][S+1]),u(A[w+1][S]),u(A[w][S])):(u(A[w][S+1]),u(A[w+1][S+1]),u(A[w+1][S]))}}function c(_){const x=new z;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(_),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function h(){const _=new z;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];const M=g(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(M,1-b)}m(),f()}function f(){for(let _=0;_<o.length;_+=6){const x=o[_+0],M=o[_+2],b=o[_+4],E=Math.max(x,M,b),A=Math.min(x,M,b);E>.9&&A<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,x){const M=_*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function m(){const _=new z,x=new z,M=new z,b=new z,E=new Je,A=new Je,w=new Je;for(let y=0,S=0;y<s.length;y+=9,S+=6){_.set(s[y+0],s[y+1],s[y+2]),x.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),E.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),b.copy(_).add(x).add(M).divideScalar(3);const C=g(b);v(E,S+0,_,C),v(A,S+2,x,C),v(w,S+4,M,C)}}function v(_,x,M,b){b<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.vertices,e.indices,e.radius,e.details)}}class Lu extends Mo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Lu(e.radius,e.detail)}}class Du extends Mo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Du(e.radius,e.detail)}}class Uu extends Mo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Uu(e.radius,e.detail)}}class Bn extends nn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const _=p*u-o;for(let x=0;x<c;x++){const M=x*f-s;m.push(M,-_,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const x=_+c*p,M=_+c*(p+1),b=_+1+c*(p+1),E=_+1+c*p;d.push(x,M,E),d.push(M,b,E)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ws extends nn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const u=(t-e)/r,d=new z,m=new Je;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){const p=s+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<r;v++){const g=v*(i+1);for(let p=0;p<i;p++){const _=p+g,x=_,M=_+i+1,b=_+i+2,E=_+1;a.push(x,M,E),a.push(M,b,E)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wa extends nn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new z,u=new z,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const _=[],x=p/i;let M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){const E=b/t;f.x=-e*Math.cos(r+E*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+E*s)*Math.sin(o+x*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(E+M,1-x),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const x=h[p][_+1],M=h[p][_],b=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&d.push(x,M,E),(p!==i-1||l<Math.PI)&&d.push(M,b,E)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xa extends nn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new z,f=new z,u=new z;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){const v=m/r*s,g=d/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){const v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,_=(r+1)*d+m;o.push(v,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Od extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eu,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nu extends Ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eu,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wg extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ag extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kd extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Bd extends kd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Tl=new xt,Wf=new z,Xf=new z;class Rg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),Tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Hd extends Ud{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Cg extends Rg{constructor(){super(new Hd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pg extends kd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Cg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ig extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const qf=new xt;class Lg{constructor(e,t,i=0,r=1/0){this.ray=new Au(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ru,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qf),this}intersectObject(e,t=!0,i=[]){return Nc(e,this,i,t),i.sort(Yf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Nc(e[r],this,i,t);return i.sort(Yf),i}}function Yf(n,e){return n.distance-e.distance}function Nc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Nc(s[o],e,t,!0)}}function $f(n,e,t,i){const r=Dg(i);switch(t){case Ed:return n*e;case Ha:return n*e/r.components*r.byteLength;case yu:return n*e/r.components*r.byteLength;case wd:return n*e*2/r.components*r.byteLength;case Su:return n*e*2/r.components*r.byteLength;case Td:return n*e*3/r.components*r.byteLength;case Zn:return n*e*4/r.components*r.byteLength;case bu:return n*e*4/r.components*r.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:case uc:return Math.max(n,16)*Math.max(e,8)/4;case ac:case cc:return Math.max(n,8)*Math.max(e,8)/2;case fc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Dc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dg(n){switch(n){case hi:case Md:return{byteLength:1,components:1};case eo:case yd:case vo:return{byteLength:2,components:1};case xu:case Mu:return{byteLength:2,components:4};case Dr:case _u:case li:return{byteLength:4,components:1};case Sd:case bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gu);function Vd(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ug(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){const m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$g=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ov=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Av=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Uv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,r_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,x_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,S_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,R_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,D_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,H_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,V_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,G_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,j_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Q_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ex=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ix=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ux=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,hx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:Ng,alphahash_pars_fragment:Fg,alphamap_fragment:zg,alphamap_pars_fragment:Og,alphatest_fragment:kg,alphatest_pars_fragment:Bg,aomap_fragment:Hg,aomap_pars_fragment:Vg,batching_pars_vertex:Gg,batching_vertex:Wg,begin_vertex:Xg,beginnormal_vertex:qg,bsdfs:Yg,iridescence_fragment:$g,bumpmap_pars_fragment:jg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Jg,clipping_planes_vertex:Qg,color_fragment:ev,color_pars_fragment:tv,color_pars_vertex:nv,color_vertex:iv,common:rv,cube_uv_reflection_fragment:sv,defaultnormal_vertex:ov,displacementmap_pars_vertex:av,displacementmap_vertex:lv,emissivemap_fragment:cv,emissivemap_pars_fragment:uv,colorspace_fragment:fv,colorspace_pars_fragment:hv,envmap_fragment:dv,envmap_common_pars_fragment:pv,envmap_pars_fragment:mv,envmap_pars_vertex:gv,envmap_physical_pars_fragment:Av,envmap_vertex:vv,fog_vertex:_v,fog_pars_vertex:xv,fog_fragment:Mv,fog_pars_fragment:yv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:bv,lights_lambert_fragment:Ev,lights_lambert_pars_fragment:Tv,lights_pars_begin:wv,lights_toon_fragment:Rv,lights_toon_pars_fragment:Cv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Iv,lights_physical_fragment:Lv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Uv,lights_fragment_maps:Nv,lights_fragment_end:Fv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:kv,logdepthbuf_vertex:Bv,map_fragment:Hv,map_pars_fragment:Vv,map_particle_fragment:Gv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphinstance_vertex:Yv,morphcolor_vertex:$v,morphnormal_vertex:jv,morphtarget_pars_vertex:Kv,morphtarget_vertex:Zv,normal_fragment_begin:Jv,normal_fragment_maps:Qv,normal_pars_fragment:e_,normal_pars_vertex:t_,normal_vertex:n_,normalmap_pars_fragment:i_,clearcoat_normal_fragment_begin:r_,clearcoat_normal_fragment_maps:s_,clearcoat_pars_fragment:o_,iridescence_pars_fragment:a_,opaque_fragment:l_,packing:c_,premultiplied_alpha_fragment:u_,project_vertex:f_,dithering_fragment:h_,dithering_pars_fragment:d_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:v_,shadowmap_vertex:__,shadowmask_pars_fragment:x_,skinbase_vertex:M_,skinning_pars_vertex:y_,skinning_vertex:S_,skinnormal_vertex:b_,specularmap_fragment:E_,specularmap_pars_fragment:T_,tonemapping_fragment:w_,tonemapping_pars_fragment:A_,transmission_fragment:R_,transmission_pars_fragment:C_,uv_pars_fragment:P_,uv_pars_vertex:I_,uv_vertex:L_,worldpos_vertex:D_,background_vert:U_,background_frag:N_,backgroundCube_vert:F_,backgroundCube_frag:z_,cube_vert:O_,cube_frag:k_,depth_vert:B_,depth_frag:H_,distanceRGBA_vert:V_,distanceRGBA_frag:G_,equirect_vert:W_,equirect_frag:X_,linedashed_vert:q_,linedashed_frag:Y_,meshbasic_vert:$_,meshbasic_frag:j_,meshlambert_vert:K_,meshlambert_frag:Z_,meshmatcap_vert:J_,meshmatcap_frag:Q_,meshnormal_vert:ex,meshnormal_frag:tx,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:rx,meshphysical_frag:sx,meshtoon_vert:ox,meshtoon_frag:ax,points_vert:lx,points_frag:cx,shadow_vert:ux,shadow_frag:fx,sprite_vert:hx,sprite_frag:dx},pe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},si={basic:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:dn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:dn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:dn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:dn([pe.points,pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:dn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:dn([pe.common,pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:dn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:dn([pe.sprite,pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:dn([pe.common,pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:dn([pe.lights,pe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};si.physical={uniforms:dn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const qo={r:0,b:0,g:0},ur=new kn,px=new xt;function mx(n,e,t,i,r,s,o){const a=new Ke(0);let l=s===!0?0:1,c,h,f=null,u=0,d=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function v(x){let M=!1;const b=m(x);b===null?p(a,l):b&&b.isColor&&(p(b,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,M){const b=m(M);b&&(b.isCubeTexture||b.mapping===Ba)?(h===void 0&&(h=new Xt(new pi(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:ys(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ur.copy(M.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(ur)),h.material.toneMapped=ut.getTransfer(b.colorSpace)!==yt,(f!==b||u!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Xt(new Bn(2,2),new Li({name:"BackgroundMaterial",uniforms:ys(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ut.getTransfer(b.colorSpace)!==yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(qo,Dd(n)),i.buffers.color.setClear(qo.r,qo.g,qo.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:g,dispose:_}}function gx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(S,C,D,O,B){let X=!1;const $=f(O,D,C);s!==$&&(s=$,c(s.object)),X=d(S,O,D,B),X&&m(S,O,D,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(S,C,D,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,C,D){const O=D.wireframe===!0;let B=i[S.id];B===void 0&&(B={},i[S.id]=B);let X=B[C.id];X===void 0&&(X={},B[C.id]=X);let $=X[O];return $===void 0&&($=u(l()),X[O]=$),$}function u(S){const C=[],D=[],O=[];for(let B=0;B<t;B++)C[B]=0,D[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:O,object:S,attributes:{},index:null}}function d(S,C,D,O){const B=s.attributes,X=C.attributes;let $=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){const ue=B[W];let ye=X[W];if(ye===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),ue===void 0||ue.attribute!==ye||ye&&ue.data!==ye.data)return!0;$++}return s.attributesNum!==$||s.index!==O}function m(S,C,D,O){const B={},X=C.attributes;let $=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){let ue=X[W];ue===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));const ye={};ye.attribute=ue,ue&&ue.data&&(ye.data=ue.data),B[W]=ye,$++}s.attributes=B,s.attributesNum=$,s.index=O}function v(){const S=s.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const D=s.newAttributes,O=s.enabledAttributes,B=s.attributeDivisors;D[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),B[S]!==C&&(n.vertexAttribDivisor(S,C),B[S]=C)}function _(){const S=s.newAttributes,C=s.enabledAttributes;for(let D=0,O=C.length;D<O;D++)C[D]!==S[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function x(S,C,D,O,B,X,$){$===!0?n.vertexAttribIPointer(S,C,D,B,X):n.vertexAttribPointer(S,C,D,O,B,X)}function M(S,C,D,O){v();const B=O.attributes,X=D.getAttributes(),$=C.defaultAttributeValues;for(const J in X){const W=X[J];if(W.location>=0){let re=B[J];if(re===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){const ue=re.normalized,ye=re.itemSize,Oe=e.get(re);if(Oe===void 0)continue;const lt=Oe.buffer,ft=Oe.type,tt=Oe.bytesPerElement,Q=ft===n.INT||ft===n.UNSIGNED_INT||re.gpuType===_u;if(re.isInterleavedBufferAttribute){const ne=re.data,xe=ne.stride,Fe=re.offset;if(ne.isInstancedInterleavedBuffer){for(let Ie=0;Ie<W.locationSize;Ie++)p(W.location+Ie,ne.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)g(W.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Ie=0;Ie<W.locationSize;Ie++)x(W.location+Ie,ye/W.locationSize,ft,ue,xe*tt,(Fe+ye/W.locationSize*Ie)*tt,Q)}else{if(re.isInstancedBufferAttribute){for(let ne=0;ne<W.locationSize;ne++)p(W.location+ne,re.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ne=0;ne<W.locationSize;ne++)g(W.location+ne);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let ne=0;ne<W.locationSize;ne++)x(W.location+ne,ye/W.locationSize,ft,ue,ye*tt,ye/W.locationSize*ne*tt,Q)}}else if($!==void 0){const ue=$[J];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(W.location,ue);break;case 3:n.vertexAttrib3fv(W.location,ue);break;case 4:n.vertexAttrib4fv(W.location,ue);break;default:n.vertexAttrib1fv(W.location,ue)}}}}_()}function b(){w();for(const S in i){const C=i[S];for(const D in C){const O=C[D];for(const B in O)h(O[B].object),delete O[B];delete C[D]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const D in C){const O=C[D];for(const B in O)h(O[B].object),delete O[B];delete C[D]}delete i[S.id]}function A(S){for(const C in i){const D=i[C];if(D[S.id]===void 0)continue;const O=D[S.id];for(const B in O)h(O[B].object),delete O[B];delete D[S.id]}}function w(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function vx(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,i,1)}function l(c,h,f,u){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _x(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Zn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==hi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==li&&!w)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:b,maxSamples:E}}function xx(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Hi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||r;return r=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{const _=s?0:i,x=_*4;let M=p.clippingState||null;l.value=M,M=h(m,u,x,d);for(let b=0;b!==x;++b)M[b]=t[b];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,M=d;x!==v;++x,M+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Mx(n){let e=new WeakMap;function t(o,a){return a===ic?o.mapping=_s:a===rc&&(o.mapping=xs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ic||a===rc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Mg(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const os=4,jf=[.125,.215,.35,.446,.526,.582],vr=20,wl=new Hd,Kf=new Ke;let Al=null,Rl=0,Cl=0,Pl=!1;const pr=(1+Math.sqrt(5))/2,Qr=1/pr,Zf=[new z(-pr,Qr,0),new z(pr,Qr,0),new z(-Qr,0,pr),new z(Qr,0,pr),new z(0,pr,-Qr),new z(0,pr,Qr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],yx=new z;class Jf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=yx}=s;Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Rl,Cl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,Yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:vo,format:Zn,colorSpace:Ms,depthBuffer:!1},r=Qf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(s)),this._blurMaterial=bx(s,e,t)}return r}_compileMaterial(e){const t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,i,r,s){const l=new Un(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Kf),f.toneMapping=Zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const v=new mn({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new Xt(new pi,v);let p=!1;const _=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(Kf),p=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));const b=this._cubeSize;Yo(r,M*b,x>2?b:0,b,b),f.setRenderTarget(r),p&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===_s||e.mapping===xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Yo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,wl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zf[(r-s-1)%Zf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Xt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*vr-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):vr;g>vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vr}`);const p=[];let _=0;for(let A=0;A<vr;++A){const w=A/v,y=Math.exp(-w*w/2);p.push(y),A===0?_+=y:A<g&&(_+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;const M=this._sizeLods[r],b=3*M*(r>x-os?r-x+os:0),E=4*(this._cubeSize-M);Yo(t,b,E,3*M,2*M),l.setRenderTarget(t),l.render(f,wl)}}function Sx(n){const e=[],t=[],i=[];let r=n;const s=n-os+1+jf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-os?l=jf[o-n+os-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let E=0;E<d;E++){const A=E%3*2/3-1,w=E>2?0:-1,y=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];_.set(y,v*m*E),x.set(u,g*m*E);const S=[E,E,E,E,E,E];M.set(S,p*m*E)}const b=new nn;b.setAttribute("position",new On(_,v)),b.setAttribute("uv",new On(x,g)),b.setAttribute("faceIndex",new On(M,p)),e.push(b),r>os&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qf(n,e,t){const i=new tr(n,e,t);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function bx(n,e,t){const i=new Float32Array(vr),r=new z(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function eh(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function th(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Fu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ex(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ic||l===rc,h=l===_s||l===xs;if(c||h){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Jf(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Jf(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Tx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&so("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wx(n,e,t,i){const r={},s=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];const d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,m=f.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,M=_.length;x<M;x+=3){const b=_[x+0],E=_[x+1],A=_[x+2];u.push(b,E,E,A,A,b)}}else if(m!==void 0){const _=m.array;v=m.version;for(let x=0,M=_.length/3-1;x<M;x+=3){const b=x+0,E=x+1,A=x+2;u.push(b,E,E,A,A,b)}}else return;const g=new(Rd(u)?Ld:Id)(u,1);g.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,g)}function h(f){const u=s.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Ax(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*o),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,u*o,m),t.update(d,i,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function f(u,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Rx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Cx(n,e,t){const i=new WeakMap,r=new Ot;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let b=a.attributes.position.count*M,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const A=new Float32Array(b*E*4*f),w=new Cd(A,b,E,f);w.type=li,w.needsUpdate=!0;const y=M*4;for(let C=0;C<f;C++){const D=p[C],O=_[C],B=x[C],X=b*E*4*C;for(let $=0;$<D.count;$++){const J=$*y;m===!0&&(r.fromBufferAttribute(D,$),A[X+J+0]=r.x,A[X+J+1]=r.y,A[X+J+2]=r.z,A[X+J+3]=0),v===!0&&(r.fromBufferAttribute(O,$),A[X+J+4]=r.x,A[X+J+5]=r.y,A[X+J+6]=r.z,A[X+J+7]=0),g===!0&&(r.fromBufferAttribute(B,$),A[X+J+8]=r.x,A[X+J+9]=r.y,A[X+J+10]=r.z,A[X+J+11]=B.itemSize===4?r.w:1)}}u={count:f,texture:w,size:new Je(b,E)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Px(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Gd=new cn,nh=new Iu(1,1),Wd=new Cd,Xd=new ig,qd=new Nd,ih=[],rh=[],sh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function As(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=ih[r];if(s===void 0&&(s=new Float32Array(r),ih[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qa(n,e){let t=rh[e];t===void 0&&(t=new Int32Array(e),rh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ix(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function Dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function Ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Nx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;ah.set(i),n.uniformMatrix2fv(this.addr,!1,ah),Kt(t,i)}}function Fx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;oh.set(i),n.uniformMatrix3fv(this.addr,!1,oh),Kt(t,i)}}function zx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;sh.set(i),n.uniformMatrix4fv(this.addr,!1,sh),Kt(t,i)}}function Ox(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function Bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function Hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Vx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function qx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(nh.compareFunction=Ad,s=nh):s=Gd,t.setTexture2D(e||s,r)}function Yx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xd,r)}function $x(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||qd,r)}function jx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Wd,r)}function Kx(n){switch(n){case 5126:return Ix;case 35664:return Lx;case 35665:return Dx;case 35666:return Ux;case 35674:return Nx;case 35675:return Fx;case 35676:return zx;case 5124:case 35670:return Ox;case 35667:case 35671:return kx;case 35668:case 35672:return Bx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return jx}}function Zx(n,e){n.uniform1fv(this.addr,e)}function Jx(n,e){const t=As(e,this.size,2);n.uniform2fv(this.addr,t)}function Qx(n,e){const t=As(e,this.size,3);n.uniform3fv(this.addr,t)}function e1(n,e){const t=As(e,this.size,4);n.uniform4fv(this.addr,t)}function t1(n,e){const t=As(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function n1(n,e){const t=As(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function i1(n,e){const t=As(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function r1(n,e){n.uniform1iv(this.addr,e)}function s1(n,e){n.uniform2iv(this.addr,e)}function o1(n,e){n.uniform3iv(this.addr,e)}function a1(n,e){n.uniform4iv(this.addr,e)}function l1(n,e){n.uniform1uiv(this.addr,e)}function c1(n,e){n.uniform2uiv(this.addr,e)}function u1(n,e){n.uniform3uiv(this.addr,e)}function f1(n,e){n.uniform4uiv(this.addr,e)}function h1(n,e,t){const i=this.cache,r=e.length,s=qa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Gd,s[o])}function d1(n,e,t){const i=this.cache,r=e.length,s=qa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xd,s[o])}function p1(n,e,t){const i=this.cache,r=e.length,s=qa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qd,s[o])}function m1(n,e,t){const i=this.cache,r=e.length,s=qa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wd,s[o])}function g1(n){switch(n){case 5126:return Zx;case 35664:return Jx;case 35665:return Qx;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return r1;case 35667:case 35671:return s1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}class v1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kx(t.type)}}class _1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}}class x1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Il=/(\w+)(\])?(\[|\.)?/g;function lh(n,e){n.seq.push(e),n.map[e.id]=e}function M1(n,e,t){const i=n.name,r=i.length;for(Il.lastIndex=0;;){const s=Il.exec(i),o=Il.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){lh(t,c===void 0?new v1(a,n,e):new _1(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new x1(a),lh(t,f)),t=f}}}class ra{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);M1(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function ch(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const y1=37297;let S1=0;function b1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const uh=new Ye;function E1(n){ut._getMatrix(uh,ut.workingColorSpace,n);const e=`mat3( ${uh.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case ya:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+b1(n.getShaderSource(e),a)}else return s}function T1(n,e){const t=E1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w1(n,e){let t;switch(e){case p0:t="Linear";break;case m0:t="Reinhard";break;case g0:t="Cineon";break;case v0:t="ACESFilmic";break;case x0:t="AgX";break;case M0:t="Neutral";break;case _0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $o=new z;function A1(){ut.getLuminanceCoefficients($o);const n=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function C1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function P1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Vs(n){return n!==""}function hh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(n){return n.replace(I1,D1)}const L1=new Map;function D1(n,e){let t=je[e];if(t===void 0){const i=L1.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fc(t)}const U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(n){return n.replace(U1,N1)}function N1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function F1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ka?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ym?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function z1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case xs:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xs&&(e="ENVMAP_MODE_REFRACTION"),e}function k1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vu:e="ENVMAP_BLENDING_MULTIPLY";break;case h0:e="ENVMAP_BLENDING_MIX";break;case d0:e="ENVMAP_BLENDING_ADD";break}return e}function B1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function H1(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=F1(t),c=z1(t),h=O1(t),f=k1(t),u=B1(t),d=R1(t),m=C1(s),v=r.createProgram();let g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vs).join(`
`),p.length>0&&(p+=`
`)):(g=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),p=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?je.tonemapping_pars_fragment:"",t.toneMapping!==Zi?w1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),A1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),o=Fc(o),o=hh(o,t),o=dh(o,t),a=Fc(a),a=hh(a,t),a=dh(a,t),o=ph(o),a=ph(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+g+o,M=_+p+a,b=ch(r,r.VERTEX_SHADER,x),E=ch(r,r.FRAGMENT_SHADER,M);r.attachShader(v,b),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(C){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(v)||"",O=r.getShaderInfoLog(b)||"",B=r.getShaderInfoLog(E)||"",X=D.trim(),$=O.trim(),J=B.trim();let W=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,E);else{const ue=fh(r,b,"vertex"),ye=fh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+ue+`
`+ye)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||J==="")&&(re=!1);re&&(C.diagnostics={runnable:W,programLog:X,vertexShader:{log:$,prefix:g},fragmentShader:{log:J,prefix:p}})}r.deleteShader(b),r.deleteShader(E),w=new ra(r,v),y=P1(r,v)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,y1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}let V1=0;class G1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new W1(e),t.set(e,i)),i}}class W1{constructor(e){this.id=V1++,this.code=e,this.usedTimes=0}}function X1(n,e,t,i,r,s,o){const a=new Ru,l=new G1,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures;let d=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,D,O){const B=D.fog,X=O.geometry,$=y.isMeshStandardMaterial?D.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),W=J&&J.mapping===Ba?J.image.height:null,re=m[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=ue!==void 0?ue.length:0;let Oe=0;X.morphAttributes.position!==void 0&&(Oe=1),X.morphAttributes.normal!==void 0&&(Oe=2),X.morphAttributes.color!==void 0&&(Oe=3);let lt,ft,tt,Q;if(re){const gt=si[re];lt=gt.vertexShader,ft=gt.fragmentShader}else lt=y.vertexShader,ft=y.fragmentShader,l.update(y),tt=l.getVertexShaderID(y),Q=l.getFragmentShaderID(y);const ne=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,Ie=O.isBatchedMesh===!0,rt=!!y.map,rn=!!y.matcap,U=!!J,Rt=!!y.aoMap,Ge=!!y.lightMap,ke=!!y.bumpMap,Te=!!y.normalMap,Ct=!!y.displacementMap,we=!!y.emissiveMap,$e=!!y.metalnessMap,Zt=!!y.roughnessMap,kt=y.anisotropy>0,P=y.clearcoat>0,T=y.dispersion>0,G=y.iridescence>0,Z=y.sheen>0,ie=y.transmission>0,K=kt&&!!y.anisotropyMap,Pe=P&&!!y.clearcoatMap,fe=P&&!!y.clearcoatNormalMap,Ae=P&&!!y.clearcoatRoughnessMap,Re=G&&!!y.iridescenceMap,ae=G&&!!y.iridescenceThicknessMap,ve=Z&&!!y.sheenColorMap,ze=Z&&!!y.sheenRoughnessMap,Ce=!!y.specularMap,me=!!y.specularColorMap,qe=!!y.specularIntensityMap,F=ie&&!!y.transmissionMap,le=ie&&!!y.thicknessMap,he=!!y.gradientMap,Me=!!y.alphaMap,se=y.alphaTest>0,ee=!!y.alphaHash,Ee=!!y.extensions;let He=Zi;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(He=n.toneMapping);const Tt={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:ft,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ms,alphaToCoverage:!!y.alphaToCoverage,map:rt,matcap:rn,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:W,aoMap:Rt,lightMap:Ge,bumpMap:ke,normalMap:Te,displacementMap:u&&Ct,emissiveMap:we,normalMapObjectSpace:Te&&y.normalMapType===E0,normalMapTangentSpace:Te&&y.normalMapType===Eu,metalnessMap:$e,roughnessMap:Zt,anisotropy:kt,anisotropyMap:K,clearcoat:P,clearcoatMap:Pe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ae,dispersion:T,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:ve,sheenRoughnessMap:ze,specularMap:Ce,specularColorMap:me,specularIntensityMap:qe,transmission:ie,transmissionMap:F,thicknessMap:le,gradientMap:he,opaque:y.transparent===!1&&y.blending===us&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:ee,combine:y.combine,mapUv:rt&&v(y.map.channel),aoMapUv:Rt&&v(y.aoMap.channel),lightMapUv:Ge&&v(y.lightMap.channel),bumpMapUv:ke&&v(y.bumpMap.channel),normalMapUv:Te&&v(y.normalMap.channel),displacementMapUv:Ct&&v(y.displacementMap.channel),emissiveMapUv:we&&v(y.emissiveMap.channel),metalnessMapUv:$e&&v(y.metalnessMap.channel),roughnessMapUv:Zt&&v(y.roughnessMap.channel),anisotropyMapUv:K&&v(y.anisotropyMap.channel),clearcoatMapUv:Pe&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:ze&&v(y.sheenRoughnessMap.channel),specularMapUv:Ce&&v(y.specularMap.channel),specularColorMapUv:me&&v(y.specularColorMap.channel),specularIntensityMapUv:qe&&v(y.specularIntensityMap.channel),transmissionMapUv:F&&v(y.transmissionMap.channel),thicknessMapUv:le&&v(y.thicknessMap.channel),alphaMapUv:Me&&v(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Te||kt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(rt||Me),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Oe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:rt&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ai,flipSided:y.side===xn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(_(S,y),x(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function _(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){const S=m[y.type];let C;if(S){const D=si[S];C=gg.clone(D.uniforms)}else C=y.uniforms;return C}function b(y,S){let C;for(let D=0,O=h.length;D<O;D++){const B=h[D];if(B.cacheKey===S){C=B,++C.usedTimes;break}}return C===void 0&&(C=new H1(n,S,y,s),h.push(C)),C}function E(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:w}}function q1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Y1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function gh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,u,d,m,v,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,u,d,m,v,g){const p=o(f,u,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(f,u,d,m,v,g){const p=o(f,u,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||Y1),i.length>1&&i.sort(u||gh),r.length>1&&r.sort(u||gh)}function h(){for(let f=e,u=n.length;f<u;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function $1(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new vh,n.set(i,[o])):r>=s.length?(o=new vh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function j1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ke};break;case"SpotLight":t={position:new z,direction:new z,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function K1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Z1=0;function J1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Q1(n){const e=new j1,t=K1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new xt,o=new xt;function a(c){let h=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,x=0,M=0,b=0,E=0,A=0;c.sort(J1);for(let y=0,S=c.length;y<S;y++){const C=c[y],D=C.color,O=C.intensity,B=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*O,f+=D.g*O,u+=D.b*O;else if(C.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(C.sh.coefficients[$],O);A++}else if(C.isDirectionalLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=$,d++}else if(C.isSpotLight){const $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(D).multiplyScalar(O),$.distance=B,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,i.spot[v]=$;const J=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,J.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[v]=J.matrix,C.castShadow){const W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=X,M++}v++}else if(C.isRectAreaLight){const $=e.get(C);$.color.copy(D).multiplyScalar(O),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=$,g++}else if(C.isPointLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const J=C.shadow,W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=$,m++}else if(C.isHemisphereLight){const $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(O),$.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[p]=$,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const w=i.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==_||w.numPointShadows!==x||w.numSpotShadows!==M||w.numSpotMaps!==b||w.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,w.directionalLength=d,w.pointLength=m,w.spotLength=v,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=_,w.numPointShadows=x,w.numSpotShadows=M,w.numSpotMaps=b,w.numLightProbes=A,i.version=Z1++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const x=c[p];if(x.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),f++}else if(x.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function _h(n){const e=new Q1(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function eM(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new _h(n),e.set(r,[a])):s>=o.length?(a=new _h(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function iM(n,e,t){let i=new Va;const r=new Je,s=new Je,o=new Ot,a=new wg({depthPacking:b0}),l=new Ag,c={},h=t.maxTextureSize,f={[er]:xn,[xn]:er,[ai]:ai},u=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:tM,fragmentShader:nM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new nn;m.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let p=this.type;this.render=function(E,A,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=p!==Si&&this.type===Si,B=p===Si&&this.type!==Si;for(let X=0,$=E.length;X<$;X++){const J=E[X],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const re=W.getFrameExtents();if(r.multiply(re),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,W.mapSize.y=s.y)),W.map===null||O===!0||B===!0){const ye=this.type!==Si?{minFilter:Cn,magFilter:Cn}:{};W.map!==null&&W.map.dispose(),W.map=new tr(r.x,r.y,ye),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ue=W.getViewportCount();for(let ye=0;ye<ue;ye++){const Oe=W.getViewport(ye);o.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),D.viewport(o),W.updateMatrices(J,ye),i=W.getFrustum(),M(A,w,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Si&&_(W,w),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,C)};function _(E,A){const w=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new tr(r.x,r.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,w,u,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,w,d,v,null)}function x(E,A,w,y){let S=null;const C=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=w.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const D=S.uuid,O=A.uuid;let B=c[D];B===void 0&&(B={},c[D]=B);let X=B[O];X===void 0&&(X=S.clone(),B[O]=X,A.addEventListener("dispose",b)),S=X}if(S.visible=A.visible,S.wireframe=A.wireframe,y===Si?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=w}return S}function M(E,A,w,y,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Si)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const O=e.update(E),B=E.material;if(Array.isArray(B)){const X=O.groups;for(let $=0,J=X.length;$<J;$++){const W=X[$],re=B[W.materialIndex];if(re&&re.visible){const ue=x(E,re,y,S);E.onBeforeShadow(n,E,A,w,O,ue,W),n.renderBufferDirect(w,null,O,ue,E,W),E.onAfterShadow(n,E,A,w,O,ue,W)}}}else if(B.visible){const X=x(E,B,y,S);E.onBeforeShadow(n,E,A,w,O,X,null),n.renderBufferDirect(w,null,O,X,E,null),E.onAfterShadow(n,E,A,w,O,X,null)}}const D=E.children;for(let O=0,B=D.length;O<B;O++)M(D[O],A,w,y,S)}function b(E){E.target.removeEventListener("dispose",b);for(const w in c){const y=c[w],S=E.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const rM={[Kl]:Zl,[Jl]:tc,[Ql]:nc,[vs]:ec,[Zl]:Kl,[tc]:Jl,[nc]:Ql,[ec]:vs};function sM(n,e){function t(){let F=!1;const le=new Ot;let he=null;const Me=new Ot(0,0,0,0);return{setMask:function(se){he!==se&&!F&&(n.colorMask(se,se,se,se),he=se)},setLocked:function(se){F=se},setClear:function(se,ee,Ee,He,Tt){Tt===!0&&(se*=He,ee*=He,Ee*=He),le.set(se,ee,Ee,He),Me.equals(le)===!1&&(n.clearColor(se,ee,Ee,He),Me.copy(le))},reset:function(){F=!1,he=null,Me.set(-1,0,0,0)}}}function i(){let F=!1,le=!1,he=null,Me=null,se=null;return{setReversed:function(ee){if(le!==ee){const Ee=e.get("EXT_clip_control");ee?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),le=ee;const He=se;se=null,this.setClear(He)}},getReversed:function(){return le},setTest:function(ee){ee?ne(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(ee){he!==ee&&!F&&(n.depthMask(ee),he=ee)},setFunc:function(ee){if(le&&(ee=rM[ee]),Me!==ee){switch(ee){case Kl:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case Jl:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case Ql:n.depthFunc(n.EQUAL);break;case ec:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ee}},setLocked:function(ee){F=ee},setClear:function(ee){se!==ee&&(le&&(ee=1-ee),n.clearDepth(ee),se=ee)},reset:function(){F=!1,he=null,Me=null,se=null,le=!1}}}function r(){let F=!1,le=null,he=null,Me=null,se=null,ee=null,Ee=null,He=null,Tt=null;return{setTest:function(gt){F||(gt?ne(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(gt){le!==gt&&!F&&(n.stencilMask(gt),le=gt)},setFunc:function(gt,gi,ti){(he!==gt||Me!==gi||se!==ti)&&(n.stencilFunc(gt,gi,ti),he=gt,Me=gi,se=ti)},setOp:function(gt,gi,ti){(ee!==gt||Ee!==gi||He!==ti)&&(n.stencilOp(gt,gi,ti),ee=gt,Ee=gi,He=ti)},setLocked:function(gt){F=gt},setClear:function(gt){Tt!==gt&&(n.clearStencil(gt),Tt=gt)},reset:function(){F=!1,le=null,he=null,Me=null,se=null,ee=null,Ee=null,He=null,Tt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,M=null,b=null,E=null,A=new Ke(0,0,0),w=0,y=!1,S=null,C=null,D=null,O=null,B=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=J>=2);let re=null,ue={};const ye=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),lt=new Ot().fromArray(ye),ft=new Ot().fromArray(Oe);function tt(F,le,he,Me){const se=new Uint8Array(4),ee=n.createTexture();n.bindTexture(F,ee),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<he;Ee++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(le+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return ee}const Q={};Q[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(vs),ke(!1),Te(gf),ne(n.CULL_FACE),Rt(Ki);function ne(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function xe(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Fe(F,le){return f[F]!==le?(n.bindFramebuffer(F,le),f[F]=le,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(F,le){let he=d,Me=!1;if(F){he=u.get(le),he===void 0&&(he=[],u.set(le,he));const se=F.textures;if(he.length!==se.length||he[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ee=se.length;ee<Ee;ee++)he[ee]=n.COLOR_ATTACHMENT0+ee;he.length=se.length,Me=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Me=!0);Me&&n.drawBuffers(he)}function rt(F){return m!==F?(n.useProgram(F),m=F,!0):!1}const rn={[gr]:n.FUNC_ADD,[jm]:n.FUNC_SUBTRACT,[Km]:n.FUNC_REVERSE_SUBTRACT};rn[Zm]=n.MIN,rn[Jm]=n.MAX;const U={[Qm]:n.ZERO,[e0]:n.ONE,[t0]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[a0]:n.SRC_ALPHA_SATURATE,[s0]:n.DST_COLOR,[i0]:n.DST_ALPHA,[n0]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[o0]:n.ONE_MINUS_DST_COLOR,[r0]:n.ONE_MINUS_DST_ALPHA,[l0]:n.CONSTANT_COLOR,[c0]:n.ONE_MINUS_CONSTANT_COLOR,[u0]:n.CONSTANT_ALPHA,[f0]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(F,le,he,Me,se,ee,Ee,He,Tt,gt){if(F===Ki){v===!0&&(xe(n.BLEND),v=!1);return}if(v===!1&&(ne(n.BLEND),v=!0),F!==$m){if(F!==g||gt!==y){if((p!==gr||M!==gr)&&(n.blendEquation(n.FUNC_ADD),p=gr,M=gr),gt)switch(F){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vf:n.blendFunc(n.ONE,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _f:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,x=null,b=null,E=null,A.set(0,0,0),w=0,g=F,y=gt}return}se=se||le,ee=ee||he,Ee=Ee||Me,(le!==p||se!==M)&&(n.blendEquationSeparate(rn[le],rn[se]),p=le,M=se),(he!==_||Me!==x||ee!==b||Ee!==E)&&(n.blendFuncSeparate(U[he],U[Me],U[ee],U[Ee]),_=he,x=Me,b=ee,E=Ee),(He.equals(A)===!1||Tt!==w)&&(n.blendColor(He.r,He.g,He.b,Tt),A.copy(He),w=Tt),g=F,y=!1}function Ge(F,le){F.side===ai?xe(n.CULL_FACE):ne(n.CULL_FACE);let he=F.side===xn;le&&(he=!he),ke(he),F.blending===us&&F.transparent===!1?Rt(Ki):Rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Me=F.stencilWrite;a.setTest(Me),Me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function Te(F){F!==Wm?(ne(n.CULL_FACE),F!==C&&(F===gf?n.cullFace(n.BACK):F===Xm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=F}function Ct(F){F!==D&&($&&n.lineWidth(F),D=F)}function we(F,le,he){F?(ne(n.POLYGON_OFFSET_FILL),(O!==le||B!==he)&&(n.polygonOffset(le,he),O=le,B=he)):xe(n.POLYGON_OFFSET_FILL)}function $e(F){F?ne(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Zt(F){F===void 0&&(F=n.TEXTURE0+X-1),re!==F&&(n.activeTexture(F),re=F)}function kt(F,le,he){he===void 0&&(re===null?he=n.TEXTURE0+X-1:he=re);let Me=ue[he];Me===void 0&&(Me={type:void 0,texture:void 0},ue[he]=Me),(Me.type!==F||Me.texture!==le)&&(re!==he&&(n.activeTexture(he),re=he),n.bindTexture(F,le||Q[F]),Me.type=F,Me.texture=le)}function P(){const F=ue[re];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(F){lt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),lt.copy(F))}function ze(F){ft.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ft.copy(F))}function Ce(F,le){let he=c.get(le);he===void 0&&(he=new WeakMap,c.set(le,he));let Me=he.get(F);Me===void 0&&(Me=n.getUniformBlockIndex(le,F.name),he.set(F,Me))}function me(F,le){const Me=c.get(le).get(F);l.get(le)!==Me&&(n.uniformBlockBinding(le,Me,F.__bindingPointIndex),l.set(le,Me))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,ue={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,M=null,b=null,E=null,A=new Ke(0,0,0),w=0,y=!1,S=null,C=null,D=null,O=null,B=null,lt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:xe,bindFramebuffer:Fe,drawBuffers:Ie,useProgram:rt,setBlending:Rt,setMaterial:Ge,setFlipSided:ke,setCullFace:Te,setLineWidth:Ct,setPolygonOffset:we,setScissorTest:$e,activeTexture:Zt,bindTexture:kt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Re,texImage3D:ae,updateUBOMapping:Ce,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Ae,texSubImage2D:Z,texSubImage3D:ie,compressedTexSubImage2D:K,compressedTexSubImage3D:Pe,scissor:ve,viewport:ze,reset:qe}}function oM(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):ba("canvas")}function v(P,T,G){let Z=1;const ie=kt(P);if((ie.width>G||ie.height>G)&&(Z=G/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(Z*ie.width),Pe=Math.floor(Z*ie.height);f===void 0&&(f=m(K,Pe));const fe=T?m(K,Pe):f;return fe.width=K,fe.height=Pe,fe.getContext("2d").drawImage(P,0,0,K,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Pe+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,T,G,Z,ie=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=T;if(T===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),T===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){const Pe=ie?ya:ut.getTransfer(Z);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Pe===yt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(P,T){let G;return P?T===null||T===Dr||T===to?G=n.DEPTH24_STENCIL8:T===li?G=n.DEPTH32F_STENCIL8:T===eo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Dr||T===to?G=n.DEPTH_COMPONENT24:T===li?G=n.DEPTH_COMPONENT32F:T===eo&&(G=n.DEPTH_COMPONENT16),G}function b(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Cn&&P.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){const T=P.target;T.removeEventListener("dispose",E),w(T),T.isVideoTexture&&h.delete(T)}function A(P){const T=P.target;T.removeEventListener("dispose",A),S(T)}function w(P){const T=i.get(P);if(T.__webglInit===void 0)return;const G=P.source,Z=u.get(G);if(Z){const ie=Z[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(P),Object.keys(Z).length===0&&u.delete(G)}i.remove(P)}function y(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const G=P.source,Z=u.get(G);delete Z[T.__cacheKey],o.memory.textures--}function S(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let ie=0;ie<T.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)n.deleteFramebuffer(T.__webglFramebuffer[Z]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=P.textures;for(let Z=0,ie=G.length;Z<ie;Z++){const K=i.get(G[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(P)}let C=0;function D(){C=0}function O(){const P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function B(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function X(P,T){const G=i.get(P);if(P.isVideoTexture&&$e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function $(P,T){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Q(G,P,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function J(P,T){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Q(G,P,T);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function W(P,T){const G=i.get(P);if(P.version>0&&G.__version!==P.version){ne(G,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}const re={[sc]:n.REPEAT,[wr]:n.CLAMP_TO_EDGE,[oc]:n.MIRRORED_REPEAT},ue={[Cn]:n.NEAREST,[y0]:n.NEAREST_MIPMAP_NEAREST,[Ao]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[Ar]:n.LINEAR_MIPMAP_LINEAR},ye={[T0]:n.NEVER,[I0]:n.ALWAYS,[w0]:n.LESS,[Ad]:n.LEQUAL,[A0]:n.EQUAL,[P0]:n.GEQUAL,[R0]:n.GREATER,[C0]:n.NOTEQUAL};function Oe(P,T){if(T.type===li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Kn||T.magFilter===nl||T.magFilter===Ao||T.magFilter===Ar||T.minFilter===Kn||T.minFilter===nl||T.minFilter===Ao||T.minFilter===Ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,re[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,re[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,re[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ue[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ue[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Cn||T.minFilter!==Ao&&T.minFilter!==Ar||T.type===li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function lt(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));const Z=T.source;let ie=u.get(Z);ie===void 0&&(ie={},u.set(Z,ie));const K=B(T);if(K!==P.__cacheKey){ie[K]===void 0&&(ie[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[K].usedTimes++;const Pe=ie[P.__cacheKey];Pe!==void 0&&(ie[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(T)),P.__cacheKey=K,P.__webglTexture=ie[K].texture}return G}function ft(P,T,G){return Math.floor(Math.floor(P/G)/T)}function tt(P,T,G,Z){const K=P.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,Z,T.data);else{K.sort((ae,ve)=>ae.start-ve.start);let Pe=0;for(let ae=1;ae<K.length;ae++){const ve=K[Pe],ze=K[ae],Ce=ve.start+ve.count,me=ft(ze.start,T.width,4),qe=ft(ve.start,T.width,4);ze.start<=Ce+1&&me===qe&&ft(ze.start+ze.count-1,T.width,4)===me?ve.count=Math.max(ve.count,ze.start+ze.count-ve.start):(++Pe,K[Pe]=ze)}K.length=Pe+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ae=0,ve=K.length;ae<ve;ae++){const ze=K[ae],Ce=Math.floor(ze.start/4),me=Math.ceil(ze.count/4),qe=Ce%T.width,F=Math.floor(Ce/T.width),le=me,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,qe,F,le,he,G,Z,T.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function Q(P,T,G){let Z=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=n.TEXTURE_3D);const ie=lt(P,T),K=T.source;t.bindTexture(Z,P.__webglTexture,n.TEXTURE0+G);const Pe=i.get(K);if(K.version!==Pe.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);const fe=ut.getPrimaries(ut.workingColorSpace),Ae=T.colorSpace===Xi?null:ut.getPrimaries(T.colorSpace),Re=T.colorSpace===Xi||fe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ae=v(T.image,!1,r.maxTextureSize);ae=Zt(T,ae);const ve=s.convert(T.format,T.colorSpace),ze=s.convert(T.type);let Ce=x(T.internalFormat,ve,ze,T.colorSpace,T.isVideoTexture);Oe(Z,T);let me;const qe=T.mipmaps,F=T.isVideoTexture!==!0,le=Pe.__version===void 0||ie===!0,he=K.dataReady,Me=b(T,ae);if(T.isDepthTexture)Ce=M(T.format===io,T.type),le&&(F?t.texStorage2D(n.TEXTURE_2D,1,Ce,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ve,ze,null));else if(T.isDataTexture)if(qe.length>0){F&&le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,qe[0].width,qe[0].height);for(let se=0,ee=qe.length;se<ee;se++)me=qe[se],F?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,ze,me.data):t.texImage2D(n.TEXTURE_2D,se,Ce,me.width,me.height,0,ve,ze,me.data);T.generateMipmaps=!1}else F?(le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,ae.width,ae.height),he&&tt(T,ae,ve,ze)):t.texImage2D(n.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ve,ze,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,qe[0].width,qe[0].height,ae.depth);for(let se=0,ee=qe.length;se<ee;se++)if(me=qe[se],T.format!==Zn)if(ve!==null)if(F){if(he)if(T.layerUpdates.size>0){const Ee=$f(me.width,me.height,T.format,T.type);for(const He of T.layerUpdates){const Tt=me.data.subarray(He*Ee/me.data.BYTES_PER_ELEMENT,(He+1)*Ee/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,He,me.width,me.height,1,ve,Tt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,ae.depth,ve,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Ce,me.width,me.height,ae.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,me.width,me.height,ae.depth,ve,ze,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Ce,me.width,me.height,ae.depth,0,ve,ze,me.data)}else{F&&le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,qe[0].width,qe[0].height);for(let se=0,ee=qe.length;se<ee;se++)me=qe[se],T.format!==Zn?ve!==null?F?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me.width,me.height,ve,ze,me.data):t.texImage2D(n.TEXTURE_2D,se,Ce,me.width,me.height,0,ve,ze,me.data)}else if(T.isDataArrayTexture)if(F){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,ae.width,ae.height,ae.depth),he)if(T.layerUpdates.size>0){const se=$f(ae.width,ae.height,T.format,T.type);for(const ee of T.layerUpdates){const Ee=ae.data.subarray(ee*se/ae.data.BYTES_PER_ELEMENT,(ee+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,ve,ze,Ee)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,ze,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ae.width,ae.height,ae.depth,0,ve,ze,ae.data);else if(T.isData3DTexture)F?(le&&t.texStorage3D(n.TEXTURE_3D,Me,Ce,ae.width,ae.height,ae.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,ze,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ae.width,ae.height,ae.depth,0,ve,ze,ae.data);else if(T.isFramebufferTexture){if(le)if(F)t.texStorage2D(n.TEXTURE_2D,Me,Ce,ae.width,ae.height);else{let se=ae.width,ee=ae.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Ce,se,ee,0,ve,ze,null),se>>=1,ee>>=1}}else if(qe.length>0){if(F&&le){const se=kt(qe[0]);t.texStorage2D(n.TEXTURE_2D,Me,Ce,se.width,se.height)}for(let se=0,ee=qe.length;se<ee;se++)me=qe[se],F?he&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ve,ze,me):t.texImage2D(n.TEXTURE_2D,se,Ce,ve,ze,me);T.generateMipmaps=!1}else if(F){if(le){const se=kt(ae);t.texStorage2D(n.TEXTURE_2D,Me,Ce,se.width,se.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,ze,ae)}else t.texImage2D(n.TEXTURE_2D,0,Ce,ve,ze,ae);g(T)&&p(Z),Pe.__version=K.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ne(P,T,G){if(T.image.length!==6)return;const Z=lt(P,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);const K=i.get(ie);if(ie.version!==K.__version||Z===!0){t.activeTexture(n.TEXTURE0+G);const Pe=ut.getPrimaries(ut.workingColorSpace),fe=T.colorSpace===Xi?null:ut.getPrimaries(T.colorSpace),Ae=T.colorSpace===Xi||Pe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Re=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Re&&!ae?ve[ee]=v(T.image[ee],!0,r.maxCubemapSize):ve[ee]=ae?T.image[ee].image:T.image[ee],ve[ee]=Zt(T,ve[ee]);const ze=ve[0],Ce=s.convert(T.format,T.colorSpace),me=s.convert(T.type),qe=x(T.internalFormat,Ce,me,T.colorSpace),F=T.isVideoTexture!==!0,le=K.__version===void 0||Z===!0,he=ie.dataReady;let Me=b(T,ze);Oe(n.TEXTURE_CUBE_MAP,T);let se;if(Re){F&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,qe,ze.width,ze.height);for(let ee=0;ee<6;ee++){se=ve[ee].mipmaps;for(let Ee=0;Ee<se.length;Ee++){const He=se[Ee];T.format!==Zn?Ce!==null?F?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,He.width,He.height,Ce,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,qe,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,He.width,He.height,Ce,me,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,qe,He.width,He.height,0,Ce,me,He.data)}}}else{if(se=T.mipmaps,F&&le){se.length>0&&Me++;const ee=kt(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){F?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Ce,me,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,ve[ee].width,ve[ee].height,0,Ce,me,ve[ee].data);for(let Ee=0;Ee<se.length;Ee++){const Tt=se[Ee].image[ee].image;F?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Tt.width,Tt.height,Ce,me,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,qe,Tt.width,Tt.height,0,Ce,me,Tt.data)}}else{F?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,me,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,Ce,me,ve[ee]);for(let Ee=0;Ee<se.length;Ee++){const He=se[Ee];F?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Ce,me,He.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,qe,Ce,me,He.image[ee])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),K.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function xe(P,T,G,Z,ie,K){const Pe=s.convert(G.format,G.colorSpace),fe=s.convert(G.type),Ae=x(G.internalFormat,Pe,fe,G.colorSpace),Re=i.get(T),ae=i.get(G);if(ae.__renderTarget=T,!Re.__hasExternalTextures){const ve=Math.max(1,T.width>>K),ze=Math.max(1,T.height>>K);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,Ae,ve,ze,T.depth,0,Pe,fe,null):t.texImage2D(ie,K,Ae,ve,ze,0,Pe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),we(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ie,ae.__webglTexture,0,Ct(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ie,ae.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(P,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const Z=T.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,K=M(T.stencilBuffer,ie),Pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Ct(T);we(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,P)}else{const Z=T.textures;for(let ie=0;ie<Z.length;ie++){const K=Z[ie],Pe=s.convert(K.format,K.colorSpace),fe=s.convert(K.type),Ae=x(K.internalFormat,Pe,fe,K.colorSpace),Re=Ct(T);G&&we(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ae,T.width,T.height):we(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const ie=Z.__webglTexture,K=Ct(T);if(T.depthTexture.format===no)we(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(T.depthTexture.format===io)we(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function rt(P){const T=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=Z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=P.texture.mipmaps;Z&&Z.length>0?Ie(T.__webglFramebuffer[0],P):Ie(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=n.createRenderbuffer(),Fe(T.__webglDepthbuffer[Z],P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}else{const Z=P.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Fe(T.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(P,T,G){const Z=i.get(P);T!==void 0&&xe(Z.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&rt(P)}function U(P){const T=P.texture,G=i.get(P),Z=i.get(T);P.addEventListener("dispose",A);const ie=P.textures,K=P.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=T.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)G.__webglFramebuffer[fe][Ae]=n.createFramebuffer()}else G.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)G.__webglFramebuffer[fe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let fe=0,Ae=ie.length;fe<Ae;fe++){const Re=i.get(ie[fe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&we(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const Ae=ie[fe];G.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);const Re=s.convert(Ae.format,Ae.colorSpace),ae=s.convert(Ae.type),ve=x(Ae.internalFormat,Re,ae,Ae.colorSpace,P.isXRRenderTarget===!0),ze=Ct(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,ve,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)xe(G.__webglFramebuffer[fe][Ae],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae);else xe(G.__webglFramebuffer[fe],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let fe=0,Ae=ie.length;fe<Ae;fe++){const Re=ie[fe],ae=i.get(Re);let ve=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,ae.__webglTexture),Oe(ve,Re),xe(G.__webglFramebuffer,P,Re,n.COLOR_ATTACHMENT0+fe,ve,0),g(Re)&&p(ve)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),Oe(fe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)xe(G.__webglFramebuffer[Ae],P,T,n.COLOR_ATTACHMENT0,fe,Ae);else xe(G.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,fe,0);g(T)&&p(fe),t.unbindTexture()}P.depthBuffer&&rt(P)}function Rt(P){const T=P.textures;for(let G=0,Z=T.length;G<Z;G++){const ie=T[G];if(g(ie)){const K=_(P),Pe=i.get(ie).__webglTexture;t.bindTexture(K,Pe),p(K),t.unbindTexture()}}}const Ge=[],ke=[];function Te(P){if(P.samples>0){if(we(P)===!1){const T=P.textures,G=P.width,Z=P.height;let ie=n.COLOR_BUFFER_BIT;const K=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(P),fe=T.length>1;if(fe)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ae=P.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ae=i.get(T[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,ie,n.NEAREST),l===!0&&(Ge.length=0,ke.length=0,Ge.push(n.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ge.push(K),ke.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ke)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ae=i.get(T[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ct(P){return Math.min(r.maxSamples,P.samples)}function we(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $e(P){const T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Zt(P,T){const G=P.colorSpace,Z=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ms&&G!==Xi&&(ut.getTransfer(G)===yt?(Z!==Zn||ie!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=rn,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=we}function aM(n,e){function t(i,r=Xi){let s;const o=ut.getTransfer(r);if(i===hi)return n.UNSIGNED_BYTE;if(i===xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Md)return n.BYTE;if(i===yd)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===_u)return n.INT;if(i===Dr)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===vo)return n.HALF_FLOAT;if(i===Ed)return n.ALPHA;if(i===Td)return n.RGB;if(i===Zn)return n.RGBA;if(i===no)return n.DEPTH_COMPONENT;if(i===io)return n.DEPTH_STENCIL;if(i===Ha)return n.RED;if(i===yu)return n.RED_INTEGER;if(i===wd)return n.RG;if(i===Su)return n.RG_INTEGER;if(i===bu)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===lc||i===cc||i===uc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ac)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fc||i===hc||i===dc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fc||i===hc)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===dc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pc||i===mc||i===gc||i===vc||i===_c||i===xc||i===Mc||i===yc||i===Sc||i===bc||i===Ec||i===Tc||i===wc||i===Ac)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===pc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wc)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Cc||i===Pc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Rc)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Lc||i===Dc||i===Uc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ic)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class uM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new zd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Li({vertexShader:lM,fragmentShader:cM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fM extends bs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new uM,p={},_=t.getContextAttributes();let x=null,M=null;const b=[],E=[],A=new Je;let w=null;const y=new Un;y.viewport=new Ot;const S=new Un;S.viewport=new Ot;const C=[y,S],D=new Ig;let O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ne=b[Q];return ne===void 0&&(ne=new bl,b[Q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Q){let ne=b[Q];return ne===void 0&&(ne=new bl,b[Q]=ne),ne.getGripSpace()},this.getHand=function(Q){let ne=b[Q];return ne===void 0&&(ne=new bl,b[Q]=ne),ne.getHandSpace()};function X(Q){const ne=E.indexOf(Q.inputSource);if(ne===-1)return;const xe=b[ne];xe!==void 0&&(xe.update(Q.inputSource,Q.frame,c||o),xe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",J);for(let Q=0;Q<b.length;Q++){const ne=E[Q];ne!==null&&(E[Q]=null,b[Q].disconnect(ne))}O=null,B=null,g.reset();for(const Q in p)delete p[Q];e.setRenderTarget(x),d=null,u=null,f=null,r=null,M=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",$),r.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Fe=null,Ie=null;_.depth&&(Ie=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=_.stencil?io:no,Fe=_.stencil?to:Dr);const rt={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(rt),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new tr(u.textureWidth,u.textureHeight,{format:Zn,type:hi,depthTexture:new Iu(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const xe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new tr(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),tt.setContext(r),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Q){for(let ne=0;ne<Q.removed.length;ne++){const xe=Q.removed[ne],Fe=E.indexOf(xe);Fe>=0&&(E[Fe]=null,b[Fe].disconnect(xe))}for(let ne=0;ne<Q.added.length;ne++){const xe=Q.added[ne];let Fe=E.indexOf(xe);if(Fe===-1){for(let rt=0;rt<b.length;rt++)if(rt>=E.length){E.push(xe),Fe=rt;break}else if(E[rt]===null){E[rt]=xe,Fe=rt;break}if(Fe===-1)break}const Ie=b[Fe];Ie&&Ie.connect(xe)}}const W=new z,re=new z;function ue(Q,ne,xe){W.setFromMatrixPosition(ne.matrixWorld),re.setFromMatrixPosition(xe.matrixWorld);const Fe=W.distanceTo(re),Ie=ne.projectionMatrix.elements,rt=xe.projectionMatrix.elements,rn=Ie[14]/(Ie[10]-1),U=Ie[14]/(Ie[10]+1),Rt=(Ie[9]+1)/Ie[5],Ge=(Ie[9]-1)/Ie[5],ke=(Ie[8]-1)/Ie[0],Te=(rt[8]+1)/rt[0],Ct=rn*ke,we=rn*Te,$e=Fe/(-ke+Te),Zt=$e*-ke;if(ne.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Zt),Q.translateZ($e),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ie[10]===-1)Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const kt=rn+$e,P=U+$e,T=Ct-Zt,G=we+(Fe-Zt),Z=Rt*U/P*kt,ie=Ge*U/P*kt;Q.projectionMatrix.makePerspective(T,G,Z,ie,kt,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ye(Q,ne){ne===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ne.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ne=Q.near,xe=Q.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),D.near=S.near=y.near=ne,D.far=S.far=y.far=xe,(O!==D.near||B!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,B=D.far),D.layers.mask=Q.layers.mask|6,y.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;const Fe=Q.parent,Ie=D.cameras;ye(D,Fe);for(let rt=0;rt<Ie.length;rt++)ye(Ie[rt],Fe);Ie.length===2?ue(D,y,S):D.projectionMatrix.copy(y.projectionMatrix),Oe(Q,D,Fe)};function Oe(Q,ne,xe){xe===null?Q.matrix.copy(ne.matrixWorld):(Q.matrix.copy(xe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ne.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ro*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Q){return p[Q]};let lt=null;function ft(Q,ne){if(h=ne.getViewerPose(c||o),m=ne,h!==null){const xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Fe=!1;xe.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let U=0;U<xe.length;U++){const Rt=xe[U];let Ge=null;if(d!==null)Ge=d.getViewport(Rt);else{const Te=f.getViewSubImage(u,Rt);Ge=Te.viewport,U===0&&(e.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(M))}let ke=C[U];ke===void 0&&(ke=new Un,ke.layers.enable(U),ke.viewport=new Ot,C[U]=ke),ke.matrix.fromArray(Rt.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Rt.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),U===0&&(D.matrix.copy(ke.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push(ke)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const U=f.getDepthInformation(xe[0]);U&&U.isValid&&U.texture&&g.init(U,r.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let U=0;U<xe.length;U++){const Rt=xe[U].camera;if(Rt){let Ge=p[Rt];Ge||(Ge=new zd,p[Rt]=Ge);const ke=f.getCameraImage(Rt);Ge.sourceTexture=ke}}}}for(let xe=0;xe<b.length;xe++){const Fe=E[xe],Ie=b[xe];Fe!==null&&Ie!==void 0&&Ie.update(Fe,ne,c||o)}lt&&lt(Q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const tt=new Vd;tt.setAnimationLoop(ft),this.setAnimationLoop=function(Q){lt=Q},this.dispose=function(){}}}const fr=new kn,hM=new xt;function dM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Dd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===xn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===xn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),x=_.envMap,M=_.envMapRotation;x&&(g.envMap.value=x,fr.copy(M),fr.x*=-1,fr.y*=-1,fr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),g.envMapRotation.value.setFromMatrix4(hM.makeRotationFromEuler(fr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pM(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const M=x.program;i.uniformBlockBinding(_,M)}function c(_,x){let M=r[_.id];M===void 0&&(m(_),M=h(_),r[_.id]=M,_.addEventListener("dispose",g));const b=x.program;i.updateUBOMapping(_,b);const E=e.render.frame;s[_.id]!==E&&(u(_),s[_.id]=E)}function h(_){const x=f();_.__bindingPointIndex=x;const M=n.createBuffer(),b=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const x=r[_.id],M=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,A=M.length;E<A;E++){const w=Array.isArray(M[E])?M[E]:[M[E]];for(let y=0,S=w.length;y<S;y++){const C=w[y];if(d(C,E,y,b)===!0){const D=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let X=0;X<O.length;X++){const $=O[X],J=v($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,D+B,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,M,b){const E=_.value,A=x+"_"+M;if(b[A]===void 0)return typeof E=="number"||typeof E=="boolean"?b[A]=E:b[A]=E.clone(),!0;{const w=b[A];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return b[A]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function m(_){const x=_.uniforms;let M=0;const b=16;for(let A=0,w=x.length;A<w;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,C=y.length;S<C;S++){const D=y[S],O=Array.isArray(D.value)?D.value:[D.value];for(let B=0,X=O.length;B<X;B++){const $=O[B],J=v($),W=M%b,re=W%J.boundary,ue=W+re;M+=re,ue!==0&&b-ue<J.storage&&(M+=b-ue),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=J.storage}}}const E=M%b;return E>0&&(M+=b-E),_.__size=M,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class mM{constructor(e={}){const{canvas:t=K0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let b=!1;this._outputColorSpace=_n;let E=0,A=0,w=null,y=-1,S=null;const C=new Ot,D=new Ot;let O=null;const B=new Ke(0);let X=0,$=t.width,J=t.height,W=1,re=null,ue=null;const ye=new Ot(0,0,$,J),Oe=new Ot(0,0,$,J);let lt=!1;const ft=new Va;let tt=!1,Q=!1;const ne=new xt,xe=new z,Fe=new Ot,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function rn(){return w===null?W:1}let U=i;function Rt(R,k){return t.getContext(R,k)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gu}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",se,!1),U===null){const k="webgl2";if(U=Rt(k,R),U===null)throw Rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ge,ke,Te,Ct,we,$e,Zt,kt,P,T,G,Z,ie,K,Pe,fe,Ae,Re,ae,ve,ze,Ce,me,qe;function F(){Ge=new Tx(U),Ge.init(),Ce=new aM(U,Ge),ke=new _x(U,Ge,e,Ce),Te=new sM(U,Ge),ke.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),Ct=new Rx(U),we=new q1,$e=new oM(U,Ge,Te,we,ke,Ce,Ct),Zt=new Mx(M),kt=new Ex(M),P=new Ug(U),me=new gx(U,P),T=new wx(U,P,Ct,me),G=new Px(U,T,P,Ct),ae=new Cx(U,ke,$e),fe=new xx(we),Z=new X1(M,Zt,kt,Ge,ke,me,fe),ie=new dM(M,we),K=new $1,Pe=new eM(Ge),Re=new mx(M,Zt,kt,Te,G,d,l),Ae=new iM(M,G,ke),qe=new pM(U,Ct,ke,Te),ve=new vx(U,Ge,Ct),ze=new Ax(U,Ge,Ct),Ct.programs=Z.programs,M.capabilities=ke,M.extensions=Ge,M.properties=we,M.renderLists=K,M.shadowMap=Ae,M.state=Te,M.info=Ct}F();const le=new fM(M,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=Ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize($,J,!1))},this.getSize=function(R){return R.set($,J)},this.setSize=function(R,k,q=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,J=k,t.width=Math.floor(R*W),t.height=Math.floor(k*W),q===!0&&(t.style.width=R+"px",t.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set($*W,J*W).floor()},this.setDrawingBufferSize=function(R,k,q){$=R,J=k,W=q,t.width=Math.floor(R*q),t.height=Math.floor(k*q),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ye)},this.setViewport=function(R,k,q,Y){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,k,q,Y),Te.viewport(C.copy(ye).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(Oe)},this.setScissor=function(R,k,q,Y){R.isVector4?Oe.set(R.x,R.y,R.z,R.w):Oe.set(R,k,q,Y),Te.scissor(D.copy(Oe).multiplyScalar(W).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(R){Te.setScissorTest(lt=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){ue=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,q=!0){let Y=0;if(R){let H=!1;if(w!==null){const oe=w.texture.format;H=oe===bu||oe===Su||oe===yu}if(H){const oe=w.texture.type,ge=oe===hi||oe===Dr||oe===eo||oe===to||oe===xu||oe===Mu,Se=Re.getClearColor(),_e=Re.getClearAlpha(),Ne=Se.r,Be=Se.g,Le=Se.b;ge?(m[0]=Ne,m[1]=Be,m[2]=Le,m[3]=_e,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=Ne,v[1]=Be,v[2]=Le,v[3]=_e,U.clearBufferiv(U.COLOR,0,v))}else Y|=U.COLOR_BUFFER_BIT}k&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Re.dispose(),K.dispose(),Pe.dispose(),we.dispose(),Zt.dispose(),kt.dispose(),G.dispose(),me.dispose(),qe.dispose(),Z.dispose(),le.dispose(),le.removeEventListener("sessionstart",ti),le.removeEventListener("sessionend",Yu),ir.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=Ct.autoReset,k=Ae.enabled,q=Ae.autoUpdate,Y=Ae.needsUpdate,H=Ae.type;F(),Ct.autoReset=R,Ae.enabled=k,Ae.autoUpdate=q,Ae.needsUpdate=Y,Ae.type=H}function se(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){const k=R.target;k.removeEventListener("dispose",ee),Ee(k)}function Ee(R){He(R),we.remove(R)}function He(R){const k=we.get(R).programs;k!==void 0&&(k.forEach(function(q){Z.releaseProgram(q)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,q,Y,H,oe){k===null&&(k=Ie);const ge=H.isMesh&&H.matrixWorld.determinant()<0,Se=Tp(R,k,q,Y,H);Te.setMaterial(Y,ge);let _e=q.index,Ne=1;if(Y.wireframe===!0){if(_e=T.getWireframeAttribute(q),_e===void 0)return;Ne=2}const Be=q.drawRange,Le=q.attributes.position;let Qe=Be.start*Ne,Mt=(Be.start+Be.count)*Ne;oe!==null&&(Qe=Math.max(Qe,oe.start*Ne),Mt=Math.min(Mt,(oe.start+oe.count)*Ne)),_e!==null?(Qe=Math.max(Qe,0),Mt=Math.min(Mt,_e.count)):Le!=null&&(Qe=Math.max(Qe,0),Mt=Math.min(Mt,Le.count));const Ft=Mt-Qe;if(Ft<0||Ft===1/0)return;me.setup(H,Y,Se,q,_e);let At,bt=ve;if(_e!==null&&(At=P.get(_e),bt=ze,bt.setIndex(At)),H.isMesh)Y.wireframe===!0?(Te.setLineWidth(Y.wireframeLinewidth*rn()),bt.setMode(U.LINES)):bt.setMode(U.TRIANGLES);else if(H.isLine){let Ue=Y.linewidth;Ue===void 0&&(Ue=1),Te.setLineWidth(Ue*rn()),H.isLineSegments?bt.setMode(U.LINES):H.isLineLoop?bt.setMode(U.LINE_LOOP):bt.setMode(U.LINE_STRIP)}else H.isPoints?bt.setMode(U.POINTS):H.isSprite&&bt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))bt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ue=H._multiDrawStarts,It=H._multiDrawCounts,ct=H._multiDrawCount,Mn=_e?P.get(_e).bytesPerElement:1,zr=we.get(Y).currentProgram.getUniforms();for(let yn=0;yn<ct;yn++)zr.setValue(U,"_gl_DrawID",yn),bt.render(Ue[yn]/Mn,It[yn])}else if(H.isInstancedMesh)bt.renderInstances(Qe,Ft,H.count);else if(q.isInstancedBufferGeometry){const Ue=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,It=Math.min(q.instanceCount,Ue);bt.renderInstances(Qe,Ft,It)}else bt.render(Qe,Ft)};function Tt(R,k,q){R.transparent===!0&&R.side===ai&&R.forceSinglePass===!1?(R.side=xn,R.needsUpdate=!0,To(R,k,q),R.side=er,R.needsUpdate=!0,To(R,k,q),R.side=ai):To(R,k,q)}this.compile=function(R,k,q=null){q===null&&(q=R),p=Pe.get(q),p.init(k),x.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==q&&R.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Y=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const oe=H.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){const Se=oe[ge];Tt(Se,q,H),Y.add(Se)}else Tt(oe,q,H),Y.add(oe)}),p=x.pop(),Y},this.compileAsync=function(R,k,q=null){const Y=this.compile(R,k,q);return new Promise(H=>{function oe(){if(Y.forEach(function(ge){we.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){H(R);return}setTimeout(oe,10)}Ge.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let gt=null;function gi(R){gt&&gt(R)}function ti(){ir.stop()}function Yu(){ir.start()}const ir=new Vd;ir.setAnimationLoop(gi),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(R){gt=R,le.setAnimationLoop(R),R===null?ir.stop():ir.start()},le.addEventListener("sessionstart",ti),le.addEventListener("sessionend",Yu),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,k,w),p=Pe.get(R,x.length),p.init(k),x.push(p),ne.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ft.setFromProjectionMatrix(ne,ci,k.reversedDepth),Q=this.localClippingEnabled,tt=fe.init(this.clippingPlanes,Q),g=K.get(R,_.length),g.init(),_.push(g),le.enabled===!0&&le.isPresenting===!0){const oe=M.xr.getDepthSensingMesh();oe!==null&&Za(oe,k,-1/0,M.sortObjects)}Za(R,k,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(re,ue),rt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,rt&&Re.addToRenderList(g,R),this.info.render.frame++,tt===!0&&fe.beginShadows();const q=p.state.shadowsArray;Ae.render(q,R,k),tt===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,H=g.transmissive;if(p.setupLights(),k.isArrayCamera){const oe=k.cameras;if(H.length>0)for(let ge=0,Se=oe.length;ge<Se;ge++){const _e=oe[ge];ju(Y,H,R,_e)}rt&&Re.render(R);for(let ge=0,Se=oe.length;ge<Se;ge++){const _e=oe[ge];$u(g,R,_e,_e.viewport)}}else H.length>0&&ju(Y,H,R,k),rt&&Re.render(R),$u(g,R,k);w!==null&&A===0&&($e.updateMultisampleRenderTarget(w),$e.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(M,R,k),me.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],tt===!0&&fe.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Za(R,k,q,Y){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ft.intersectsSprite(R)){Y&&Fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const ge=G.update(R),Se=R.material;Se.visible&&g.push(R,ge,Se,q,Fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ft.intersectsObject(R))){const ge=G.update(R),Se=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Fe.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Fe.copy(ge.boundingSphere.center)),Fe.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Se)){const _e=ge.groups;for(let Ne=0,Be=_e.length;Ne<Be;Ne++){const Le=_e[Ne],Qe=Se[Le.materialIndex];Qe&&Qe.visible&&g.push(R,ge,Qe,q,Fe.z,Le)}}else Se.visible&&g.push(R,ge,Se,q,Fe.z,null)}}const oe=R.children;for(let ge=0,Se=oe.length;ge<Se;ge++)Za(oe[ge],k,q,Y)}function $u(R,k,q,Y){const H=R.opaque,oe=R.transmissive,ge=R.transparent;p.setupLightsView(q),tt===!0&&fe.setGlobalState(M.clippingPlanes,q),Y&&Te.viewport(C.copy(Y)),H.length>0&&Eo(H,k,q),oe.length>0&&Eo(oe,k,q),ge.length>0&&Eo(ge,k,q),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ju(R,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new tr(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?vo:hi,minFilter:Ar,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const oe=p.state.transmissionRenderTarget[Y.id],ge=Y.viewport||C;oe.setSize(ge.z*M.transmissionResolutionScale,ge.w*M.transmissionResolutionScale);const Se=M.getRenderTarget(),_e=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(oe),M.getClearColor(B),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),rt&&Re.render(q);const Be=M.toneMapping;M.toneMapping=Zi;const Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),tt===!0&&fe.setGlobalState(M.clippingPlanes,Y),Eo(R,q,Y),$e.updateMultisampleRenderTarget(oe),$e.updateRenderTargetMipmap(oe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Mt=0,Ft=k.length;Mt<Ft;Mt++){const At=k[Mt],bt=At.object,Ue=At.geometry,It=At.material,ct=At.group;if(It.side===ai&&bt.layers.test(Y.layers)){const Mn=It.side;It.side=xn,It.needsUpdate=!0,Ku(bt,q,Y,Ue,It,ct),It.side=Mn,It.needsUpdate=!0,Qe=!0}}Qe===!0&&($e.updateMultisampleRenderTarget(oe),$e.updateRenderTargetMipmap(oe))}M.setRenderTarget(Se,_e,Ne),M.setClearColor(B,X),Le!==void 0&&(Y.viewport=Le),M.toneMapping=Be}function Eo(R,k,q){const Y=k.isScene===!0?k.overrideMaterial:null;for(let H=0,oe=R.length;H<oe;H++){const ge=R[H],Se=ge.object,_e=ge.geometry,Ne=ge.group;let Be=ge.material;Be.allowOverride===!0&&Y!==null&&(Be=Y),Se.layers.test(q.layers)&&Ku(Se,k,q,_e,Be,Ne)}}function Ku(R,k,q,Y,H,oe){R.onBeforeRender(M,k,q,Y,H,oe),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(M,k,q,Y,R,oe),H.transparent===!0&&H.side===ai&&H.forceSinglePass===!1?(H.side=xn,H.needsUpdate=!0,M.renderBufferDirect(q,k,Y,H,R,oe),H.side=er,H.needsUpdate=!0,M.renderBufferDirect(q,k,Y,H,R,oe),H.side=ai):M.renderBufferDirect(q,k,Y,H,R,oe),R.onAfterRender(M,k,q,Y,H,oe)}function To(R,k,q){k.isScene!==!0&&(k=Ie);const Y=we.get(R),H=p.state.lights,oe=p.state.shadowsArray,ge=H.state.version,Se=Z.getParameters(R,H.state,oe,k,q),_e=Z.getProgramCacheKey(Se);let Ne=Y.programs;Y.environment=R.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(R.isMeshStandardMaterial?kt:Zt).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ne===void 0&&(R.addEventListener("dispose",ee),Ne=new Map,Y.programs=Ne);let Be=Ne.get(_e);if(Be!==void 0){if(Y.currentProgram===Be&&Y.lightsStateVersion===ge)return Ju(R,Se),Be}else Se.uniforms=Z.getUniforms(R),R.onBeforeCompile(Se,M),Be=Z.acquireProgram(Se,_e),Ne.set(_e,Be),Y.uniforms=Se.uniforms;const Le=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Le.clippingPlanes=fe.uniform),Ju(R,Se),Y.needsLights=Ap(R),Y.lightsStateVersion=ge,Y.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.lightProbe.value=H.state.probe,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.directionalShadowMap.value=H.state.directionalShadowMap,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotShadowMap.value=H.state.spotShadowMap,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMap.value=H.state.pointShadowMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Be,Y.uniformsList=null,Be}function Zu(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=ra.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Ju(R,k){const q=we.get(R);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Tp(R,k,q,Y,H){k.isScene!==!0&&(k=Ie),$e.resetTextureUnits();const oe=k.fog,ge=Y.isMeshStandardMaterial?k.environment:null,Se=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ms,_e=(Y.isMeshStandardMaterial?kt:Zt).get(Y.envMap||ge),Ne=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Be=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Le=!!q.morphAttributes.position,Qe=!!q.morphAttributes.normal,Mt=!!q.morphAttributes.color;let Ft=Zi;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ft=M.toneMapping);const At=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,bt=At!==void 0?At.length:0,Ue=we.get(Y),It=p.state.lights;if(tt===!0&&(Q===!0||R!==S)){const fn=R===S&&Y.id===y;fe.setState(Y,R,fn)}let ct=!1;Y.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==It.state.version||Ue.outputColorSpace!==Se||H.isBatchedMesh&&Ue.batching===!1||!H.isBatchedMesh&&Ue.batching===!0||H.isBatchedMesh&&Ue.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ue.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ue.instancing===!1||!H.isInstancedMesh&&Ue.instancing===!0||H.isSkinnedMesh&&Ue.skinning===!1||!H.isSkinnedMesh&&Ue.skinning===!0||H.isInstancedMesh&&Ue.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ue.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ue.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ue.instancingMorph===!1&&H.morphTexture!==null||Ue.envMap!==_e||Y.fog===!0&&Ue.fog!==oe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==fe.numPlanes||Ue.numIntersection!==fe.numIntersection)||Ue.vertexAlphas!==Ne||Ue.vertexTangents!==Be||Ue.morphTargets!==Le||Ue.morphNormals!==Qe||Ue.morphColors!==Mt||Ue.toneMapping!==Ft||Ue.morphTargetsCount!==bt)&&(ct=!0):(ct=!0,Ue.__version=Y.version);let Mn=Ue.currentProgram;ct===!0&&(Mn=To(Y,k,H));let zr=!1,yn=!1,Rs=!1;const Lt=Mn.getUniforms(),In=Ue.uniforms;if(Te.useProgram(Mn.program)&&(zr=!0,yn=!0,Rs=!0),Y.id!==y&&(y=Y.id,yn=!0),zr||S!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(U,"projectionMatrix",R.projectionMatrix),Lt.setValue(U,"viewMatrix",R.matrixWorldInverse);const gn=Lt.map.cameraPosition;gn!==void 0&&gn.setValue(U,xe.setFromMatrixPosition(R.matrixWorld)),ke.logarithmicDepthBuffer&&Lt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Lt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,yn=!0,Rs=!0)}if(H.isSkinnedMesh){Lt.setOptional(U,H,"bindMatrix"),Lt.setOptional(U,H,"bindMatrixInverse");const fn=H.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Lt.setValue(U,"boneTexture",fn.boneTexture,$e))}H.isBatchedMesh&&(Lt.setOptional(U,H,"batchingTexture"),Lt.setValue(U,"batchingTexture",H._matricesTexture,$e),Lt.setOptional(U,H,"batchingIdTexture"),Lt.setValue(U,"batchingIdTexture",H._indirectTexture,$e),Lt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Lt.setValue(U,"batchingColorTexture",H._colorsTexture,$e));const Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ae.update(H,q,Mn),(yn||Ue.receiveShadow!==H.receiveShadow)&&(Ue.receiveShadow=H.receiveShadow,Lt.setValue(U,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(In.envMap.value=_e,In.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(In.envMapIntensity.value=k.environmentIntensity),yn&&(Lt.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ue.needsLights&&wp(In,Rs),oe&&Y.fog===!0&&ie.refreshFogUniforms(In,oe),ie.refreshMaterialUniforms(In,Y,W,J,p.state.transmissionRenderTarget[R.id]),ra.upload(U,Zu(Ue),In,$e)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ra.upload(U,Zu(Ue),In,$e),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Lt.setValue(U,"center",H.center),Lt.setValue(U,"modelViewMatrix",H.modelViewMatrix),Lt.setValue(U,"normalMatrix",H.normalMatrix),Lt.setValue(U,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const fn=Y.uniformsGroups;for(let gn=0,Ja=fn.length;gn<Ja;gn++){const rr=fn[gn];qe.update(rr,Mn),qe.bind(rr,Mn)}}return Mn}function wp(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Ap(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,k,q){const Y=we.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),we.get(R.texture).__webglTexture=k,we.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const q=we.get(R);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const Rp=U.createFramebuffer();this.setRenderTarget=function(R,k=0,q=0){w=R,E=k,A=q;let Y=!0,H=null,oe=!1,ge=!1;if(R){const _e=we.get(R);if(_e.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(_e.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(_e.__hasExternalTextures)$e.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Le=R.depthTexture;if(_e.__boundDepthTexture!==Le){if(Le!==null&&we.has(Le)&&(R.width!==Le.image.width||R.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}const Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ge=!0);const Be=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[k])?H=Be[k][q]:H=Be[k],oe=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?H=we.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?H=Be[q]:H=Be,C.copy(R.viewport),D.copy(R.scissor),O=R.scissorTest}else C.copy(ye).multiplyScalar(W).floor(),D.copy(Oe).multiplyScalar(W).floor(),O=lt;if(q!==0&&(H=Rp),Te.bindFramebuffer(U.FRAMEBUFFER,H)&&Y&&Te.drawBuffers(R,H),Te.viewport(C),Te.scissor(D),Te.setScissorTest(O),oe){const _e=we.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,q)}else if(ge){const _e=k;for(let Ne=0;Ne<R.textures.length;Ne++){const Be=we.get(R.textures[Ne]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ne,Be.__webglTexture,q,_e)}}else if(R!==null&&q!==0){const _e=we.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(R,k,q,Y,H,oe,ge,Se=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){Te.bindFramebuffer(U.FRAMEBUFFER,_e);try{const Ne=R.textures[Se],Be=Ne.format,Le=Ne.type;if(!ke.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Y&&q>=0&&q<=R.height-H&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se),U.readPixels(k,q,Y,H,Ce.convert(Be),Ce.convert(Le),oe))}finally{const Ne=w!==null?we.get(w).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(R,k,q,Y,H,oe,ge,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(k>=0&&k<=R.width-Y&&q>=0&&q<=R.height-H){Te.bindFramebuffer(U.FRAMEBUFFER,_e);const Ne=R.textures[Se],Be=Ne.format,Le=Ne.type;if(!ke.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Se),U.readPixels(k,q,Y,H,Ce.convert(Be),Ce.convert(Le),0);const Mt=w!==null?we.get(w).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,Mt);const Ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Z0(U,Ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.deleteBuffer(Qe),U.deleteSync(Ft),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,q=0){const Y=Math.pow(2,-q),H=Math.floor(R.image.width*Y),oe=Math.floor(R.image.height*Y),ge=k!==null?k.x:0,Se=k!==null?k.y:0;$e.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,ge,Se,H,oe),Te.unbindTexture()};const Cp=U.createFramebuffer(),Pp=U.createFramebuffer();this.copyTextureToTexture=function(R,k,q=null,Y=null,H=0,oe=null){oe===null&&(H!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=H,H=0):oe=0);let ge,Se,_e,Ne,Be,Le,Qe,Mt,Ft;const At=R.isCompressedTexture?R.mipmaps[oe]:R.image;if(q!==null)ge=q.max.x-q.min.x,Se=q.max.y-q.min.y,_e=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,Be=q.min.y,Le=q.isBox3?q.min.z:0;else{const Ln=Math.pow(2,-H);ge=Math.floor(At.width*Ln),Se=Math.floor(At.height*Ln),R.isDataArrayTexture?_e=At.depth:R.isData3DTexture?_e=Math.floor(At.depth*Ln):_e=1,Ne=0,Be=0,Le=0}Y!==null?(Qe=Y.x,Mt=Y.y,Ft=Y.z):(Qe=0,Mt=0,Ft=0);const bt=Ce.convert(k.format),Ue=Ce.convert(k.type);let It;k.isData3DTexture?($e.setTexture3D(k,0),It=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($e.setTexture2DArray(k,0),It=U.TEXTURE_2D_ARRAY):($e.setTexture2D(k,0),It=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const ct=U.getParameter(U.UNPACK_ROW_LENGTH),Mn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),zr=U.getParameter(U.UNPACK_SKIP_PIXELS),yn=U.getParameter(U.UNPACK_SKIP_ROWS),Rs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,At.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),U.pixelStorei(U.UNPACK_SKIP_ROWS,Be),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Le);const Lt=R.isDataArrayTexture||R.isData3DTexture,In=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const Ln=we.get(R),fn=we.get(k),gn=we.get(Ln.__renderTarget),Ja=we.get(fn.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ja.__webglFramebuffer);for(let rr=0;rr<_e;rr++)Lt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(R).__webglTexture,H,Le+rr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(k).__webglTexture,oe,Ft+rr)),U.blitFramebuffer(Ne,Be,ge,Se,Qe,Mt,ge,Se,U.DEPTH_BUFFER_BIT,U.NEAREST);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||we.has(R)){const Ln=we.get(R),fn=we.get(k);Te.bindFramebuffer(U.READ_FRAMEBUFFER,Cp),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pp);for(let gn=0;gn<_e;gn++)Lt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ln.__webglTexture,H,Le+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ln.__webglTexture,H),In?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,oe,Ft+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,oe),H!==0?U.blitFramebuffer(Ne,Be,ge,Se,Qe,Mt,ge,Se,U.COLOR_BUFFER_BIT,U.NEAREST):In?U.copyTexSubImage3D(It,oe,Qe,Mt,Ft+gn,Ne,Be,ge,Se):U.copyTexSubImage2D(It,oe,Qe,Mt,Ne,Be,ge,Se);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else In?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(It,oe,Qe,Mt,Ft,ge,Se,_e,bt,Ue,At.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(It,oe,Qe,Mt,Ft,ge,Se,_e,bt,At.data):U.texSubImage3D(It,oe,Qe,Mt,Ft,ge,Se,_e,bt,Ue,At):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,Qe,Mt,ge,Se,bt,Ue,At.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,Qe,Mt,At.width,At.height,bt,At.data):U.texSubImage2D(U.TEXTURE_2D,oe,Qe,Mt,ge,Se,bt,Ue,At);U.pixelStorei(U.UNPACK_ROW_LENGTH,ct),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zr),U.pixelStorei(U.UNPACK_SKIP_ROWS,yn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Rs),oe===0&&k.generateMipmaps&&U.generateMipmap(It),Te.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){E=0,A=0,w=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function gM(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function xh(n,e,t,i){const r=n.min,s=n.max,o=new z;let a=t,l=i,c=0,h=0;for(const f of[r.x,s.x])for(const u of[r.y,s.y])for(const d of[r.z,s.z]){if(o.set(f,u,d).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const m=(o.x+1)*t/2,v=(o.y+1)*i/2;a=Math.min(a,Math.floor(m)-2),l=Math.min(l,Math.floor(v)-2),c=Math.max(c,Math.ceil(m)+2),h=Math.max(h,Math.ceil(v)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,h)-l)}}let Ze=96,Mh=Bt.crossing.id,Tn=new Uint8Array(Ze*Ze),Yd=Float64Array.from({length:Ze*Ze},(n,e)=>De(e%Ze-48,Math.floor(e/Ze)-48));const vM=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let wi=new Uint8Array(Ze*Ze),zc=new Uint8Array(wi.length),sa=0;const yh=new WeakMap;let Oc=new Uint16Array(wi.length),oa=new Uint8Array(wi.length);function $d(n){Mh===n.id&&Ze===n.fog||(Mh=n.id,Ze=n.fog,Tn=new Uint8Array(Ze*Ze),Yd=Float64Array.from({length:Ze*Ze},(e,t)=>De(t%Ze-Ze/2,Math.floor(t/Ze)-Ze/2)),wi=new Uint8Array(Ze*Ze),zc=new Uint8Array(Ze*Ze),Oc=new Uint16Array(Ze*Ze),oa=new Uint8Array(Ze*Ze),sa++)}function _M(n,e){$d(nt(e));const t=Ze/2;wi.fill(0);for(const i of e)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-t,Math.ceil(i.z-i.d/2));r<t&&r<i.z+i.d/2;r++)for(let s=Math.max(-t,Math.ceil(i.x-i.w/2));s<t&&s<i.x+i.w/2;s++)di(V(s,r),i)&&(wi[s+t+Ze*(r+t)]=1);wi.some((i,r)=>i!==zc[r])&&(sa++,zc.set(wi));for(let i=0;i<Tn.length;i++)Tn[i]=Tn[i]>50?108:48;for(const i of n)for(let r of j(i)){const s=Yh(i.vehicle?.kind),o=r.port?.sign??0,a=yh.get(r);if(a&&a.x===r.x&&a.z===r.z&&a.sign===o&&a.range===s&&a.generation===sa){for(let h=0;h<a.cells.length;h++)Tn[a.cells[h]]=255;continue}let l=0;oa.fill(0);const c=De(r.x,r.z);for(const[h,f]of vM)if(!(r.port&&(f*r.port.sign<=0||Math.abs(h)>=3*Math.abs(f))))for(let u=0;u<s;u++){let d=Math.round(r.x+u*h),m=Math.round(r.z+u*f);if(d<-t||d>=t||m<-t||m>=t)break;let v=d+t+Ze*(m+t);if(oa[v]||(oa[v]=1,Oc[l++]=v,Tn[v]=255),wi[v]&&(!r.port||u>1)||Yd[v]>c+1.55)break}yh.set(r,{x:r.x,z:r.z,range:s,sign:o,generation:sa,cells:Oc.slice(0,l)})}}let Cr=Bt.crossing;const qt=new Pu,Ht=new Un(41,1,.3,230),_t=new mM({antialias:!1});document.body.append(_t.domElement);qt.background=new Ke(14145216);qt.fog=new Cu(14998212,.006);const tn=new Pg(16769974,2.55);tn.position.set(-32,47,-18);tn.castShadow=!0;Object.assign(tn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});tn.shadow.mapSize.set(2048,2048);tn.shadow.normalBias=.045;_t.shadowMap.enabled=!0;_t.shadowMap.autoUpdate=!1;_t.shadowMap.needsUpdate=!0;_t.shadowMap.type=ka;const xM=new Bd(15134463,10784881,1.66),ei=new Pu;ei.background=qt.background;ei.fog=qt.fog;qt.background=null;const jd=tn.clone();jd.castShadow=!1;qt.add(jd,xM);ei.add(tn,new Bd(15134463,10784881,1.66));const Nt=new z(0,0,5);let Ii=.27,Qt=46;function ln(n=0,e=1){Ii+=n,Qt=j0.clamp(Qt*e,10,Cr.id==="crossing"?80:120),Nt.clampScalar(-Cr.bound,Cr.bound),Ht.position.set(Math.sin(Ii)*.73,.69,Math.cos(Ii)*.73).multiplyScalar(Qt).add(Nt),Ht.lookAt(Nt),Ht.updateMatrixWorld()}let Kd=1;function Zd(n=1,e=1){Kd=e;const t=e<=1?qm:ka;if(_t.shadowMap.type!==t){_t.shadowMap.type=t;const r=new Set;ei.traverse(s=>{if(s instanceof Xt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;yo()}const i=[512,1024,1536,2048][e];tn.shadow.mapSize.x!==i&&(tn.shadow.map?.dispose(),tn.shadow.map=null,tn.shadow.mapSize.set(i,i),_t.shadowMap.needsUpdate=!0,hs=""),_t.setPixelRatio(n),_t.setSize(innerWidth,innerHeight),Ht.aspect=innerWidth/innerHeight,Ht.updateProjectionMatrix(),ln()}const Fs=new Lg,MM=new Hi(new z(0,1,0),0);function En(n,e){Fs.setFromCamera(new Je(n/innerWidth*2-1,1-e/innerHeight*2),Ht);const t=Fs.ray.intersectPlane(MM,new z);for(let i=0;i<5;i++)Fs.ray.at((De(t.x,t.z)-Fs.ray.origin.y)/Fs.ray.direction.y,t);return t}const Ea=new tr(1,1);Ea.depthTexture=new Iu(1,1);let hs="",Ta=0,Ks="";const wa=new Pu;wa.background=ei.background;wa.fog=ei.fog;const $i=new Fd(Tn,Ze,Ze,Ha);$i.magFilter=$i.minFilter=Kn;const Jd=new xt,Ur=new Xt(new Bn(2,2),new Li({uniforms:{vision:{value:$i},fogSpan:{value:Ze},playableBound:{value:35.5},inverseVP:{value:Jd},img:{value:Ea.texture},depth:{value:Ea.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));Ur.frustumCulled=!1;Ur.renderOrder=-100;qt.add(Ur);let _r,Qd=96;function yM(n){if(Cr.id===n.id&&$i.image.width===n.fog)return;Cr=n,$d(n),$i.dispose(),$i.image={data:Tn,width:Ze,height:Ze},$i.needsUpdate=!0,Ur.material.uniforms.fogSpan.value=Ze,Ur.material.uniforms.playableBound.value=n.bound+.5;const e=n.id==="crossing"?48:n.extent*4/3;Qd=e*2,Object.assign(tn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:n.id==="crossing"?140:n.extent*5}),tn.position.set(-32,47,-18).multiplyScalar(e/48),tn.shadow.camera.updateProjectionMatrix(),Ht.far=Math.max(230,n.extent*4),Ht.updateProjectionMatrix(),ln(),yo()}function yo(n){if(n&&hs&&!_t.shadowMap.needsUpdate){_r=n,_t.shadowMap.needsUpdate=!0;return}_r=void 0,hs="",_t.shadowMap.needsUpdate=!0}const zu=()=>[Nt.x,Nt.z,Ii,Qt].join();function ep(){Ks=zu(),Ta=0}function SM(){return performance.now()<Ta||Ks!==zu()}let kc=!1;function bM(){kc=!1;let{width:n,height:e}=_t.domElement;const t=zu(),i=performance.now();Ks&&t!==Ks&&(Ta=i+220),Ks=t;const r=i<Ta,s=[n,e,t].join();if(hs!==s||_r||!r&&_t.shadowMap.needsUpdate){kc=!0;const a=Ea,l=1;a.setSize(Math.round(n*l),Math.round(e*l));const c=ei.userData.cutaway?.();c&&(_t.shadowMap.needsUpdate=!0);const h=tn.shadow.map;if(_r&&!r&&!c&&hs===s&&h){const u=4*Qd/h.width,d=xh(_r,tn.shadow.camera,h.width,h.height);d&&(h.scissor.set(d.x,d.y,d.w,d.h),h.scissorTest=!0);const m=xh(gM(_r,tn.position,u),Ht,a.width,a.height);m&&(a.scissor.set(m.x,m.y,m.w,m.h),a.scissorTest=!0)}_r=void 0;const f=_t.shadowMap.needsUpdate;r&&(_t.shadowMap.needsUpdate=!1),_t.setRenderTarget(a),_t.render(ei,Ht),a.scissorTest=!1,h&&(h.scissorTest=!1),_t.setRenderTarget(null),r&&(_t.shadowMap.needsUpdate=f),Ur.material.uniforms.img.value=a.texture,Ur.material.uniforms.depth.value=a.depthTexture,Jd.multiplyMatrices(Ht.matrixWorld,Ht.projectionMatrixInverse),hs=s}const o=_t.shadowMap.needsUpdate;return _t.shadowMap.needsUpdate=!1,_t.render(qt,Ht),_t.shadowMap.needsUpdate=o,r}const Ei=document.createElementNS("http://www.w3.org/2000/svg","svg");Ei.id="fireArc";Ei.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let Sh="",bh=[],Eh;function EM(n,e,t,i,r){Ei.parentElement||document.getElementById("hud").prepend(Ei);const s=n?.mg?j(n):[],o=n&&Ss(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(C=>C.route.length||C.walk>.2)){Ei.style.display="none";return}Ei.style.display="block",Ei.classList.toggle("ready",su(n));const a=[o.x,o.z,n.axis,o.port?.sign,t].join();(Eh!==e||a!==Sh)&&(Eh=e,Sh=a,bh=qp(o,n.axis,e));const l=C=>C.x.toFixed(1)+" "+C.z.toFixed(1),c=C=>new z(C.x,De(C.x,C.z)+.18,C.z).applyMatrix4(Ht.matrixWorldInverse),h=C=>{const D=C.clone().applyMatrix4(Ht.projectionMatrix);return{x:(D.x+1)*i/2,z:(1-D.y)*r/2}},f=c(o),u=bh.map(c),d=-Ht.near,m=(C,D)=>C.clone().lerp(D,(d-C.z)/(D.z-C.z)),v=[f,...u],g=[];let p=v[v.length-1];for(const C of v)C.z<=d!=p.z<=d&&g.push(m(p,C)),C.z<=d&&g.push(C),p=C;if(g.length<3){Ei.style.display="none";return}const _=(C,D)=>{const O=Ei.children[C];O.getAttribute("d")!==D&&O.setAttribute("d",D)};_(0,"M"+g.map(C=>l(h(C))).join("L")+"Z");const x=u[32];if(f.z>d&&x.z>d){_(1,""),_(2,"");return}const M=h(f.z>d?m(f,x):f),b=h(x.z>d?m(f,x):x),E=I(M,b);_(1,"M"+l(M)+"L"+l(b));const A=(b.x-M.x)/(E||1),w=(b.z-M.z)/(E||1),y=(C,D)=>l({x:M.x+A*C-w*D,z:M.z+w*C+A*D}),S=Math.min(E-3,58);_(2,E<22?"":"M"+y(S-11,6)+"L"+y(S,0)+"L"+y(S-11,-6))}function Aa(n){return n instanceof Uint8Array?n.slice():Array.isArray(n)?n.map(Aa):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Aa(t)])):n}function TM(n,e){const{random:t,...i}=n;return Aa({schema:n.armies.includes(2)||n.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function wM(n){const e=Bt[n.state?.worldId??"crossing"];if(!e||n.schema!==1&&n.schema!==2||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==e.fog*e.fog||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const t=Aa(n.state),i=new fu(t.blocks);Object.assign(i,t),ps(i.blocks,i.worldId),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let hr;function tp(){if(hr)return hr;const n=new Promise((e,t)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,t(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{hr===n&&(hr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return hr=n,n.catch(()=>{hr===n&&(hr=void 0)}),n}async function AM(n,e){const t=await tp();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function RM(n){const e=await tp();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const Th=n=>document.getElementById(n);let zs=0;function np(n,e,t,i,r){return AM(t,TM(n,{x:Nt.x,z:Nt.z,yaw:Ii,zoom:Qt,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Tn.slice()}))}function ip(n,e,t,i,r){const s=++zs,o=Th("save");o&&(o.onclick=async()=>{try{await np(n,e,"manual",t,i),zs===s&&(o.textContent="Сохранено",ip(n,e,t,i,r))}catch{zs===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=Th(a);RM(a).then(c=>{if(!c||zs!==s)return;l.hidden=!1;const h=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":da[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",f=Bt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",u=document.createElement("span"),d=document.createElement("span");u.className="saveSummary",u.textContent=h,d.className="saveWorld",d.textContent=f,l.replaceChildren(u,d),l.title=l.ariaLabel=h+" · "+f,l.onclick=()=>{try{r(wM(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&zs===s&&(o.textContent="Нет доступа")})}}let oo=[];const Ou=new Map,So=new Map;let ao=0,Rr=0,Bc=[];function CM(n,e){if(ao!==n||Rr!==e){Bc=[];const t=Math.max(70,(n-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=n-80;s+=t)Bc.push(V(s,r))}ao=n,Rr=e,oo=[],Ou.clear(),So.clear()}function jo(n,e,t){oo.push({...n,w:e,h:t})}function PM(n,e){oo.push({...n,w:e*1.35,h:e})}const ku=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],IM=[...ku,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],LM=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function Ra(n,e,t,i=ku){if(!(n.x<0||n.x>ao||n.z<0||n.z>Rr-45))for(const[r,s]of i){const o=n.x+r,a=n.z+s;if(!(a<t+54||a>Rr-74||o<e/2||o>ao-e/2)&&!(o<Math.min(153,Rr*.22+18)+e/2&&a<Rr*.22+48)&&!oo.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+t)/2+4))return oo.push({x:o,z:a,w:e,h:t}),V(o,a)}}function DM(n,e,t){const i=Ra(V(e.x,e.z-13),t?107:50,23,So.size?IM:ku);return i&&Ou.set(n,i),i}function UM(n,e){return Ra(n,Math.max(48,e.length*7+10),14)}function NM(n,e){let t=Ra(e,132,30,LM);if(!t&&e.x>=0&&e.x<=ao&&e.z>=0&&e.z<=Rr-45){const i=Bc.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);t=Ra(e,132,30,i)}return t&&So.set(n,t),t}const wh=.32;function rp(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function FM(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const u of[-1,1]){const d=o.id*2+(u===1?1:0),m=a.x+Math.cos(a.angle)*h*u,v=a.z-Math.sin(a.angle)*h*u,g=n.get(d),p={x:m,z:v,remaining:wh};if(s.set(d,p),!g)continue;const _=m-g.x,x=v-g.z,M=Math.hypot(_,x);if(M>5)continue;let b=g.remaining;for(;b<=M;b+=wh){const E=g.x+_*b/M,A=g.z+x*b/M;rp(E,A)&&r({x:E,z:A,width:f,tire:c,angle:Math.atan2(_,x)})}p.remaining=b-M}}n=s}}}function zM(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}function OM(n,e,t,i,r){const s=n.createBufferSource(),o=n.createGain(),a=n.createStereoPanner();let l=!1;function c(h){l||(l=!0,s.onended=null,h&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(t),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let wn,lo;const qi={},Ah=new WeakSet,Ll=new WeakMap,Rh=new WeakMap,ii=new Map,Ca=new Set;let Dl=0,Ch=-1;function Bu(){if(!wn){let n;try{n=new AudioContext;const e=n.createGain();e.gain.value=0,e.connect(n.destination),wn=n,lo=e,wn.suspend().catch(console.warn)}catch(e){return n?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(t=>t.arrayBuffer()).then(t=>wn.decodeAudioData(t)).then(t=>qi[e]=t).catch(console.warn)}return!0}function kM(){Bu()&&wn.resume().catch(console.warn)}function BM(){if(wn){lo.gain.cancelScheduledValues(wn.currentTime),lo.gain.value=0;for(const n of Ca)n.dispose();for(const n of ii.values())n.dispose();ii.clear(),wn.suspend().catch(console.warn)}}function Hc(n,e){const t=OM(wn,n,lo,e,()=>Ca.delete(t));return e||Ca.add(t),t}function sp(n,e,t){const i=e.x-Nt.x,r=e.z-Nt.z,s=t/(1+Math.hypot(i,r,Qt*.25)*.075);n.gain.gain.setTargetAtTime(s,wn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Ii)-r*Math.sin(Ii))/Math.max(8,Qt*.43)))}function Os(n,e,t,i=10){if(!qi[n]||Ca.size>=i)return;const r=Hc(qi[n],!1);sp(r,e,t)}function HM(n,e,t,i){if(!wn)return;lo.gain.setTargetAtTime(i?0:1,wn.currentTime,.016),t<Ch&&(Dl=0),Ch=t;const r=new Set;if(!i){qi.breeze&&(ii.has(-1)||ii.set(-1,Hc(qi.breeze,!0)),ii.get(-1).gain.gain.setTargetAtTime(.33,wn.currentTime,.4),r.add(-1)),t>=Dl&&qi.distant&&(Os("distant",{x:-20,z:0},.5,5),Dl=t+18+6*Math.sin(t));for(const s of n)if(!Ah.has(s)){if(Ah.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";Os(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&Os("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&qi.motor){const o=s.men[0];ii.has(s.id)||ii.set(s.id,Hc(qi.motor,!0));const a=ii.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,sp(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&Ll.has(o)&&Ll.get(o)!==a&&Os("stride",o,.095,3),Ll.set(o,a),o.reload>0&&o.reload>(Rh.get(o)??0)&&Os("reload",o,.35,6),Rh.set(o,o.reload)}}}for(const[s,o]of ii)r.has(s)||(o.dispose(),ii.delete(s))}const Vi=new mi(new pi,new mn({color:16768914}),64);Vi.frustumCulled=!1;const Ya=new Xt(new ws(4.27,4.36,72),new mn({color:16766856,transparent:!0,opacity:.76}));Ya.rotation.x=-Math.PI/2;Ya.position.y=.21;qt.add(Vi,Ya);function VM(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ga(n)}const Hu=VM(),$n=new mi(new Bn(2.4,2.4),new mn({transparent:!0,map:Hu,opacity:.87,depthWrite:!1}),100);$n.frustumCulled=!1;qt.add($n);const GM=new Ke;let Vc=100;function is(n,e,t,i,r){$n.count>=Vc||(ht.quaternion.copy(Ht.quaternion),ht.position.set(n,e,t),ht.scale.setScalar(i),ht.updateMatrix(),$n.setMatrixAt($n.count,ht.matrix),$n.setColorAt($n.count++,GM.setHex(r)))}const xr=new mi(new pi,new mn({color:5982517}),96);xr.frustumCulled=!1;qt.add(xr);const WM=[0,1].map(()=>{const n=new Xt(new ws(Pn-.17,Pn,48),new mn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,qt.add(n),n}),ht=new Gt;function Vu(n,e,t,i,r){HM(n,i,r,e),xr.count=0,$n.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const h=n[c].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:l}=zM(o);Vc=100-o*a,YM(i,r),WM.forEach((c,h)=>{const f=t.find(u=>u.team===h&&u.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,De(f.from.x,f.from.z)+.1,f.from.z))});for(const c of t){if(c.kind==="barrage"){const d=c.duration-c.age;d<.55&&is(c.to.x,De(c.to.x,c.to.z)+d*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,u=c.from.z+(c.to.z-c.from.z)*h;is(f,De(f,u)+2-h+.7*Math.sin(Math.PI*h),u,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const u=(r*.45+f/9)%1;is(h.x+1.6*u,De(h.x,h.z)+1.6+u*4,h.z+.28*Math.sin(f),.25+u*.55,h.hp<=0&&u<.18?16748327:3552305)}}Vi.count=0;for(let c=s;c<n.length;c++){const h=n[c];let f=h.from,u=h.to;if(h.kind==="impact"||h.kind==="bounce"){Vc+=a;const v=h.age;for(let g=0;g<l;g++){const p=Math.floor(g*9/l),_=.18+(2+p*.47)*v-6*v*v;_<=0||(ht.position.set(f.x+Math.cos(p*2.4)*v*3,De(f.x,f.z)+_,f.z+Math.sin(p*2.4)*v*3),ht.rotation.set(p+v*8,p-v*4,v*9),ht.scale.set(.12,.1,.27),ht.updateMatrix(),xr.count<96&&xr.setMatrixAt(xr.count++,ht.matrix))}for(let g=0;g<a;g++){const p=a===10?g:g*2*Math.PI/a;is(f.x+Math.cos(p)*Math.min(.25,v)*7+v,De(f.x,f.z)+.3+v*(p+2)*.28,f.z+Math.sin(p)*Math.min(.25,v)*7,(.55+Math.sqrt(v)*1.7)*(1-v/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const v=4/Math.max(1,Math.hypot(f.x-u.x,f.z-u.z));is(f.x+(u.x-f.x)*v,De(f.x,f.z)+2,f.z+(u.z-f.z)*v,.6-h.age*2,16760649);continue}let d=new z(f.x,De(f.x,f.z)+(h.muzzle??1.4),f.z),m=new z(u.x,De(u.x,u.z)+(h.chest??1),u.z);ht.position.copy(d).lerp(m,.17+h.age*4),ht.lookAt(m),ht.scale.set(.042,.042,d.distanceTo(m)*.23),ht.updateMatrix(),Vi.setMatrixAt(Vi.count++,ht.matrix),ht.position.copy(d).lerp(m,Math.min(1,1.3/Math.max(.01,d.distanceTo(m)))),ht.scale.setScalar(.17),ht.updateMatrix(),Vi.setMatrixAt(Vi.count++,ht.matrix)}xr.instanceMatrix.needsUpdate=!0,$n.instanceMatrix.needsUpdate=!0,$n.instanceColor&&($n.instanceColor.needsUpdate=!0),Vi.instanceMatrix.needsUpdate=!0}const Mr=new mi(new Bn(2.9,2.9),new mn({map:Hu,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);Mr.frustumCulled=!1;qt.add(Mr);let Ph;function XM(n){if(!(Mr.count===n.length&&Ph===n.at(-1))){Ph=n.at(-1),Mr.count=0;for(const{x:e,z:t}of n)ht.rotation.set(-Math.PI/2+Math.atan((De(e,t-1)-De(e,t+1))*.5),Math.atan((De(e-1,t)-De(e+1,t))*.5),0),ht.position.set(e,De(e,t)+.055,t),ht.scale.set(1.15,.92,1),ht.updateMatrix(),Mr.setMatrixAt(Mr.count++,ht.matrix);Mr.instanceMatrix.needsUpdate=!0}}const yr=new mi(new Bn(1,1),new mn({map:Hu,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function op(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,h,f,u)=>{i.fillStyle="rgba(255,255,255,"+u+")",i.fillRect(l,c,h,f)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new mi(new Bn(1,.34),new mn({map:new Ga(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,qt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,up(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const ap=op(!1,640),lp=op(!0,240),cp=FM();yr.frustumCulled=!1;qt.add(yr);let aa=-1;function qM(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:De(n,e)+.055}function up(n,e,t,i,r){const s=Math.atan((De(n,e-1)-De(n,e+1))*.5),o=Math.atan((De(n+1,e)-De(n-1,e))*.5);return ht.position.set(n,qM(n,e),e),ht.rotation.set(s,0,o),ht.rotateY(t),ht.rotateX(-Math.PI/2),ht.scale.set(i,r,1),ht.updateMatrix(),ht.matrix}function Gc(){cp.reset(),ap.clear(),lp.clear(),aa=-1}function YM(n,e){(e<aa||aa<0)&&Gc(),aa=e,cp.update(n,e,t=>(t.tire?lp:ap).stamp(t)),yr.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){yr.count<160&&yr.setMatrixAt(yr.count++,up(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);rp(o,a)&&is(o,De(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}yr.instanceMatrix.needsUpdate=!0}const vt=n=>document.getElementById(n);function Pa(){const n=Yi?.armies[Yi.player]??0;return{heavy:"Тяжёлый "+it(n,"heavy").name,destroyer:"ПТ-САУ "+it(n,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const Wc=["infantry","mg","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function fp(n){const e=Ai[n];return Pa()[n]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const Ih=[7983871,16482405,16241034,10066312],Lh=Array.from({length:11},(n,e)=>{const i=new ws(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new Xt(i,new mn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,qt.add(r),r});let Yi,Xc=[],Ul;function $M(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?zt(t,n.player,e)?0:3:1}function jM(n){Nt.set(n.x,0,n.z),ln(),vt("hq").hidden=!0}function KM(n){vt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps"></nav>
</section>`),vt("openHQ").onclick=()=>{vt("hq").hidden=!vt("hq").hidden},vt("closeHQ").onclick=()=>vt("hq").hidden=!0;for(const e of Wc){const t=document.createElement("button"),i=Ai[e];t.id="buy-"+e,Nn(t,fp(e)),t.onclick=()=>{const r=Xc.length===1?Yi.squads[Xc[0]]:void 0;if(e==="barrage"){const o=cu(Yi,Yi.player,e);if(o){vt("why").textContent=o;return}vt("hq").hidden=!0,n();return}const s=vn(Yi,Yi.player,e,r);vt("why").textContent=s||(e==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":Pa()[e]+(i.time?" — заказ принят":" — выполнено"))},vt("orders").append(t)}}function ZM(n,e,t,i){Yi=n,Xc=e;const r=n.supply;if(Ya.visible=!r&&!n.annihilation,vt("hud").classList.toggle("supply",!!r),vt("openHQ").hidden=vt("sites").hidden=!r,(i||!r||Ul!==n)&&(vt("hq").hidden=!0),Ul!==n){Ul=n,vt("buy-heavy").hidden=!Vl(n.armies[n.player],"heavy"),vt("buy-destroyer").hidden=!Vl(n.armies[n.player],"destroyer");for(const f of Wc)Nn(vt("buy-"+f),fp(f));if(vt("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",vt("jumps").replaceChildren(),r)for(const f of[r.nodes.length,...r.nodes.keys()]){const u=document.createElement("button");u.id="go-"+f,u.textContent=f===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][f]:lf(r)[f],u.onclick=()=>jM(f===r.nodes.length?Jn(r)[n.player]:r.nodes[f]),vt("jumps").append(u)}Lh.forEach((f,u)=>{if(f.visible=!!r&&u<r.nodes.length+2,!r||!f.visible)return;f.geometry.dispose();const d=u>=r.nodes.length?5.95:4.4;f.geometry=new ws(d-.15,d,64),f.geometry.rotateX(-Math.PI/2);const m=u>=r.nodes.length?Jn(r)[u-r.nodes.length]:r.nodes[u];f.position.set(m.x,0,m.z);const v=f.geometry.attributes.position;for(let g=0;g<v.count;g++)v.setY(g,De(m.x+v.getX(g),m.z+v.getZ(g))+(u===3?.21:.12));v.needsUpdate=!0})}if(!r)return;const s=n.player,o=r.teams[s],a=ga(r,s),l=ga(r,1-s),c=o.queue;Nn(vt("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),Nn(vt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let h="";for(const f of[0,1]){const u=n.shells.find(m=>m.kind==="barrage"&&m.team===f);if(!u)continue;const d=So.get(f);d&&(h+='<b class="incoming" style="left:'+d.x+"px;top:"+d.z+'px">'+(f===s?"Залп":"Обстрел")+" · "+Math.ceil(u.duration-u.age)+" с</b>")}if(Lh.forEach((f,u)=>{if(!f.visible)return;const d=u>=r.nodes.length?Jn(r)[u-r.nodes.length]:r.nodes[u],m=u>=r.nodes.length?u-r.nodes.length===s?0:1:$M(n,u);f.material.color.setHex(Ih[m]);const v=t({x:d.x,z:d.z+(n.player?3.1:-3.1)},.3),g=r.nodes[u],p=g?Math.floor(Math.abs(g.progress)*100):0;let _=u>=r.nodes.length?"База":lf(r)[u];g?.contested?_+=" · бой":p>0&&p<100?_+=" "+p+"%":m===3&&(_+=" ×");const x=UM(v,_);x&&(h+='<span style="left:'+x.x+"px;top:"+x.z+"px;color:#"+Ih[m].toString(16)+'">'+_+"</span>")}),Nn(vt("sites"),h),!vt("hq").hidden){vt("limit").textContent="Армия "+sd(n,s)+" / "+rd,vt("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),vt("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",vt("queue").textContent=c?Pa()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const f of Wc){const u=cu(n,s,f,e.length===1?n.squads[e[0]]:void 0),d=vt("buy-"+f);d.classList.toggle("unavailable",!!u),d.title=u||Pa()[f]}}}const Pr=document.createElement("canvas");Pr.width=Pr.height=216;Pr.id="mini";const be=Pr.getContext("2d");function JM(){document.getElementById("hud").append(Pr),Pr.onpointerdown=n=>{let e=Pr.getBoundingClientRect();Nt.set(((n.clientX-e.left)/e.width-.5)*Cr.extent*2,0,((n.clientY-e.top)/e.height-.5)*Cr.extent*2),ln()}}function QM(n,e,t,i,r=!1,s=[],o=[]){const a=nt(n),l=a.extent,c=108/l,h=l/36;if(be.setTransform(c,0,0,c,108,108),be.fillStyle="#4b503e",be.fillRect(-l,-l,l*2,l*2),a.id!=="crossing"){be.strokeStyle="#938468",be.lineWidth=4;for(const[u,d,m,v]of a.roads)be.beginPath(),be.moveTo(u,d),be.lineTo(m,v),be.stroke()}be.fillStyle="#365761",a.river&&be.fillRect(-l,-3,l*2,6),be.fillStyle="#938468";for(let u of a.crossings)be.fillRect(u-3,-3,6,6);for(let u of n)be.fillStyle=u.hp<=0?"#514336":u.kind==="tree"?"#252d1c":"#a49479",be.fillRect(u.x-u.w/2,u.z-u.d/2,u.w,u.d);const f=l/18;for(let u=0;u<36;u++)for(let d=0;d<36;d++){const m=-l+u*f,v=-l+d*f;let g=Tn[Math.floor(m+Ze/2)+Math.floor(v+Ze/2)*Ze];g!=255&&(be.fillStyle=g<60?"#111821bb":"#11182170",be.fillRect(m,v,f,f))}if(be.lineWidth=.64*h,i){for(let u of[0,1]){const d=i.nodes[u];be.strokeStyle=u===t?"#8dbddb98":"#e0937998",be.beginPath(),be.moveTo(Jn(i)[u].x,Jn(i)[u].z),be.lineTo(d.x,d.z);for(const m of nt(n).links?[]:i.nodes.slice(2))be.moveTo(d.x,d.z),be.lineTo(m.x,m.z);be.stroke()}for(const[u,d]of nt(n).links??[]){const m=i.nodes[u],v=i.nodes[d];be.strokeStyle=zt(i,t,u)&&zt(i,t,d)?"#77dcff":"#a79c7877",be.beginPath(),be.moveTo(m.x,m.z),be.lineTo(v.x,v.z),be.stroke()}i.nodes.forEach((u,d)=>{be.strokeStyle=u.owner===-1||u.contested?"#ffdf93":u.owner===t?zt(i,t,d)?"#77dcff":"#888":"#ff7055",be.beginPath(),be.arc(u.x,u.z,4*h,0,7),be.stroke()})}else r||(be.strokeStyle="#ffdf93",be.beginPath(),be.arc(0,0,4*h,0,7),be.stroke());for(const u of o)be.strokeStyle="#ffd3a4",be.lineWidth=.85*h,be.beginPath(),u.vehicle?be.rect(u.x-2.4*h,u.z-2.4*h,4.8*h,4.8*h):be.arc(u.x,u.z,2.5*h,0,Math.PI*2),be.stroke();for(let u of e){const d=ce(u);be.fillStyle=u.team==t?"#77dcff":"#ff7055",be.beginPath(),be.arc(d.x,d.z,2*h,0,7),be.fill()}for(const u of[0,1]){const d=s.find(m=>m.kind==="barrage"&&m.team===u);d&&(be.beginPath(),be.arc(d.from.x,d.from.z,Pn,0,Math.PI*2),be.fillStyle=u===t?"#ffbb473f":"#ff462050",be.strokeStyle=u===t?"#ffda82":"#ff5636",be.lineWidth=1.1*h,be.fill(),be.stroke())}be.lineWidth=.64*h,be.strokeStyle="#ffffffa6",be.beginPath();for(let[u,d]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let m=En(u,d);be.lineTo(m.x,m.z)}be.closePath(),be.stroke()}function ey(n,e,t,i=16){const r=n.index,s=n.getAttribute("position");if(![e,t,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*t*6||s.count!==(e+1)*(t+1))throw new Error("Некорректная сетка земли");const o=[],a=new z;for(let l=0;l<t;l+=i)for(let c=0;c<e;c+=i){const h=new nn,f=[],u=new un;for(const[d,m]of Object.entries(n.attributes))h.setAttribute(d,m);for(let d=l;d<Math.min(t,l+i);d++)for(let m=c;m<Math.min(e,c+i);m++)for(let v=0;v<6;v++){const g=r.getX((d*e+m)*6+v);f.push(g),u.expandByPoint(a.fromBufferAttribute(s,g))}h.setIndex(f),h.boundingBox=u,h.boundingSphere=u.getBoundingSphere(new Di),o.push(h)}return o}function ty(n){const e=new Map,t=new un;for(const[i,r]of n){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new un;for(const o of r)s.union(t.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function ny(n,e,t=new Di){return t.center.copy(e),t.radius=Math.hypot(Math.max(Math.abs(n.min.x-e.x),Math.abs(n.max.x-e.x)),Math.max(Math.abs(n.min.y-e.y),Math.abs(n.max.y-e.y)),Math.max(Math.abs(n.min.z-e.z),Math.abs(n.max.z-e.z)))+1e-4,t}function iy(n,e=0){const t=new WeakMap,i=new Map;return r=>{const s=Xl(r);let o=t.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s]);o=i.get(a),o?i.delete(a):o={level:s,data:n(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:n(r)};t.set(r,o)}return o.data}}const ry=new pi,sy=new Du(.55),oy=new z(-32,47,-18).normalize(),ay=new mn({vertexColors:!0}),qc=new Xt(new nn,ay);function ly(n){const e=[],t=[],i=[],r=new z,s=new z,o=new Ke,a=new xt,l=new kn;function c(f,u,d,m,v,g,p,_=0,x=ry){const M=e.length/3;a.makeRotationFromEuler(l.set(_,0,0)),o.setHex(p);const{position:b,normal:E}=x.attributes;for(let A=0;A<b.count;A++){r.fromBufferAttribute(b,A),r.set(r.x*m,r.y*v,r.z*g).applyMatrix4(a),e.push(r.x+f,r.y+u,r.z+d),s.fromBufferAttribute(E,A).applyMatrix4(a);const w=.64+.65*Math.max(0,s.dot(oy));t.push(o.r*w,o.g*w,o.b*w)}for(let A=0;A<(x.index?.count??b.count);A++)i.push(M+(x.index?.getX(A)??A))}for(const{x:f,z:u,w:d,d:m,kind:v,hp:g}of n){const p=De(f,u);if(g<=0){v!=="tree"&&c(f,p+.12,u,d,.36,m,7365201);continue}if(v==="house"){c(f,p+1.74,u,d,4.6,m,12298634);const _=(17123+(f+60)*541+(u+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const x of[-1,1]){g>130&&c(f,p+4.96,u+x*1.57,d+.65,.22,4.05,_,x*.53);for(let M=-1;M<=1;M++)c(f+M*d*.32,p+2,u+x*m/2,1,2.7,.13,4801593)}}else if(v==="tree")c(f,p+2.6,u,.45,5.4,.45,5718832),c(f,p+6,u,5,7,5,5660724,0,sy);else if(v==="wall"){const _=g>60?.94:.4;c(f,p+_/2-.12,u,d,_,m,9865843)}else c(f,p+.62,u,m>d?.14:d,.64,m>d?m:.14,8941132)}for(const f of nt(n).bridges){c(f,.035,0,6.9,.13,7,7953732);for(const u of[-1,1])c(f+u*3.46,.78,0,.14,.16,7,5326136)}const h=new nn;h.setAttribute("position",new wt(e,3)),h.setAttribute("color",new wt(t,3)),h.setIndex(i),qc.geometry.dispose(),qc.geometry=h}function cy(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let u=i()*6.28,d=i()*23,m=Math.floor(h+i()*64-32);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.ellipse(l+Math.cos(u)*d,c+Math.sin(u)*d,2+i()*4,1+i()*2,u,0,7),e.fill()}}const r=new Ga(n);return r.colorSpace=_n,new Nu({map:r,alphaTest:.43,side:ai})}let co=23;const st=()=>(co=co*16807%2147483647)/2147483647,Ia=new Bn,uy=cy(),Sr=new pi,la=new Lu(.55),rs=new xo(.38,.55,1,7),hp=new Od({roughness:.94,flatShading:!0});function $a(){return{parts:new Map,groups:new Map([Sr,rs,Ia,la].map(n=>[n,[]]))}}let ui=$a();const ks=new Gt,fy=iy(n=>{ui=$a(),hy(n);const e=ty(ui.parts),t=new un;for(const i of e.values())t.union(i);return{...ui,bounds:t,byGeometry:e}},1024),Nl=new Map,Yc=new Uu(.55);function Ti(n,e,t,i,r,s,o,a,l=0,c=0,h=0){ks.position.set(t,i,r),ks.rotation.set(l,c,h),ks.scale.set(s,o,a),ks.updateMatrix(),ui.parts.has(n)||ui.parts.set(n,[]),ui.parts.get(n).push({matrix:ks.matrix.clone(),color:new Ke(e)})}const ot=Ti.bind(null,Sr),uo=new ss;ei.add(uo);function hy({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=ui.parts,a=ui.groups,l=a.get(Sr);co=Math.abs(17123+(n+60)*541+(e+60)*173)||1;let c=De(n,e);if(s<=0){if(r==="tree"&&Ti(rs,4863266,n,c+.27,e,.55,.85,.54),r==="house")for(let f=0;f<16;f++)ot(7759443,n+(st()-.5)*t,c+.15,e+(st()-.5)*i,1.4,.58,.42,st(),st()*3);const h=r==="tree"||r==="fence";for(let f=0;f<(r==="house"?85:16);f++)Ti(h?Sr:la,h?7888963:7497814,n+(st()-.5)*t,c+.15,e+(st()-.5)*i,h?.3+st()*1.1:.7,h?.1:.65*st(),h?.14:.65,st(),st());return}if(r==="fence"){const h=i>t,f=Math.max(t,i);for(let u=0;u<=f;u+=1.5){const d=h?n:n-t/2+u,m=h?e-i/2+u:e;ot(6377532,d,De(d,m)+.58,m,.13,1.25,.14)}for(let u of[.36,.91])ot(8941132,n,c+u,e,h?.08:t,.15,h?i:.08)}else if(r=="house"){c=Wh({x:n,z:e,w:t,d:i})-.115,ot(6116679,n,c-.49,e,t,1.17,i);for(let u=0;u<12;u++)ot(u%3===0?8678736:9533785,n,c+.108,e-i/2+(u+.5)*i/12,t,.014,i/12-.025);for(const u of[-1,1]){for(const d of[-.32,0,.32])ot(12101513,n+d*t,c+.4,e+u*i/2,1.08,.13,.33);ot(5588021,n+u*(t/2-.2),c+.135,e,.47,.04,1.18)}for(const u of[-1,1])ot(9733224,n+u*t/2,c+.17,e,.18,.38,i),ot(9733224,n,c+.17,e+u*i/2,t,.38,.18);const h={start:o.get(Sr).length,end:0,cut:!1,bounds:new un(new z(n-t/2-1.6,c-.5,e-i/2-1.6),new z(n+t/2+1.6,c+(s<=130?4.1:6),e+i/2+1.6))};l.push(h);const f=st()>.45?8669491:5001296;ot(st()>.4?12891285:10061938,n,c+1.74,e,t,4.6,i);for(let u of[-1,1]){if(s>130){ot(f,n,c+4.96,e+u*1.57,t+.65,.22,4.05,u*.53);for(let m=0;m<10;m++)ot(3747113,n,c+5.99-m*.203,e+u*(.07+m*.345),t+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let v=0;v<2;v++){const g=n+m*t*.32,p=c+1.03+1.93*v,_=e+u*(i/2+.05);ot(2631977,g,p,_,.88,1.28,.12),ot(11708043,g,p-.67,_,1.19,.11,.36),ot(8550241,g,p,_,.07,1.32,.17);for(let x of[-1,1])ot(4543046,g+x*.68,p,_,.35,1.31,.1)}let d=n+u*(t/2+.035);ot(5060652,d,c+1.01,e,.12,2.19,1.22),ot(7561806,d+u*.23,c+.04,e,.64,.3,1.69),ot(6178102,d+u*.16,c+2.22,e,.49,.14,1.65);for(let m of[-1,1])ot(3223335,d,c+2.98,e+m*1.5,.11,1.15,.87),ot(12297866,d+u*.04,c+2.98,e+m*1.5,.13,1.15,.07),ot(12297866,d+u*.04,c+2.98,e+m*1.5,.13,.07,.87),ot(9668471,d+u*.04,c+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)ot(11903876,n+u*(t/2-.1),c+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){ot(4142123,n,c+4.06,e,t,.1,i),h.end=o.get(Sr).length;return}ot(8611410,n+1.9,c+5.8,e-.55,.74,2,.78),ot(4799281,n+1.9,c+6.82,e-.55,.88,.21,.88),h.end=o.get(Sr).length}else if(r=="wall"){let h=Math.ceil(Math.max(t,i));for(let f=0;f<h;f++)for(let u=0;u<(s<=60?2:4);u++){let d=f+.5-h/2+u%2*.18,m=n+(t>i?d:0),v=e+(i>t?d:0);ot([9865843,7958369,10853255][Math.floor(st()*3)],m,De(m,v)+u*.28-.025,v,t>i?.99:.64,.29,i>t?.99:.64,0,st()*.08)}}else{let h=5+st()*3;const f=[Ia,la,rs].map(u=>{const d={start:o.get(u)?.length??0,end:0,cut:!1,bounds:new un(new z(n-4.1,c+.4,e-4.1),new z(n+4.1,c+h+3.5,e+4.1))};return a.get(u).push(d),()=>{d.end=o.get(u).length}});Ti(rs,5718832,n,c+h*.4,e,.56,h*.95,.56,.08);for(let u=0;u<42;u++){let d=u*2.4,m=Math.sqrt(st())*2.35,v=st()*2.6-m*.76,g=n+m*Math.sin(d),p=e+m*Math.cos(d);u<12&&Ti(la,3620900,g,c+h+v,p,1.8,1.7,1.8,d,v),u<8&&Ti(rs,5522482,n+m*.4*Math.sin(d),c+h-1.9,e+m*.4*Math.cos(d),.18,2.7,.18,.65,d),Ti(Ia,[8622913,7701564,9738322,7702321,8753475][u%5],g,c+h+v,p,3.2+st(),3.7+st(),1,-.6+st()*.9,d)}for(const u of f)u();Ti(rs,5718832,n,c+.2,e,.55,.6,.55)}}function dy(n){if(n.id==="railway")for(const e of[-16,-8,8,16]){for(let t=-88;t<=88;t+=1.6)ot(5325619,e,De(e,t)+.04,t,3.2,.09,.3);for(const t of[-.9,.9])for(let i=-88;i<88;i+=4)ot(9800053,e+t,De(e+t,i)+.12,i+2,.12,.12,4)}for(const e of n.bridges){for(let t=-7;t<=7;t++)ot(7953732,e,.035,t*.48,6.9,.13,.465);for(let t of[-1,1]){ot(5326136,e+3.46*t,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)ot(6639932,e+t*3.46,.1,i,.24,1.85,.24)}}co=714;for(let e=0;e<(n.id==="crossing"?2400:4500);e++){let t=n.id==="crossing"?st()*86-43:(st()*2-1)*(n.extent+4),i=n.id==="crossing"?st()*80-40:(st()*2-1)*(n.extent+4);if(n.id==="crossing"?Math.abs(t)<3||Math.abs(i)<3:n.roads.some(s=>qh(t,i,s)<3)||n.river&&Math.abs(i)<3)continue;let r=st()*.32;Ti(Yc,e%2?8551485:6645550,t,De(t,i),i,.12+st()*.33,r,.24)}}let Bi=[],$c=0;function jc(n){const e=n.map(fy);if(e.length===Bi.length&&e.every((a,l)=>a===Bi[l]))return;const t=new un;for(let a=0;a<Math.max(e.length,Bi.length);a++)e[a]!==Bi[a]&&(Bi[a]&&t.union(Bi[a].bounds),e[a]&&t.union(e[a].bounds));Bi=e,ly(n);const i=new Map,r=new Map,s=new Map;for(let a=0;a<e.length;a++){const l=n[a],c=`${Math.floor(l.x/32)}/${Math.floor(l.z/32)}`;let h=i.get(c);h||(h=$a(),i.set(c,h),r.set(c,new un),s.set(c,new Map)),r.get(c).union(e[a].bounds);for(const[f,u]of e[a].parts){const d=s.get(c);d.has(f)||d.set(f,new un),d.get(f).union(e[a].byGeometry.get(f)),h.parts.has(f)||h.parts.set(f,[]);const m=h.parts.get(f);for(const v of e[a].groups.get(f))h.groups.get(f).push({...v,start:v.start+m.length,end:v.end+m.length});m.push(...u)}}for(const a of Nl.values())a.visible=!1;const o=[];ei.userData.cutaway=()=>{let a=!1;for(const l of o)l()&&(a=!0);return a};for(const[a,{parts:l,groups:c}]of i)for(const[h,f]of l){const u=h.uuid+"/"+a,d=Nl.get(u),m=d&&d.instanceMatrix.count>=f.length?d:new mi(h,h===Ia?uy:hp,Math.ceil(f.length*1.2));m!==d&&(d&&(uo.remove(d),d.dispose()),m.castShadow=!0,m.receiveShadow=!0,Nl.set(u,m),uo.add(m)),m.visible=!0,m.count=f.length,f.forEach((g,p)=>{m.setMatrixAt(p,g.matrix),m.setColorAt(p,g.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.boundingSphere=r.get(a).getBoundingSphere(new Di),ny(s.get(a).get(h),m.boundingSphere.center,m.boundingSphere);const v=c.get(h);if(v?.length){const g=new Au,p=new z,_=new xt().makeTranslation(0,-100,0);o.push(()=>{g.origin.copy(Nt),g.origin.y=De(Nt.x,Nt.z)+.9,g.direction.subVectors(Ht.position,g.origin).normalize();let x=!1;for(const M of v){const b=Qt<26&&(M.bounds.containsPoint(g.origin)||!!g.intersectBox(M.bounds,p)&&g.origin.distanceTo(p)<Qt);if(b!==M.cut){M.cut=b,x=!0;for(let E=M.start;E<M.end;E++)m.setMatrixAt(E,b?_:f[E].matrix)}}return x&&(m.instanceMatrix.needsUpdate=!0),x})}}return $c++,t.isEmpty()?void 0:t}let Dh,Uh="",Ko;const as=new ss;as.name="terrain-ground";ei.add(as);let es;const Fl=[];function dp(n){const e=nt(n),t=zp(n);if(Dh===e.id&&Uh===t)return jc(n);if(Dh=e.id,Uh=t,Ko){for(const v of as.children)v.geometry.dispose();as.clear(),Ko.material.map?.dispose(),Ko.material.dispose()}es&&(wa.remove(es),es.geometry.dispose(),es.material.dispose());for(const v of Fl)uo.remove(v),v.dispose();Fl.length=0,Bi=[],co=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let v=0;v<7e3;v++)r.fillStyle=v%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(st()*e.span-o,st()*e.span-o,st()*2.3,0,7),r.fill();if(e.id==="farmland")for(let v=-100;v<=100;v+=40)for(let g of[-82,-34,22,70]){r.fillStyle=(v+g)%3?"#a68b4c":"#737d45",r.fillRect(v-14,g-10,28,20),r.fillStyle="#55452c55";for(let p=0;p<32;p++)r.fillRect(v-14+p*.88,g-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const v of[-16,-8,8,16]){r.fillStyle="#473c32";for(let g=-88;g<=88;g+=1.6)r.fillRect(v-1.6,g,3.2,.3);r.fillStyle="#b6ab8a";for(const g of[-.9,.9])r.fillRect(v+g,-90,.16,180)}}if(e.id==="crossing"){for(let v of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*v,20*v,30*v,19*v);for(let g=0;g<52;g++)r.fillStyle="#71583066",r.fillRect(v*(12+g*.57),20*v,.18,19*v)}for(let v=-10;v<=10;v++){r.lineWidth=v==0?4.9:.22,r.strokeStyle=v==0?"#bc9f72":Math.abs(v)==5?"#77543799":"#b09770aa",r.beginPath();for(let g=-65;g<=65;g++)r.lineTo(v*.24+1.32*Math.sin(g*.18)+st()*.19,g);r.stroke();for(let g of[-1,1]){r.beginPath();for(let p=-50;p<50;p++)r.lineTo(p,g*(4.6+Math.sin(p*.21))+v*.168+st()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[v,g]of e.villages){r.fillStyle="#99844f",r.fillRect(v-11,g-8,22,16),r.fillStyle="#645a3566";for(let p=0;p<18;p++)r.fillRect(v-11+p*1.25,g-8,.18,16)}for(const[v,g,p,_]of e.roads){for(const[E,A]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=E,r.strokeStyle=A,r.beginPath(),r.moveTo(v,g),r.lineTo(p,_),r.stroke();const x=Math.hypot(p-v,_-g),M=(_-g)/x,b=(v-p)/x;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const E of[-1,1])r.beginPath(),r.moveTo(v+M*E,g+b*E),r.lineTo(p+M*E,_+b*E),r.stroke()}}for(let v of n){let g=r.createRadialGradient(v.x,v.z,0,v.x,v.z,Math.max(v.w,v.d)*.6+1.8);g.addColorStop(0,"#1f2317bb"),g.addColorStop(1,"#34362200"),r.fillStyle=g,r.fillRect(v.x-8,v.z-8,16,16)}for(let v=0;v<(e.river?95:0);v++)r.fillStyle=v%2?"#d3dec414":"#39565e25",r.fillRect(-o,st()*5.7-2.85,e.span,.14);let a=r.getImageData(0,0,2048,2048),l=a.data;for(let v=0;v<l.length;v+=4){let g=Math.abs(Math.floor(v/8192)/s-o),p=v%8192/4/s-o,_=(st()-.5)*42;if(e.river&&g<2.72+st()*.27&&!e.crossings.some(x=>!e.bridges.includes(x)&&Math.abs(p-x)<=3))l[v]=68+_*.36,l[v+1]=97+_*.36,l[v+2]=95+_*.36;else for(let x=0;x<3;x++)l[v+x]+=_}r.putImageData(a,0,0);const c=new Ga(i);c.colorSpace=_n,c.anisotropy=4;const h=new Bn(e.span,e.span,160,160);h.rotateX(-Math.PI/2);let f=h.attributes.position;for(let v=0;v<f.count;v++)f.setY(v,De(f.getX(v),f.getZ(v)));h.computeVertexNormals();const u=new Nu({map:c});for(const v of ey(h,160,160)){const g=new Xt(v,u);g.name="ground",g.receiveShadow=!0,as.add(g)}Ko=as.children[0];const d=new Bn(e.span,e.span,48,48);d.rotateX(-Math.PI/2);const m=d.attributes.position;for(let v=0;v<m.count;v++)m.setY(v,De(m.getX(v),m.getZ(v)));es=new Xt(d,new mn({map:c,color:15392713})),wa.add(qc,es),ui=$a(),dy(e);for(const[v,g]of ui.parts){const p=new Map;for(const _ of g){const x=_.matrix.elements,M=`${Math.floor(x[12]/32)}/${Math.floor(x[14]/32)}`;p.has(M)||p.set(M,[]),p.get(M).push(_)}for(const _ of p.values()){const x=new mi(v,hp,_.length);x.name=v===Yc?"grass":"bridge",x.castShadow=v!==Yc,x.receiveShadow=!0,_.forEach((M,b)=>{x.setMatrixAt(b,M.matrix),x.setColorAt(b,M.color)}),x.computeBoundingSphere(),uo.add(x),Fl.push(x)}}jc(n)}function pp(n,e){const t=De(n,e),i=Math.min(3.45-Math.abs(n),3.59-Math.abs(e));return t+Math.max(0,.1-t)*Math.min(1,Math.max(0,.5+i/.48))}function py(n,e,t,i="armor",r=pp){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,h=s?1.08:1,f=s?1.14:1,u=(o?1:l?1.04:a?1.06:1.19)*c,d=(o?1.4:a?1.6:l?1.9:2.16)*f,m=Math.sin(t),v=Math.cos(t),g=(D,O)=>r(n+D*v+O*m,e-D*m+O*v),p=[],_=[];let x=0,M=0,b=0;const E=d/3;for(let D=-3;D<=3;D++){const O=g(-u,D*E),B=g(u,D*E);p.push(O),_.push(B),x+=O+B,M+=B-O,b+=(O+B)*D}const A=x/14;M/=14*u,b/=56*E;const w=-Math.atan(b),y=Math.atan(M*Math.cos(w));for(const D of[-1,1]){const O=D<0?p:_;for(let B=0;B<7;B++){const X=O[B]-A-M*D*u-b*(B-3)*E;O[B]=Math.max(-.14,Math.min(.14,X/h))}}function S(D,O){const B=Math.max(0,Math.min(6,3+O*f/E)),X=Math.min(5,Math.floor(B)),$=D<0?p:_;return $[X]+($[X+1]-$[X])*(B-X)}function C(D,O){const B=(1+Math.cos(O.angle))/2;if(B<1e-6)return;const X=(S(D,O.z+.1)-S(D,O.z-.1))/.2;O.y+=B*S(D,O.z),O.angle-=Math.atan(X)*B}return{y:A,pitch:w,roll:y,offset:S,flex:C}}const Xn=6,Ir=10,La=(Xn+1)*(Ir+1);function Nh(n){const e=new nn,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=Ir;s++)for(let o=0;o<=Xn;o++){const a=Math.min(o,Xn-o),l=Math.min(s,Ir-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<Xn&&s<Ir){const h=r*La+s*(Xn+1)+o;i.push(h,h+Xn+1,h+1,h+1,h+Xn+1,h+Xn+2)}}return e.setAttribute("color",new wt(t,4)),e.setAttribute("position",new On(new Float32Array(La*n*3),3).setUsage(L0)),e.setIndex(i),e}function my(n){let e=8,t=0;const i=new Xt(Nh(e),new mn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r){if(t===e){const d=i.geometry;i.geometry=Nh(e*=2),i.geometry.attributes.position.array.set(d.attributes.position.array),d.dispose()}const s=r.men[0],o=r.vehicle.kind,a=Math.sin(s.angle),l=Math.cos(s.angle),c=o==="heavy"?2.42:o==="scout"||o==="carrier"||o==="light"?1.76:2.08,h=o==="heavy"?3.8:o==="scout"||o==="light"?2.8:3.37,f=i.geometry.attributes.position;let u=t++*La;for(let d=0;d<=Ir;d++)for(let m=0;m<=Xn;m++){const v=c*(2*m/Xn-1),g=h*(2*d/Ir-1),p=s.x+v*l+g*a,_=s.z-v*a+g*l;f.setXYZ(u++,p,pp(p,_)+.034,_)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*Xn*Ir*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*La*3),r.needsUpdate=!0}}}function gy(n,e,t,i,r){return(n-t*1.19*i*e)/r}const Gs=2.16,bi=.47,Ws=2*Gs,Kc=Math.PI*bi,ca=2*(Ws+Kc),mp=50,Fh=ca/mp;function vy(n){let e=(n%ca+ca)%ca;if(e<Ws)return{z:Gs-e,y:.54-bi,angle:0};if(e-=Ws,e<Kc){const i=e/bi;return{z:-Gs-bi*Math.sin(i),y:.54-bi*Math.cos(i),angle:i}}if(e-=Kc,e<Ws)return{z:e-Gs,y:.54+bi,angle:Math.PI};const t=(e-Ws)/bi;return{z:Gs+bi*Math.sin(t),y:.54+bi*Math.cos(t),angle:Math.PI+t}}const dr=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function _y(n,e,t,i,r=n.reload*Gl/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-dr(e/(br*.38)))*(1-dr(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,h=s?1-dr((e-.4)/(cs-.4))+dr((e-cs)/(au-cs)):1,f=.2+(t-.148*a+.014*l-.2)*h,u=(i-.055*a-.027*n.kick)*h,d=Math.sin(c),m=Math.cos(c),v=1-Math.max(0,Math.min(1,r/Gl)),g=(A,w)=>dr((v-A)/(w-A)),p=(g(0,.15)-g(.81,1))*(1-a),_=(g(.18,.43)-g(.49,.74))*(1-a),x=(g(.04,.18)-g(.74,.9))*(1-a),M={x:-.05-.29*_,distance:.54-.235*_,up:-.09-.093*_,fresh:v>=.46||r<=0,lid:x};function b(A,w=0){return{y:f-A*d+w*m,z:u+A*m+w*d}}function E(A){const w=A>0,y=w?b(.26,-.105):b(.575+p*(M.distance-.575),-.063+p*(M.up+.063)),S={x:w?.11:.04+p*(M.x-.135-.04),...y},C=S.x-A*.2,D=S.y-t,O=S.z-i,B=Math.hypot(C,D,O),X=C/B,$=D/B,J=O/B,W=A*(.55+.5*dr(n.pose-1)),re=-1+.55*dr(n.pose-1),ue=X*W+$*re,ye=W-ue*X,Oe=re-ue*$,lt=-ue*J,ft=Math.sqrt(Math.max(0,.343**2-B**2/4))/Math.hypot(ye,Oe,lt),tt={x:A*.2+C/2+ye*ft,y:t+D/2+Oe*ft,z:i+O/2+lt*ft};return{hand:S,elbow:tt}}return{y:f,z:u,lower:c,point:b,arm:E,box:M}}function xy(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/br-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,f=Math.sin(n.angle),u=Math.cos(n.angle),d=De(n.x+c*u+h*f,n.z-c*f+h*u)-De(n.x,n.z)-.05,m=l+a*(d+.02-l);return{x:c,y:m,z:h,opened:a}}function Gu(n,e=!1){const t=[],i=[],r=n[0].points.length;for(const a of n)for(const[l,c]of a.points)t.push(l,a.y,c);for(let a=0;a<n.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,h=a*r+(l+1)%r;i.push(c,c+r,h,h,c+r,h+r)}for(const a of[!1,!0]){const l=n[a?n.length-1:0],c=a?(n.length-1)*r:0,h=t.length/3;t.push(l.points.reduce((f,u)=>f+u[0],0)/r,l.y,l.points.reduce((f,u)=>f+u[1],0)/r);for(let f=0;f<r;f++){const u=c+f,d=c+(f+1)%r;i.push(...a?[h,d,u]:[h,u,d])}}const s=new nn;s.setAttribute("position",new wt(t,3)),s.setIndex(i);const o=e?s:s.toNonIndexed();return e||s.dispose(),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function My(){return Gu([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function yy(){return Gu([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function Sy(){const n=(e,t,i,r)=>({y:e,points:Array.from({length:16},(s,o)=>{const a=-Math.PI/2+o*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[t*c,l*(l>0?i:r)-.08]})});return Gu([n(1.63,.87,.86,.95),n(1.89,1.12,1.09,1.19),n(2.28,1.01,.96,1.14),n(2.47,.77,.64,.94)],!0)}const zl=my(qt),ls=[new pi,new Wa(.5,9,7),new xo(.46,.52,1,9),new Xa(.54,.023,5,26),My(),yy(),Sy()],by=[ls[0],new Wa(.5,6,4),new xo(.46,.52,1,5),new Xa(.54,.023,3,16),ls[4],ls[5],ls[6]],gp=new Va,Ol=new Di,Ey=new Nu,vp=new Od;let pn=!1;function kl(n,e,t){return Ol.center.set(n,De(n,e)+1,e),Ol.radius=t,gp.intersectsSphere(Ol)}const Da=ls.map((n,e)=>{let t=new mi(n,e===3?new mn:vp,2048);return t.castShadow=!1,t.frustumCulled=!1,qt.add(t),t}),Dt=new Gt,Bs=new Gt,_p=new xt,zh=new Ke;function N(n,e,t,i,r,s,o,a,l=0,c=0){Bs.position.set(t,i,r),Bs.scale.set(s,o,a),Bs.rotation.set(l,0,c),Bs.updateMatrix();let h=Da[n];if(h.count===h.instanceMatrix.count){const f=new mi(h.geometry,h.material,h.count*2);f.frustumCulled=!1,f.instanceMatrix.array.set(h.instanceMatrix.array),f.setColorAt(0,zh),f.instanceColor.array.set(h.instanceColor.array),f.count=h.count,qt.remove(h),h.dispose(),qt.add(f),h=Da[n]=f}h.setMatrixAt(h.count,_p.multiplyMatrices(Dt.matrix,Bs.matrix)),h.setColorAt(h.count++,zh.setHex(e))}function ts(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,h=a-r;N(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function Ty(n,e){gp.setFromProjectionMatrix(_p.multiplyMatrices(Ht.projectionMatrix,Ht.matrixWorldInverse)),pn=Qt>54||Qt>30&&Kd<=1;const t=pn&&_t.domElement.height/(Qt*.748)<16;Da.forEach((i,r)=>{i.count=0,i.geometry=(pn?by:ls)[r],r!==3&&(i.material=pn?Ey:vp)}),zl.begin();for(const i of n)i.vehicle&&kl(i.men[0].x,i.men[0].z,5)&&(zl.add(i),wy(i,e.includes(i.id)));zl.finish();for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=cs||!kl(r.x,r.z,1.65))){Dt.position.set(r.x,De(r.x,r.z)+.25,r.z),Dt.rotation.set(0,r.angle,0),Dt.updateMatrix(),N(0,3684658,.083,0,.43,.081,.104,.87),N(0,2698797,.083,0,.45,.15,.17,.48),N(0,6579007,-.05,-.09,.54,.18,.21,.26),N(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])ts(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of j(i)){if(i.vehicle||!kl(r.x,r.z,1.65))continue;Dt.rotation.set(0,0,0,"XYZ"),Dt.position.set(r.x,(r.port?.floor??De(r.x,r.z))+.05,r.z),Dt.rotation.x=r.hit>0?-.13:0,Dt.rotation.y=r.angle,Dt.updateMatrix();const s=Xe(i)===1,o=Xe(i)===2;let a=o?7566922:s?5527894:8418375,l=o?4673330:s?3949380:4868657,c=3024159;const h=Math.min(1,r.pose),f=Math.max(0,r.pose-1),u=Math.sin(r.phase)*Math.min(1,r.walk/2.6),d=i.retrieval&&r===i.men[i.gunner]&&i.setup<cs,m=!d&&i.mg&&i.strength>=2&&r===i.men[i.gunner],v=m&&!r.port&&f>.85&&i.setup>0,g=Math.sin(Math.PI*r.reload/2.6),p=.91-.37*h-.34*f+.045*Math.abs(u),_=-.14*h-.08*f,x=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-cs)/.4):0,M=.14+f*1.14+.17*Math.abs(u)+x*(1-f)*1.14,b=p+.5*Math.cos(M),E=_+.5*Math.sin(M),A=m||d&&i.retrieval?.lifting&&i.setup>.4?_y(r,i.setup,b,E,i.beltTime,!!i.retrieval&&i.setup<au):void 0,w=A?.lower??(.5-.29*f)*g,y=A?0:.092*r.kick,S=A?.y??b,C=A?.z??E-y;e.includes(i.id)&&N(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const B of[-1,1]){const X=B*u,$=B===1,J=(.485-($?.035:.36)*h)*(1-f)+.124*f,W=(.065+.19*X+($?.24:-.08)*h)*(1-f)-.62*f,re=(.28*X+($?.29:-.47)*h)*(1-f)-1.04*f,ue=.095+.12*Math.max(0,Math.cos(r.phase)*B)*Math.min(1,r.walk/2.6),ye=B*(.115+.09*f);ts(l,.2,B*.1,p,_,ye,J,W),ts(l,.166,ye,J,W,ye,ue,re),N(0,c,ye,ue,re+.04,.17,.165,.3,f*.38);const Oe=A?.arm(B),lt=$?.28:.61,ft=Oe?.hand.x??.077,tt=Oe?.hand.z??E+lt*Math.cos(w)-y,Q=Oe?.hand.y??b-lt*Math.sin(w)-.055,ne=Oe?.elbow.x??B*.3,xe=Oe?.elbow.y??b-.245-w*.16+.065*f,Fe=Oe?.elbow.z??E+($?.04:.31);ts(a,.174,B*.2,b,E,ne,xe,Fe),ts(a,.142,ne,xe,Fe,ft,Q,tt),!t&&(N(1,11765347,ft,Q,tt,.13,.14,.15),N(0,5919029,.17*B,p+.105,_+.165,.146,.18,.09,M))}N(2,a,0,(p+b)/2,(_+E)/2,.505,.62,.37,M),t||N(2,c,0,p+.058,_,.51,.09,.39,M),N(0,l,0,b-.15*Math.cos(M)+.214*Math.sin(M),E-.15*Math.sin(M)-.214*Math.cos(M),.385,.41,.225,M);const D=b+.197-.068*f,O=E+.062+.139*f;if(N(1,11897960,-.025,D,O,.275,.37,.29),N(1,l,-.025,D+.13,O-.025,.406,.279,.413),t||N(2,l,-.025,D+.083,O,.42,.05,.445),!(d&&i.retrieval?.lifting)){if(N(0,m?3684658:5256479,.083,S-.43*Math.sin(w),C+.43*Math.cos(w),.081,.104,.87,w),A){if(!t){const $=A.point(.26,-.09);N(0,3156e3,.083,$.y,$.z,.072,.16,.065,w-.16);const{y:J,z:W}=A.point(.8,-.025);N(0,2435362,.083,J,W,.128,.095,.087,w);for(const re of[-1,1]){const ue=xy(r,re,v?i.setup:0,J,W,w);ts(2501414,.035,.083+re*.032,J,W,ue.x,ue.y,ue.z),ue.opened>.5&&N(0,1514777,ue.x,ue.y,ue.z,.076,.034,.1)}N(0,1777180,.083,A.point(.99,.09).y,A.point(.99,.09).z,.034,.097,.041,w)}N(0,2698797,.083,A.point(.45).y,A.point(.45).z,.15,.17,.48,w);const B=A.box,X=A.point(B.distance,B.up);if(N(0,B.fresh?6579007:4736817,B.x,X.y,X.z,.18,.21,.26,w),!t){const $=A.point(.66,.09),J=w+B.lid*1.12;N(0,4475202,.083,$.y+.135*Math.sin(J),$.z-.135*Math.cos(J),.155,.034,.27,J);const W=A.point(B.distance,B.up+.103);if(N(0,3685416,B.x,W.y,W.z,.19,.026,.27,w),B.fresh)for(let re=0;re<Math.min(4,i.belt);re++){const ue=A.point(B.distance,B.up+.13+.013*re);N(0,11766595,B.x-.055+.038*re,ue.y,ue.z,.029,.03,.13,w)}}N(2,3684918,.083,A.point(.87,.022).y,A.point(.87,.022).z,.09,.54,.09,Math.PI/2+w)}N(2,2631202,.083,S+.022-.94*Math.sin(w),C+.94*Math.cos(w),.047,.48,.047,Math.PI/2+w)}}for(let i of Da)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}function wy(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=Xe(n)===1,o=Xe(n)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,h=py(t.x,t.z,t.angle,i.kind);Dt.scale.setScalar(1),Dt.position.set(t.x,h.y+(i.kind==="light"?.03:.008),t.z),Dt.rotation.set(h.pitch,t.angle,h.roll,"YXZ"),Dt.updateMatrix();function f(){Dt.rotateY(i.turret-t.angle),r&&(Dt.rotateX(.18),Dt.rotateZ(.16)),Dt.updateMatrix()}function u(p,_,x){const M=t.phase-p*t.angle;for(let b=0;b<x;b++){const E=_+b*.22+(-M%.22+.22)%.22;N(0,l,p,.1+h.offset(p,E),E,.48,.15,.13)}}if(e&&!r&&N(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const p=s?.33:0;N(0,l,0,.62,0,1.73,.54,4.76),N(0,a,0,.92,-.6,2.1,.38,3.8),N(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),N(0,l,0,1.02,2.53,1.55,.61,.09);for(let _=-4;_<=4;_++)N(0,a,_*.16,1.04,2.59,.07,.53,.06);N(0,a,0,1.51,.94,2,.75,.19,-.36),N(0,a,0,1.39,-2.46,2.02,.92,.16,.12),N(0,l,0,1.13,-.98,1.89,.1,2.75);for(const _ of[-1,1]){const x=_*1.04;N(0,a,x,1.42,-.75,.14,.95,3.55,0,_*p),N(0,l,_*.47,1.65,.99,.59,.13,.09,-.36),N(0,a,x,1.04,1.68,.56,.11,1.32),N(1,13547653,_*.79,1.31,2.31,.24,.21,.23),N(0,5654328,_*.68,1.24,-1.07,.42,.18,2.48),N(0,a,x*1.08,.96,-.84,.5,.1,3.07);for(const M of[.075,.78])N(0,c,x,M,-.85,.44,.14,2.78);pn||u(x,-2.18,13);for(const M of[-2,-1.41,-.82,-.23,.36,1.76]){const b=M>1?.97:.66,E=(M>1?.48:.42)+h.offset(_,M);N(2,c,x,E,M,b,.41,b,0,Math.PI/2),N(2,a,x+_*.22,E,M,b*.71,.05,b*.71,0,Math.PI/2),N(2,l,x+_*.26,E,M,.19,.07,.19,0,Math.PI/2),pn||N(0,l,x+_*.25,E+.16*Math.cos((t.phase-x*t.angle)*2/b),M+.16*Math.sin((t.phase-x*t.angle)*2/b),.04,.07,.07)}}if(!pn){for(const _ of[-1,1]){N(0,l,1.14*_,1.55,.65,.045,.36,.15),N(0,a,1.06*_,1.89,-.75,.11,.08,3.55),N(0,l,_*.93,.93,-2.47,.15,.22,.12),N(0,8535085,_*.93,.99,-2.54,.12,.08,.05);for(let x=0;x<3;x++){const M=-1.98+x*.47;N(0,6709833,_*1.14,1.34,M,.21,.53,.42),N(0,l,_*1.26,1.33,M,.025,.54,.055),N(0,l,_*1.26,1.33,M,.025,.048,.42)}for(let x=0;x<8;x++)N(1,9932145,1.14*_,1.73,.79-x*.42,.044,.044,.044);N(0,l,_*.86,1.04,2.52,.11,.07,.29),N(2,l,_*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}N(2,l,-.94,2.69,-2.01,.028,1.93,.028),N(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const _ of[-1,1])N(0,l,_*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let _=0;_<(i.riders??0);_++){const x=_%2?.63:-.63,M=-.31-.7*Math.floor(_/2);if(N(0,s?5527894:8418375,x,1.59,M,.43,.57,.45),N(1,11766377,x,1.9,M,.28,.31,.28),!pn){const b=Math.sign(x),E=s?5527894:8418375;for(const A of[-1,1])N(2,E,x-b*.14,1.61,M+A*.22,.15,.43,.15,0,-b*.49),N(2,4537904,x-b*.28,1.46,M+A*.11,.17,.42,.17,0,Math.PI/2);N(0,5849902,x-b*.22,1.82,M+.16,.065,.83,.09,-.22),N(2,l,x-b*.22,2.31,M+.05,.041,.32,.041,-.22),N(2,s?4014654:5461559,x,1.96,M,.43,.04,.43)}N(1,s?4014654:5461559,x,2.01,M,.42,.27,.42)}N(0,l,0,1.92,0,.09,.83,.09),f(),N(0,l,0,2.28,.08,.21,.19,.68),N(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&N(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const p=i.kind==="scout",_=p?1.39:1.55;N(0,l,0,.68,0,1.52,.62,3.8),N(0,a,0,_-.34,-.16,p?1.88:2.08,.67,3.58),N(0,a,0,_-.5,1.78,p?1.88:2.08,.86,.27,-.7),N(0,a,0,_-.37,-1.92,1.77,.62,.22,.38);for(const M of[-1,1]){const b=M*(p?1:1.06);if(N(0,a,b,1.01,0,.49,.11,4.14),!p){for(const A of[.04,.87])N(0,c,b,A,0,.46,.14,3.73);pn||u(b,-1.85,17)}const E=p?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const A of E){const w=p?.94:s||o?.82:.68,y=(p?.47:w*.5+.075)+h.offset(M,A);if(N(2,c,b,y,A,w,.41,w,0,Math.PI/2),N(2,a,b+M*.217,y,A,w*.68,.055,w*.68,0,Math.PI/2),N(2,l,b+M*.257,y,A,.22,.08,.22,0,Math.PI/2),!pn)for(let S=0;S<4;S++){const C=2*(t.phase-b*t.angle)/w+S*Math.PI/2;N(0,l,b+M*.25,y+.21*Math.cos(C),A+.21*Math.sin(C),.04,.054,.054)}}N(1,14863509,M*.74,_-.14,1.64,.18,.18,.15),N(0,l,M*.47,_+.02,1.11,.44,.07,.29),N(0,a,M*.93,_-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)N(0,l,0,_+.015,-1.05-M*.13,1.15,.048,.077);f(),N(2,l,0,_+.06,0,1.58,.14,1.58),N(o?0:p||!s?2:0,a,o&&!p?.16:0,_+.43,0,o&&p?1.04:1.47,o&&p?.48:.66,o&&p?1.08:1.53),p?(N(2,c,0,_+.77,0,1.15,.045,1.18),N(1,a,.29,_+.84,-.15,.38,.32,.38),N(0,l,0,_+.94,.37,.11,.14,.95)):(N(2,l,.26,_+.79,-.26,.62,.11,.62),N(2,a,.26,_+.89,-.26,.58,.11,.58),N(0,a,0,_+.43,-.69,1.18,.54,.42)),N(2,l,-.56,_+1.24,-.39,.027,1.65,.027),N(0,l,0,_+.43,.75,.66,.42,.26);const x=o?p?.65:1.7:s?1.29:1.67;N(2,a,0,_+.43,.78+x/2-i.recoil,.13,x,.13,Math.PI/2),N(2,l,0,_+.43,.78+x-i.recoil,.15,.22,.15,Math.PI/2);return}const d=i.kind==="heavy",m=d&&!o,v=i.kind==="destroyer";d&&(Dt.scale.set(1.16,1.08,1.14),Dt.updateMatrix()),N(0,l,0,.78,0,2,.85,4.8),o?N(4,a,0,0,0,1,1,1):(N(0,a,0,1.23,-.12,2.56,.68,4.47),N(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let p of[-1,1]){let _=p*1.19;const x=gy(t.phase,t.angle,p,Dt.scale.x,Dt.scale.z),M=!pn&&Qt<31;if(N(0,c,_,.94,0,.54,.15,4.5),!M)N(0,c,_,.08,0,.54,.15,4.5);else for(let E=0;E<6;E++){const A=-2.16+.72*E,w=h.offset(p,A),y=h.offset(p,A+.72);N(0,c,_,.08+(w+y)/2,A+.36,.54,.12,Math.hypot(.72,y-w)+.008,-Math.atan2(y-w,.72))}let b=o?d?6:5:s?8:6;for(let E=0;E<b;E++){const A=-1.69+3.38*E/(b-1),w=o||m?.79:s?.48:.64;m&&(_=p*(E%2?1.25:1.13));const y=x*2/w,S=w*.5+.112+h.offset(p,A);if(N(2,c,_,S,A,w,.5,w,0,Math.PI/2),M)for(const C of[-1,1])N(0,l,_+p*.292,S+C*w*.26*Math.cos(y),A+C*w*.26*Math.sin(y),.04,.066,.066,y);N(2,a,_+p*.26,S,A,w*.76,.05,w*.76,0,Math.PI/2),N(2,l,_+p*.29,S,A,.19,.06,.19,0,Math.PI/2)}_=p*1.19;for(let E of[-1,1]){const A=.54+.5*h.offset(p,E*2.16);N(2,c,_,A,2.16*E,.97,.53,.97,0,Math.PI/2),N(2,a,_+.26*p,A,2.16*E,.74,.07,.74,0,Math.PI/2)}if(_=p*1.19,M)for(let E=0;E<mp;E++){const A=vy(E*Fh+x);h.flex(p,A);const w=i.tracks&&p===1&&E%10===0;N(0,w?6766375:E%3===0?4933952:l,_,A.y,A.z,.606,.108,Fh*.86,A.angle)}if(N(0,a,_,1.08,0,.66,.12,5.04),N(1,13942937,p*.93,1.43,2.18,.21,.21,.16),N(0,l,p*.97,1.64,-1.85,.42,.3,.59),m){N(2,l,.64*p,1.26,-2.46,.36,.95,.36),N(2,a,.64*p,1.76,-2.46,.41,.07,.41),N(0,a,p*1.49,1.06,0,.18,.32,4.52);for(let E=0;E<6;E++)N(0,l,p*1.59,1.06,-1.86+.74*E,.04,.25,.042)}else if(s)for(let E=0;E<4;E++)N(0,a,p*1.54,1,-1.58+E*1.03,.08,.95,1)}for(let p=0;p<8;p++)N(0,l,0,1.58,-1.19-p*.14,1.44,.045,.076);if(!pn&&Qt<31){const p=r?l:s?11903094:7502162;for(const _ of[-1,1]){o||(N(2,l,_*.59,1.58,1.54,.64,.06,.65),N(2,a,_*.59,1.64,1.54,.59,.08,.61),N(0,p,_*.59,1.72,1.66,.25,.12,.15),N(0,c,_*.59,1.73,1.742,.18,.052,.025)),N(0,l,_*.93,1.55,2.18,.34,.043,.24),N(0,l,_*1.36,1.16,-.54,.25,.08,1.5);for(const x of[-1.12,-.07])N(0,p,_*1.36,1.23,x,.29,.066,.087);if(m){N(2,l,_*.45,1.63,-1.7,.78,.1,.78),N(2,a,_*.45,1.69,-1.7,.32,.08,.32);for(let x=0;x<5;x++)N(0,p,_*.45,1.69,-1.94+x*.12,.58,.04,.039)}}if(!s){N(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const _ of[-1,1])N(2,4209198,.45*_,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&N(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){v||(N(0,l,-.48,1.37,1.84,.68,.065,.61,.59),N(0,a,-.48,1.41,1.81,.59,.055,.53,.59),N(0,l,-.48,1.6,1.61,.32,.1,.07,.59),N(1,l,.68,1.36,1.84,.23,.22,.24));for(const _ of[-1,1]){N(2,a,_*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const x of[-1.97,-.67])N(2,l,_*1.23,1.51,x,.43,.055,.43,Math.PI/2);if(!pn)for(const x of[-1.73,-.91])N(2,l,_*1.23,1.51,x,.45,.045,.45,Math.PI/2)}if(v)N(0,a,0,1.93,.22,2.08,.82,2.7),N(0,a,0,2.01,1.52,2.02,.77,.22,-.34),N(0,l,-.55,2.37,-.32,.62,.08,.6),N(2,a,.53,2.4,-.3,.52,.08,.52),f(),N(1,l,0,2.03,1.45,.86,.76,.43);else{if(f(),N(d?6:5,a,0,0,0,1,1,1),d)N(2,l,-.43,2.48,-.45,.58,.19,.58),N(2,a,-.43,2.61,-.45,.62,.075,.62),N(2,a,.43,2.47,-.12,.54,.06,.54),N(1,a,0,2.03,.98,1.05,.7,.69);else{for(const _ of[-1,1])N(2,l,_*.36,2.305,-.16,.51,.04,.55),N(2,a,_*.36,2.34,-.16,.46,.04,.49);N(0,a,0,2.02,.91,.88,.48,.33)}if(!pn){N(0,l,-.37,d?2.67:2.39,.17,.2,.12,.11),N(2,l,.47,d?2.48:2.3,-.56,.035,.47,.035);for(const _ of[-1,1]){N(0,l,_*(d?1.01:.85),2.02,-.19,.04,.055,.63);for(const x of[-.46,.08])N(0,a,_*(d?1.01:.85),1.96,x,.06,.15,.055)}}}const p=d?3.8:v?3.55:2.85;if(N(2,a,0,2.03,1.14+p/2-i.recoil,d?.24:.18,p,d?.24:.18,Math.PI/2),d){const _=1.14+p-i.recoil;N(0,l,0,2.03,_+.1,.39,.31,.5);for(const x of[-1,1])for(const M of[-.04,.2])N(0,1316370,x*.198,2.03,_+M,.012,.17,.13)}else N(2,l,0,2.03,1.14+p-i.recoil,.23,.2,.23,Math.PI/2);N(2,1382163,0,2.03,1.14+p+(d?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),Dt.scale.setScalar(1);return}if(f(),N(2,l,0,1.66,0,1.92,.23,1.92),v){N(2,c,0,1.79,0,1.84,.08,1.88),N(0,a,0,2.1,.88,1.9,.84,.22,-.26),N(0,l,0,2,1.08,.88,.71,.45,-.14);for(const p of[-1,1])N(0,a,p*.94,2.08,-.07,.16,.83,1.93,0,p*.27),N(0,a,p*.54,2.15,-1.08,.92,.69,.48),N(0,l,p*.55,2.5,-1.09,.8,.05,.39),r||(N(1,4474930,p*.48,2.11,-.18,.53,.6,.45),N(1,11305823,p*.48,2.43,-.15,.29,.33,.3),N(1,4343857,p*.48,2.57,-.15,.41,.28,.43));N(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),N(2,l,-.65,2.77,-1,.06,.61,.06),N(0,l,-.65,3.05,-.7,.12,.14,1.28),N(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(m){N(2,a,0,2.07,0,2.12,.95,2.19),N(0,a,0,2.05,-1.1,1.88,.72,.57),N(0,l,0,2.44,-1.1,1.9,.045,.55),N(2,l,.48,2.6,-.42,.77,.24,.77),N(2,a,.48,2.76,-.42,.81,.11,.81),N(2,a,-.42,2.58,.04,.59,.08,.59),N(0,a,0,2.04,.93,1.66,.81,.45);for(let p of[-1,1])for(let _=-1;_<=1;_++)N(0,l,p*1.04,2.13,_*.24,.14,.55,.18);N(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),N(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else N(s?0:2,a,0,2,-.02,1.92,.85,2.19),N(0,a,0,2.02,-1.04,1.5,.69,.55),N(2,l,.48,2.44,-.31,.76,.2,.76),N(2,a,.48,2.58,-.31,.8,.12,.8),N(2,l,-.45,2.44,-.15,.57,.08,.57),N(2,l,-.79,3.01,-.73,.026,1.8,.026),N(0,l,0,2.01,1.02,.97,.6,.32);if(!pn&&Qt<31){if(v)for(const p of[-1,1]){N(0,l,p*.79,2.29,-.47,.15,.19,.66);for(let _=0;_<4;_++)N(2,11571797,p*.79,2.4,-.68+_*.137,.085,.12,.085)}else{const p=m?2.82:2.64,_=m?-.42:-.31;N(0,l,.48,p,_,.24,.078,.073);for(let x=0;x<8;x++){const M=x*Math.PI/4;N(2,a,.48+.338*Math.cos(M),p-.146,_+.338*Math.sin(M),.092,.147,.092)}}N(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let g=m?3.72:v?3.68:s?3.24:2.76;N(2,a,0,2,1+g/2-i.recoil,.18,g,.18,Math.PI/2),N(2,l,0,2,1+g-i.recoil,.23,.24,.23,Math.PI/2),N(2,1447446,0,2,1.13+g-i.recoil,.14,.03,.14,Math.PI/2),Dt.scale.setScalar(1)}function Ay(n,e,t,i){let r=new Map,s=!1,o=!1,a;const l=_t.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&t(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let h=r.get(c.pointerId);if(!h)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const f=[...r.values()].find(u=>u!==h);if(f){let u=f.clientX,d=f.clientY,m=g=>Math.atan2(g.clientY-d,g.clientX-u),v=g=>Math.max(10,Math.hypot(g.clientY-d,g.clientX-u));ln(m(c)-m(h),v(h)/v(c))}else{if(!s&&Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY)<7)return;s=!0,Nt.add(En(h.clientX,h.clientY).sub(En(c.clientX,c.clientY))),ln()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&n(c.clientX,c.clientY),o=!1,t(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,t(),r.delete(c.pointerId),s=!0},l.onwheel=c=>ln(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>Zd(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&ln(c.key=="q"?-.15:.15)}}let at=-1,Yt=!1,fo=!0,ja=!1,Ve=Xh(),ho=0;dp(Ve);const xp=Fm();let L=new fu(Ve,0,1,Math.random,!0),de=[0],Ji=Yl(),ds=Ma(),We=!0,An=!1,ri=xp.muted,Xs=xp.quality,Gi=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause">II</button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const te=n=>document.getElementById(n),Zc=te("menu");JM();KM(Ly);const qs=n=>n.vehicle?it(Xe(n),n.vehicle.kind).name:n.mg?"ПЛ"+(n.id-4):n.id<4?["А","Б"][n.id%2]:"П"+(n.id-4);function Jc(){const n=$c;yM(nt(Ve)),dp(Ve),$c!==n&&yo()}let Ua=15;function Wu(){Gi&&L.winner<0&&np(L,de,"auto",Ji,ds).catch(()=>{$t="Автосохранение недоступно",Pt=L.time+3})}function bo(){BM(),an=void 0,Na=void 0,mt=!1,at=-1,Yt=!1,fo=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])te(s).textContent=o;We=!0,Zc.hidden=!1,Zc.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${L.armies[L.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1>${L.winner<0?"Переправа":L.winner===2?"Ничья":L.winner==L.player?"Победа":"Поражение"}</h1><p id="brief">${L.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(L.time)+" с боя · Выжило "+L.squads.filter(s=>s.team===L.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(L.supply?" бойцов · Захватов "+L.supply.teams[L.player].captured:" из 10")}</p>${Vm(L)}
<div id="setup"><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option></select><select id="side" aria-label="Сторона"><option>США</option><option>Германия</option><option>СССР</option></select><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></div>
<div><button id="mute">${ri?"Без звука":"Звук вкл."}</button><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div>${Gi&&L.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${Gi?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${Gi&&L.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,te("help").onclick=zm,ip(L,de,Ji,ds,(s,o)=>{L=s,Ve=L.blocks,ho=L.revision,Jc(),Gc(),te("cards").replaceChildren(),Ut=void 0,Tn.set(o.fog),Nr=-1,Zs=0,de=o.selected,Ji=Yl(o.groups),ds=Ma(o.reports),Gi=!0,An=Vt=mt=!1,Pt=0,te("group").className="",Nt.set(o.x,0,o.z),ln(o.yaw-Ii,o.zoom/Qt),ep(),Ua=L.time+15,Bl()});for(let[s,o]of[["side",L.armies[L.player]],["mode",Um(L)],["level",L.level],["quality",Xs]])te(s).selectedIndex=o;const n=te("mapSelect");n.value=L.worldId;const e=te("mode"),t=te("lesson");t.value=Nm(L);const i=te("brief").textContent;function r(){const s=e.selectedIndex===4;if(n.disabled=s,s&&(n.value="crossing"),Ry(),t.hidden=!s,te("level").hidden=s,L.winner>=0)return;te("theatre").textContent="РУБЕЖ 1944 · "+(te("side").selectedIndex===2?"ЕВРОПА":"НОРМАНДИЯ");const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};te("brief").textContent=s?o[t.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+it(te("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=Dm(te("side").selectedIndex,e.selectedIndex,Bt[n.value].allies);a&&(te("brief").textContent+=" "+(Gi?"Новый бой · ":"")+a),n.value!=="crossing"&&(n.value==="valley"&&(te("brief").textContent=te("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода.")),te("brief").textContent+=Bt[n.value].description?" "+Bt[n.value].description:n.value==="valley"?" Большая карта 144 × 144 м: два моста, центральный брод и шесть деревень.":" Большая карта 192 × 192 м: три направления наступления, дорожные узлы и восемь деревень.",te("theatre").textContent="РУБЕЖ 1944 · "+Bt[n.value].name.toUpperCase(),Bt[n.value].links&&[2,5].includes(e.selectedIndex)&&(te("brief").textContent+=" Захватывайте арсеналы и топливо, соединяйте точки со штабом. Три передовые позиции снимают очки противника; перерезанная цепь прекращает доход."),Bt[n.value].river||(te("brief").textContent=te("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел")))}te("side").onchange=te("level").onchange=r,e.onchange=t.onchange=n.onchange=r,r(),te("mute").onclick=()=>{ri=!ri,ri||Bu(),df({quality:Xs,muted:ri}),te("mute").textContent=ri?"Без звука":"Звук вкл."},te("quality").onchange=()=>{Xs=te("quality").selectedIndex,df({quality:Xs,muted:ri}),Ka()},te("new").onclick=()=>{Gc(),Ve=nu(e.selectedIndex===4?"crossing":n.value),Pt=0,Jc(),ho=0,L=pd(Ve,te("side").selectedIndex,te("level").selectedIndex,e.selectedIndex,t.value),Ua=15,te("cards").replaceChildren(),Ut=void 0,Tn.fill(0),Nr=-1,Zs=0,de=[L.player*2],Ji=Yl(),ds=Ma(),Gi=!0,An=!1,Pt=0,Vt=mt=!1,te("group").className="",Mp(L.player),Bl()},te("resume")&&(te("resume").onclick=Bl)}let Fn=innerWidth,zn=innerHeight;function Ka(){Fn=innerWidth,zn=innerHeight;const n=Xs;Zd(Gm(n,innerWidth,innerHeight,devicePixelRatio),n),fo=!0}function Mp(n){Nt.set(0,0,(n?-1:1)*(nt(Ve).hub-4)),ln(.27+Math.PI*n-Ii,46/Qt),ep()}function Ry(){Gi||(Ve=nu(te("mode").selectedIndex===4?"crossing":te("mapSelect").value),L=pd(Ve,te("side").selectedIndex,te("level").selectedIndex,te("mode").selectedIndex,te("lesson").value),ho=L.revision,Jc(),de=[L.player*2],ds=Ma(),Tn.fill(0),Nr=-1,ua=0,te("cards").replaceChildren(),Mp(L.player),fo=!0)}function Bl(){ja||(fa=0,ha=performance.now(),Fa=performance.now(),ri||kM(),Zc.hidden=!0,We=!1)}function yp(n){at=-1,Yt=!1,L.armorCourse?.step===0&&n.id===L.armorCourse.unit&&(L.armorCourse.step=1),L.supplyCourse?.step===3&&n.id===L.supplyCourse.unit&&(L.supplyCourse.step=4),L.recoveryCourse?.step===0&&n.id===L.recoveryCourse.infantry&&(L.recoveryCourse.step=1),L.recoveryCourse?.step===4&&n.id===L.recoveryCourse.armor&&(L.recoveryCourse.step=5),L.transportCourse?.step===0&&n.id===L.transportCourse.infantry&&(L.transportCourse.step=1),L.tutorial===0&&!L.armorCourse&&!L.supplyCourse&&!L.transportCourse&&!L.recoveryCourse&&(L.tutorial=1,L.trainee=n.id),Vt=mt=!1,An?de.includes(n.id)&&de.length>1?de=de.filter(e=>e!=n.id):de.includes(n.id)||de.push(n.id):de=[n.id]}const Cy=new z;function en(n,e=0){let t=Cy.set(n.x,De(n.x,n.z)+e,n.z).project(Ht);return V((t.x+1)*Fn/2,(1-t.y)*zn/2)}let qn=[],Ut,Nr=-1,ua=0,Oh;function Py(){const n=L.side(L.player);L.time>=Nr&&(_M(n,Ve),$i.needsUpdate=!0,Nr=L.time+.3);const e=L.contacts(L.player),t=Bm(ds,e,n,Ve,L.time);qn=[...n,...e],de=[...new Set(de.map(u=>L.squads[u].carrier??u))].filter(u=>j(L.squads[u]).length),!de.length&&n.length&&(de=[n[0].id],Vt=mt=!1);for(const[u,d]of kh.entries()){const m=_d(L,Ji[u]);if(d.hidden=!An&&!m.length,d.hidden)continue;const v=(An?m.length?"↻ ":"+ ":"")+(u+1);d.textContent!==v&&(d.textContent=v),d.title=(An?"Назначить группу ":"Выбрать группу ")+(u+1),d.classList.toggle("active",m.length===de.length&&m.every(g=>de.includes(g)))}(L.time>=ua||Oh!==Ve||L.time<ua-.1)&&(QM(Ve,qn,L.player,L.supply,L.annihilation,L.shells,t),ua=L.time+.1,Oh=Ve);const i=L.armies.map(u=>u===1?"ГЕР":da[u]);L.annihilation?Nn(te("score"),"<span>"+i[L.player]+"　"+n.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-L.player]+"　видно "+e.length+"</span>"):L.supply||Nn(te("score"),`<span>${i[L.player]}　${Math.ceil(L.score[L.player])}</span><small>${nt(Ve).river?"МОСТ":"УЗЕЛ"}　${L.zone==0?"◇":i[L.zone>0?0:1]+" "+Math.round(Math.abs(L.zone)*100)+"%"}</small><span>${Math.ceil(L.score[1-L.player])}　${i[1-L.player]}</span>`);const r=qn.filter(u=>u.team!==L.player).flatMap(j);for(let u of n){let d="s"+u.id;if(!te(d)){let x=document.createElement("button");x.id=d,te("cards").append(x),x.onclick=()=>{if(!We){if(de.includes(u.id)&&!An){let M=ce(u);Nt.set(M.x,0,M.z),ln()}yp(u)}}}let m=te(d),v=u.vehicle?[]:j(u).map(x=>ld(x,u.team,r,Ve)),g=v.filter(Boolean).length,p=v.filter(x=>x>=.5).length;m.classList.toggle("active",de.includes(u.id));const _=String(de.includes(u.id));if(m.getAttribute("aria-pressed")!==_&&m.setAttribute("aria-pressed",_),u.vehicle){const x=u.vehicle;Nn(m,qs(u)+(x.passenger!=null?" + "+qs(L.squads[x.passenger]):"")+" · "+(x.repair?"Ремонт":x.traffic?"Уступает":x.tracks?"Ходовая":x.engine?"Мотор":x.gun?"Башня":Math.ceil(u.men[0].hp)+"%")+'<i style="background:linear-gradient(90deg,#91caa2 '+u.men[0].hp+'%,#454b47 0)"></i>');continue}Nn(m,qs(u)+"　"+j(u).length+"/"+u.men.length+"　"+(u.house!=null?u.inside?"В доме":"К дому":u.boarding!=null?"Посадка":u.stress>.5?"Подавлен":u.mg?j(u).length<2?"Один":u.retrieval&&u.setup<au?"Подбор":u.beltTime>0?"Лента "+Math.ceil(u.beltTime):su(u)?"Готов":u.setup>0?"Установка":"Перенос":u.bounding?"Рывок":u.morale<.38?"Дух низок":g?p?"Тяж. "+p+(g>p?" + "+(g-p):""):"Лёгк. "+g:j(u).some(x=>x.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+j(u).reduce((x,M)=>x+M.hp,0)/u.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(u.morale*100)+"%　Опыт "+u.xp+(pa(u)?" · "+["","I","II"][pa(u)]:"")+"</small>")}for(let u of[...te("cards").children])n.some(d=>"s"+d.id==u.id)||u.remove();Om(te("cards"),de);const s=de.length===1?L.squads[de[0]]:void 0,o=te("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg||j(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==at)&&(at=-1),o.hidden||(o.textContent=at>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",at>=0||s?.vehicle?.facing!=null),EM(o.hidden?void 0:s,Ve,L.revision,Fn,zn);const a=te("stance"),l=te("house");l.hidden=!s||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!Jh(L,s),!l.hidden&&s&&(l.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),a.hidden=s?.house!=null||!s||!!s.vehicle||s.boarding!=null,!a.hidden&&s&&(a.textContent=["Поза · авто","С колена","Лёжа "+j(s).filter(u=>u.pose>1.8).length+"/"+j(s).length][s.stance],a.classList.toggle("active",s.stance>0));const c=te("bounds");c.hidden=a.hidden||!s||j(s).length<2,!c.hidden&&s&&(c.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",c.classList.toggle("active",s.byRush||s.bounding));const h=s?.vehicle?.kind==="carrier"||s&&!s.vehicle&&n.some(u=>u.vehicle?.kind==="carrier"&&u.vehicle.passenger==null);te("bomb").hidden=s?.house!=null||!s?.vehicle&&!h||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&Oa(Xe(s),s.vehicle.kind);const f=h?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";if(te("bomb").textContent!==f&&(te("bomb").textContent=f),te("bomb").classList.toggle("ride",!!h&&!s?.vehicle),te("bomb").classList.toggle("active",mt||!!s?.vehicle?.aim),te("repair").hidden=te("reverse").hidden=!s?.vehicle,te("repair").classList.toggle("active",!!s?.vehicle?.repair),te("reverse").classList.toggle("active",Vt&&!!s?.vehicle),te("hint").hidden=!!L.supply||We||L.time>5||zn<450||!!s?.vehicle,te("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",CM(Fn,zn),L.tutorial>=0&&!We){jo(V(Fn/2,80),Fn*.8,64);const u=te("lessonTarget");u.hidden||jo(V(parseFloat(u.style.left),parseFloat(u.style.top)),155,60)}if(kh.some(u=>!u.hidden)){const u=te("squadsBar").getBoundingClientRect();jo(V(u.x+u.width/2,u.y+u.height/2),u.width,u.height)}if(L.shells.some(u=>u.kind==="barrage"))for(const u of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const d=te(u).getBoundingClientRect();d.width&&d.height&&jo(V(d.x+d.width/2,d.y+d.height/2),d.width,d.height)}for(const u of[0,1]){const d=L.shells.find(m=>m.kind==="barrage"&&m.team===u);if(d){const m=en(d.from,.6);NM(u,V(m.x,m.z-32))}}for(const u of qn)if(u.vehicle){const d=ce(u);PM(en(d,1.2),Math.min(160,zn*3.1/Qt))}Nn(te("tags"),(So.size?[...qn].sort((u,d)=>+!!d.vehicle-+!!u.vehicle):qn).map(u=>{const d=DM(u.id,en(ce(u),u.inside?6.5:u.vehicle?3.3:2.25),!!u.vehicle);return d?`<div class="tag ${u.team!=L.player?"enemy":de.includes(u.id)?"sel":""}" style="left:${d.x}px;top:${d.z+13}px">${qs(u)}　${u.vehicle?Math.ceil(u.men[0].hp)+"%":j(u).length}</div>`:""}).join("")+t.map(u=>{const d=en(u,1.5);if(d.x<16||d.x>Fn-16||d.z<64||d.z>zn-58)return"";const m=Math.min(1,(vd-L.time+u.time)/3);return`<div class="memory ${u.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(d.x)}px;top:${Math.round(d.z)}px;opacity:${m.toFixed(1)}"><b>?</b></div>`}).join("")+(Ut?'<div class="tag" style="left:'+en(Ut).x+"px;top:"+en(Ut).z+'px">⌖</div>':""))}let Na,an;function Xu(n){return de.length===n.length&&n.every((e,t)=>L.squads[de[t]]===e)}function Iy(){const n=te("slotsPreview");if(!an||We||!Xu(an.squads)||Yt||at>=0){an=void 0,Nn(n,"");return}const e=qn.filter(s=>s.team!==L.player).flatMap(j);n.classList.toggle("multiple",an.squads.length>1);const t=cd(an.squads,an.p,Ve,e,L.squads);if(Nn(n,t?.map(({dest:s,quality:o,squad:a})=>{const l=en(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!t)return"Здесь нельзя построиться";const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(t.length-i-r)}let Vt=!1,mt=!1,$t="",Pt=0;te("turn").onclick=()=>{We||(Yt=mt=Vt=!1,at=at<0?de[0]:-1,Pt=0)};function Ly(){at=-1,Yt=!0,mt=Vt=!1}te("bomb").onclick=()=>{at=-1,Yt=!1;const n=L.squads[de[0]];if(!(!n||We)&&!(n.vehicle?.kind==="scout"&&Oa(Xe(n),"scout"))){if(!n.vehicle||n.vehicle.kind==="carrier"){mt=Vt=!1;const e=L.side(L.player).sort((i,r)=>I(ce(i),ce(n))-I(ce(r),ce(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of j(n))i.route=[];$t="Посадка отменена"}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;$t=lu(L,t),$t||(de=[i],$t="Отряд высажен")}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;$t=i?nd(L,t,i)||"К машине · "+qs(i):"Нет свободного отряда"}Pt=L.time+2.5;return}mt=!mt,Vt=!1}};te("repair").onclick=()=>{at=-1,Yt=!1;const n=L.squads[de[0]];if(!(We||!n?.vehicle)){if(mt=!1,L.supply&&!n.vehicle.repair){const e=vn(L,L.player,"repair",n);e&&($t=e,Pt=L.time+2);return}nr(n),n.vehicle.facing=void 0,n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Vt=mt=!1}};te("reverse").onclick=()=>{at=-1,Yt=!1,mt=!1,Vt=!Vt};function Sp(n,e){return qn.find(t=>{let i=Ou.get(t.id);return i&&Math.abs(i.x-n)<(t.vehicle?43:25)&&Math.abs(i.z-e)<17})??qn.find(t=>[en(ce(t),t.vehicle?3.6:2.6),...j(t).map(i=>en(i,1))].some(i=>I(V(n,e),i)<22))}function bp(n,e){if(an){const{squads:o,p:a}=an;!We&&Xu(o)&&cd(o,a,Ve,[],L.squads)&&(ff(o,a,Ve,L.squads),Ut=a,Pt=0);return}if(We)return;if(at>=0){const o=L.squads[at];if(at=-1,o.vehicle){bm(o,En(n,e))?(Qa(L,o.id,"hull",En(n,e)),Ut=void 0,$t="Разворот корпуса"):$t="Укажите точку дальше от машины",Pt=L.time+1.5;return}if(Wl(o,En(n,e))){Rn(o);for(const a of j(o))a.route=[];o.goal=ce(o),o.target=-1,Ut=void 0}else $t=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",Pt=L.time+2;return}if(Yt){const o=En(n,e);at=-1,Yt=!1,$t=vn(L,L.player,"barrage",void 0,V(o.x,o.z))||"Батарея открывает огонь",Pt=L.time+2;return}if(mt&&de.length===1&&L.squads[de[0]].vehicle){const o=L.squads[de[0]];mt=!1,Mm(o,En(n,e),Ve)?(Ut=o.vehicle.aim,Qa(L,o.id,"fire",En(n,e))):($t="Цель вне допустимой дальности",Pt=L.time+2);return}const t=Sp(n,e);if(t?.team===L.player){yp(t);return}let i=En(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>nt(Ve).bound)return;if(!t&&de.length===1){const o=L.squads[de[0]],a=Ve.find(l=>l.kind==="house"&&l.hp>0&&di(i,l));if(a&&!o.vehicle&&o.house==null){$t=ou(L,o,a)||"К боковому входу",Ut=o.goal,Pt=L.time+2;return}}const r=de.map(o=>L.squads[o]);if(!t&&L.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Ut=V(i.x,i.z);const o=km(r,Ut,Ve,L.squads);Vt=mt=!1,o?($t="Машинам тесно. Выберите другую точку",Pt=L.time+2.5):Pt=0;return}if(!t&&L.tutorial<0&&uu(r)){Ut=V(i.x,i.z),ff(r,Ut,Ve,L.squads),Vt=mt=!1,Pt=0;return}const s=L.tutorial<0?mo(r,L.squads):[];for(let[o,a]of de.entries()){let l=L.squads[a];if(t){if(l.vehicle&&(nr(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),Rn(l),l.target=t.id,l.mg&&!t.vehicle&&j(l).length>=2){const c=Ss(l),h=j(t).find(f=>I(c,f)<ru.range&&dt(c,f,Ve));if(h&&Wl(l,h)){j(l).forEach(f=>f.route=[]),l.goal=ce(l);continue}}I(ce(l),ce(t))<(l.vehicle?it(Xe(l),l.vehicle.kind).range-.5:t.vehicle?8:16)?j(l).forEach(c=>c.route=[]):(St(l,ce(t),Ve,!1,s),l.target=t.id)}else{if(L.tutorial<=1&&L.tutorial>=0&&!L.armorCourse&&!L.supplyCourse&&!L.transportCourse&&!L.recoveryCourse){const c=L.player?-1:1;l.byRush&&I(i,V(-6*c,6*c))<3.8?(L.tutorial=1,L.lesson=2,L.trainee=l.id):L.tutorial=2}Pt=0,Ut=V(i.x,i.z),St(l,V(i.x+3*o,i.z),Ve,l.byRush,s),l.vehicle&&(l.vehicle.reverse=Vt,Vt&&Qa(L,l.id,"reverse",i))}}Vt=mt=!1}Ay(bp,(n,e)=>{if(an){if(We||!Xu(an.squads)||Yt||at>=0)return!1;const i=En(n,e);return an.p=V(i.x,i.z),!0}if(We||de.length!==1||!L.squads[de[0]]?.vehicle||!mt&&at!==de[0])return!1;const t=En(n,e);return Na=V(t.x,t.z),!0},()=>{Na=void 0,an=void 0},(n,e)=>{const t=de.map(r=>L.squads[r]);if(We||L.tutorial>=0||Yt||at>=0||!uu(t)||Sp(n,e))return!1;const i=En(n,e);return Ve.some(r=>r.hp>0&&r.kind==="house"&&di(i,r))?!1:(an={squads:t,p:V(i.x,i.z)},!0)});te("house").onclick=()=>{at=-1;const n=L.squads[de[0]];if(We||!n||n.vehicle||de.length!==1)return;if(n.house!=null){gs(n,Ve);return}const e=Jh(L,n);e&&($t=ou(L,n,e)||"К боковому входу",Pt=L.time+2,Ut=n.goal)};te("bounds").onclick=()=>{const n=L.squads[de[0]];if(!(We||!n||n.vehicle||de.length!==1)){if(at=-1,Yt=!1,n.bounding){Rn(n);return}n.byRush=!n.byRush,n.byRush||(Pt=0),n.byRush&&L.tutorial<0&&($t="Укажите цель перебежек",Pt=L.time+2)}};te("stance").onclick=()=>{at=-1;const n=L.squads[de[0]];We||!n||n.vehicle||de.length!==1||(n.stance=(n.stance+1)%3)};function Ep(n,e){if(We||L.winner>=0)return;const t=_d(L,e?de:Ji[n]);if(t.length){if(e)Ji[n]=t,$t="Группа "+(n+1)+" сохранена",Pt=L.time+2;else{if(t.length===de.length&&t.every(i=>de.includes(i))){const i=t.map(r=>ce(L.squads[r]));Nt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),ln()}de=t,Pt=0}at=-1,Yt=Vt=mt=An=!1,te("group").classList.remove("active")}}const kh=Ji.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>Ep(e,An),te("squadsBar").append(t),t});addEventListener("keydown",n=>{We||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),Ep(Number(n.key)-1,n.ctrlKey))});te("group").onclick=()=>{at=-1,Yt=!1,We||(An=!An,Vt=mt=!1,$t="Выберите отряды и номер · ↻ заменить",Pt=An?L.time+4:0,te("group").classList.toggle("active",An))};te("stop").onclick=()=>{if(an){an=void 0;return}if(Yt||mt||at>=0){mt=!1,at=-1,Yt=!1;return}if(!We)for(let n of de){Ut=void 0,L.squads[n].inside||gs(L.squads[n],Ve),L.squads[n].retrieval&&Qn(L.squads[n]),Rn(L.squads[n]),L.squads[n].boarding=void 0,L.squads[n].target=-1,mt=Vt=!1;const e=L.squads[n].vehicle;e&&(nr(L.squads[n]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),j(L.squads[n]).forEach(t=>t.route=[])}};te("back").onclick=()=>{if(at=-1,Yt=!1,!We)for(let n of de)St(L.squads[n],V(n%2*4,(L.player?-1:1)*(nt(Ve).base-5)),Ve)};te("pause").onclick=()=>{We||bo()};function qu(){We||(Vu([],!0,[],[],L.time),Wu(),bo())}document.addEventListener("visibilitychange",()=>{document.hidden&&qu()});document.addEventListener("freeze",qu);window.addEventListener("pagehide",qu);_t.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),ja=!0,We||(Wu(),bo()),Vu([],!0,[],[],L.time)});_t.domElement.addEventListener("webglcontextrestored",()=>{ja=!1,yo(),Nr=-1,Ka()});onresize=Ka;Ka();bo();ri||Bu();let Fa=performance.now(),Zs=0,fa=0,ha=Fa,Hl;function ni(n){const e=n?te(n):void 0;e!==Hl&&(Hl?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),Hl=e,n?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function Dy(){const n=te("lessonTarget");n.hidden=!0;const e=te("hint");if(e.classList.toggle("practice",L.tutorial>=0),te("hqLesson").hidden=!0,(We||!L.supplyCourse&&!L.transportCourse&&!L.recoveryCourse)&&ni(),We||L.tutorial<0)return;e.hidden=!1;const t=L.squads[de[0]],i=L.player?-1:1,r=L.recoveryCourse;if(r){const l=r,c=L.squads[l.infantry],h=L.squads[l.armor],f=te("hq");if(l.step<9&&(!c.men.some(m=>m.hp>0)||!j(h).length)){ni(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const u=l.step<=3?c:h,d=de.length===1&&t?.id===u.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(h.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(f.hidden=!0),l.step===0||l.step===4||l.step<9&&!d){f.hidden=!0,ni("s"+u.id),l.step>0&&l.step!==4&&(e.textContent=u===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(ni(l.step===3?f.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!f.hidden&&(te("hqLesson").hidden=!1,te("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&f.hidden){const m=xa(L,l.step===1?"infantry":"armor"),v=en(m,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="К складу",n.style.left=Math.max(70,Math.min(Fn-90,v.x))+"px",n.style.top=Math.max(119,Math.min(zn-184,v.z))+"px",n.onclick=()=>{We||de.length!==1||de[0]!==u.id||(St(u,m,Ve),Ut=m,Nt.set(m.x,0,m.z+4*i),ln())}}return}const s=L.transportCourse;if(s){const l=L.squads[s.infantry],c=L.squads[s.carrier];if(!l.men.some(u=>u.hp>0)||!j(c).length){ni(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const u=de.length===1&&t?.id===c.id;ni(u?"bomb":"s"+c.id),e.textContent=u?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const h=s.step<=2?l:c,f=de.length===1&&t?.id===h.id;if(ni(s.step===0||!f&&s.step<6?"s"+h.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!f){e.textContent=h===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&f){const u=ed(L),d=en(u);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Позиция",n.style.left=Math.max(70,Math.min(Fn-90,d.x))+"px",n.style.top=Math.max(119,Math.min(zn-184,d.z))+"px",n.onclick=()=>{We||de.length!==1||de[0]!==c.id||(St(c,u,Ve),Ut=u,Nt.set(u.x,0,u.z+4*i),ln())}}return}const o=L.supplyCourse;if(o){const l=o,c=te("hq");if(l.step===0&&!c.hidden&&(l.step=1),ni(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const h=te("hqLesson");h.hidden=!1,h.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!j(L.squads[l.unit]).length){ni(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const h=L.squads[l.unit];if(!h||!j(h).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(de.length!==1||t?.id!==l.unit)ni("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const f=L.supply.nodes[3],u=en(f,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Мост",n.style.left=Math.max(70,Math.min(Fn-90,u.x))+"px",n.style.top=Math.max(119,Math.min(zn-184,u.z))+"px",n.onclick=()=>{We||de.length!==1||de[0]!==l.unit||(St(h,f,Ve),Ut=f,Nt.set(f.x,0,f.z+4*i),ln())}}}return}const a=L.armorCourse;if(a&&a.step<7){if(L.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||de.length!==1||t?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&at===a.unit?"hull":a.step===3&&Vt?"reverse":a.step===5&&mt?"fire":void 0;if(c){const h=Ys(L,c),f=en(h);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",n.style.left=Math.max(70,Math.min(Fn-90,f.x))+"px",n.style.top=Math.max(119,Math.min(zn-184,f.z))+"px",n.onclick=()=>{if(We||de.length!==1||de[0]!==a.unit)return;const u=en(h);bp(u.x,u.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(L.tutorial===1&&t){if(t.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(de.length!==1||j(t).length<2)e.textContent="Выберите один полный отряд";else{const l=V(-6*i,6*i);t.id!==L.trainee&&(L.trainee=t.id,L.lesson=0),L.lesson===0&&t.stance===1&&(L.lesson=1),L.lesson===2&&I(ce(t),l)<2.7&&!t.bounding&&(L.lesson=3);const c=L.lesson===3?4:L.lesson===2?3:t.byRush?2:L.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],L.lesson===2&&!t.bounding&&I(ce(t),l)>=2.7&&(L.lesson=1),c===2||c===4){const h=c===2?l:V(0,0),f=en(h,.6);n.hidden=!1,n.classList.toggle("wallTarget",c===2),n.textContent=c===2?"Стена":"Мост",n.style.left=Math.max(50,Math.min(Fn-76,f.x+(c===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(zn-184,f.z))+"px",n.onclick=()=>{We||(St(t,h,Ve,c===2),Ut=h,c===2?L.lesson=2:L.tutorial=2,Nt.set(h.x,0,h.z+4*i),ln())}}}return}e.textContent=L.tutorial===0?"1 / 6　Выберите карточку стрелков":L.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const mr=new URLSearchParams(location.search).has("profile"),Qc=[];mr&&Object.assign(window,{frameCosts:Qc});let Bh=!0,Hh=!1;function eu(n){if(ja||We&&!fo&&!Hh&&!SM()){requestAnimationFrame(eu);return}const e=mr?performance.now():0;for(fo=!1,We||(Zs+=Math.max(0,Math.min(.5,(n-Fa)/1e3))),Fa=n;Zs>=.05;)L.step(),Zs-=.05;!We&&L.time>=Ua&&(Ua=L.time+15,Wu()),L.winner>=0&&!We&&bo(),Ut&&!de.some(u=>L.squads[u].vehicle?.aim||L.squads[u].vehicle?.traffic||j(L.squads[u]).some(d=>d.route.length))&&(Ut=void 0);const t=mr?performance.now():0;let i=-1;L.revision!==ho&&(yo(jc(Ve)),ho=L.revision,mr&&(i=performance.now()-t),Nr=-1),XM(L.craters),Py(),ZM(L,de,en,We),Dy();const r=Hm(!We&&de.length===1&&(mt||at===de[0])?L.squads[de[0]]:void 0,mt,Na,Ve,en),s=Iy();te("hint").classList.toggle("direction",at>=0||mt||!!s),!We&&at>=0?(te("hint").hidden=!1,te("hint").textContent=L.squads[at].vehicle?"Укажите направление лобовой брони":"Коснитесь карты для поворота · 90° / 23 м"):!We&&(Yt||mt||L.time<Pt)&&(te("hint").hidden=!1,te("hint").textContent=Yt?"Укажите видимую точку · Стоп для отмены":mt?"Ведите прицел · 3–"+it(L.squads[de[0]]?.army??L.armies[L.player],L.squads[de[0]]?.vehicle?.kind).range+" м":$t),r&&(te("hint").textContent=r),s&&(te("hint").hidden=!1,te("hint").textContent=s);const o=mr?performance.now():0,a=L.side(L.player),l=L.squads.filter(u=>u.vehicle&&!j(u).length&&(u.team===L.player||Ci(u.men[0],a,Ve))),c=l.length?[...qn,...l]:qn;Ty(c,de),Vu(L.shots.filter(u=>Ci(u.from,a,Ve)),ri||We,L.shells.filter(u=>u.kind==="barrage"||Ci(u.from,a,Ve)),c,L.time);const h=mr?performance.now():0,f=bM();Hh=f,Bh&&(Bh=!1,window.dispatchEvent(new Event("game-ready"))),mr&&!We&&Qc.length<1e3&&Qc.push([t-e,o-t,h-o,performance.now()-h,i,L.time,n,Number(f),Number(kc)]),fa++,n-ha>=1500&&(te("fps").textContent=(fa*1e3/(n-ha)).toFixed(1)+" кадр/с",fa=0,ha=n),requestAnimationFrame(eu)}requestAnimationFrame(eu);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Автономная загрузка",n));
