(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ap=["Южный склад","Северный склад","Брод З","Мост","Брод В"],Rp=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],kt={farmland:Yu("farmland",120,72),railway:Yu("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:Ap},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function Yu(n,e,t){const i=e-24,r=e===120?52:68;return{id:n,name:n==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:n==="farmland",crossings:[-t,0,t],bridges:n==="farmland"?[-t,t]:[],allies:2,roads:[[0,-e+8,0,e-8],[-t,-i,-t,i],[t,-i,t,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-t,0,t,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-t-15,r],[t+15,-r],[-t+20,-r],[t-20,r],[-22,i-7],[22,-i+7],[-t-15,-22],[t+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-t,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:t,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:Rp.map(([s,o])=>[s,o]),description:n==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const Ff=new WeakMap,rt=n=>Ff.get(n)??kt.crossing;function Ks(n,e){return Ff.set(n,typeof e=="string"?kt[e]:e),n}const fo=(n,e)=>Ks(e,rt(n)),Cp=n=>[{x:0,z:n.base},{x:0,z:-n.base}];class Pp{items=[];serial=0;get length(){return this.items.length}less(e,t){return e.value.f<t.value.f||e.value.f===t.value.f&&e.serial<t.serial}push(e){const t={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(t);r>0;){const s=r-1>>1;if(!this.less(t,i[s]))break;i[r]=i[s],r=s}i[r]=t}pop(){const e=this.items,t=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return t.value}}const V=(n,e)=>({x:n,z:e}),L=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function De(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function zf(n,e,t=0,i=kt.crossing){return i.river&&Math.abs(e)<2.7+t&&!i.crossings.some(r=>Math.abs(n-r)<=(i.bridges.includes(r)?3.4:3)-t)}function Of(n){let e=De(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,De(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function Bf(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const fi=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function bt(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const f of t){if(f.hp<=0||f.kind==="wall"||f.kind==="fence"||i&&t[i.index]===f&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===f&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const h=f.x-n.x,u=f.z-n.z,d=f.w/2,m=f.d/2;if(!s&&Math.abs(h)>=d||!o&&Math.abs(u)>=m)continue;const v=s?(h-Math.sign(s)*d)/s:0,g=s?(h+Math.sign(s)*d)/s:1,p=o?(u-Math.sign(o)*m)/o:0,_=o?(u+Math.sign(o)*m)/o:1;if(Math.max(0,v,p)<Math.min(1,g,_))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(L(n,e)*2),l=De(n.x,n.z)+1.5,c=De(e.x,e.z)+1.5;for(let f=1;f<a;f++){const h=f/a;if(De(n.x+h*s,n.z+h*o)>l+(c-l)*h)return!1}return!0}const $u=new WeakMap,Ip=[];function Qc(n,e,t){if(t>2||e.length<12)return e;let i=$u.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},$u.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??Ip}function Pt(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=rt(e).bound&&!zf(n.x,n.z,t,rt(e))&&!Qc(n,e,t).some(i=>i.hp>0&&fi(n,i,t))}function Na(n,e){return e.some(t=>L(t,n)<(t.clearance??.95))}function fs(n,e,t=[],i=.32,r){const s=Math.round(n.x),o=Math.round(n.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let f=-a;f<=a;f++){if(Math.max(Math.abs(c),Math.abs(f))!==a)continue;const h=V(s+c,o+f);Pt(h,e,i)&&!Na(h,t)&&(!l||L(h,n)<L(l,n)||r&&L(h,n)===L(l,n)&&L(h,r)<L(l,r))&&(l=h)}if(l)return l}return n}function ds(n,e,t,i=.32,r=1/0){const s=d=>d.z*1024+d.x,o=fs(n,t,[],i),a=r===1/0?0:L(n,o);if(a>r)return[];e=fs(e,t,[],i);const l=new Pp,c=new Map,f=new Map([[s(o),a]]);let h=o;for(l.push({p:o,g:a,f:a});l.length;){const{p:d,g:m}=l.pop();if(!(m>f.get(s(d)))){if(L(d,e)<L(h,e)&&(h=d),L(h,e)<.72||i<1&&m>L(n,e)+22&&L(h,e)<6)break;for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++){const p=V(d.x+v,d.z+g),_=m+Math.hypot(v,g);r!==1/0&&_+L(p,e)>r||(f.get(s(p))??1/0)<=_||!Pt(p,t,i)||v*g&&(!Pt(V(d.x,p.z),t,i)||!Pt(V(p.x,d.z),t,i))||(c.set(s(p),d),f.set(s(p),_),l.push({p,g:_,f:_+L(p,e)}))}}}let u=[];for(;c.has(s(h));)u.unshift(h),h=c.get(s(h));return L(n,o)>.42&&u.unshift(o),u}function kf(n,e,[t,i,r,s]){const o=r-t,a=s-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-l*o,e-i-l*a)}function Lp(n){if(n==="crossing")return[];const e=[];for(const t of kt[n].crossings)for(const i of[-1,1]){const r=n==="railway"&&t===0?20:0;e.push({x:t+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:t+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:t+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const Dp=n=>JSON.stringify(n.map(({kind:e,x:t,z:i,w:r,d:s})=>[e,t,i,r,s]));function eu(n="crossing"){if(n==="crossing")return Ks(Bf(),n);const e=kt[n],t=Ks([],n);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723}[n];const r=()=>(i=i*16807%2147483647)/2147483647,s=(h,u,d=4.5)=>e.roads.some(m=>kf(h,u,m)<d),o=(h,u)=>n==="railway"&&Math.abs(h)<25&&Math.abs(u)<94||!!e.sectors?.some(d=>Math.hypot(d.x-h,d.z-u)<9)||Math.abs(h)<12&&Math.abs(u)>e.hub-4&&Math.abs(u)<e.base+2||Math.hypot(h,u-e.hub)<8||Math.hypot(h,u+e.hub)<8||Math.hypot(h,u-e.base)<10||Math.hypot(h,u+e.base)<10||e.crossings.some(d=>Math.hypot(h-d,u)<7),a=(h,u,d,m,v,g)=>t.push({...V(u,d),kind:h,w:m,d:v,hp:g});for(const[h,u]of e.villages)for(const[d,m]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const v=h+d,g=u+m;s(v,g,7)||o(v,g)||Math.max(Math.abs(v),Math.abs(g))>e.bound-7||(a("house",v,g,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(v,g+6,3)||a("wall",v,g+6,6,.6,105),s(v-6,g,3)||a("fence",v-6,g,.32,7,42))}const l=Lp(n),c=l.filter(h=>h.kind==="house");for(let h=t.length-1;h>=0;h--){const u=t[h];(u.kind==="wall"||u.kind==="fence")&&c.some(d=>Math.abs(d.x-u.x)<(d.w+u.w)/2+2&&Math.abs(d.z-u.z)<(d.d+u.d)/2+2)&&t.splice(h,1)}t.push(...l);const f={valley:190,forest:330,farmland:250,railway:420}[n];for(let h=0,u=0;h<f&&u<8e3;u++){const d=Math.round((r()*2-1)*(e.bound-3)),m=Math.round((r()*2-1)*(e.bound-3));s(d,m)||o(d,m)||e.river&&Math.abs(m)<7||t.some(v=>fi(V(d,m),v,2.4))||(a("tree",d,m,1,1,65),h++)}return t}const ha=["США","Германия","СССР"];function Ke(n){return n.army??n.team}function kl(n,e){return n===2||e===(n===1?"heavy":"destroyer")}const Rr=9,Hf=79,Zi={min:.74,width:.55},Zs=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],Up=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],Np=n=>n===1?"heavy":"destroyer",Fa=(n,e)=>e==="carrier"||n===2&&e==="scout",Fp={armor:Up,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function ut(n,e="armor"){return n===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:n===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:Fp[e][n]}const Vf=n=>n==="scout"?40:30,dt=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,Bs={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4},Gf={heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},oi={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},zn=oi.spread+Gf.barrage.splash,zp={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},Op=1.2;function Wf(n="armor",e){const t=zp[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=Op}const ju=new WeakMap;function Nr(n,e="armor"){let t=ju.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},ju.set(n,t));let i=t.types.get(e);return i||(i=fo(n,n.filter(r=>!Wf(e,r))),t.types.set(e,i)),i}function Ji(n,e,t,i,r,s=1/0){return ds(n,e,Nr(t,i),r,s)}function tr(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function Ku(n,e,t){return fo(e,[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=dt(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function Zu(n,e,t){tr(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??Ji(n.men[0],n.goal,e,n.vehicle.kind,dt(n.vehicle.kind))}function Bp(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=dt(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+dt(e.vehicle.kind)+.7),f=r.filter(p=>p!==n&&p!==e&&p.team===n.team&&p.vehicle),h=fo(t,[...t,...f.map(p=>({x:p.men[0].x,z:p.men[0].z,w:2*dt(p.vehicle.kind),d:2*dt(p.vehicle.kind),kind:"hull",hp:1}))]),u=p=>f.some(_=>{const x=a+dt(_.vehicle.kind)+.3;return L(p,_.men[0])<x||_.vehicle.traffic&&L(p,_.vehicle.traffic.bay)<x});let d,m=[],v=1/0;for(const p of[-1,1])for(const _ of[5,7,9,11]){const x=V(i+p*c,l*_);if(u(x)||!Pt(x,Nr(t,s.kind),a))continue;const M=Ji(o,x,h,s.kind,a);if(L(M.at(-1)??o,x)>.5||M.some(E=>E.z*l<0))continue;const T=M.length+L(o,x);T<v&&(v=T,d=x,m=M)}if(!d)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:d,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=m;const g=m[0]??d;return s.reverse=(g.x-o.x)*Math.sin(o.angle)+(g.z-o.z)*Math.cos(o.angle)<0,!0}function kp(n,e,t,i){const r=n.vehicle,s=n.men[0],o=dt(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(L(r.recovery,n.goal)>.1||L(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!r.repair&&r.trafficDelay<=0&&(s.route=Ji(s,n.goal,Ku(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const d=e.find(m=>m.id===a.other&&m.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,L(n.goal,a.goal)>.1||!d||d.men[0].hp<=0||r.repair||a.elapsed>28)return Zu(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&L(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const m=d.men[0].z*a.sign>=a.bay.z*a.sign+dt(d.vehicle.kind)-.1;if(a.retry<=0&&(m||!d.men[0].route.length)&&L(s,d.men[0])>o+dt(d.vehicle.kind)+.3){a.retry=.35;const v=Ji(s,n.goal,Ku(n,t,e),r.kind,o),g=v.find(p=>Math.abs(p.z)<3);if(g&&Math.abs(g.x-a.lane)<3&&L(v.at(-1)??s,n.goal)<.75)return Zu(n,t,v),!1}return!0}return!1}if(e.find(d=>d.men[0].hp>0&&d.vehicle?.traffic?.other===n.id&&d.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0||Math.abs(s.z)>7)return!1;const c=rt(t).crossings.find(d=>Math.abs(s.x-d)<2);if(c==null)return!1;const f=e.find(d=>d!==n&&d.team===n.team&&d.vehicle&&!d.vehicle.traffic&&(d.vehicle.trafficDelay??0)<=0&&!d.vehicle.repair&&d.men[0].hp>0&&d.men[0].route.length&&Math.abs(d.men[0].x-c)<2&&d.men[0].z*s.z<0&&s.z*n.goal.z<0&&d.men[0].z*d.goal.z<0&&(n.goal.z-s.z)*(d.goal.z-d.men[0].z)<0&&L(s,d.men[0])<o+dt(d.vehicle.kind)+3);if(!f)return!1;const h=n.id>f.id?n:f,u=h===n?f:n;return Bp(h,u,t,c,e)?n===u:(h.vehicle.trafficDelay=1,!1)}const tu={range:23,damage:15,mag:24,delay:1.75},Sr=1.6,Hl=3.7;function Ms(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function nu(n){return n.setup>=Sr&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function Qn(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function Hp(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=Ms(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(Qn(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){Qn(n);return}if(n.setup<Sr){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,Sr-n.setup))}return n.setup=Math.min(Sr,n.setup+e),n.setup>=Sr&&(n.retrieval=void 0),nu(n)?i:void 0}const Xf=Math.PI/4;function qf(n,e,t){const i=L(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(Xf)-1e-9}function Vl(n,e){const t=n.men.filter(a=>a.hp>0),i=Ms(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||L(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&Qn(n),n.axis=o,!0}function Vp(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*Xf/32,o=Math.sin(s),a=Math.cos(s),l=f=>V(n.x+f*o,n.z+f*a);let c=tu.range;if(!bt(n,l(c),t)){let f=0;for(let h=0;h<9;h++){const u=(f+c)/2;bt(n,l(u),t)?f=u:c=u}c=f}i.push(l(c))}return i}function fa(n){return n.xp>=12?2:n.xp>=5?1:0}function Gp(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=fa(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function Wp(n){return(1+.045*fa(n))*(.7+.3*n.morale)}function Zn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function Xp(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){Zn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&L(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function Yf(n,e){const t=he(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&L(t,i)<17).sort((i,r)=>L(t,i)-L(t,r))[0]}function br(n,e){return V(n.x+e*(n.w/2+1),n.z)}function iu(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.carrier!=null||e.house!=null||!j(e).length)return"Вход недоступен";if(n.squads.some(l=>l.house===i&&j(l).length&&l.team===e.team))return"Дом занят";const r=he(e),s=[1,-1].filter(l=>Pt(br(t,l),n.blocks)).sort((l,c)=>L(r,br(t,l))-L(r,br(t,c)))[0];if(!s)return"Вход закрыт";const o=br(t,s),a=j(e).map(l=>ds(l,o,n.blocks));return a.some((l,c)=>L(l.at(-1)??j(e)[c],o)>1.3)?"Нет пути":(Zn(e),e.mg&&Qn(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,j(e).forEach((l,c)=>l.route=a[c]),"")}function ps(n,e,t){if(n.house==null)return;n.mg&&Qn(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;Pt(br(i,o),e)&&(n.entry=o)}for(const o of j(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=fs(br(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=he(n)}function Ju(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=j(e);if(!t||t.hp<=0||!i.length){ps(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>L(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&j(s).length)){ps(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Of(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=he(e))}}function qp(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>j(e).some(a=>j(o).some(l=>L(a,l)<17&&bt(a,l,n.blocks)))))?!0:(ps(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||j(e).length<3)return!1;const r=he(e);if(L(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||L(o,i)>13||L(r,o)>8||![1,-1].some(c=>L(r,br(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&j(c).some(f=>L(l,f)<15&&bt(l,f,n.blocks)))&&!iu(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function Yp(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=Qc(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&fi(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),f=Math.cos(n.angle);e.men.some(h=>h!==n&&h.hp>0&&Math.abs((h.x-n.x)*f-(h.z-n.z)*c)<.48&&Math.abs((h.x-n.x)*c+(h.z-n.z)*f)<1.85)&&(o=1);for(const h of[-1,-.5,.5])if(!Pt(V(n.x+h*c,n.z+h*f),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function $f(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function $p(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function jo(n){return $p(n.pose)+(n.port?n.port.floor-De(n.x,n.z):0)}function Qu(n){return n.port?{...V(n.x,n.z),port:n.port}:V(n.x,n.z)}function jp(n,e,t,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(n.level!==2)return o.coverMove=void 0,!1;const l=t.filter(x=>x.vehicle&&ut(Ke(x),x.vehicle.kind).penetration>0),c=x=>l.some(M=>{const T=M.men[0],E=dt(o.kind)+.4;return[x,V(x.x+E,x.z),V(x.x-E,x.z),V(x.x,x.z+E),V(x.x,x.z-E)].some(A=>bt(A,T,n.blocks))}),f=o.coverMove;if(f){if(!f.service&&f.until>n.time&&n.blocks[f.block]?.hp>0&&L(e.goal,f.point)<1.3&&s(f.point)&&!a.route.some(x=>n.shells.some(M=>M.kind==="barrage"&&M.age>0&&L(x,M.from)<zn+1))&&!c(f.point)&&(a.route.length||L(a,f.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||n.time<(o.coverAfter??0))return!1;const h=ut(Ke(e),o.kind),u=h.penetration*(Zi.min+Zi.width*.5),d=l.filter(x=>{const M=x.men[0],T=ut(Ke(x),x.vehicle.kind);return M.hp>h.damage&&L(a,M)<T.range+2&&bt(a,M,n.blocks)&&T.armor[za(M,a)]>u}).sort((x,M)=>L(a,x.men[0])-L(a,M.men[0]))[0];if(!d)return!1;o.coverAfter=n.time+5;const m=n.blocks.map((x,M)=>({b:x,index:M})).filter(({b:x})=>x.kind==="house"&&x.hp>0&&L(a,x)<24).sort((x,M)=>L(a,x.b)-L(a,M.b)).slice(0,6),v=[];for(const{b:x,index:M}of m){const T=[];for(const A of[dt(o.kind)+1.5,dt(o.kind)+4])for(const w of[-1,0,1])for(const y of[-1,0,1])(w||y)&&T.push(V(x.x+w*(x.w/2+A),x.z+y*(x.d/2+A)));const E=L(x,d.men[0]);if(E>.1)for(const A of[1.5,4,7]){const w=Math.hypot(x.w,x.d)*.5+dt(o.kind)+A;T.push(V(x.x+(x.x-d.men[0].x)*w/E,x.z+(x.z-d.men[0].z)*w/E))}for(const A of T){const w=V(Math.round(A.x),Math.round(A.z)),y=L(a,w);y<2||y>22||L(w,d.men[0])<8||c(w)||!s(w)||t.some(S=>!S.vehicle&&j(S).some(C=>L(w,C)<Rr+1.5))||v.push({point:w,block:M,cost:y+L(w,e.goal)*.15})}}v.sort((x,M)=>x.cost-M.cost);let g=0,p=!1;const _=v.slice(0,3).find(x=>{const M=Ji(a,x.point,n.blocks,o.kind,dt(o.kind),24);if(!M.length||L(M.at(-1),x.point)>.1)return!1;let T=0,E=0,A=0,w=a.angle,y=a;const S=Math.cos(Math.atan2(M[0].x-a.x,M[0].z-a.z)-a.angle)<-.5;for(const C of M){const U=Math.atan2(C.x-y.x,C.z-y.z)+(S?Math.PI:0),k=Math.abs($n(U-w));if(w=U,A+=k/h.turn,k>.1&&E++,T+=L(y,C),y=C,L(C,d.men[0])<Math.min(L(a,d.men[0]),8)-.25||n.shells.some(H=>H.kind==="barrage"&&H.age>0&&L(C,H.from)<zn+1))return!1}return g=Math.max(8,4+T/(h.speed*(S?.53:1))+A+E*.6),p=S,T<=24&&g<=22});return _?(yt(e,_.point,n.blocks),o.reverse=p,o.coverMove={point:{...e.goal},block:_.block,until:n.time+g},o.coverAfter=n.time+g+10,!0):!1}function da(n,e,t){const i=e.vehicle,r=j(e)[0];if(!n.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=ut(Ke(e),i.kind),a=dt(i.kind),l=Nr(n.blocks,i.kind),c=n.shells.filter(_=>_.kind==="barrage"&&_.age>0).map(_=>_.from),f=_=>Pt(_,l,a)&&!c.some(x=>L(_,x)<zn+1)&&!n.squads.some(x=>x!==e&&(x.vehicle?L(_,x.men[0])<a+dt(x.vehicle.kind)+.3:j(x).some(M=>L(_,M)<a+.5))),h=_=>{if(!f(_))return!1;const x=Math.ceil(L(r,_)*2);for(let M=1;M<=x;M++){const T=V(r.x+(_.x-r.x)*M/x,r.z+(_.z-r.z)*M/x);if(!Pt(T,l,a)||c.some(E=>L(T,E)<zn+1))return!1}return!0};if(jp(n,e,t,h,!s,f))return!0;if(s)return!1;const u=t.filter(_=>{const x=j(_)[0];if(!_.vehicle||!x||!bt(r,x,n.blocks)||L(r,x)>o.range+3)return!1;const M=ut(Ke(_),_.vehicle.kind);return M.penetration>0&&M.armor[za(x,r)]<=o.penetration*(Zi.min+Zi.width)}).sort((_,x)=>L(r,_.men[0])-L(r,x.men[0]))[0];if(!u)return!1;const d=u.men[0],m=L(r,d),v=o.range-1;if(m<.1)return!1;let g,p=!1;if(m<v-2){const _=Math.min(6,v-m);g=V(r.x+(r.x-d.x)*_/m,r.z+(r.z-d.z)*_/m),p=!0}else m>o.range-.8&&(g=V(d.x+(r.x-d.x)*v/m,d.z+(r.z-d.z)*v/m));if(g&&h(g))(L(e.goal,g)>1.3||!r.route.length)&&yt(e,g,n.blocks),i.reverse=p;else{if(m>o.range)return!1;r.route=[],e.goal=V(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(d.x-r.x,d.z-r.z),e.target=u.id,!0}function jf(n){return V(0,n.player?-12:12)}function Kp(n){const e=ga(n.player,n.squads.length,0,n.player?-30:30,"carrier",n.armies[n.player]);n.squads.push(e),n.transportCourse={step:0,infantry:n.player*2,carrier:e.id},n.tutorial=0,n.level=0}function Zp(n){const e=n.transportCourse;if(!e||e.step===0||e.step===6)return;const t=n.squads[e.infantry],i=n.squads[e.carrier],r=i.vehicle;if(!j(i).length||!t.men.some(o=>o.hp>0))return;e.step===1&&t.boarding===i.id&&(e.step=2),e.step===2&&(t.carrier===i.id?e.step=3:t.boarding==null&&(e.step=1));const s=jf(n);if(e.step===3||e.step===4){if(r.passenger!==t.id){e.step=1;return}e.step===3&&L(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=L(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===t.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||L(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&t.carrier==null&&r.passenger==null&&L(he(t),s)<8&&(e.step=6,n.tutorial=2)}function Xs(n,e){const t=n.player?-1:1,i=e==="hull"?V(-6,9):e==="reverse"?V(5,18):V(-2,11);return V(i.x*t,i.z*t)}function Jp(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=V(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function Ja(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&L(i,Xs(n,t))<2&&r.step++}function Qp(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=Xs(n,"hull");e.step=Math.abs($n(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=L(r,Xs(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&L(s.from,r)<1&&L(s.to,Xs(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}const as=.62,ru=1.06;function em(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>L(i,o)-L(i,a))){const o=L(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const f=V(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!Pt(f,e,.25)||t.some(h=>h.vehicle&&L(h.men[0],f)<1.85)){l=!1;break}}if(l){Qn(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[V(i.x,i.z)];return}}}function tm(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),Qn(n);return}if(L(i,t)>.16){(!i.route.length||t.lifting)&&Qn(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function Kf(n,e,t){const i=Math.ceil(L(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!Pt(V(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function Zf(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!j(e).length||t.house!=null||t.vehicle||!j(t).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(n.squads.some(s=>s!==t&&s.boarding===e.id))return"Уже идёт посадка";if(t.stress>.75)return"Отряд подавлен";const r=e.men[0];return r.route=[],e.goal=V(r.x,r.z),i.reverse=!1,yt(t,V(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function su(n,e){const t=e.vehicle;if(t?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let f=0;f<20&&a.length<o.length;f++){const h=i.angle+Math.PI+(f%2?1:-1)*Math.ceil(f/2)*Math.PI/10,u=V(i.x+c*Math.sin(h),i.z+c*Math.cos(h));!Pt(u,n.blocks,.32)||!Kf(i,u,n.blocks)||a.some(d=>L(d,u)<.96)||l.some(d=>d.vehicle?L(d.men[0],u)<dt(d.vehicle.kind)+.45:j(d).some(m=>L(m,u)<.88))||a.push(u)}return!r&&a.length<o.length?"Нет места для высадки":(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,f)=>{r&&(c.hp=a[f]?Math.max(0,c.hp-45):0),a[f]&&Object.assign(c,a[f]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=he(s),"")}function eh(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!j(r).length||!j(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of j(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!j(e).every(a=>L(a,o)<4.3&&Kf(a,o,n.blocks)))continue;s.riders=j(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&su(n,t)}}function nm(n,e){const t=n.contacts(e),i=e?-1:1,r=rt(n.blocks),s=n.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){const c=he(l),f=d=>L(he(d),c)-(d.vehicle&&l.vehicle?18:0)+(d.vehicle&&!l.vehicle?6:0),h=t.slice().sort((d,m)=>f(d)-f(m))[0],u=r.id==="crossing"?[V(0,i*2),V(0,-i*19),V(20,-i*23),V(23,0),V(20,i*24),V(0,i*28),V(-24,i*23),V(-23,0),V(-23,-i*22),V(-3,-i*30)]:[V(0,i*2),V(0,-i*r.hub),V(r.crossings[2],-i*(r.hub+6)),V(r.crossings[2],0),V(r.crossings[2],i*r.hub),V(0,i*(r.base-2)),V(r.crossings[0],i*r.hub),V(r.crossings[0],0),V(r.crossings[0],-i*r.hub),V(0,-i*r.base)];if(!(l.vehicle?.coverMove&&da(n,l,t))){if(n.level>0&&ut(n.armies[e]).penetration<ut(n.armies[1-e]).penetration&&n.time<40&&l.vehicle&&c.z*i>-8&&(!h||L(c,he(h))>ut(Ke(l),l.vehicle?.kind).range)){const d=V(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(L(l.goal,d)>1||!j(l)[0].route.length)&&yt(l,d,n.blocks);continue}if(h){if(da(n,l,t))continue;l.target=h.id;const d=he(h),m=l.vehicle?ut(Ke(l),l.vehicle?.kind).range:h.vehicle?9:Zs[Ke(l)].range,v=L(c,d),p=(!l.vehicle&&h.vehicle?j(l).slice(0,1):j(l)).some(_=>j(h).some(x=>L(_,x)<m&&bt(_,x,n.blocks)));if(!l.vehicle&&n.level>0&&a===1&&v>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const _=V(c.x<0?r.crossings[0]:r.crossings[2],-i*12);L(l.goal,_)>2&&yt(l,_,n.blocks);continue}if(n.level>0&&!l.vehicle&&a===0&&o&&n.time<23&&v>19&&(L(c,he(o))>6||t.some(_=>_.vehicle&&_.men[0].hp>45))){for(const _ of j(l))_.route=[];l.goal=c;continue}if(p&&v<m+1){for(const _ of j(l))_.route=[];l.goal=c}else{const _=l.vehicle&&n.level>0&&n.time<80?V(d.x+(c.x-d.x)*.46,d.z+(c.z-d.z)*.46):d;(L(_,l.goal)>3||!j(l).some(x=>x.route.length))&&yt(l,_,n.blocks),l.target=h.id}}else j(l).some(d=>d.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),yt(l,u[l.patrol%u.length],n.blocks),l.patrol++)}}}function im(n){n.supplyCourse={step:0,firstNew:n.squads.length,unit:-1,enemyScore:n.score[1-n.player]},n.tutorial=0,n.level=0}function rm(n){const e=n.supplyCourse,t=n.supply;if(!e||!t||e.step===7)return;const i=t.teams[n.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=n.squads.find(a=>a.id>=e.firstNew&&a.team===n.player&&!a.vehicle&&!a.mg&&j(a).length);o&&(e.unit=o.id,e.step=3)}const r=n.squads[e.unit],s=t.nodes[3];!r||!j(r).length||(e.step===4&&L(r.goal,s)<2&&(e.step=5),e.step===5&&Bt(t,n.player,3)&&j(r).some(o=>L(o,s)<=4.4)&&(e.enemyScore=n.score[1-n.player],e.step=6),e.step===6&&(Bt(t,n.player,3)?n.score[1-n.player]<e.enemyScore-1&&(e.step=7,n.tutorial=2):e.step=5))}const th=n=>kt[n?.worldId??"crossing"].sites,Jn=n=>Cp(kt[n?.worldId??"crossing"]),Jf=4.4,Qf=30,wi={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function zr(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function nh(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function sm(n="crossing"){const e=kt[n];return{worldId:n,nodes:e.sectors?.map((t,i)=>({...zr(t.x,t.z,i<2?i:-1),resource:t.resource}))??[zr(0,e.hub,0),zr(0,-e.hub,1),zr(e.crossings[0],0),zr(0,0),zr(e.crossings[2],0)],teams:[nh(),nh()]}}function Bt(n,e,t){const i=kt[n.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=n.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[f,h]of i){const u=f===l?h:h===l?f:-1;u>=0&&!o.has(u)&&a.push(u)}}}return o.has(t)}const r=n.nodes[e];if(r.owner!==e||r.contested)return!1;const s=n.nodes[t];return s.owner!==e||s.contested?!1:t===e||t>=2||n.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function Ai(n,e,t){return L(t,Jn(n)[e])<=6||n.nodes.some((i,r)=>Bt(n,e,r)&&L(i,t)<=Jf+1)}function Ko(n,e){return kt[n.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function pa(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{if(Bt(n,e,a))if(a<2)t+=1.1,i+=.22,r+=.2;else{const l=Ko(n,a);(!kt[n.worldId??"crossing"].links||l==="victory")&&s++,t+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:t,ammo:i,fuel:r,flags:s}}function ed(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?Bs[r.vehicle.kind??"armor"]:r.mg?Bs.mg:Bs.infantry),0)+(t?Bs[t.unit]:0)}function ou(n,e,t,i){if(!n.supply||n.winner>=0)return"Бой завершён";const r=n.supply.teams[e],s=wi[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&!kl(n.armies[e],t))return"Другая армия";if(r.queue)return"Штаб занят";if(ed(n,e)+Bs[t]>Qf)return"Лимит армии";if(t!=="mg"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return"Максимум две машины"}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!j(i).length)return"Выберите подразделение";if(t==="replace"&&i.house!=null)return"Покиньте дом";if(t==="replace"&&(i.vehicle||j(i).length===i.men.length))return"Нужен неполный отряд";if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!Ai(n.supply,e,he(i)))return"Нужна база или связанный сектор"}return t==="barrage"&&(r.nextBarrage??0)>n.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-n.time)+" с":t==="rally"&&r.nextRally>n.time?"Связь восстанавливается":t==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function gn(n,e,t,i,r){const s=ou(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=wi[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>rt(n.blocks).bound||!Ri(r,n.side(e),n.blocks))return"Нужна видимая цель";o.nextBarrage=n.time+oi.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<oi.rounds;c++){const f=l()*2*Math.PI,h=c===0?0:Math.sqrt(l())*oi.spread;n.shells.push({kind:"barrage",team:e,from:V(r.x,r.z),to:V(r.x+Math.cos(f)*h,r.z+Math.sin(f)*h),age:0,duration:oi.delay+c*oi.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(f=>f.hp<=0),c=fs(he(i),n.blocks,n.squads.flatMap(j));i.mg&&i.men[i.gunner]?.hp<=0&&(Qn(i),i.gunner=i.men.indexOf(Ms(i))),i.men[l]={...Er(e,c.x,c.z,i.id,!1,n.armies[e]).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=j(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(tr(i),i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function om(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=V(o*r,Jn(n.supply)[e].z),l=i.unit!=="infantry"&&i.unit!=="mg"?ga(e,s,a.x,a.z,i.unit,n.armies[e]):Er(e,a.x,a.z,s,i.unit==="mg",n.armies[e]);if(l.men.every(c=>Pt(c,n.blocks,l.vehicle?dt(l.vehicle.kind):.32))&&!n.squads.some(c=>c.men.some(f=>(f.hp>0||c.vehicle)&&l.men.some(h=>L(h,f)<(l.vehicle?dt(l.vehicle.kind)+.06:.45)+(c.vehicle?dt(c.vehicle.kind)+.06:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function am(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(j));for(const o of t.nodes){const[a,l]=i.map(f=>f.some(h=>L(o,h)<=Jf));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[pa(t,0),pa(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),om(n,o);for(const f of n.side(o))f.vehicle?.repair&&!Ai(t,o,he(f))&&(f.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}rm(n),Rm(n),n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function lm(n,e,t){const i=e.vehicle,r=j(e)[0],s=i?.coverMove,o=n.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(n.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<wi.repair.fuel||Ai(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=dt(i.kind),c=Nr(n.blocks,i.kind),f=[...n.squads.filter(p=>p!==e&&p.team===e.team),...t],h=p=>{if(!Pt(p,c,l)||n.shells.some(x=>x.kind==="barrage"&&x.age>0&&L(p,x.from)<zn+1)||f.some(x=>x.vehicle&&L(p,x.men[0])<l+dt(x.vehicle.kind)+.3))return!1;const _=[p,V(p.x+l+.4,p.z),V(p.x-l-.4,p.z),V(p.x,p.z+l+.4),V(p.x,p.z-l-.4)];return!t.some(x=>{const M=x.vehicle&&ut(Ke(x),x.vehicle.kind);return M&&M.penetration<=0?!1:j(x).some(T=>L(p,T)<(M?M.range+2:Rr+1.5)&&_.some(E=>bt(E,T,n.blocks)))})},u=p=>{let _=r,x=0;if(!h(_))return!1;for(const M of p){if(x+=L(_,M),x>40)return!1;const T=Math.ceil(L(_,M)*2);for(let E=1;E<=T;E++)if(!h(V(_.x+(M.x-_.x)*E/T,_.z+(M.z-_.z)*E/T)))return!1;_=M}return!0},d=p=>h(p)&&!f.some(_=>!_.vehicle&&j(_).some(x=>L(p,x)<l+.5));if(s.service)return s.until>n.time&&L(e.goal,s.point)<1.3&&Ai(o,e.team,s.point)&&d(s.point)&&u(r.route)&&(r.route.length||i.traffic||L(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=n.time||L(r,s.point)>1.5||L(e.goal,s.point)>1.3||(s.serviceAfter??0)>n.time)return!1;s.serviceAfter=n.time+5;const v=[Jn(o)[e.team],...o.nodes.filter((p,_)=>Bt(o,e.team,_))].flatMap(p=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([_,x])=>V(p.x+_,p.z+x))).filter(p=>L(r,p)<=40&&Ai(o,e.team,p)&&d(p)).sort((p,_)=>L(r,p)-L(r,_)),g=ut(Ke(e),i.kind);for(const p of v.slice(0,4)){const _=Ji(r,p,n.blocks,i.kind,l,40);if(!_.length||L(_.at(-1),p)>.1||!u(_))continue;const x=Math.cos(Math.atan2(_[0].x-r.x,_[0].z-r.z)-r.angle)<-.5;let M=0,T=0,E=r.angle,A=r;for(const y of _){M+=L(A,y);const S=Math.atan2(y.x-A.x,y.z-A.z)+(x?Math.PI:0);T+=Math.abs($n(S-E))/(g.turn*(i.tracks?.42:1)),E=S,A=y}const w=Math.max(8,6+M/(g.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(x?.53:1))+T);if(!(M>40||w>40))return yt(e,p,n.blocks),i.reverse=x,i.coverMove={...s,point:{...e.goal},until:n.time+w,service:!0},!0}return!1}const ih=new WeakMap;function cm(n,e){let t=ih.get(n);return(!t||t.time!==n.time||t.used.has(e))&&(t={time:n.time,used:new Set,contacts:[0,1].map(i=>n.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==n.time).map(s=>({...s}))})).filter(r=>r.men.length))},ih.set(n,t)),t.used.add(e),t.contacts[e]}function um(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!Bt(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=v=>v.fordTask&&v.fordTask.until>n.time&&v.house==null&&v.boarding==null&&j(v).length>=3&&s.nodes[v.fordTask.index].owner!==o,c=e.vehicle,f=c?t.filter(v=>l(v)&&!r.has(v.fordTask.index)).sort((v,g)=>L(he(e),s.nodes[v.fordTask.index])-L(he(e),s.nodes[g.fordTask.index]))[0]:l(e)?e:void 0;if(!f)return;const h=f.fordTask.index,u=s.nodes[h],d=ma(n,u,i),m=f.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||L(he(e),u)>25)return;if(r.add(h),d){const v=he(d);return L(v,he(e))<ut(Ke(e),c.kind).range-.4&&bt(v,he(e),n.blocks)?(e.men[0].route=[],e.goal=he(e),{index:h,target:d.id}):{index:h,point:V(u.x,a*6),target:d.id}}return{index:h,point:V(u.x,a*(m?8:1.5))}}if(d){if(L(e.goal,u)<5&&!Wl(n,e,i,u)){for(const v of j(e))v.route=[];e.goal=he(e)}return{index:h}}return m?{index:h}:e.stress>.55?{index:h}:{index:h,point:V(u.x,a*1.1)}}function td(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function hm(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!Bt(i,t,t)||e.stress>.45)return;const r=td(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=rt(n.blocks).id==="crossing"?n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):n.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<rt(n.blocks).hub).sort((a,l)=>L(a,V(0,s*10))-L(l,V(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function nd(n,e,t,i){const r=t.length?t.reduce((s,o)=>L(s,n)<=L(o,n)?s:o):V(n.x,n.z+(e?5:-5));return Js(n,r,i)}function po(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,dt(i.vehicle.kind)+.5);t.push({...V(s.x,s.z),clearance:o}),s!==r&&t.push({...V(r.x,r.z),clearance:o})}else for(const r of j(i)){const s=r.route.at(-1)??r;t.push({...V(s.x,s.z),clearance:s===r?.82:.95})}return t}function id(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!au(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>rt(t).bound||t.some(a=>a.hp>0&&a.kind==="house"&&fi(e,a)))return;const o=po(s,r);return s.flatMap((a,l)=>cd(a,rd(a,e,l,t),t,o).map(({dest:c})=>({squad:a.id,dest:c,quality:nd(c,a.team,i,t)})))}function au(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&j(e).length>0)}function rd(n,e,t,i){if(t===0||i.some(l=>l.kind==="wall"&&l.hp>0&&L(l,e)<3.8))return e;const r=he(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=rt(i).bound?V(e.x,a):V(e.x,e.z-s*o*t)}function rh(n,e,t,i=[]){const r=po(n,i);n.forEach((s,o)=>yt(s,rd(s,e,o,t),t,s.byRush,r))}function fm(n){const e=new Map;for(const t of n.shells)t.kind==="barrage"&&t.age>0&&e.set(`${t.from.x}/${t.from.z}`,t.from);return[...e.values()]}function dm(n,e,t){const i=he(e),r=zn+(e.vehicle?.passenger!=null?6.5:0),s=t.reduce((d,m)=>!d||L(i,m)<L(i,d)?m:d,void 0);if(!n.level||!s||L(i,s)>=r)return!1;const o=d=>t.every(m=>L(d,m)>r),a=e.vehicle?dt(e.vehicle.kind):.32,l=e.vehicle?Nr(n.blocks,e.vehicle.kind):n.blocks;if(!e.vehicle?.repair&&j(e).every(d=>{const m=d.route.at(-1)??d;return o(m)&&Pt(m,l,a)}))return!0;const c=po([e],n.squads),f=c.map(d=>({...d,clearance:(d.clearance??.95)+(e.vehicle?a:0)})),h=Math.atan2(i.x-s.x,i.z-s.z),u=[];for(const d of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let m=0;m<16;m++){const v=h+m*Math.PI/8,g=V(Math.round(s.x+d*Math.sin(v)),Math.round(s.z+d*Math.cos(v)));o(g)&&Pt(g,l,a)&&!Na(g,f)&&u.push(g)}u.sort((d,m)=>L(i,d)-L(i,m));for(const d of u.slice(0,8)){const m=ds(i,d,l,a);if(!(!m.length||L(m.at(-1),d)>.01))return yt(e,d,n.blocks,!1,[...c,...t.map(v=>({...v,clearance:zn+.25}))]),!0}return e.vehicle&&(yt(e,i,n.blocks),e.men[0].route=[]),!0}function Qa(n){const e=n.vehicle;return n.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function pm(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=cm(n,e);td(n,e);const a=r.filter(m=>m.vehicle),l=r.filter(m=>!m.vehicle);if(n.level>0&&i.ammo>=45&&(i.nextBarrage??0)<=n.time){const m=o.flatMap(j),v=r.flatMap(j),g=m.filter(p=>p.walk<.35&&!v.some(_=>L(p,_)<zn+.2)).map(p=>({m:p,count:m.filter(_=>L(p,_)<4&&_.walk<.35).length})).sort((p,_)=>_.count-p.count)[0];g&&g.count>=4&&gn(n,e,"barrage",void 0,g.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const m=(Math.imul(n.seed^e*9973,48271)>>>0)%3,v=o.some(p=>p.vehicle)?"light":["carrier","light","scout"][m],g=!Bt(t,e,e)||a[0].men[0].hp<70||Qa(a[0])?wi.repair.fuel:0;i.fuel-wi[v].fuel>=g?gn(n,e,v):i.fuel-wi.scout.fuel>=g&&gn(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(m=>L(he(m),Jn(t)[e])<11)&&i.produced>0&&gn(n,e,"carrier"),!i.queue){const m=n.level>0&&!a.length&&l.length>=2,v=m&&i.fuel>48&&Bt(t,e,4)&&l.length>=3;if(!(m&&(n.breakthrough||o.some(p=>p.vehicle))&&!gn(n,e,Np(n.armies[e])))&&(!m||gn(n,e,"armor")&&!v)){const p=n.level>0&&l.length>=2&&!n.squads.some(_=>_.team===e&&_.mg&&_.men.some(x=>x.hp>0))&&o.some(_=>!_.vehicle);gn(n,e,p?"mg":"infantry")}}n.level&&r.some(m=>m.stress>.6||m.morale<.35)&&gn(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&gn(n,e,"drill");const c=fm(n),f=new Set(r.filter(m=>dm(n,m,c)).map(m=>m.id)),h=new Map;for(const m of a.filter(v=>v.vehicle?.kind==="carrier")){if(f.has(m.id))continue;const v=he(m);if(m.vehicle.passenger!=null){o.some(p=>L(v,he(p))<13)||L(v,m.goal)<4||n.time>=m.holdUntil?(m.men[0].route=[],su(n,m)):m.men[0].route.length||yt(m,m.goal,n.blocks);continue}const g=l.find(p=>!f.has(p.id)&&L(he(p),v)<11&&L(v,Jn(t)[e])<10&&p.boarding==null&&(!n.level||j(p).length>(p.mg?1:2)));g&&!l.some(p=>p.boarding===m.id)&&!Zf(n,m,g)&&(m.goal=V(t.nodes[2].owner!==e?t.nodes[2].x:t.nodes[4].x,s*5),m.holdUntil=n.time+32)}const u=new Set;for(const m of l){const v=m.fordTask;v&&sd(n,m,o),v&&(v.until<=n.time||t.nodes[v.index].owner===e||!Bt(t,e,e)||m.boarding!=null||m.house!=null||j(m).length<3)&&(v.until<=n.time&&(m.fordAvoid={index:v.index,until:n.time+10}),m.fordTask=void 0)}let d=!1;for(const m of[...l,...a]){let v=function(w){m.vehicle?.traffic&&L(m.goal,w)<1.35||(L(m.goal,w)>1.35||!j(m).some(y=>y.route.length)&&L(g,w)>4.3)&&yt(m,w,n.blocks,n.level===2&&!m.vehicle&&m.stress>.22&&m.morale>=.4&&j(m).length>=3&&L(g,w)>7&&o.length>0&&!n.shells.some(y=>y.kind==="barrage"&&y.age>0&&L(g,y.from)<zn))};if(f.has(m.id)||m.boarding!=null||m.vehicle?.passenger!=null||l.some(w=>w.boarding===m.id))continue;m.vehicle&&(m.vehicle.facing=void 0);const g=he(m),p=o.slice().sort((w,y)=>L(g,he(w))-L(g,he(y)))[0];n.level&&Ai(t,e,g)&&(!m.vehicle&&j(m).length<m.men.length&&gn(n,e,"replace",m),m.vehicle&&(m.men[0].hp<64||Qa(m))&&gn(n,e,"repair",m));const _=!m.vehicle&&j(m).length<=(m.mg?1:2);if(n.level&&r.length>1&&_&&m.house==null&&Ai(t,e,g)){Zn(m);for(const w of j(m))w.route=[];m.goal=g;continue}if(m.vehicle?.repair||lm(n,m,o)||n.level&&m.stress>.65&&Ai(t,e,g)&&j(m).length<3)continue;if(n.level&&r.length>1&&(m.vehicle?(m.men[0].hp<32||Qa(m)&&(!p||L(g,he(p))>ut(Ke(m),m.vehicle.kind).range+2))&&i.fuel>=wi.repair.fuel:_)&&!Ai(t,e,g)){v(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:Jn(t)[e]),m.vehicle&&(m.vehicle.reverse=!0);continue}if(m.retrieval)continue;if(m.mg&&n.level&&m.boarding==null&&m.house==null&&j(m).length>=2){const w=Ms(m),y=o.find(S=>!S.vehicle&&j(S).some(C=>L(w,C)<22.5&&bt(w,C,n.blocks)));if(y){for(const C of j(m))C.route=[];Zn(m),m.goal=g,m.target=y.id;const S=j(y).filter(C=>L(w,C)<22.5&&bt(w,C,n.blocks));S.some(C=>qf(m.axis,w,C))||Vl(m,S[0]);continue}}if(da(n,m,o))continue;if(n.level&&m.vehicle?.kind==="heavy"){const w=o.filter(y=>y.vehicle?.kind==="destroyer"&&bt(g,he(y),n.blocks)).sort((y,S)=>L(g,he(y))-L(g,he(S)))[0];if(w){const y=he(w),S=L(g,y),C=ut(Ke(m),"heavy").range-5;S>C+.5?yt(m,V(y.x+(g.x-y.x)*C/S,y.z+(g.z-y.z)*C/S),n.blocks):(m.men[0].route=[],m.goal=g),m.vehicle.facing=Math.atan2(y.x-g.x,y.z-g.z),m.target=w.id;continue}}if(m.vehicle?.kind==="destroyer"){const w=o.filter(y=>y.vehicle&&bt(g,he(y),n.blocks)).sort((y,S)=>L(g,he(y))-L(g,he(S)))[0];if(w){const y=he(w),S=L(g,y);if(S>.1&&S<ut(Ke(m),"destroyer").range+2){const C=ut(Ke(m),"destroyer").range-.8;S<C-1.1?(v(V(g.x+(g.x-y.x)*(C-S)/S,g.z+(g.z-y.z)*(C-S)/S)),m.vehicle.reverse=!0):S<=C+.6?(m.men[0].route=[],m.goal=g):yt(m,V(y.x+(g.x-y.x)*C/S,y.z+(g.z-y.z)*C/S),n.blocks),m.target=w.id;continue}}}if(m.id===4+e&&m.vehicle&&(d||n.breakthrough&&n.level&&n.time<8&&m.vehicle.kind==="heavy"&&i.opening==="bridge"&&Bt(t,e,e)&&l.some(w=>w.house==null&&w.boarding==null&&!w.mg&&w.stress<=.45&&j(w).length>=3&&L(w.goal,t.nodes[3])<7))){v(V(-s*2,s*10));continue}if(n.time<m.regroupUntil&&Bt(t,e,e))continue;const x=um(n,m,l,o,u);if(x){x.point&&v(x.point),x.target!=null&&(m.target=x.target),h.set(x.index,(h.get(x.index)??0)+1);continue}if(n.level&&!m.vehicle&&!m.mg&&m.house==null&&Bt(t,e,e)&&j(m).length>=3){const w=t.nodes.find((y,S)=>(S===2||S===4)&&y.owner===e&&L(y,g)<5.5&&ma(n,y,o));if(w){const y=t.nodes.indexOf(w);h.set(y,(h.get(y)??0)+1);const S=ma(n,w,o),C=j(m)[0];if(L(C,he(S))<=Rr&&bt(C,he(S),n.blocks)){Zn(m);for(const U of j(m))U.route=[];m.goal=g,m.target=S.id}else v(V(w.x,s*2.7));continue}}const M=hm(n,m);if(M){if(M.index!==3&&Wl(n,m,o,M.point))continue;M.index===3&&(d=!0),h.set(M.index,(h.get(M.index)??0)+1),(M.index===3||L(g,M.point)<7||!sh(n,m,o,M.point))&&v(M.point);continue}let T=-1/0,E=3;t.nodes.forEach((w,y)=>{let S=0;y===e?S=Bt(t,e,y)?-30:100:y===1-e?S=n.level===2&&t.nodes.slice(2).filter(U=>U.owner===e).length>=2&&w.owner!==e?35:-50:(S=w.owner===e?4:w.owner===-1?32:40,m.vehicle?.kind==="scout"&&y!==3&&(S+=10),y===3&&(S+=n.level?5:14),n.level===2&&(m.vehicle?.kind==="armor"||m.vehicle?.kind==="heavy"||m.vehicle?.kind==="destroyer")&&y===3&&w.owner===-1&&l.some(U=>L(U.goal,w)<7)&&(S+=12),Ko(t,y)==="fuel"&&!a.length&&(S+=6),n.level===2&&y!==3&&Math.sign(w.x)===Math.sign(g.x)&&Math.abs(g.x)>3&&(S+=5),n.level===2&&Ko(t,y)==="ammo"&&i.ammo<25&&(S+=5),n.level===2&&w.owner===e&&o.some(U=>L(he(U),w)<10)&&(S+=21),m.vehicle&&l.some(U=>L(U.goal,w)<7)&&!a.some(U=>U!==m&&L(U.goal,w)<8)&&(S+=n.level?20:0));const C=rt(n.blocks).links;if(C&&w.owner!==e&&y>=2){const U=C.some(([k,H])=>k===y&&Bt(t,e,H)||H===y&&Bt(t,e,k));S+=U?22:-18,Ko(t,y)==="victory"&&(S+=8)}w.contested&&(S+=13),m.fordAvoid?.index===y&&m.fordAvoid.until>n.time&&(S-=100),S-=L(w,g)*.51,S-=(h.get(y)??0)*(n.level?24:11),n.level===2&&(S-=o.filter(U=>L(he(U),w)<8).length*3),L(m.goal,w)<4.5&&(S+=7),S>T&&(T=S,E=y)}),h.set(E,(h.get(E)??0)+1);const A=t.nodes[E];(E===2||E===4)&&Wl(n,m,o,A)||qp(n,m,o,A)||sh(n,m,o,A)||(m.vehicle&&E>=2&&l.some(w=>L(w.goal,A)<7)&&A.owner!==1-e?v(V(A.x,A.z+s*6)):v(V(A.x+s*(h.get(E)-1)*1.5,A.z+s*1.1)),p&&(m.target=o.find(w=>w.vehicle&&m.vehicle)?.id??p.id))}}function Js(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=L(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=V(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of Qc(o,t,.08))if(fi(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function Ri(n,e,t){return e.some(i=>j(i).some(r=>L(r,n)<Vf(i.vehicle?.kind)&&bt(r,n,t)))}class lu{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=rt(e).id){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,Ks(e,c);const f=rt(e);for(const h of this.squads){const d=(h.team?-1:1)*(f.hub+(h.id%2?7:4)),m=d-h.men[0].z;for(const v of h.men)v.z+=m;h.goal.z=d,h.army=l[h.team];for(const v of h.men)v.ammo=Zs[h.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=sm(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(ga(0,4,4,f.hub+5,a?"destroyer":"armor",l[0]),ga(1,5,-4,-f.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[Er(0,0,19,0),Er(0,-5,22,1),Er(1,0,-19,2),Er(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&j(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:j(i).filter(r=>Ri(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&Ri(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return j(e).some(i=>Ri(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return nm(this,e);if(this.supply)return pm(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.vehicle){Em(this,o);continue}let a=he(o),l=t.slice().sort((f,h)=>L(he(f),a)-L(he(h),a))[0],c=V(0,r*1.6);this.level&&s>0&&(c=V(-6*r,6*r)),this.level&&s===0&&this.time<4&&(c=V(1*r,5*r)),s>0&&this.level&&l&&j(o).length<=2&&i.length>1&&this.time<36?c=V(0,r*(rt(this.blocks).hub+3)):this.level==2&&l&&s>0&&this.time<30&&Js(he(l),a,this.blocks)>0?c=V(rt(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(c=V(2*r,r*2)),(L(o.goal,c)>1.1||!j(o).some(f=>f.route.length)&&L(a,c)>3)&&yt(o,c,this.blocks),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]);for(const s of wm(this.squads,this.blocks,e))this.revision++,this.shots.push({from:V(s.x,s.z),to:V(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});Ju(this),eh(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(bm(this,s),!1)),Ju(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){j(s).length&&Sm(this,s,e);continue}Gp(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.mg&&(em(s,this.blocks,this.squads),tm(s,e));const o=Hp(s,e),a=this.side(1-s.team).map(l=>({f:l,men:j(l)}));for(let l of j(s)){const c=l===o,f=c?tu:Zs[Ke(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let h=1/0,u,d;for(let{f:_,men:x}of a)for(let M of x){if(M.hp<=0||c&&!qf(s.axis,l,M))continue;let T=L(l,M),E=T-(s.target==_.id?35:0);_.vehicle&&(s.mg||l!==j(s)[0]||T>Rr)||T<f.range&&E<h&&bt(l,M,this.blocks)&&(h=E,u=M,d=_)}if(!u||!d){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let m=u;if(l.angle=Math.atan2(m.x-l.x,m.z-l.z),d.vehicle){const _=ad(d,l,Hf,29,this.random);this.shots.push({from:Qu(l),to:V(m.x,m.z),kind:"rocket",muzzle:jo(l),age:0,hit:_}),_&&(s.xp+=2),l.cool=6;continue}let v=Js(m,l,this.blocks),g=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*L(l,m))*(1-.62*s.stress)*(1-v)*$f(m)*(1-.12*l.fatigue)*Wp(s)*(c?.69:1),p=this.random()<g;if(m.alert=3.5,d.stress=Math.min(1,d.stress+(c?.108:.062)*(1-v)),p&&(m.hp-=f.damage*(1-v*.52),m.hit=.18,s.xp++),this.shots.push({from:Qu(l),muzzle:jo(l),chest:jo(m)-.1,to:V(m.x+(p?0:this.random()*2-1),m.z),age:0,hit:p}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=f.delay*(1+s.stress)),--s.belt<=0&&(s.belt=f.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=Hl);continue}l.cool=(f.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=f.mag)}}if(eh(this),Zp(this),Qp(this),this.supply)return am(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>j(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(j).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function ma(n,e,t){return t.find(i=>i.vehicle&&L(he(i),e)<ut(Ke(i),i.vehicle.kind).range&&bt(he(i),e,n.blocks))}function sd(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=ma(n,n.supply.nodes[i.index],t);if(r){const o=he(r);i.last={...V(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||Ri(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function Gl(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function mm(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=Gl(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==Gl(i)&&n.revision++}!zf(e.x,e.z,0,rt(n.blocks))&&(!rt(n.blocks).river||Math.abs(e.z)>3.6)&&!n.craters.some(i=>L(e,i)<1.45)&&(n.craters.push(V(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function cu(n,e,t){const i=Math.ceil(L(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=V(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&fi(o,a,.06))||De(o.x,o.z)>De(n.x,n.z)*(1-s)+De(e.x,e.z)*s+1.4)return o}return V(e.x,e.z)}function od(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||Fa(Ke(n),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>rt(t).bound)return;const s=cu(r,e,t),o=L(r,s);return{hit:s,distance:o,blocked:L(s,e)>.01,valid:o>=3&&o<=ut(Ke(n),i.kind).range}}function gm(n,e,t){const i=n.vehicle,r=n.men[0],s=od(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return tr(n),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function vm(n,e,t,i){const r=he(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||L(r,a)>8||L(a,i)>12)continue;const l=a.w>a.d?V(a.x,a.z+Math.sign(r.z-a.z)):V(a.x+Math.sign(r.x-a.x),a.z);if(!Pt(l,n.blocks)||!bt(l,t,n.blocks)||L(l,t)>Zs[Ke(e)].range-1||Js(l,t,n.blocks)<.35)continue;const c=L(r,l)+L(l,i)*.4;c<o&&(s=a,o=c)}return s}function sh(n,e,t,i){if(!n.level||!t.length||e.vehicle)return!1;const r=he(e);let s,o=1/0;for(const c of t){const f=he(c),h=L(r,f);if(h>(c.vehicle?8:15)||!j(e).some(d=>bt(d,f,n.blocks)))continue;const u=h+(c.vehicle?-5:j(c).length);u<o&&(o=u,s=c)}if(!s)return!1;const a=he(s);if(n.time<e.holdUntil)return e.target=s.id,!0;if(n.time<e.nextHold||L(r,i)<3.4)return!1;const l=s.vehicle?void 0:vm(n,e,a,i);if(l)yt(e,l,n.blocks);else{if(s.vehicle&&L(a,r)>7)return!1;for(const c of j(e))c.route=[];e.goal=r}return e.target=s.id,e.holdUntil=n.time+(l?6:3),e.nextHold=e.holdUntil+4,!0}function _m(n,e,t){const i=cu(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&j(r).some(s=>L(s,i)<3.4))}function Wl(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=he(e),s=e.team?-1:1;if(L(r,i)>13||r.z*s<-2)return!1;const o=j(e),a=o[0],l=t.filter(v=>{if(!v.vehicle)return!1;const g=v.men[0],p=ut(Ke(v),v.vehicle.kind).range;return L(g,i)<p&&bt(g,i,n.blocks)||o.some(_=>L(_,g)<p&&bt(_,g,n.blocks))});if(!l.length)return!1;const c=l.filter(v=>ut(Ke(v),v.vehicle.kind).armor[za(v.men[0],a)]<Hf*(Zi.min+Zi.width)),f=c.find(v=>L(a,v.men[0])<=Rr&&bt(a,v.men[0],n.blocks));if(f&&a.cool<=.5){Zn(e);for(const v of o)v.route=[];return e.goal=r,e.target=f.id,!0}if(l.length===1&&c.length&&!f&&a.cool<=.5&&e.stress<.3&&L(a,c[0].men[0])<Rr+4&&L(i,c[0].men[0])<Rr-1)return!1;let h,u=-1/0;for(const v of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const g of[14,18,22]){const p=V(Math.sign(i.x)*v,s*g);if(!Pt(p,n.blocks,1.5))continue;const x=Math.min(...l.map(M=>{const T=M.men[0],E=L(T,p);return E+(bt(T,p,n.blocks)?E>ut(Ke(M),M.vehicle.kind).range?12:0:30)}))-L(p,r)*1.1;x>u&&(h=p,u=x)}if(!h)return!1;yt(e,h,n.blocks),e.regroupUntil=n.time+5;const d=i.x<0?2:4,m=n.supply?.nodes[e.team];return m?.owner===e.team&&!m.contested&&n.supply?.nodes[d].owner!==e.team&&o.length>=3&&e.fordTask?.index!==d&&(e.fordTask={index:d,until:n.time+22}),sd(n,e,t),!0}function ga(n,e,t,i,r="armor",s=n){const o=Er(n,t,i,e,!1,s);return o.men=[{...o.men[0],x:t,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function $n(n){return Math.atan2(Math.sin(n),Math.cos(n))}function Zo(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function xm(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||L(i,e)<.75?!1:(tr(n),t.coverMove=void 0,i.route=[],n.goal=V(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function Mm(n,e,t,i){const r=n.vehicle,s=n.men[0],o=ut(Ke(n),r.kind);r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const a=kp(n,t,e,i);for(;s.route.length&&L(s,s.route[0])<.19;)s.route.shift();let l=s.route[0],c=0;if(!l&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=Zo(s.angle,s.angle+$n(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs($n(r.facing-s.angle))<1e-6&&(r.facing=void 0),l&&!a){const v=Math.atan2(l.x-s.x,l.z-s.z)+(r.reverse?Math.PI:0),g=$n(v-s.angle);s.angle=Zo(s.angle,s.angle+g,o.turn*i*(r.tracks?.42:1));const p=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);Math.abs(g)<.35&&(c=Math.min(p,Math.sqrt(8*Tm(s)))*(r.reverse?-1:1))}Ke(n)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,$n(r.turret-s.angle)))),r.speed=Zo(r.speed,c,i*(Math.abs(c)>Math.abs(r.speed)?2.2:6));const f=r.speed*i,h=V(s.x+Math.sin(s.angle)*f,s.z+Math.cos(s.angle)*f),u=dt(r.kind),d=t.find(v=>v!==n&&v.vehicle&&L(v.men[0],h)<u+dt(v.vehicle.kind)+.12&&L(v.men[0],h)<L(v.men[0],s));if(s.walk=0,!Pt(h,Nr(e,r.kind),u-.12)||d){if(r.speed=0,++r.blocked>=6){const v=d?fo(e,[...e,{...V(d.men[0].x,d.men[0].z),w:3.5,d:3.5,kind:"hull",hp:1}]):e;d&&(r.recovery={...n.goal}),s.route=Ji(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,v,r.kind,u),r.blocked=0}return[]}r.blocked=0;const m=[];if(Math.abs(f)>1e-4)for(const v of e)v.hp>0&&Wf(r.kind,v)&&fi(h,v,u-.12)&&(v.hp=0,m.push(v));return Object.assign(s,h),s.walk=Math.abs(r.speed),s.phase+=f,m}function za(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function ad(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=ut(Ke(n),o.kind).armor[za(s,e)];if(t*(Zi.min+r()*Zi.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const ld=n=>Math.max(.1,n/55);function ym(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=ld(L(n,o));o=V(e.x+r*l,e.z+s*l)}return o}function Sm(n,e,t){const i=e.vehicle,r=e.men[0],s=ut(Ke(e),i.kind);if(i.repair)return;const o=Fa(Ke(e),i.kind),a=Ke(e)===2&&i.kind==="destroyer";let l,c,f=1/0,h;for(const g of n.side(1-e.team))for(const p of j(g)){if(o&&g.vehicle)continue;const _=L(r,p),x=_-(g.vehicle?18:0)-(g.id===e.target?40:0);_<s.range&&x<f&&bt(r,p,n.blocks)&&(f=x,h=p,l=p,c=g)}if(i.aim?h=i.aim:l&&!o&&l.walk>.1&&(h=ym(r,l,(c?.vehicle?.speed??0)<0)),!h)return;const u=Math.atan2(h.x-r.x,h.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=u),i.turret=r.angle+Math.max(-.14,Math.min(.14,$n(i.turret-r.angle))));const d=$n(u-i.turret);if(i.turret=Zo(i.turret,i.turret+d,s.slew*t*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,$n(i.turret-r.angle)))),Math.abs(a?$n(u-i.turret):d)>.07||r.cool>0)return;if(o&&c&&l){const g=Js(l,r,n.blocks),p=n.random()<(r.walk>.2?.24:.51)*(1-g)*$f(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-g)),p&&(l.hp-=s.damage,l.hit=.16),n.shots.push({from:V(r.x,r.z),to:V(l.x,l.z),muzzle:1.98,chest:jo(l)-.1,age:0,hit:p}),r.cool=s.delay*(i.gun?1.7:1);return}const m=(.012+r.walk*.012)*L(r,h);let v=V(h.x+m*(n.random()*2-1),h.z+m*(n.random()*2-1));if(!(!i.aim&&_m(n,e,v))){if(i.aim){if(r.walk>.1)return;v=i.aim,i.aim=void 0}v=cu(r,v,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:V(r.x,r.z),to:v,age:0,kind:i.kind,duration:ld(L(r,v)),team:e.team,army:Ke(e)}),n.shots.push({from:V(r.x,r.z),to:v,hit:!1,age:0,kind:"cannon"})}}function bm(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage",o=Gf[e.kind??"armor"],a=ut(e.army??n.armies[r],e.kind==="barrage"?void 0:e.kind);let l=!1;for(let f of n.squads)for(let h of j(f)){const u=L(h,i);f.vehicle?s&&u<oi.armorRadius?(h.hp=Math.max(0,h.hp-Math.round(oi.armorDamage*(1-u/oi.armorRadius))),h.hit=.45,f.vehicle.repair=!1,u<oi.trackRadius&&(f.vehicle.tracks=!0),h.hp||(h.route=[],f.vehicle.speed=0)):!s&&u<dt(f.vehicle.kind)+.04&&(l=!ad(f,t,a.penetration,a.damage,n.random)):u<o.splash&&bt(i,h,n.blocks)&&(h.hp-=(1-u/o.splash)*o.damage,h.hit=.18,f.stress=Math.min(1,f.stress+.17))}const c=n.revision;mm(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function Em(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1;if(da(n,e,s))return;const a=o?V(0,r*(rt(n.blocks).hub+3)):V(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&L(i,a)<3){t.repair=!0,i.route=[];return}L(e.goal,a)>1.2&&(yt(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}function Tm(n){const[e,t]=n.route;let i=L(n,e);if(!t)return i;const r=t.x-e.x,s=t.z-e.z;for(let o=1;o<n.route.length;o++){const a=n.route[o-1],l=n.route[o];if(l.x-a.x!==r||l.z-a.z!==s)break;i+=L(a,l)}return i}function Er(n,e,t,i,r=!1,s=n){return{team:n,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,id:i,goal:V(e,t),target:-1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(n?-1:1)*(a%3-1)*1.35,z:t+(n?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:Zs[s].mag,hit:0,reload:0,kick:0}))}}const j=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function he(n){let e=j(n);return e.length?e.reduce((t,i)=>V(t.x+i.x/e.length,t.z+i.z/e.length),V(0,0)):n.goal}function yt(n,e,t,i=!1,r=[]){if(n.carrier==null){if(e=V(e.x,e.z),n.mg){Qn(n);const s=he(n);L(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(ps(n,t,e),Zn(n),n.bounding=i&&!n.vehicle&&j(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){tr(n),n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Ji(n.men[0],e,t,n.vehicle.kind,dt(n.vehicle.kind));return}for(const{m:s,dest:o}of cd(n,e,t,r))s.route=ds(s,o,t)}}function cd(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&L(e,o)<3.8),s=he(n);return j(n).map((o,a)=>{let l=V(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const c=a-(n.mg?1:2),f=r.w>r.d,h=(f?s.z-r.z:s.x-r.x)>0?1:-1;l=f?V(r.x+c,r.z+h):V(r.x+h,r.z+c);for(let u=0;u<6&&Na(l,i);u++)l=f?V(l.x,l.z+h):V(l.x+h,l.z)}return l=fs(l,t,i),i.push(l),{m:o,dest:l}})}function wm(n,e,t){const i=[];for(const o of n)o.vehicle&&j(o).length&&i.push(...Mm(o,e,n,t));for(const o of n)o.bounding&&Xp(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap(j);for(let o of n)for(let a of j(o)){if(o.vehicle||(Yp(a,o,e,t),o.inside||a.covering))continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const g of r)if(L(a,g)<1.72){let _=Math.atan2(a.x-g.x,a.z-g.z),x=V(a.x+Math.sin(_)*.24,a.z+Math.cos(_)*.24);Pt(x,e,.22)&&Object.assign(a,x)}for(;a.route.length&&L(a,a.route[0])<(a.route.length>1?.34:.13);)a.route.shift();const l=a.route[0];if(l&&a.detour!==l&&r.some(g=>g.walk<.1&&L(g,l)<1.76)){const g=r.filter(x=>x.walk<.1).map(x=>({x:x.x,z:x.z,kind:"hull",hp:1,w:2.96,d:2.96})),p=a.route.at(-1),_=ds(a,p,fo(e,[...e,...g]));_.length&&L(_.at(-1),p)<.01&&(a.route=_),a.detour=a.route[0]}const c=a.route[0];if(a.walk=0,!c)continue;const f=L(a,c);let h=(c.x-a.x)/f,u=(c.z-a.z)/f;for(let g of s)if(g!==a){let p=L(a,g);p<.82&&p>.001&&(h+=(a.x-g.x)*(.82-p)*1.7/p,u+=(a.z-g.z)*(.82-p)*1.7/p)}const d=(h*(c.x-a.x)+u*(c.z-a.z))/f;d<.48&&(h+=(.48-d)*(c.x-a.x)/f+(c.z-a.z)*.35/f,u+=(.48-d)*(c.z-a.z)/f-(c.x-a.x)*.35/f);let m=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.bounding?1.19:o.stance?.78:1),v=V(a.x+h*m*t,a.z+u*m*t);if((!Pt(v,e,.24)||L(v,c)>=f)&&(v=V(a.x+(c.x-a.x)/f*Math.min(m*t,f),a.z+(c.z-a.z)/f*Math.min(m*t,f))),!Pt(v,e,.21)){a.route=ds(a,a.route.at(-1)??o.goal,e);continue}a.walk=L(a,v)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(h,u),Object.assign(a,v)}return i}function va(n,e){const t=n.player?-1:1;return e==="infantry"?V(-t,15*t):V(4*t,14*t)}function Am(n){const e=n.squads[n.player*2],t=n.squads[4+n.player],i=n.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=he(e),t.men[0].hp=60,t.vehicle.engine=!0,n.recoveryCourse={step:0,infantry:e.id,armor:t.id,replacements:n.supply.teams[n.player].replaced,repairStarted:!1},n.tutorial=0,n.level=0}function Eo(n,e,t){return Bt(n.supply,n.player,n.player)&&e.carrier==null&&e.house==null&&!j(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&L(he(e),va(n,t))<(t==="infantry"?1.8:.8)}function Rm(n){const e=n.recoveryCourse;if(!e||!n.supply||e.step===9)return;const t=n.squads[e.infantry],i=n.squads[e.armor],r=i.vehicle;if(!(!t.men.some(s=>s.hp>0)||!j(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&L(t.goal,va(n,"infantry"))<1&&(e.step=2),e.step===2&&(Eo(n,t,"infantry")?e.step=3:j(t).some(s=>s.route.length)||(e.step=1)),e.step===3&&(Eo(n,t,"infantry")?j(t).length===t.men.length&&n.supply.teams[n.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&L(i.goal,va(n,"armor"))<1&&(e.step=6),e.step===6&&(Eo(n,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!Eo(n,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,n.tutorial=2;return}e.step=r.repair?8:7}}function Cm(n,e,t=0){return e===4?"":n===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?n?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?n?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(t===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":n?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function Pm(n){return n.breakthrough?5:n.tutorial>=0?4:n.annihilation?3:n.supply?2:n.mechanized?0:1}function Im(n){return n.recoveryCourse?"recovery":n.transportCourse?"transport":n.supplyCourse?"supply":n.armorCourse?"armor":"infantry"}function ud(n,e,t,i,r){const s=i===4;s&&rt(n).id!=="crossing"&&(n=eu("crossing"));const o=e===1?1:0,a=new lu(n,o,t,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?rt(n).allies:0,1]);return a.annihilation=i===3,a.tutorial=s?0:-1,s&&(a.level=0,r==="armor"&&Jp(a),r==="supply"&&im(a),r==="transport"&&Kp(a),r==="recovery"&&Am(a)),a}const hd="rubezh.preferences.v1",fd=()=>localStorage;function Lm(n=fd){const e={quality:1,muted:!1};try{const t=JSON.parse(n().getItem(hd)??"null");t&&typeof t=="object"&&!Array.isArray(t)&&(Number.isInteger(t.quality)&&t.quality>=0&&t.quality<=4&&(e.quality=t.quality===4?1:t.quality),typeof t.muted=="boolean"&&(e.muted=t.muted))}catch{}return e}function oh(n,e=fd){try{e().setItem(hd,JSON.stringify({quality:n.quality,muted:n.muted}))}catch{}}function Dm(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];n.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const ah=new WeakMap;function Um(n,e){const t=ah.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((u,d)=>u!==t?.ids[d]),s=r?(t?e.find(u=>!t.ids.includes(u)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=document.activeElement,l=a instanceof HTMLElement&&n.contains(a),c=l&&!e.includes(Number(a.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&!c)return;(r||c)&&l&&o.focus({preventScroll:!0}),ah.set(n,{ids:[...e],width:i,target:o});const f=o.getBoundingClientRect(),h=n.getBoundingClientRect();f.left<h.left?n.scrollLeft+=f.left-h.left:f.right>h.right&&(n.scrollLeft+=f.right-h.right)}function Nm(n,e,t,i=[]){const r=po(n,i),s=n.filter(h=>!h.vehicle),o=n.filter(h=>h.vehicle),a=[...s,...o],l=a.length?he(a[0]).z-e.z:0,c=Math.abs(l)>1?Math.sign(l):n[0]?.team?-1:1;let f=0;for(const[h,u]of a.entries()){if(!j(u).length)continue;const d=u.vehicle?(s.length?(s.length-1)*3+5:0)+(h-s.length)*4.5:h*3,m=e.z+c*d,v=V(e.x,Math.abs(m)<=rt(t).bound?m:e.z-c*d);if(!u.vehicle){yt(u,v,t,u.byRush,r);continue}const g=dt(u.vehicle.kind),p=Nr(t,u.vehicle.kind),_=Math.max(2,g+.5),x=r.map(T=>({...T,clearance:(T.clearance??.95)+g})),M=fs(v,p,x,g,he(u));if(Pt(M,p,g)&&!Na(M,x))yt(u,M,t),r.push({...M,clearance:_});else{f++;const T=u.men[0];r.push({...V(T.x,T.z),clearance:_});const E=T.route.at(-1);E&&r.push({...E,clearance:_})}}return f}const dd=9;function _a(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function Fm(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=he(a),c=a.men.reduce((f,h)=>L(f,l)<=L(h,l)?f:h);n.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of n)s.has(a)||(r<l.time||r-l.time>=dd||Ri(l,t,i)?n.delete(a):o.push(l));return o}const Gi=document.createElementNS("http://www.w3.org/2000/svg","svg");Gi.id="sight";Gi.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const As=(n,e,t)=>V(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),kn=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function rr(n,e){const t=Gi.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function zm(n,e,t,i,r){if(!n?.vehicle){Gi.style.display="none";return}Gi.parentNode||document.getElementById("hud").prepend(Gi),Gi.style.display="block";const s=n.men[0],o=n.vehicle,a=ut(Ke(n),o.kind).range,l=g=>r(g,.22),c=l(s),f=(g,p=0,_=Math.PI,x=96)=>{let M="",T=!1;for(let E=0;E<=x;E++){const A=As(s,g,p+_*(2*E/x-1)),w=l(A);if(!Number.isFinite(w.x+w.z)||Math.abs(w.z)>innerHeight*4||Math.abs(w.x)>innerWidth*4||Math.max(Math.abs(A.x),Math.abs(A.z))>rt(i).bound){T=!1;continue}M+=(T?"L":"M")+kn(w),T=!0}return M};rr(0,e?f(a):""),rr(1,e?f(3,0,Math.PI,36):"");const h=As(s,4,s.angle);rr(2,f(3.35,s.angle,Math.acos(.64),24)+"M"+kn(l(As(s,3.35,s.angle-.18)))+"L"+kn(l(h))+"L"+kn(l(As(s,3.35,s.angle+.18)))),rr(3,e?"M"+kn(c)+"L"+kn(l(As(s,6,o.turret))):"");const u=t&&e?od(n,t,i):void 0,d=!!t&&(e?!u?.valid:L(s,t)<.75);Gi.dataset.state=d?"invalid":u?.blocked?"blocked":"clear";const m=t&&l(u?.hit??t);return rr(4,m?"M"+kn(c)+"L"+kn(m):""),rr(5,u?.blocked&&m&&t?"M"+kn(m)+"L"+kn(l(t)):""),rr(6,m?"M"+kn(m)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?e?u?(d?u.distance<3?"Слишком близко":"Вне дальности":u.blocked?"Преграда":"До цели")+" · "+u.distance.toFixed(1)+" м":"За границей карты":d?"Слишком близко":"Отпустите для разворота":void 0}function Xl(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function pd(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&j(s).length&&t.add(s.id)}return[...t]}function Om(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+ha[n.armies[0]]+"</td><td>"+(n.armies[1]===1?"ГЕР":ha[n.armies[1]])+"</td></tr></thead><tbody>"+(n.annihilation?"":i("Очки",n.score.map(Math.ceil)))+(n.supply?i("Захваты",n.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(n.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+t+"</small>":"")+"</section>"}function Bm(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}const lh=new WeakMap;function Dn(n,e){lh.get(n)!==e&&(lh.set(n,e),n.innerHTML=e)}const uu="180",km=0,ch=1,Hm=2,Vm=0,Oa=1,Gm=2,yi=3,Qi=0,_n=1,ai=2,$i=0,ls=1,uh=2,hh=3,fh=4,Wm=5,mr=100,Xm=101,qm=102,Ym=103,$m=104,jm=200,Km=201,Zm=202,Jm=203,ql=204,Yl=205,Qm=206,e0=207,t0=208,n0=209,i0=210,r0=211,s0=212,o0=213,a0=214,$l=0,jl=1,Kl=2,ms=3,Zl=4,Jl=5,Ql=6,ec=7,hu=0,l0=1,c0=2,ji=0,u0=1,h0=2,f0=3,d0=4,p0=5,m0=6,g0=7,md=300,gs=301,vs=302,tc=303,nc=304,Ba=306,ic=1e3,Tr=1001,rc=1002,Rn=1003,v0=1004,To=1005,jn=1006,el=1007,wr=1008,hi=1009,gd=1010,vd=1011,Qs=1012,fu=1013,Lr=1014,li=1015,mo=1016,du=1017,pu=1018,eo=1020,_d=35902,xd=35899,Md=1021,yd=1022,Kn=1023,to=1026,no=1027,ka=1028,mu=1029,Sd=1030,gu=1031,vu=1033,Jo=33776,Qo=33777,ea=33778,ta=33779,sc=35840,oc=35841,ac=35842,lc=35843,cc=36196,uc=37492,hc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,vc=37813,_c=37814,xc=37815,Mc=37816,yc=37817,Sc=37818,bc=37819,Ec=37820,Tc=37821,wc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,Ic=36285,Lc=36286,_0=3200,x0=3201,_u=0,M0=1,Wi="",vn="srgb",_s="srgb-linear",xa="linear",Mt="srgb",Or=7680,dh=519,y0=512,S0=513,b0=514,bd=515,E0=516,T0=517,w0=518,A0=519,ph=35044,R0=35048,mh="300 es",ci=2e3,Ma=2001;class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gh=1234567;const qs=Math.PI/180,io=180/Math.PI;function Ss(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function xu(n,e){return(n%e+e)%e}function C0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function P0(n,e,t){return n!==e?(t-n)/(e-n):0}function Ys(n,e,t){return(1-t)*n+t*e}function I0(n,e,t,i){return Ys(n,e,1-Math.exp(-t*i))}function L0(n,e=1){return e-Math.abs(xu(n,e*2)-e)}function D0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function U0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function N0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function F0(n,e){return n+Math.random()*(e-n)}function z0(n){return n*(.5-Math.random())}function O0(n){n!==void 0&&(gh=n);let e=gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function B0(n){return n*qs}function k0(n){return n*io}function H0(n){return(n&n-1)===0&&n!==0}function V0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function G0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function W0(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),f=o((e+i)/2),h=s((e-i)/2),u=o((e-i)/2),d=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*f,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ts(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const X0={DEG2RAD:qs,RAD2DEG:io,generateUUID:Ss,clamp:et,euclideanModulo:xu,mapLinear:C0,inverseLerp:P0,lerp:Ys,damp:I0,pingpong:L0,smoothstep:D0,smootherstep:U0,randInt:N0,randFloat:F0,randFloatSpread:z0,seededRandom:O0,degToRad:B0,radToDeg:k0,isPowerOfTwo:H0,ceilPowerOfTwo:V0,floorPowerOfTwo:G0,setQuaternionFromProperEuler:W0,normalize:fn,denormalize:ts};class Je{constructor(e=0,t=0){Je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class go{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const u=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||l!==u||c!==d||f!==m){let g=1-a;const p=l*u+c*d+f*m+h*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),E=Math.atan2(T,p*_);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}const M=a*_;if(l=l*g+u*M,c=c*g+d*M,f=f*g+m*M,h=h*g+v*M,g===1-a){const T=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=T,c*=T,f*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[o],u=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+f*h+l*d-c*u,e[t+1]=l*m+f*u+c*h-a*d,e[t+2]=c*m+f*d+a*u-l*h,e[t+3]=f*m-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),h=a(s/2),u=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tl=new z,vh=new go;class qe{constructor(e,t,i,r,s,o,a,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],v=r[0],g=r[3],p=r[6],_=r[1],x=r[4],M=r[7],T=r[2],E=r[5],A=r[8];return s[0]=o*v+a*_+l*T,s[3]=o*g+a*x+l*E,s[6]=o*p+a*M+l*A,s[1]=c*v+f*_+h*T,s[4]=c*g+f*x+h*E,s[7]=c*p+f*M+h*A,s[2]=u*v+d*_+m*T,s[5]=u*g+d*x+m*E,s[8]=u*p+d*M+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*s,d=c*s-o*l,m=t*h+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=h*v,e[1]=(r*c-f*i)*v,e[2]=(a*i-r*o)*v,e[3]=u*v,e[4]=(f*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new qe;function Ed(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function q0(){const n=ya("canvas");return n.style.display="block",n}const _h={};function ro(n){n in _h||(_h[n]=!0,console.warn(n))}function Y0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const xh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $0(){const n={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=cs(r.r),r.g=cs(r.g),r.b=cs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wi?xa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_s]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:xh,fromXYZ:Mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:xh,fromXYZ:Mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const ct=$0();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Br;class j0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=ya("canvas")),Br.width=e.width,Br.height=e.height;const r=Br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ya("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let K0=0;class Mu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(il(r[o].image)):s.push(il(r[o]))}else s=il(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?j0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Z0=0;const rl=new z;class ln extends ys{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,i=Tr,r=Tr,s=jn,o=wr,a=Kn,l=hi,c=ln.DEFAULT_ANISOTROPY,f=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ss(),this.name="",this.source=new Mu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ic:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ic:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=md;ln.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,i=0,r=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(d+1)/2,T=(p+1)/2,E=(f+u)/4,A=(h+v)/4,w=(m+g)/4;return x>M&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=A/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=w/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=w/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class J0 extends ys{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new ln(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Mu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends J0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Td extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Q0 extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(s,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),Ao.subVectors(this.max,Rs),kr.subVectors(e.a,Rs),Hr.subVectors(e.b,Rs),Vr.subVectors(e.c,Rs),Di.subVectors(Hr,kr),Ui.subVectors(Vr,Hr),sr.subVectors(kr,Vr);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-sr.z,sr.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,sr.z,0,-sr.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-sr.y,sr.x,0];return!sl(t,kr,Hr,Vr,Ao)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,kr,Hr,Vr,Ao))?!1:(Ro.crossVectors(Di,Ui),t=[Ro.x,Ro.y,Ro.z],sl(t,kr,Hr,Vr,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new z,new z,new z,new z,new z,new z,new z,new z],Hn=new z,wo=new cn,kr=new z,Hr=new z,Vr=new z,Di=new z,Ui=new z,sr=new z,Rs=new z,Ao=new z,Ro=new z,or=new z;function sl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){or.fromArray(n,s);const a=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),f=i.dot(or);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const eg=new cn,Cs=new z,ol=new z;class Li{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):eg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);const t=Cs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Cs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(ol)),this.expandByPoint(Cs.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const vi=new z,al=new z,Co=new z,Ni=new z,ll=new z,Po=new z,cl=new z;class yu{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){al.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(al);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Co),a=Ni.dot(this.direction),l=-Ni.dot(Co),c=Ni.lengthSq(),f=Math.abs(1-o*o);let h,u,d,m;if(f>0)if(h=o*l-a,u=o*a-l,m=s*f,h>=0)if(u>=-m)if(u<=m){const v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(al).addScaledVector(Co,u),d}intersectSphere(e,t){vi.subVectors(e.center,this.origin);const i=vi.dot(this.direction),r=vi.dot(vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,r,s){ll.subVectors(t,e),Po.subVectors(i,e),cl.crossVectors(ll,Po);let o=this.direction.dot(cl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);const l=a*this.direction.dot(Po.crossVectors(Ni,Po));if(l<0)return null;const c=a*this.direction.dot(ll.cross(Ni));if(c<0||l+c>o)return null;const f=-a*Ni.dot(cl);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,i,r,s,o,a,l,c,f,h,u,d,m,v,g){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,f,h,u,d,m,v,g)}set(e,t,i,r,s,o,a,l,c,f,h,u,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Gr.setFromMatrixColumn(e,0).length(),s=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,d=o*h,m=a*f,v=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,d=l*h,m=c*f,v=c*h;t[0]=u+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-m,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,d=l*h,m=c*f,v=c*h;t[0]=u-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*f,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,d=o*h,m=a*f,v=a*h;t[0]=l*f,t[4]=m*c-d,t[8]=u*c+v,t[1]=l*h,t[5]=v*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*f,t[4]=v-u*h,t[8]=m*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*h+m,t[10]=u-v*h}else if(e.order==="XZY"){const u=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+v,t[5]=o*f,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*f,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tg,e,ng)}lookAt(e,t,i){const r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Fi.crossVectors(i,yn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Fi.crossVectors(i,yn)),Fi.normalize(),Io.crossVectors(yn,Fi),r[0]=Fi.x,r[4]=Io.x,r[8]=yn.x,r[1]=Fi.y,r[5]=Io.y,r[9]=yn.y,r[2]=Fi.z,r[6]=Io.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],_=i[3],x=i[7],M=i[11],T=i[15],E=r[0],A=r[4],w=r[8],y=r[12],S=r[1],C=r[5],U=r[9],k=r[13],H=r[2],Y=r[6],$=r[10],Q=r[14],X=r[3],oe=r[7],ce=r[11],ye=r[15];return s[0]=o*E+a*S+l*H+c*X,s[4]=o*A+a*C+l*Y+c*oe,s[8]=o*w+a*U+l*$+c*ce,s[12]=o*y+a*k+l*Q+c*ye,s[1]=f*E+h*S+u*H+d*X,s[5]=f*A+h*C+u*Y+d*oe,s[9]=f*w+h*U+u*$+d*ce,s[13]=f*y+h*k+u*Q+d*ye,s[2]=m*E+v*S+g*H+p*X,s[6]=m*A+v*C+g*Y+p*oe,s[10]=m*w+v*U+g*$+p*ce,s[14]=m*y+v*k+g*Q+p*ye,s[3]=_*E+x*S+M*H+T*X,s[7]=_*A+x*C+M*Y+T*oe,s[11]=_*w+x*U+M*$+T*ce,s[15]=_*y+x*k+M*Q+T*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*h-r*c*h-s*a*u+i*c*u+r*a*d-i*l*d)+v*(+t*l*d-t*c*u+s*o*u-r*o*d+r*c*f-s*l*f)+g*(+t*c*h-t*a*d-s*o*h+i*o*d+s*a*f-i*c*f)+p*(-r*a*f-t*l*h+t*a*u+r*o*h-i*o*u+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=h*g*c-v*u*c+v*l*d-a*g*d-h*l*p+a*u*p,x=m*u*c-f*g*c-m*l*d+o*g*d+f*l*p-o*u*p,M=f*v*c-m*h*c+m*a*d-o*v*d-f*a*p+o*h*p,T=m*h*l-f*v*l-m*a*u+o*v*u+f*a*g-o*h*g,E=t*_+i*x+r*M+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=_*A,e[1]=(v*u*s-h*g*s-v*r*d+i*g*d+h*r*p-i*u*p)*A,e[2]=(a*g*s-v*l*s+v*r*c-i*g*c-a*r*p+i*l*p)*A,e[3]=(h*l*s-a*u*s-h*r*c+i*u*c+a*r*d-i*l*d)*A,e[4]=x*A,e[5]=(f*g*s-m*u*s+m*r*d-t*g*d-f*r*p+t*u*p)*A,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*p-t*l*p)*A,e[7]=(o*u*s-f*l*s+f*r*c-t*u*c-o*r*d+t*l*d)*A,e[8]=M*A,e[9]=(m*h*s-f*v*s-m*i*d+t*v*d+f*i*p-t*h*p)*A,e[10]=(o*v*s-m*a*s+m*i*c-t*v*c-o*i*p+t*a*p)*A,e[11]=(f*a*s-o*h*s-f*i*c+t*h*c+o*i*d-t*a*d)*A,e[12]=T*A,e[13]=(f*v*r-m*h*r+m*i*u-t*v*u-f*i*g+t*h*g)*A,e[14]=(m*a*r-o*v*r-m*i*l+t*v*l+o*i*g-t*a*g)*A,e[15]=(o*h*r-f*a*r+f*i*l-t*h*l-o*i*u+t*a*u)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,h=a+a,u=s*c,d=s*f,m=s*h,v=o*f,g=o*h,p=a*h,_=l*c,x=l*f,M=l*h,T=i.x,E=i.y,A=i.z;return r[0]=(1-(v+p))*T,r[1]=(d+M)*T,r[2]=(m-x)*T,r[3]=0,r[4]=(d-M)*E,r[5]=(1-(u+p))*E,r[6]=(g+_)*E,r[7]=0,r[8]=(m+x)*A,r[9]=(g-_)*A,r[10]=(1-(u+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Gr.set(r[0],r[1],r[2]).length();const o=Gr.set(r[4],r[5],r[6]).length(),a=Gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);const c=1/s,f=1/o,h=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=f,Vn.elements[5]*=f,Vn.elements[6]*=f,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ci,l=!1){const c=this.elements,f=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r);let m,v;if(l)m=s/(o-s),v=o*s/(o-s);else if(a===ci)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ma)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ci,l=!1){const c=this.elements,f=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,v;if(l)m=1/(o-s),v=o/(o-s);else if(a===ci)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===Ma)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Gr=new z,Vn=new _t,tg=new z(0,0,0),ng=new z(1,1,1),Fi=new z,Io=new z,yn=new z,yh=new _t,Sh=new go;class On{constructor(e=0,t=0,i=0,r=On.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Su{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ig=0;const bh=new z,Wr=new go,_i=new _t,Lo=new z,Ps=new z,rg=new z,sg=new go,Eh=new z(1,0,0),Th=new z(0,1,0),wh=new z(0,0,1),Ah={type:"added"},og={type:"removed"},Xr={type:"childadded",child:null},ul={type:"childremoved",child:null};class Gt extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new z,t=new On,i=new go,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new qe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Th,e)}rotateZ(e){return this.rotateOnAxis(wh,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Th,e)}translateZ(e){return this.translateOnAxis(wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lo.copy(e):Lo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ps,Lo,this.up):_i.lookAt(Lo,Ps,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Wr.setFromRotationMatrix(_i),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(og),ul.child=e,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Gt.DEFAULT_UP=new z(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new z,xi=new z,hl=new z,Mi=new z,qr=new z,Yr=new z,Rh=new z,fl=new z,dl=new z,pl=new z,ml=new zt,gl=new zt,vl=new zt;class qn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Gn.subVectors(e,t),r.cross(Gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Gn.subVectors(r,t),xi.subVectors(i,t),hl.subVectors(e,t);const o=Gn.dot(Gn),a=Gn.dot(xi),l=Gn.dot(hl),c=xi.dot(xi),f=xi.dot(hl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,d=(c*l-a*f)*u,m=(o*f-a*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return ml.setScalar(0),gl.setScalar(0),vl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,i),vl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ml,s.x),o.addScaledVector(gl,s.y),o.addScaledVector(vl,s.z),o}static isFrontFacing(e,t,i,r){return Gn.subVectors(i,t),xi.subVectors(e,t),Gn.cross(xi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Gn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;qr.subVectors(r,i),Yr.subVectors(s,i),fl.subVectors(e,i);const l=qr.dot(fl),c=Yr.dot(fl);if(l<=0&&c<=0)return t.copy(i);dl.subVectors(e,r);const f=qr.dot(dl),h=Yr.dot(dl);if(f>=0&&h<=f)return t.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(qr,o);pl.subVectors(e,s);const d=qr.dot(pl),m=Yr.dot(pl);if(m>=0&&d<=m)return t.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Yr,a);const g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return Rh.subVectors(s,r),a=(h-f)/(h-f+(d-m)),t.copy(r).addScaledVector(Rh,a);const p=1/(g+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Do={h:0,s:0,l:0};function _l(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=xu(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_l(o,s,e+1/3),this.g=_l(o,s,e),this.b=_l(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=vn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const i=wd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ct.workingToColorSpace(sn.copy(this),e),Math.round(et(sn.r*255,0,255))*65536+Math.round(et(sn.g*255,0,255))*256+Math.round(et(sn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(sn.copy(this),t);const i=sn.r,r=sn.g,s=sn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=vn){ct.workingToColorSpace(sn.copy(this),e);const t=sn.r,i=sn.g,r=sn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Do);const i=Ys(zi.h,Do.h,t),r=Ys(zi.s,Do.s,t),s=Ys(zi.l,Do.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new je;je.NAMES=wd;let ag=0;class bs extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=ls,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Yl,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ql&&(i.blendSrc=this.blendSrc),this.blendDst!==Yl&&(i.blendDst=this.blendDst),this.blendEquation!==mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class pn extends bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new z,Uo=new Je;let lg=0;class Fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ph,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ts(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),r=fn(r,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ph&&(e.usage=this.usage),e}}class Ad extends Fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Rd extends Fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends Fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let cg=0;const In=new _t,xl=new Gt,$r=new z,Sn=new cn,Is=new cn,Jt=new z;class un extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?Rd:Ad)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Sn.min,Is.min),Sn.expandByPoint(Jt),Jt.addVectors(Sn.max,Is.max),Sn.expandByPoint(Jt)):(Sn.expandByPoint(Is.min),Sn.expandByPoint(Is.max))}Sn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Jt.fromBufferAttribute(a,c),l&&($r.fromBufferAttribute(e,c),Jt.add($r)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new z,l[w]=new z;const c=new z,f=new z,h=new z,u=new Je,d=new Je,m=new Je,v=new z,g=new z;function p(w,y,S){c.fromBufferAttribute(i,w),f.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),u.fromBufferAttribute(s,w),d.fromBufferAttribute(s,y),m.fromBufferAttribute(s,S),f.sub(c),h.sub(c),d.sub(u),m.sub(u);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(C),a[w].add(v),a[y].add(v),a[S].add(v),l[w].add(g),l[y].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,y=_.length;w<y;++w){const S=_[w],C=S.start,U=S.count;for(let k=C,H=C+U;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const x=new z,M=new z,T=new z,E=new z;function A(w){T.fromBufferAttribute(r,w),E.copy(T);const y=a[w];x.copy(y),x.sub(T.multiplyScalar(T.dot(y))).normalize(),M.crossVectors(E,y);const C=M.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,C)}for(let w=0,y=_.length;w<y;++w){const S=_[w],C=S.start,U=S.count;for(let k=C,H=C+U;k<H;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,f=new z,h=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){const m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new Fn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ch=new _t,ar=new yu,No=new Li,Ph=new z,Fo=new z,zo=new z,Oo=new z,Ml=new z,Bo=new z,Ih=new z,ko=new z;class Xt extends Gt{constructor(e=new un,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(Ml.fromBufferAttribute(h,e),o?Bo.addScaledVector(Ml,f):Bo.addScaledVector(Ml.sub(t),f))}t.add(Bo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),ar.copy(e.ray).recast(e.near),!(No.containsPoint(ar.origin)===!1&&(ar.intersectSphere(No,Ph)===null||ar.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ch.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Ch),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=x;M<T;M+=3){const E=a.getX(M),A=a.getX(M+1),w=a.getX(M+2);r=Ho(this,p,e,i,c,f,h,E,A,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);r=Ho(this,o,e,i,c,f,h,_,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=x;M<T;M+=3){const E=M,A=M+1,w=M+2;r=Ho(this,p,e,i,c,f,h,E,A,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,x=g+1,M=g+2;r=Ho(this,o,e,i,c,f,h,_,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function ug(n,e,t,i,r,s,o,a){let l;if(e.side===_n?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Qi,a),l===null)return null;ko.copy(a),ko.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:n}}function Ho(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Fo),n.getVertexPosition(l,zo),n.getVertexPosition(c,Oo);const f=ug(n,e,t,i,Fo,zo,Oo,Ih);if(f){const h=new z;qn.getBarycoord(Ih,Fo,zo,Oo,h),r&&(f.uv=qn.getInterpolatedAttribute(r,a,l,c,h,new Je)),s&&(f.uv1=qn.getInterpolatedAttribute(s,a,l,c,h,new Je)),o&&(f.normal=qn.getInterpolatedAttribute(o,a,l,c,h,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new z,materialIndex:0};qn.getNormal(Fo,zo,Oo,u.normal),f.face=u,f.barycoord=h}return f}class di extends un{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(h,2));function m(v,g,p,_,x,M,T,E,A,w,y){const S=M/A,C=T/w,U=M/2,k=T/2,H=E/2,Y=A+1,$=w+1;let Q=0,X=0;const oe=new z;for(let ce=0;ce<$;ce++){const ye=ce*C-k;for(let Oe=0;Oe<Y;Oe++){const at=Oe*S-U;oe[v]=at*_,oe[g]=ye*x,oe[p]=H,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[g]=0,oe[p]=E>0?1:-1,f.push(oe.x,oe.y,oe.z),h.push(Oe/A),h.push(1-ce/w),Q+=1}}for(let ce=0;ce<w;ce++)for(let ye=0;ye<A;ye++){const Oe=u+ye+Y*ce,at=u+ye+Y*(ce+1),ht=u+(ye+1)+Y*(ce+1),tt=u+(ye+1)+Y*ce;l.push(Oe,at,tt),l.push(at,ht,tt),X+=6}a.addGroup(d,X,y),d+=X,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function dn(n){const e={};for(let t=0;t<n.length;t++){const i=xs(n[t]);for(const r in i)e[r]=i[r]}return e}function hg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const fg={clone:xs,merge:dn};var dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ii extends bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Pd extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new z,Lh=new Je,Dh=new Je;class Ln extends Pd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Dh),t.subVectors(Dh,Lh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const jr=-90,Kr=1;class mg extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ln(jr,Kr,e,t);r.layers=this.layers,this.add(r);const s=new Ln(jr,Kr,e,t);s.layers=this.layers,this.add(s);const o=new Ln(jr,Kr,e,t);o.layers=this.layers,this.add(o);const a=new Ln(jr,Kr,e,t);a.layers=this.layers,this.add(a);const l=new Ln(jr,Kr,e,t);l.layers=this.layers,this.add(l);const c=new Ln(jr,Kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Id extends ln{constructor(e=[],t=gs,i,r,s,o,a,l,c,f){super(e,t,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gg extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Id(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new di(5,5,5),s=new Ii({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:$i});s.uniforms.tEquirect.value=t;const o=new Xt(r,s),a=t.minFilter;return t.minFilter===wr&&(t.minFilter=jn),new mg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class rs extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vg={type:"move"};class yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new rs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class bu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new bu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Eu extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ld extends ln{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Rn,f=Rn,h,u){super(null,o,a,l,c,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uh extends Fn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zr=new _t,Nh=new _t,Vo=[],Fh=new cn,_g=new _t,Ls=new Xt,Ds=new Li;class pi extends Xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_g)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zr),Fh.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(Fh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zr),Ds.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),e.ray.intersectsSphere(Ds)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zr),Nh.multiplyMatrices(i,Zr),Ls.matrixWorld=Nh,Ls.raycast(e,Vo);for(let o=0,a=Vo.length;o<a;o++){const l=Vo[o];l.instanceId=s,l.object=this,t.push(l)}Vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ld(new Float32Array(r*this.count),r,this.count,ka,li));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sl=new z,xg=new z,Mg=new qe;class ki{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Sl.subVectors(i,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Sl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Mg.getNormalMatrix(e),r=this.coplanarPoint(Sl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const lr=new Li,yg=new Je(.5,.5),Go=new z;class Ha{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,o=new ki){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],h=s[5],u=s[6],d=s[7],m=s[8],v=s[9],g=s[10],p=s[11],_=s[12],x=s[13],M=s[14],T=s[15];if(r[0].setComponents(c-o,d-f,p-m,T-_).normalize(),r[1].setComponents(c+o,d+f,p+m,T+_).normalize(),r[2].setComponents(c+a,d+h,p+v,T+x).normalize(),r[3].setComponents(c-a,d-h,p-v,T-x).normalize(),i)r[4].setComponents(l,u,g,M).normalize(),r[5].setComponents(c-l,d-u,p-g,T-M).normalize();else if(r[4].setComponents(c-l,d-u,p-g,T-M).normalize(),t===ci)r[5].setComponents(c+l,d+u,p+g,T+M).normalize();else if(t===Ma)r[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);const t=yg.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Go.x=r.normal.x>0?e.max.x:e.min.x,Go.y=r.normal.y>0?e.max.y:e.min.y,Go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Va extends ln{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tu extends ln{constructor(e,t,i=Lr,r,s,o,a=Rn,l=Rn,c,f=to,h=1){if(f!==to&&f!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Dd extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vo extends un{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],d=[];let m=0;const v=[],g=i/2;let p=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function _(){const M=new z,T=new z;let E=0;const A=(t-e)/i;for(let w=0;w<=s;w++){const y=[],S=w/s,C=S*(t-e)+e;for(let U=0;U<=r;U++){const k=U/r,H=k*l+a,Y=Math.sin(H),$=Math.cos(H);T.x=C*Y,T.y=-S*i+g,T.z=C*$,h.push(T.x,T.y,T.z),M.set(Y,A,$).normalize(),u.push(M.x,M.y,M.z),d.push(k,1-S),y.push(m++)}v.push(y)}for(let w=0;w<r;w++)for(let y=0;y<s;y++){const S=v[y][w],C=v[y+1][w],U=v[y+1][w+1],k=v[y][w+1];(e>0||y!==0)&&(f.push(S,C,k),E+=3),(t>0||y!==s-1)&&(f.push(C,U,k),E+=3)}c.addGroup(p,E,0),p+=E}function x(M){const T=m,E=new Je,A=new z;let w=0;const y=M===!0?e:t,S=M===!0?1:-1;for(let U=1;U<=r;U++)h.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;const C=m;for(let U=0;U<=r;U++){const H=U/r*l+a,Y=Math.cos(H),$=Math.sin(H);A.x=y*$,A.y=g*S,A.z=y*Y,h.push(A.x,A.y,A.z),u.push(0,S,0),E.x=Y*.5+.5,E.y=$*.5*S+.5,d.push(E.x,E.y),m++}for(let U=0;U<r;U++){const k=T+U,H=C+U;M===!0?f.push(H,H+1,k):f.push(H+1,H,k),w+=3}c.addGroup(p,w,M===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _o extends un{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(s.slice(),3)),this.setAttribute("uv",new wt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new z,M=new z,T=new z;for(let E=0;E<t.length;E+=3)d(t[E+0],x),d(t[E+1],M),d(t[E+2],T),l(x,M,T,_)}function l(_,x,M,T){const E=T+1,A=[];for(let w=0;w<=E;w++){A[w]=[];const y=_.clone().lerp(M,w/E),S=x.clone().lerp(M,w/E),C=E-w;for(let U=0;U<=C;U++)U===0&&w===E?A[w][U]=y:A[w][U]=y.clone().lerp(S,U/C)}for(let w=0;w<E;w++)for(let y=0;y<2*(E-w)-1;y++){const S=Math.floor(y/2);y%2===0?(u(A[w][S+1]),u(A[w+1][S]),u(A[w][S])):(u(A[w][S+1]),u(A[w+1][S+1]),u(A[w+1][S]))}}function c(_){const x=new z;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(_),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){const _=new z;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];const M=g(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(M,1-T)}m(),h()}function h(){for(let _=0;_<o.length;_+=6){const x=o[_+0],M=o[_+2],T=o[_+4],E=Math.max(x,M,T),A=Math.min(x,M,T);E>.9&&A<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function d(_,x){const M=_*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function m(){const _=new z,x=new z,M=new z,T=new z,E=new Je,A=new Je,w=new Je;for(let y=0,S=0;y<s.length;y+=9,S+=6){_.set(s[y+0],s[y+1],s[y+2]),x.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),E.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),T.copy(_).add(x).add(M).divideScalar(3);const C=g(T);v(E,S+0,_,C),v(A,S+2,x,C),v(w,S+4,M,C)}}function v(_,x,M,T){T<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.vertices,e.indices,e.radius,e.details)}}class wu extends _o{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wu(e.radius,e.detail)}}class Au extends _o{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Au(e.radius,e.detail)}}class Ru extends _o{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ru(e.radius,e.detail)}}class Bn extends un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,h=e/a,u=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){const _=p*u-o;for(let x=0;x<c;x++){const M=x*h-s;m.push(M,-_,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const x=_+c*p,M=_+c*(p+1),T=_+1+c*(p+1),E=_+1+c*p;d.push(x,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Es extends un{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let h=e;const u=(t-e)/r,d=new z,m=new Je;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){const p=s+g/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}h+=u}for(let v=0;v<r;v++){const g=v*(i+1);for(let p=0;p<i;p++){const _=p+g,x=_,M=_+i+1,T=_+i+2,E=_+1;a.push(x,M,E),a.push(M,T,E)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ga extends un{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new z,u=new z,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const _=[],x=p/i;let M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){const E=T/t;h.x=-e*Math.cos(r+E*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+E*s)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(E+M,1-x),_.push(c++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const x=f[p][_+1],M=f[p][_],T=f[p+1][_],E=f[p+1][_+1];(p!==0||o>0)&&d.push(x,M,E),(p!==i-1||l<Math.PI)&&d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wa extends un{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],f=new z,h=new z,u=new z;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){const v=m/r*s,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){const v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,_=(r+1)*d+m;o.push(v,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ud extends bs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cu extends bs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sg extends bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bg extends bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Nd extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Fd extends Nd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const bl=new _t,zh=new z,Oh=new z;class Eg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),Oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oh),t.updateMatrixWorld(),bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class zd extends Pd{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Tg extends Eg{constructor(){super(new zd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wg extends Nd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Tg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ag extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Bh=new _t;class Rg{constructor(e,t,i=0,r=1/0){this.ray=new yu(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Su,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bh),this}intersectObject(e,t=!0,i=[]){return Dc(e,this,i,t),i.sort(kh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Dc(e[r],this,i,t);return i.sort(kh),i}}function kh(n,e){return n.distance-e.distance}function Dc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Dc(s[o],e,t,!0)}}function Hh(n,e,t,i){const r=Cg(i);switch(t){case Md:return n*e;case ka:return n*e/r.components*r.byteLength;case mu:return n*e/r.components*r.byteLength;case Sd:return n*e*2/r.components*r.byteLength;case gu:return n*e*2/r.components*r.byteLength;case yd:return n*e*3/r.components*r.byteLength;case Kn:return n*e*4/r.components*r.byteLength;case vu:return n*e*4/r.components*r.byteLength;case Jo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:case lc:return Math.max(n,16)*Math.max(e,8)/4;case sc:case ac:return Math.max(n,8)*Math.max(e,8)/2;case cc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wc:case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cg(n){switch(n){case hi:case gd:return{byteLength:1,components:1};case Qs:case vd:case mo:return{byteLength:2,components:1};case du:case pu:return{byteLength:2,components:4};case Lr:case fu:case li:return{byteLength:4,components:1};case _d:case xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uu);function Od(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Pg(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){const m=h[u],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];n.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lg=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ev=`#define PI 3.141592653589793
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
} // validated`,tv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nv=`vec3 transformedNormal = objectNormal;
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
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,av="gl_FragColor = linearToOutputTexel( gl_FragColor );",lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_v=`#ifdef USE_GRADIENTMAP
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
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sv=`uniform bool receiveShadow;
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
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rv=`PhysicalMaterial material;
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
#endif`,Cv=`struct PhysicalMaterial {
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
}`,Pv=`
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kv=`#if defined( USE_POINTS_UV )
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
#endif`,Hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qv=`#ifdef USE_MORPHTARGETS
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
#endif`,Yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qv=`#ifdef USE_NORMALMAP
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
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m_=`float getShadowMask() {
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
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,__=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,z_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,B_=`#define DISTANCE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,G_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,j_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,Q_=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,rx=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Ig,alphahash_pars_fragment:Lg,alphamap_fragment:Dg,alphamap_pars_fragment:Ug,alphatest_fragment:Ng,alphatest_pars_fragment:Fg,aomap_fragment:zg,aomap_pars_fragment:Og,batching_pars_vertex:Bg,batching_vertex:kg,begin_vertex:Hg,beginnormal_vertex:Vg,bsdfs:Gg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Yg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:jg,color_fragment:Kg,color_pars_fragment:Zg,color_pars_vertex:Jg,color_vertex:Qg,common:ev,cube_uv_reflection_fragment:tv,defaultnormal_vertex:nv,displacementmap_pars_vertex:iv,displacementmap_vertex:rv,emissivemap_fragment:sv,emissivemap_pars_fragment:ov,colorspace_fragment:av,colorspace_pars_fragment:lv,envmap_fragment:cv,envmap_common_pars_fragment:uv,envmap_pars_fragment:hv,envmap_pars_vertex:fv,envmap_physical_pars_fragment:bv,envmap_vertex:dv,fog_vertex:pv,fog_pars_vertex:mv,fog_fragment:gv,fog_pars_fragment:vv,gradientmap_pars_fragment:_v,lightmap_pars_fragment:xv,lights_lambert_fragment:Mv,lights_lambert_pars_fragment:yv,lights_pars_begin:Sv,lights_toon_fragment:Ev,lights_toon_pars_fragment:Tv,lights_phong_fragment:wv,lights_phong_pars_fragment:Av,lights_physical_fragment:Rv,lights_physical_pars_fragment:Cv,lights_fragment_begin:Pv,lights_fragment_maps:Iv,lights_fragment_end:Lv,logdepthbuf_fragment:Dv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Fv,map_fragment:zv,map_pars_fragment:Ov,map_particle_fragment:Bv,map_particle_pars_fragment:kv,metalnessmap_fragment:Hv,metalnessmap_pars_fragment:Vv,morphinstance_vertex:Gv,morphcolor_vertex:Wv,morphnormal_vertex:Xv,morphtarget_pars_vertex:qv,morphtarget_vertex:Yv,normal_fragment_begin:$v,normal_fragment_maps:jv,normal_pars_fragment:Kv,normal_pars_vertex:Zv,normal_vertex:Jv,normalmap_pars_fragment:Qv,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:n_,iridescence_pars_fragment:i_,opaque_fragment:r_,packing:s_,premultiplied_alpha_fragment:o_,project_vertex:a_,dithering_fragment:l_,dithering_pars_fragment:c_,roughnessmap_fragment:u_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:d_,shadowmap_vertex:p_,shadowmask_pars_fragment:m_,skinbase_vertex:g_,skinning_pars_vertex:v_,skinning_vertex:__,skinnormal_vertex:x_,specularmap_fragment:M_,specularmap_pars_fragment:y_,tonemapping_fragment:S_,tonemapping_pars_fragment:b_,transmission_fragment:E_,transmission_pars_fragment:T_,uv_pars_fragment:w_,uv_pars_vertex:A_,uv_vertex:R_,worldpos_vertex:C_,background_vert:P_,background_frag:I_,backgroundCube_vert:L_,backgroundCube_frag:D_,cube_vert:U_,cube_frag:N_,depth_vert:F_,depth_frag:z_,distanceRGBA_vert:O_,distanceRGBA_frag:B_,equirect_vert:k_,equirect_frag:H_,linedashed_vert:V_,linedashed_frag:G_,meshbasic_vert:W_,meshbasic_frag:X_,meshlambert_vert:q_,meshlambert_frag:Y_,meshmatcap_vert:$_,meshmatcap_frag:j_,meshnormal_vert:K_,meshnormal_frag:Z_,meshphong_vert:J_,meshphong_frag:Q_,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:rx,points_frag:sx,shadow_vert:ox,shadow_frag:ax,sprite_vert:lx,sprite_frag:cx},pe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},si={basic:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new je(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:dn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:dn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:dn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new je(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:dn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:dn([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:dn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:dn([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:dn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:dn([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:dn([pe.common,pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:dn([pe.lights,pe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};si.physical={uniforms:dn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Wo={r:0,b:0,g:0},cr=new On,ux=new _t;function hx(n,e,t,i,r,s,o){const a=new je(0);let l=s===!0?0:1,c,f,h=null,u=0,d=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function v(x){let M=!1;const T=m(x);T===null?p(a,l):T&&T.isColor&&(p(T,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,M){const T=m(M);T&&(T.isCubeTexture||T.mapping===Ba)?(f===void 0&&(f=new Xt(new di(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:xs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),cr.copy(M.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(cr)),f.material.toneMapped=ct.getTransfer(T.colorSpace)!==Mt,(h!==T||u!==T.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=T,u=T.version,d=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Xt(new Bn(2,2),new Ii({name:"BackgroundMaterial",uniforms:xs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ct.getTransfer(T.colorSpace)!==Mt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(Wo,Cd(n)),i.buffers.color.setClear(Wo.r,Wo.g,Wo.b,M,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:g,dispose:_}}function fx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(S,C,U,k,H){let Y=!1;const $=h(k,U,C);s!==$&&(s=$,c(s.object)),Y=d(S,k,U,H),Y&&m(S,k,U,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(S,C,U,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,C,U){const k=U.wireframe===!0;let H=i[S.id];H===void 0&&(H={},i[S.id]=H);let Y=H[C.id];Y===void 0&&(Y={},H[C.id]=Y);let $=Y[k];return $===void 0&&($=u(l()),Y[k]=$),$}function u(S){const C=[],U=[],k=[];for(let H=0;H<t;H++)C[H]=0,U[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,C,U,k){const H=s.attributes,Y=C.attributes;let $=0;const Q=U.getAttributes();for(const X in Q)if(Q[X].location>=0){const ce=H[X];let ye=Y[X];if(ye===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),ce===void 0||ce.attribute!==ye||ye&&ce.data!==ye.data)return!0;$++}return s.attributesNum!==$||s.index!==k}function m(S,C,U,k){const H={},Y=C.attributes;let $=0;const Q=U.getAttributes();for(const X in Q)if(Q[X].location>=0){let ce=Y[X];ce===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));const ye={};ye.attribute=ce,ce&&ce.data&&(ye.data=ce.data),H[X]=ye,$++}s.attributes=H,s.attributesNum=$,s.index=k}function v(){const S=s.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const U=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;U[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),H[S]!==C&&(n.vertexAttribDivisor(S,C),H[S]=C)}function _(){const S=s.newAttributes,C=s.enabledAttributes;for(let U=0,k=C.length;U<k;U++)C[U]!==S[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function x(S,C,U,k,H,Y,$){$===!0?n.vertexAttribIPointer(S,C,U,H,Y):n.vertexAttribPointer(S,C,U,k,H,Y)}function M(S,C,U,k){v();const H=k.attributes,Y=U.getAttributes(),$=C.defaultAttributeValues;for(const Q in Y){const X=Y[Q];if(X.location>=0){let oe=H[Q];if(oe===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),oe!==void 0){const ce=oe.normalized,ye=oe.itemSize,Oe=e.get(oe);if(Oe===void 0)continue;const at=Oe.buffer,ht=Oe.type,tt=Oe.bytesPerElement,J=ht===n.INT||ht===n.UNSIGNED_INT||oe.gpuType===fu;if(oe.isInterleavedBufferAttribute){const ne=oe.data,xe=ne.stride,Fe=oe.offset;if(ne.isInstancedInterleavedBuffer){for(let Ie=0;Ie<X.locationSize;Ie++)p(X.location+Ie,ne.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<X.locationSize;Ie++)g(X.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Ie=0;Ie<X.locationSize;Ie++)x(X.location+Ie,ye/X.locationSize,ht,ce,xe*tt,(Fe+ye/X.locationSize*Ie)*tt,J)}else{if(oe.isInstancedBufferAttribute){for(let ne=0;ne<X.locationSize;ne++)p(X.location+ne,oe.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ne=0;ne<X.locationSize;ne++)g(X.location+ne);n.bindBuffer(n.ARRAY_BUFFER,at);for(let ne=0;ne<X.locationSize;ne++)x(X.location+ne,ye/X.locationSize,ht,ce,ye*tt,ye/X.locationSize*ne*tt,J)}}else if($!==void 0){const ce=$[Q];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(X.location,ce);break;case 3:n.vertexAttrib3fv(X.location,ce);break;case 4:n.vertexAttrib4fv(X.location,ce);break;default:n.vertexAttrib1fv(X.location,ce)}}}}_()}function T(){w();for(const S in i){const C=i[S];for(const U in C){const k=C[U];for(const H in k)f(k[H].object),delete k[H];delete C[U]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const U in C){const k=C[U];for(const H in k)f(k[H].object),delete k[H];delete C[U]}delete i[S.id]}function A(S){for(const C in i){const U=i[C];if(U[S.id]===void 0)continue;const k=U[S.id];for(const H in k)f(k[H].object),delete k[H];delete U[S.id]}}function w(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function dx(n,e,t){let i;function r(c){i=c}function s(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,i,1)}function l(c,f,h,u){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=f[v]*u[v];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function px(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===mo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==hi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==li&&!w)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:T,maxSamples:E}}function mx(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ki,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?f(null):c();else{const _=s?0:i,x=_*4;let M=p.clippingState||null;l.value=M,M=f(m,u,x,d);for(let T=0;T!==x;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,M=d;x!==v;++x,M+=4)o.copy(h[x]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function gx(n){let e=new WeakMap;function t(o,a){return a===tc?o.mapping=gs:a===nc&&(o.mapping=vs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===tc||a===nc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new gg(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const ss=4,Vh=[.125,.215,.35,.446,.526,.582],gr=20,El=new zd,Gh=new je;let Tl=null,wl=0,Al=0,Rl=!1;const dr=(1+Math.sqrt(5))/2,Jr=1/dr,Wh=[new z(-dr,Jr,0),new z(dr,Jr,0),new z(-Jr,0,dr),new z(Jr,0,dr),new z(0,dr,-Jr),new z(0,dr,Jr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],vx=new z;class Xh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=vx}=s;Tl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tl,wl,Al),this._renderer.xr.enabled=Rl,e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:mo,format:Kn,colorSpace:_s,depthBuffer:!1},r=qh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_x(s)),this._blurMaterial=xx(s,e,t)}return r}_compileMaterial(e){const t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,El)}_sceneToCubeUV(e,t,i,r,s){const l=new Ln(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Gh),h.toneMapping=ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new pn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Xt(new di,v);let p=!1;const _=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(Gh),p=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[x],s.y,s.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[x]));const T=this._cubeSize;Xo(r,M*T,x>2?T:0,T,T),h.setRenderTarget(r),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===gs||e.mapping===vs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Xo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,El)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wh[(r-s-1)%Wh.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Xt(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*gr-1),v=s/m,g=isFinite(s)?1+Math.floor(f*v):gr;g>gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gr}`);const p=[];let _=0;for(let A=0;A<gr;++A){const w=A/v,y=Math.exp(-w*w/2);p.push(y),A===0?_+=y:A<g&&(_+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;const M=this._sizeLods[r],T=3*M*(r>x-ss?r-x+ss:0),E=4*(this._cubeSize-M);Xo(t,T,E,3*M,2*M),l.setRenderTarget(t),l.render(h,El)}}function _x(n){const e=[],t=[],i=[];let r=n;const s=n-ss+1+Vh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ss?l=Vh[o-n+ss-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let E=0;E<d;E++){const A=E%3*2/3-1,w=E>2?0:-1,y=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];_.set(y,v*m*E),x.set(u,g*m*E);const S=[E,E,E,E,E,E];M.set(S,p*m*E)}const T=new un;T.setAttribute("position",new Fn(_,v)),T.setAttribute("uv",new Fn(x,g)),T.setAttribute("faceIndex",new Fn(M,p)),e.push(T),r>ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qh(n,e,t){const i=new er(n,e,t);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function xx(n,e,t){const i=new Float32Array(gr),r=new z(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Yh(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function $h(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Pu(){return`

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
	`}function Mx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===tc||l===nc,f=l===gs||l===vs;if(c||f){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Xh(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new Xh(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function yx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ro("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Sx(n,e,t,i){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete r[u.id];const d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(h){const u=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,M=_.length;x<M;x+=3){const T=_[x+0],E=_[x+1],A=_[x+2];u.push(T,E,E,A,A,T)}}else if(m!==void 0){const _=m.array;v=m.version;for(let x=0,M=_.length/3-1;x<M;x+=3){const T=x+0,E=x+1,A=x+2;u.push(T,E,E,A,A,T)}}else return;const g=new(Ed(u)?Rd:Ad)(u,1);g.version=v;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function f(h){const u=s.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function bx(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*o),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,u*o,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(u,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Ex(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Tx(n,e,t){const i=new WeakMap,r=new zt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let T=a.attributes.position.count*M,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*E*4*h),w=new Td(A,T,E,h);w.type=li,w.needsUpdate=!0;const y=M*4;for(let C=0;C<h;C++){const U=p[C],k=_[C],H=x[C],Y=T*E*4*C;for(let $=0;$<U.count;$++){const Q=$*y;m===!0&&(r.fromBufferAttribute(U,$),A[Y+Q+0]=r.x,A[Y+Q+1]=r.y,A[Y+Q+2]=r.z,A[Y+Q+3]=0),v===!0&&(r.fromBufferAttribute(k,$),A[Y+Q+4]=r.x,A[Y+Q+5]=r.y,A[Y+Q+6]=r.z,A[Y+Q+7]=0),g===!0&&(r.fromBufferAttribute(H,$),A[Y+Q+8]=r.x,A[Y+Q+9]=r.y,A[Y+Q+10]=r.z,A[Y+Q+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:w,size:new Je(T,E)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function wx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Bd=new ln,jh=new Tu(1,1),kd=new Td,Hd=new Q0,Vd=new Id,Kh=[],Zh=[],Jh=new Float32Array(16),Qh=new Float32Array(9),ef=new Float32Array(4);function Ts(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Kh[r];if(s===void 0&&(s=new Float32Array(r),Kh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xa(n,e){let t=Zh[e];t===void 0&&(t=new Int32Array(e),Zh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ax(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function Cx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function Px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Ix(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;ef.set(i),n.uniformMatrix2fv(this.addr,!1,ef),Kt(t,i)}}function Lx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;Qh.set(i),n.uniformMatrix3fv(this.addr,!1,Qh),Kt(t,i)}}function Dx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(jt(t,i))return;Jh.set(i),n.uniformMatrix4fv(this.addr,!1,Jh),Kt(t,i)}}function Ux(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function Fx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function zx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Ox(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function Vx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(jh.compareFunction=bd,s=jh):s=Bd,t.setTexture2D(e||s,r)}function Gx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Hd,r)}function Wx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Vd,r)}function Xx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||kd,r)}function qx(n){switch(n){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Ix;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return Fx;case 35669:case 35673:return zx;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function Yx(n,e){n.uniform1fv(this.addr,e)}function $x(n,e){const t=Ts(e,this.size,2);n.uniform2fv(this.addr,t)}function jx(n,e){const t=Ts(e,this.size,3);n.uniform3fv(this.addr,t)}function Kx(n,e){const t=Ts(e,this.size,4);n.uniform4fv(this.addr,t)}function Zx(n,e){const t=Ts(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jx(n,e){const t=Ts(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qx(n,e){const t=Ts(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function e1(n,e){n.uniform1iv(this.addr,e)}function t1(n,e){n.uniform2iv(this.addr,e)}function n1(n,e){n.uniform3iv(this.addr,e)}function i1(n,e){n.uniform4iv(this.addr,e)}function r1(n,e){n.uniform1uiv(this.addr,e)}function s1(n,e){n.uniform2uiv(this.addr,e)}function o1(n,e){n.uniform3uiv(this.addr,e)}function a1(n,e){n.uniform4uiv(this.addr,e)}function l1(n,e,t){const i=this.cache,r=e.length,s=Xa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Bd,s[o])}function c1(n,e,t){const i=this.cache,r=e.length,s=Xa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Hd,s[o])}function u1(n,e,t){const i=this.cache,r=e.length,s=Xa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Vd,s[o])}function h1(n,e,t){const i=this.cache,r=e.length,s=Xa(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||kd,s[o])}function f1(n){switch(n){case 5126:return Yx;case 35664:return $x;case 35665:return jx;case 35666:return Kx;case 35674:return Zx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return r1;case 36294:return s1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return h1}}class d1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qx(t.type)}}class p1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f1(t.type)}}class m1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Cl=/(\w+)(\])?(\[|\.)?/g;function tf(n,e){n.seq.push(e),n.map[e.id]=e}function g1(n,e,t){const i=n.name,r=i.length;for(Cl.lastIndex=0;;){const s=Cl.exec(i),o=Cl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){tf(t,c===void 0?new d1(a,n,e):new p1(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new m1(a),tf(t,h)),t=h}}}class na{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);g1(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function nf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const v1=37297;let _1=0;function x1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const rf=new qe;function M1(n){ct._getMatrix(rf,ct.workingColorSpace,n);const e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+x1(n.getShaderSource(e),a)}else return s}function y1(n,e){const t=M1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function S1(n,e){let t;switch(e){case u0:t="Linear";break;case h0:t="Reinhard";break;case f0:t="Cineon";break;case d0:t="ACESFilmic";break;case m0:t="AgX";break;case g0:t="Neutral";break;case p0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qo=new z;function b1(){ct.getLuminanceCoefficients(qo);const n=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function T1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function w1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ks(n){return n!==""}function of(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function af(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const A1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(n){return n.replace(A1,C1)}const R1=new Map;function C1(n,e){let t=$e[e];if(t===void 0){const i=R1.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Uc(t)}const P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(n){return n.replace(P1,I1)}function I1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function L1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function D1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gs:case vs:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vs&&(e="ENVMAP_MODE_REFRACTION"),e}function N1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hu:e="ENVMAP_BLENDING_MULTIPLY";break;case l0:e="ENVMAP_BLENDING_MIX";break;case c0:e="ENVMAP_BLENDING_ADD";break}return e}function F1(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function z1(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=L1(t),c=D1(t),f=U1(t),h=N1(t),u=F1(t),d=E1(t),m=T1(s),v=r.createProgram();let g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ks).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ks).join(`
`),p.length>0&&(p+=`
`)):(g=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?$e.tonemapping_pars_fragment:"",t.toneMapping!==ji?S1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,y1("linearToOutputTexel",t.outputColorSpace),b1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),o=Uc(o),o=of(o,t),o=af(o,t),a=Uc(a),a=of(a,t),a=af(a,t),o=lf(o),a=lf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+g+o,M=_+p+a,T=nf(r,r.VERTEX_SHADER,x),E=nf(r,r.FRAGMENT_SHADER,M);r.attachShader(v,T),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(C){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(v)||"",k=r.getShaderInfoLog(T)||"",H=r.getShaderInfoLog(E)||"",Y=U.trim(),$=k.trim(),Q=H.trim();let X=!0,oe=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,E);else{const ce=sf(r,T,"vertex"),ye=sf(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+ce+`
`+ye)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):($===""||Q==="")&&(oe=!1);oe&&(C.diagnostics={runnable:X,programLog:Y,vertexShader:{log:$,prefix:g},fragmentShader:{log:Q,prefix:p}})}r.deleteShader(T),r.deleteShader(E),w=new na(r,v),y=w1(r,v)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,v1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let O1=0;class B1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new k1(e),t.set(e,i)),i}}class k1{constructor(e){this.id=O1++,this.code=e,this.usedTimes=0}}function H1(n,e,t,i,r,s,o){const a=new Su,l=new B1,c=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let d=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,U,k){const H=U.fog,Y=k.geometry,$=y.isMeshStandardMaterial?U.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),X=Q&&Q.mapping===Ba?Q.image.height:null,oe=m[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ye=ce!==void 0?ce.length:0;let Oe=0;Y.morphAttributes.position!==void 0&&(Oe=1),Y.morphAttributes.normal!==void 0&&(Oe=2),Y.morphAttributes.color!==void 0&&(Oe=3);let at,ht,tt,J;if(oe){const mt=si[oe];at=mt.vertexShader,ht=mt.fragmentShader}else at=y.vertexShader,ht=y.fragmentShader,l.update(y),tt=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);const ne=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Fe=k.isInstancedMesh===!0,Ie=k.isBatchedMesh===!0,nt=!!y.map,nn=!!y.matcap,D=!!Q,At=!!y.aoMap,Ge=!!y.lightMap,Be=!!y.bumpMap,Te=!!y.normalMap,Rt=!!y.displacementMap,we=!!y.emissiveMap,Ye=!!y.metalnessMap,Zt=!!y.roughnessMap,Ot=y.anisotropy>0,P=y.clearcoat>0,b=y.dispersion>0,G=y.iridescence>0,Z=y.sheen>0,ie=y.transmission>0,K=Ot&&!!y.anisotropyMap,Pe=P&&!!y.clearcoatMap,ue=P&&!!y.clearcoatNormalMap,Ae=P&&!!y.clearcoatRoughnessMap,Re=G&&!!y.iridescenceMap,ae=G&&!!y.iridescenceThicknessMap,ve=Z&&!!y.sheenColorMap,ze=Z&&!!y.sheenRoughnessMap,Ce=!!y.specularMap,me=!!y.specularColorMap,Xe=!!y.specularIntensityMap,N=ie&&!!y.transmissionMap,le=ie&&!!y.thicknessMap,fe=!!y.gradientMap,Me=!!y.alphaMap,re=y.alphaTest>0,ee=!!y.alphaHash,Ee=!!y.extensions;let He=ji;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(He=n.toneMapping);const Et={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:ht,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&k._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&k.instanceColor!==null,instancingMorph:Fe&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:_s,alphaToCoverage:!!y.alphaToCoverage,map:nt,matcap:nn,envMap:D,envMapMode:D&&Q.mapping,envMapCubeUVHeight:X,aoMap:At,lightMap:Ge,bumpMap:Be,normalMap:Te,displacementMap:u&&Rt,emissiveMap:we,normalMapObjectSpace:Te&&y.normalMapType===M0,normalMapTangentSpace:Te&&y.normalMapType===_u,metalnessMap:Ye,roughnessMap:Zt,anisotropy:Ot,anisotropyMap:K,clearcoat:P,clearcoatMap:Pe,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ae,dispersion:b,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:ve,sheenRoughnessMap:ze,specularMap:Ce,specularColorMap:me,specularIntensityMap:Xe,transmission:ie,transmissionMap:N,thicknessMap:le,gradientMap:fe,opaque:y.transparent===!1&&y.blending===ls&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:ee,combine:y.combine,mapUv:nt&&v(y.map.channel),aoMapUv:At&&v(y.aoMap.channel),lightMapUv:Ge&&v(y.lightMap.channel),bumpMapUv:Be&&v(y.bumpMap.channel),normalMapUv:Te&&v(y.normalMap.channel),displacementMapUv:Rt&&v(y.displacementMap.channel),emissiveMapUv:we&&v(y.emissiveMap.channel),metalnessMapUv:Ye&&v(y.metalnessMap.channel),roughnessMapUv:Zt&&v(y.roughnessMap.channel),anisotropyMapUv:K&&v(y.anisotropyMap.channel),clearcoatMapUv:Pe&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:ze&&v(y.sheenRoughnessMap.channel),specularMapUv:Ce&&v(y.specularMap.channel),specularColorMapUv:me&&v(y.specularColorMap.channel),specularIntensityMapUv:Xe&&v(y.specularIntensityMap.channel),transmissionMapUv:N&&v(y.transmissionMap.channel),thicknessMapUv:le&&v(y.thicknessMap.channel),alphaMapUv:Me&&v(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Te||Ot),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(nt||Me),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Oe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:nt&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ai,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(_(S,y),x(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function _(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){const S=m[y.type];let C;if(S){const U=si[S];C=fg.clone(U.uniforms)}else C=y.uniforms;return C}function T(y,S){let C;for(let U=0,k=f.length;U<k;U++){const H=f[U];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new z1(n,S,y,s),f.push(C)),C}function E(y){if(--y.usedTimes===0){const S=f.indexOf(y);f[S]=f[f.length-1],f.pop(),y.destroy()}}function A(y){l.remove(y)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:f,dispose:w}}function V1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function G1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hf(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,u,d,m,v,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,u,d,m,v,g){const p=o(h,u,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,u,d,m,v,g){const p=o(h,u,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||G1),i.length>1&&i.sort(u||uf),r.length>1&&r.sort(u||uf)}function f(){for(let h=e,u=n.length;h<u;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:f,sort:c}}function W1(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new hf,n.set(i,[o])):r>=s.length?(o=new hf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function X1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new je};break;case"SpotLight":t={position:new z,direction:new z,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function q1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Y1=0;function $1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function j1(n){const e=new X1,t=q1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new _t,o=new _t;function a(c){let f=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,x=0,M=0,T=0,E=0,A=0;c.sort($1);for(let y=0,S=c.length;y<S;y++){const C=c[y],U=C.color,k=C.intensity,H=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=U.r*k,h+=U.g*k,u+=U.b*k;else if(C.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(C.sh.coefficients[$],k);A++}else if(C.isDirectionalLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=$,d++}else if(C.isSpotLight){const $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(U).multiplyScalar(k),$.distance=H,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,i.spot[v]=$;const Q=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,Q.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[v]=Q.matrix,C.castShadow){const X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=Y,M++}v++}else if(C.isRectAreaLight){const $=e.get(C);$.color.copy(U).multiplyScalar(k),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=$,g++}else if(C.isPointLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=$,m++}else if(C.isHemisphereLight){const $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(k),$.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[p]=$,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const w=i.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==_||w.numPointShadows!==x||w.numSpotShadows!==M||w.numSpotMaps!==T||w.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,w.directionalLength=d,w.pointLength=m,w.spotLength=v,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=_,w.numPointShadows=x,w.numSpotShadows=M,w.numSpotMaps=T,w.numLightProbes=A,i.version=Y1++)}function l(c,f){let h=0,u=0,d=0,m=0,v=0;const g=f.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const x=c[p];if(x.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),h++}else if(x.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function ff(n){const e=new j1(n),t=[],i=[];function r(f){c.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function K1(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ff(n),e.set(r,[a])):s>=o.length?(a=new ff(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`;function Q1(n,e,t){let i=new Ha;const r=new Je,s=new Je,o=new zt,a=new Sg({depthPacking:x0}),l=new bg,c={},f=t.maxTextureSize,h={[Qi]:_n,[_n]:Qi,[ai]:ai},u=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Z1,fragmentShader:J1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new un;m.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let p=this.type;this.render=function(E,A,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending($i),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=p!==yi&&this.type===yi,H=p===yi&&this.type!==yi;for(let Y=0,$=E.length;Y<$;Y++){const Q=E[Y],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const oe=X.getFrameExtents();if(r.multiply(oe),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/oe.x),r.x=s.x*oe.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/oe.y),r.y=s.y*oe.y,X.mapSize.y=s.y)),X.map===null||k===!0||H===!0){const ye=this.type!==yi?{minFilter:Rn,magFilter:Rn}:{};X.map!==null&&X.map.dispose(),X.map=new er(r.x,r.y,ye),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const ce=X.getViewportCount();for(let ye=0;ye<ce;ye++){const Oe=X.getViewport(ye);o.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),U.viewport(o),X.updateMatrices(Q,ye),i=X.getFrustum(),M(A,w,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===yi&&_(X,w),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,C)};function _(E,A){const w=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new er(r.x,r.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,w,u,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,w,d,v,null)}function x(E,A,w,y){let S=null;const C=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=w.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=S.uuid,k=A.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let Y=H[k];Y===void 0&&(Y=S.clone(),H[k]=Y,A.addEventListener("dispose",T)),S=Y}if(S.visible=A.visible,S.wireframe=A.wireframe,y===yi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=n.properties.get(S);U.light=w}return S}function M(E,A,w,y,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===yi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const k=e.update(E),H=E.material;if(Array.isArray(H)){const Y=k.groups;for(let $=0,Q=Y.length;$<Q;$++){const X=Y[$],oe=H[X.materialIndex];if(oe&&oe.visible){const ce=x(E,oe,y,S);E.onBeforeShadow(n,E,A,w,k,ce,X),n.renderBufferDirect(w,null,k,ce,E,X),E.onAfterShadow(n,E,A,w,k,ce,X)}}}else if(H.visible){const Y=x(E,H,y,S);E.onBeforeShadow(n,E,A,w,k,Y,null),n.renderBufferDirect(w,null,k,Y,E,null),E.onAfterShadow(n,E,A,w,k,Y,null)}}const U=E.children;for(let k=0,H=U.length;k<H;k++)M(U[k],A,w,y,S)}function T(E){E.target.removeEventListener("dispose",T);for(const w in c){const y=c[w],S=E.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const eM={[$l]:jl,[Kl]:Ql,[Zl]:ec,[ms]:Jl,[jl]:$l,[Ql]:Kl,[ec]:Zl,[Jl]:ms};function tM(n,e){function t(){let N=!1;const le=new zt;let fe=null;const Me=new zt(0,0,0,0);return{setMask:function(re){fe!==re&&!N&&(n.colorMask(re,re,re,re),fe=re)},setLocked:function(re){N=re},setClear:function(re,ee,Ee,He,Et){Et===!0&&(re*=He,ee*=He,Ee*=He),le.set(re,ee,Ee,He),Me.equals(le)===!1&&(n.clearColor(re,ee,Ee,He),Me.copy(le))},reset:function(){N=!1,fe=null,Me.set(-1,0,0,0)}}}function i(){let N=!1,le=!1,fe=null,Me=null,re=null;return{setReversed:function(ee){if(le!==ee){const Ee=e.get("EXT_clip_control");ee?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),le=ee;const He=re;re=null,this.setClear(He)}},getReversed:function(){return le},setTest:function(ee){ee?ne(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(ee){fe!==ee&&!N&&(n.depthMask(ee),fe=ee)},setFunc:function(ee){if(le&&(ee=eM[ee]),Me!==ee){switch(ee){case $l:n.depthFunc(n.NEVER);break;case jl:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ee}},setLocked:function(ee){N=ee},setClear:function(ee){re!==ee&&(le&&(ee=1-ee),n.clearDepth(ee),re=ee)},reset:function(){N=!1,fe=null,Me=null,re=null,le=!1}}}function r(){let N=!1,le=null,fe=null,Me=null,re=null,ee=null,Ee=null,He=null,Et=null;return{setTest:function(mt){N||(mt?ne(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(mt){le!==mt&&!N&&(n.stencilMask(mt),le=mt)},setFunc:function(mt,mi,ti){(fe!==mt||Me!==mi||re!==ti)&&(n.stencilFunc(mt,mi,ti),fe=mt,Me=mi,re=ti)},setOp:function(mt,mi,ti){(ee!==mt||Ee!==mi||He!==ti)&&(n.stencilOp(mt,mi,ti),ee=mt,Ee=mi,He=ti)},setLocked:function(mt){N=mt},setClear:function(mt){Et!==mt&&(n.clearStencil(mt),Et=mt)},reset:function(){N=!1,le=null,fe=null,Me=null,re=null,ee=null,Ee=null,He=null,Et=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,M=null,T=null,E=null,A=new je(0,0,0),w=0,y=!1,S=null,C=null,U=null,k=null,H=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Q=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=Q>=2);let oe=null,ce={};const ye=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),at=new zt().fromArray(ye),ht=new zt().fromArray(Oe);function tt(N,le,fe,Me){const re=new Uint8Array(4),ee=n.createTexture();n.bindTexture(N,ee),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<fe;Ee++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(le+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ee}const J={};J[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(ms),Be(!1),Te(ch),ne(n.CULL_FACE),At($i);function ne(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function xe(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function Fe(N,le){return h[N]!==le?(n.bindFramebuffer(N,le),h[N]=le,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(N,le){let fe=d,Me=!1;if(N){fe=u.get(le),fe===void 0&&(fe=[],u.set(le,fe));const re=N.textures;if(fe.length!==re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ee=re.length;ee<Ee;ee++)fe[ee]=n.COLOR_ATTACHMENT0+ee;fe.length=re.length,Me=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(fe)}function nt(N){return m!==N?(n.useProgram(N),m=N,!0):!1}const nn={[mr]:n.FUNC_ADD,[Xm]:n.FUNC_SUBTRACT,[qm]:n.FUNC_REVERSE_SUBTRACT};nn[Ym]=n.MIN,nn[$m]=n.MAX;const D={[jm]:n.ZERO,[Km]:n.ONE,[Zm]:n.SRC_COLOR,[ql]:n.SRC_ALPHA,[i0]:n.SRC_ALPHA_SATURATE,[t0]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[Jm]:n.ONE_MINUS_SRC_COLOR,[Yl]:n.ONE_MINUS_SRC_ALPHA,[n0]:n.ONE_MINUS_DST_COLOR,[e0]:n.ONE_MINUS_DST_ALPHA,[r0]:n.CONSTANT_COLOR,[s0]:n.ONE_MINUS_CONSTANT_COLOR,[o0]:n.CONSTANT_ALPHA,[a0]:n.ONE_MINUS_CONSTANT_ALPHA};function At(N,le,fe,Me,re,ee,Ee,He,Et,mt){if(N===$i){v===!0&&(xe(n.BLEND),v=!1);return}if(v===!1&&(ne(n.BLEND),v=!0),N!==Wm){if(N!==g||mt!==y){if((p!==mr||M!==mr)&&(n.blendEquation(n.FUNC_ADD),p=mr,M=mr),mt)switch(N){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFunc(n.ONE,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,x=null,T=null,E=null,A.set(0,0,0),w=0,g=N,y=mt}return}re=re||le,ee=ee||fe,Ee=Ee||Me,(le!==p||re!==M)&&(n.blendEquationSeparate(nn[le],nn[re]),p=le,M=re),(fe!==_||Me!==x||ee!==T||Ee!==E)&&(n.blendFuncSeparate(D[fe],D[Me],D[ee],D[Ee]),_=fe,x=Me,T=ee,E=Ee),(He.equals(A)===!1||Et!==w)&&(n.blendColor(He.r,He.g,He.b,Et),A.copy(He),w=Et),g=N,y=!1}function Ge(N,le){N.side===ai?xe(n.CULL_FACE):ne(n.CULL_FACE);let fe=N.side===_n;le&&(fe=!fe),Be(fe),N.blending===ls&&N.transparent===!1?At($i):At(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Me=N.stencilWrite;a.setTest(Me),Me&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),we(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function Te(N){N!==km?(ne(n.CULL_FACE),N!==C&&(N===ch?n.cullFace(n.BACK):N===Hm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=N}function Rt(N){N!==U&&($&&n.lineWidth(N),U=N)}function we(N,le,fe){N?(ne(n.POLYGON_OFFSET_FILL),(k!==le||H!==fe)&&(n.polygonOffset(le,fe),k=le,H=fe)):xe(n.POLYGON_OFFSET_FILL)}function Ye(N){N?ne(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Zt(N){N===void 0&&(N=n.TEXTURE0+Y-1),oe!==N&&(n.activeTexture(N),oe=N)}function Ot(N,le,fe){fe===void 0&&(oe===null?fe=n.TEXTURE0+Y-1:fe=oe);let Me=ce[fe];Me===void 0&&(Me={type:void 0,texture:void 0},ce[fe]=Me),(Me.type!==N||Me.texture!==le)&&(oe!==fe&&(n.activeTexture(fe),oe=fe),n.bindTexture(N,le||J[N]),Me.type=N,Me.texture=le)}function P(){const N=ce[oe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(N){at.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),at.copy(N))}function ze(N){ht.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ht.copy(N))}function Ce(N,le){let fe=c.get(le);fe===void 0&&(fe=new WeakMap,c.set(le,fe));let Me=fe.get(N);Me===void 0&&(Me=n.getUniformBlockIndex(le,N.name),fe.set(N,Me))}function me(N,le){const Me=c.get(le).get(N);l.get(le)!==Me&&(n.uniformBlockBinding(le,Me,N.__bindingPointIndex),l.set(le,Me))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},oe=null,ce={},h={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,x=null,M=null,T=null,E=null,A=new je(0,0,0),w=0,y=!1,S=null,C=null,U=null,k=null,H=null,at.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:xe,bindFramebuffer:Fe,drawBuffers:Ie,useProgram:nt,setBlending:At,setMaterial:Ge,setFlipSided:Be,setCullFace:Te,setLineWidth:Rt,setPolygonOffset:we,setScissorTest:Ye,activeTexture:Zt,bindTexture:Ot,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Re,texImage3D:ae,updateUBOMapping:Ce,uniformBlockBinding:me,texStorage2D:ue,texStorage3D:Ae,texSubImage2D:Z,texSubImage3D:ie,compressedTexSubImage2D:K,compressedTexSubImage3D:Pe,scissor:ve,viewport:ze,reset:Xe}}function nM(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return d?new OffscreenCanvas(P,b):ya("canvas")}function v(P,b,G){let Z=1;const ie=Ot(P);if((ie.width>G||ie.height>G)&&(Z=G/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(Z*ie.width),Pe=Math.floor(Z*ie.height);h===void 0&&(h=m(K,Pe));const ue=b?m(K,Pe):h;return ue.width=K,ue.height=Pe,ue.getContext("2d").drawImage(P,0,0,K,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Pe+")."),ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,b,G,Z,ie=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=b;if(b===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),b===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){const Pe=ie?xa:ct.getTransfer(Z);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Pe===Mt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(P,b){let G;return P?b===null||b===Lr||b===eo?G=n.DEPTH24_STENCIL8:b===li?G=n.DEPTH32F_STENCIL8:b===Qs&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Lr||b===eo?G=n.DEPTH_COMPONENT24:b===li?G=n.DEPTH_COMPONENT32F:b===Qs&&(G=n.DEPTH_COMPONENT16),G}function T(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rn&&P.minFilter!==jn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){const b=P.target;b.removeEventListener("dispose",E),w(b),b.isVideoTexture&&f.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),S(b)}function w(P){const b=i.get(P);if(b.__webglInit===void 0)return;const G=P.source,Z=u.get(G);if(Z){const ie=Z[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(P),Object.keys(Z).length===0&&u.delete(G)}i.remove(P)}function y(P){const b=i.get(P);n.deleteTexture(b.__webglTexture);const G=P.source,Z=u.get(G);delete Z[b.__cacheKey],o.memory.textures--}function S(P){const b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let ie=0;ie<b.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Z]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=P.textures;for(let Z=0,ie=G.length;Z<ie;Z++){const K=i.get(G[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(P)}let C=0;function U(){C=0}function k(){const P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function Y(P,b){const G=i.get(P);if(P.isVideoTexture&&Ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,P,b);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function $(P,b){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){J(G,P,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function Q(P,b){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){J(G,P,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function X(P,b){const G=i.get(P);if(P.version>0&&G.__version!==P.version){ne(G,P,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}const oe={[ic]:n.REPEAT,[Tr]:n.CLAMP_TO_EDGE,[rc]:n.MIRRORED_REPEAT},ce={[Rn]:n.NEAREST,[v0]:n.NEAREST_MIPMAP_NEAREST,[To]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[el]:n.LINEAR_MIPMAP_NEAREST,[wr]:n.LINEAR_MIPMAP_LINEAR},ye={[y0]:n.NEVER,[A0]:n.ALWAYS,[S0]:n.LESS,[bd]:n.LEQUAL,[b0]:n.EQUAL,[w0]:n.GEQUAL,[E0]:n.GREATER,[T0]:n.NOTEQUAL};function Oe(P,b){if(b.type===li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===jn||b.magFilter===el||b.magFilter===To||b.magFilter===wr||b.minFilter===jn||b.minFilter===el||b.minFilter===To||b.minFilter===wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,oe[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,oe[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,oe[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ce[b.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ce[b.minFilter]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Rn||b.minFilter!==To&&b.minFilter!==wr||b.type===li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function at(P,b){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));const Z=b.source;let ie=u.get(Z);ie===void 0&&(ie={},u.set(Z,ie));const K=H(b);if(K!==P.__cacheKey){ie[K]===void 0&&(ie[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[K].usedTimes++;const Pe=ie[P.__cacheKey];Pe!==void 0&&(ie[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(b)),P.__cacheKey=K,P.__webglTexture=ie[K].texture}return G}function ht(P,b,G){return Math.floor(Math.floor(P/G)/b)}function tt(P,b,G,Z){const K=P.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,Z,b.data);else{K.sort((ae,ve)=>ae.start-ve.start);let Pe=0;for(let ae=1;ae<K.length;ae++){const ve=K[Pe],ze=K[ae],Ce=ve.start+ve.count,me=ht(ze.start,b.width,4),Xe=ht(ve.start,b.width,4);ze.start<=Ce+1&&me===Xe&&ht(ze.start+ze.count-1,b.width,4)===me?ve.count=Math.max(ve.count,ze.start+ze.count-ve.start):(++Pe,K[Pe]=ze)}K.length=Pe+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ae=0,ve=K.length;ae<ve;ae++){const ze=K[ae],Ce=Math.floor(ze.start/4),me=Math.ceil(ze.count/4),Xe=Ce%b.width,N=Math.floor(Ce/b.width),le=me,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Xe,N,le,fe,G,Z,b.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function J(P,b,G){let Z=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=n.TEXTURE_3D);const ie=at(P,b),K=b.source;t.bindTexture(Z,P.__webglTexture,n.TEXTURE0+G);const Pe=i.get(K);if(K.version!==Pe.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);const ue=ct.getPrimaries(ct.workingColorSpace),Ae=b.colorSpace===Wi?null:ct.getPrimaries(b.colorSpace),Re=b.colorSpace===Wi||ue===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ae=v(b.image,!1,r.maxTextureSize);ae=Zt(b,ae);const ve=s.convert(b.format,b.colorSpace),ze=s.convert(b.type);let Ce=x(b.internalFormat,ve,ze,b.colorSpace,b.isVideoTexture);Oe(Z,b);let me;const Xe=b.mipmaps,N=b.isVideoTexture!==!0,le=Pe.__version===void 0||ie===!0,fe=K.dataReady,Me=T(b,ae);if(b.isDepthTexture)Ce=M(b.format===no,b.type),le&&(N?t.texStorage2D(n.TEXTURE_2D,1,Ce,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ve,ze,null));else if(b.isDataTexture)if(Xe.length>0){N&&le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,Xe[0].width,Xe[0].height);for(let re=0,ee=Xe.length;re<ee;re++)me=Xe[re],N?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,me.width,me.height,ve,ze,me.data):t.texImage2D(n.TEXTURE_2D,re,Ce,me.width,me.height,0,ve,ze,me.data);b.generateMipmaps=!1}else N?(le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,ae.width,ae.height),fe&&tt(b,ae,ve,ze)):t.texImage2D(n.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ve,ze,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,Xe[0].width,Xe[0].height,ae.depth);for(let re=0,ee=Xe.length;re<ee;re++)if(me=Xe[re],b.format!==Kn)if(ve!==null)if(N){if(fe)if(b.layerUpdates.size>0){const Ee=Hh(me.width,me.height,b.format,b.type);for(const He of b.layerUpdates){const Et=me.data.subarray(He*Ee/me.data.BYTES_PER_ELEMENT,(He+1)*Ee/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,He,me.width,me.height,1,ve,Et)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,ae.depth,ve,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Ce,me.width,me.height,ae.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,ae.depth,ve,ze,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Ce,me.width,me.height,ae.depth,0,ve,ze,me.data)}else{N&&le&&t.texStorage2D(n.TEXTURE_2D,Me,Ce,Xe[0].width,Xe[0].height);for(let re=0,ee=Xe.length;re<ee;re++)me=Xe[re],b.format!==Kn?ve!==null?N?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Ce,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,me.width,me.height,ve,ze,me.data):t.texImage2D(n.TEXTURE_2D,re,Ce,me.width,me.height,0,ve,ze,me.data)}else if(b.isDataArrayTexture)if(N){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Ce,ae.width,ae.height,ae.depth),fe)if(b.layerUpdates.size>0){const re=Hh(ae.width,ae.height,b.format,b.type);for(const ee of b.layerUpdates){const Ee=ae.data.subarray(ee*re/ae.data.BYTES_PER_ELEMENT,(ee+1)*re/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ae.width,ae.height,1,ve,ze,Ee)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,ze,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ae.width,ae.height,ae.depth,0,ve,ze,ae.data);else if(b.isData3DTexture)N?(le&&t.texStorage3D(n.TEXTURE_3D,Me,Ce,ae.width,ae.height,ae.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,ze,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ae.width,ae.height,ae.depth,0,ve,ze,ae.data);else if(b.isFramebufferTexture){if(le)if(N)t.texStorage2D(n.TEXTURE_2D,Me,Ce,ae.width,ae.height);else{let re=ae.width,ee=ae.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Ce,re,ee,0,ve,ze,null),re>>=1,ee>>=1}}else if(Xe.length>0){if(N&&le){const re=Ot(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Me,Ce,re.width,re.height)}for(let re=0,ee=Xe.length;re<ee;re++)me=Xe[re],N?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ve,ze,me):t.texImage2D(n.TEXTURE_2D,re,Ce,ve,ze,me);b.generateMipmaps=!1}else if(N){if(le){const re=Ot(ae);t.texStorage2D(n.TEXTURE_2D,Me,Ce,re.width,re.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,ze,ae)}else t.texImage2D(n.TEXTURE_2D,0,Ce,ve,ze,ae);g(b)&&p(Z),Pe.__version=K.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ne(P,b,G){if(b.image.length!==6)return;const Z=at(P,b),ie=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);const K=i.get(ie);if(ie.version!==K.__version||Z===!0){t.activeTexture(n.TEXTURE0+G);const Pe=ct.getPrimaries(ct.workingColorSpace),ue=b.colorSpace===Wi?null:ct.getPrimaries(b.colorSpace),Ae=b.colorSpace===Wi||Pe===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Re=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Re&&!ae?ve[ee]=v(b.image[ee],!0,r.maxCubemapSize):ve[ee]=ae?b.image[ee].image:b.image[ee],ve[ee]=Zt(b,ve[ee]);const ze=ve[0],Ce=s.convert(b.format,b.colorSpace),me=s.convert(b.type),Xe=x(b.internalFormat,Ce,me,b.colorSpace),N=b.isVideoTexture!==!0,le=K.__version===void 0||Z===!0,fe=ie.dataReady;let Me=T(b,ze);Oe(n.TEXTURE_CUBE_MAP,b);let re;if(Re){N&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Xe,ze.width,ze.height);for(let ee=0;ee<6;ee++){re=ve[ee].mipmaps;for(let Ee=0;Ee<re.length;Ee++){const He=re[Ee];b.format!==Kn?Ce!==null?N?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,He.width,He.height,Ce,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,Xe,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,He.width,He.height,Ce,me,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,Xe,He.width,He.height,0,Ce,me,He.data)}}}else{if(re=b.mipmaps,N&&le){re.length>0&&Me++;const ee=Ot(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Xe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ae){N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Ce,me,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,ve[ee].width,ve[ee].height,0,Ce,me,ve[ee].data);for(let Ee=0;Ee<re.length;Ee++){const Et=re[Ee].image[ee].image;N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Et.width,Et.height,Ce,me,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,Xe,Et.width,Et.height,0,Ce,me,Et.data)}}else{N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,me,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,Ce,me,ve[ee]);for(let Ee=0;Ee<re.length;Ee++){const He=re[Ee];N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Ce,me,He.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,Xe,Ce,me,He.image[ee])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),K.__version=ie.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function xe(P,b,G,Z,ie,K){const Pe=s.convert(G.format,G.colorSpace),ue=s.convert(G.type),Ae=x(G.internalFormat,Pe,ue,G.colorSpace),Re=i.get(b),ae=i.get(G);if(ae.__renderTarget=b,!Re.__hasExternalTextures){const ve=Math.max(1,b.width>>K),ze=Math.max(1,b.height>>K);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,Ae,ve,ze,b.depth,0,Pe,ue,null):t.texImage2D(ie,K,Ae,ve,ze,0,Pe,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),we(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ie,ae.__webglTexture,0,Rt(b)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ie,ae.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(P,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){const Z=b.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,K=M(b.stencilBuffer,ie),Pe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Rt(b);we(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,K,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,P)}else{const Z=b.textures;for(let ie=0;ie<Z.length;ie++){const K=Z[ie],Pe=s.convert(K.format,K.colorSpace),ue=s.convert(K.type),Ae=x(K.internalFormat,Pe,ue,K.colorSpace),Re=Rt(b);G&&we(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ae,b.width,b.height):we(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const ie=Z.__webglTexture,K=Rt(b);if(b.depthTexture.format===to)we(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(b.depthTexture.format===no)we(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function nt(P){const b=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=Z}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=P.texture.mipmaps;Z&&Z.length>0?Ie(b.__webglFramebuffer[0],P):Ie(b.__webglFramebuffer,P)}else if(G){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=n.createRenderbuffer(),Fe(b.__webglDepthbuffer[Z],P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}else{const Z=P.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Fe(b.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nn(P,b,G){const Z=i.get(P);b!==void 0&&xe(Z.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&nt(P)}function D(P){const b=P.texture,G=i.get(P),Z=i.get(b);P.addEventListener("dispose",A);const ie=P.textures,K=P.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=b.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)G.__webglFramebuffer[ue][Ae]=n.createFramebuffer()}else G.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)G.__webglFramebuffer[ue]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ue=0,Ae=ie.length;ue<Ae;ue++){const Re=i.get(ie[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&we(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){const Ae=ie[ue];G.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);const Re=s.convert(Ae.format,Ae.colorSpace),ae=s.convert(Ae.type),ve=x(Ae.internalFormat,Re,ae,Ae.colorSpace,P.isXRRenderTarget===!0),ze=Rt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,ve,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)xe(G.__webglFramebuffer[ue][Ae],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae);else xe(G.__webglFramebuffer[ue],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ue=0,Ae=ie.length;ue<Ae;ue++){const Re=ie[ue],ae=i.get(Re);let ve=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,ae.__webglTexture),Oe(ve,Re),xe(G.__webglFramebuffer,P,Re,n.COLOR_ATTACHMENT0+ue,ve,0),g(Re)&&p(ve)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),Oe(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)xe(G.__webglFramebuffer[Ae],P,b,n.COLOR_ATTACHMENT0,ue,Ae);else xe(G.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,ue,0);g(b)&&p(ue),t.unbindTexture()}P.depthBuffer&&nt(P)}function At(P){const b=P.textures;for(let G=0,Z=b.length;G<Z;G++){const ie=b[G];if(g(ie)){const K=_(P),Pe=i.get(ie).__webglTexture;t.bindTexture(K,Pe),p(K),t.unbindTexture()}}}const Ge=[],Be=[];function Te(P){if(P.samples>0){if(we(P)===!1){const b=P.textures,G=P.width,Z=P.height;let ie=n.COLOR_BUFFER_BIT;const K=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(P),ue=b.length>1;if(ue)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ae=P.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ae=i.get(b[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,ie,n.NEAREST),l===!0&&(Ge.length=0,Be.length=0,Ge.push(n.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ge.push(K),Be.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ae=i.get(b[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Rt(P){return Math.min(r.maxSamples,P.samples)}function we(P){const b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ye(P){const b=o.render.frame;f.get(P)!==b&&(f.set(P,b),P.update())}function Zt(P,b){const G=P.colorSpace,Z=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==_s&&G!==Wi&&(ct.getTransfer(G)===Mt?(Z!==Kn||ie!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=nn,this.setupRenderTarget=D,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=we}function iM(n,e){function t(i,r=Wi){let s;const o=ct.getTransfer(r);if(i===hi)return n.UNSIGNED_BYTE;if(i===du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gd)return n.BYTE;if(i===vd)return n.SHORT;if(i===Qs)return n.UNSIGNED_SHORT;if(i===fu)return n.INT;if(i===Lr)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===mo)return n.HALF_FLOAT;if(i===Md)return n.ALPHA;if(i===yd)return n.RGB;if(i===Kn)return n.RGBA;if(i===to)return n.DEPTH_COMPONENT;if(i===no)return n.DEPTH_STENCIL;if(i===ka)return n.RED;if(i===mu)return n.RED_INTEGER;if(i===Sd)return n.RG;if(i===gu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===Jo||i===Qo||i===ea||i===ta)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Jo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Jo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sc||i===oc||i===ac||i===lc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===uc||i===hc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cc||i===uc)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fc||i===dc||i===pc||i===mc||i===gc||i===vc||i===_c||i===xc||i===Mc||i===yc||i===Sc||i===bc||i===Ec||i===Tc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wc||i===Ac||i===Rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wc)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cc||i===Pc||i===Ic||i===Lc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Cc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const rM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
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

}`;class oM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Dd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ii({vertexShader:rM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aM extends ys{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new oM,p={},_=t.getContextAttributes();let x=null,M=null;const T=[],E=[],A=new Je;let w=null;const y=new Ln;y.viewport=new zt;const S=new Ln;S.viewport=new zt;const C=[y,S],U=new Ag;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=T[J];return ne===void 0&&(ne=new yl,T[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=T[J];return ne===void 0&&(ne=new yl,T[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=T[J];return ne===void 0&&(ne=new yl,T[J]=ne),ne.getHandSpace()};function Y(J){const ne=E.indexOf(J.inputSource);if(ne===-1)return;const xe=T[ne];xe!==void 0&&(xe.update(J.inputSource,J.frame,c||o),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",Q);for(let J=0;J<T.length;J++){const ne=E[J];ne!==null&&(E[J]=null,T[J].disconnect(ne))}k=null,H=null,g.reset();for(const J in p)delete p[J];e.setRenderTarget(x),d=null,u=null,h=null,r=null,M=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",$),r.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Fe=null,Ie=null;_.depth&&(Ie=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=_.stencil?no:to,Fe=_.stencil?eo:Lr);const nt={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(nt),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new er(u.textureWidth,u.textureHeight,{format:Kn,type:hi,depthTexture:new Tu(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const xe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new er(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),tt.setContext(r),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(J){for(let ne=0;ne<J.removed.length;ne++){const xe=J.removed[ne],Fe=E.indexOf(xe);Fe>=0&&(E[Fe]=null,T[Fe].disconnect(xe))}for(let ne=0;ne<J.added.length;ne++){const xe=J.added[ne];let Fe=E.indexOf(xe);if(Fe===-1){for(let nt=0;nt<T.length;nt++)if(nt>=E.length){E.push(xe),Fe=nt;break}else if(E[nt]===null){E[nt]=xe,Fe=nt;break}if(Fe===-1)break}const Ie=T[Fe];Ie&&Ie.connect(xe)}}const X=new z,oe=new z;function ce(J,ne,xe){X.setFromMatrixPosition(ne.matrixWorld),oe.setFromMatrixPosition(xe.matrixWorld);const Fe=X.distanceTo(oe),Ie=ne.projectionMatrix.elements,nt=xe.projectionMatrix.elements,nn=Ie[14]/(Ie[10]-1),D=Ie[14]/(Ie[10]+1),At=(Ie[9]+1)/Ie[5],Ge=(Ie[9]-1)/Ie[5],Be=(Ie[8]-1)/Ie[0],Te=(nt[8]+1)/nt[0],Rt=nn*Be,we=nn*Te,Ye=Fe/(-Be+Te),Zt=Ye*-Be;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Zt),J.translateZ(Ye),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ie[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ot=nn+Ye,P=D+Ye,b=Rt-Zt,G=we+(Fe-Zt),Z=At*D/P*Ot,ie=Ge*D/P*Ot;J.projectionMatrix.makePerspective(b,G,Z,ie,Ot,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ye(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ne=J.near,xe=J.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),U.near=S.near=y.near=ne,U.far=S.far=y.far=xe,(k!==U.near||H!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,H=U.far),U.layers.mask=J.layers.mask|6,y.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const Fe=J.parent,Ie=U.cameras;ye(U,Fe);for(let nt=0;nt<Ie.length;nt++)ye(Ie[nt],Fe);Ie.length===2?ce(U,y,S):U.projectionMatrix.copy(y.projectionMatrix),Oe(J,U,Fe)};function Oe(J,ne,xe){xe===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=io*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(J){return p[J]};let at=null;function ht(J,ne){if(f=ne.getViewerPose(c||o),m=ne,f!==null){const xe=f.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Fe=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,Fe=!0);for(let D=0;D<xe.length;D++){const At=xe[D];let Ge=null;if(d!==null)Ge=d.getViewport(At);else{const Te=h.getViewSubImage(u,At);Ge=Te.viewport,D===0&&(e.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(M))}let Be=C[D];Be===void 0&&(Be=new Ln,Be.layers.enable(D),Be.viewport=new zt,C[D]=Be),Be.matrix.fromArray(At.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(At.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),D===0&&(U.matrix.copy(Be.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Fe===!0&&U.cameras.push(Be)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const D=h.getDepthInformation(xe[0]);D&&D.isValid&&D.texture&&g.init(D,r.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let D=0;D<xe.length;D++){const At=xe[D].camera;if(At){let Ge=p[At];Ge||(Ge=new Dd,p[At]=Ge);const Be=h.getCameraImage(At);Ge.sourceTexture=Be}}}}for(let xe=0;xe<T.length;xe++){const Fe=E[xe],Ie=T[xe];Fe!==null&&Ie!==void 0&&Ie.update(Fe,ne,c||o)}at&&at(J,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const tt=new Od;tt.setAnimationLoop(ht),this.setAnimationLoop=function(J){at=J},this.dispose=function(){}}}const ur=new On,lM=new _t;function cM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Cd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),x=_.envMap,M=_.envMapRotation;x&&(g.envMap.value=x,ur.copy(M),ur.x*=-1,ur.y*=-1,ur.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),g.envMapRotation.value.setFromMatrix4(lM.makeRotationFromEuler(ur)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uM(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const M=x.program;i.uniformBlockBinding(_,M)}function c(_,x){let M=r[_.id];M===void 0&&(m(_),M=f(_),r[_.id]=M,_.addEventListener("dispose",g));const T=x.program;i.updateUBOMapping(_,T);const E=e.render.frame;s[_.id]!==E&&(u(_),s[_.id]=E)}function f(_){const x=h();_.__bindingPointIndex=x;const M=n.createBuffer(),T=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const x=r[_.id],M=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,A=M.length;E<A;E++){const w=Array.isArray(M[E])?M[E]:[M[E]];for(let y=0,S=w.length;y<S;y++){const C=w[y];if(d(C,E,y,T)===!0){const U=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let Y=0;Y<k.length;Y++){const $=k[Y],Q=v($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,U+H,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,M,T){const E=_.value,A=x+"_"+M;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const w=T[A];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return T[A]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function m(_){const x=_.uniforms;let M=0;const T=16;for(let A=0,w=x.length;A<w;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,C=y.length;S<C;S++){const U=y[S],k=Array.isArray(U.value)?U.value:[U.value];for(let H=0,Y=k.length;H<Y;H++){const $=k[H],Q=v($),X=M%T,oe=X%Q.boundary,ce=X+oe;M+=oe,ce!==0&&T-ce<Q.storage&&(M+=T-ce),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=Q.storage}}}const E=M%T;return E>0&&(M+=T-E),_.__size=M,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class hM{constructor(e={}){const{canvas:t=q0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1;this._outputColorSpace=vn;let E=0,A=0,w=null,y=-1,S=null;const C=new zt,U=new zt;let k=null;const H=new je(0);let Y=0,$=t.width,Q=t.height,X=1,oe=null,ce=null;const ye=new zt(0,0,$,Q),Oe=new zt(0,0,$,Q);let at=!1;const ht=new Ha;let tt=!1,J=!1;const ne=new _t,xe=new z,Fe=new zt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function nn(){return w===null?X:1}let D=i;function At(R,O){return t.getContext(R,O)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uu}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){const O="webgl2";if(D=At(O,R),D===null)throw At(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ge,Be,Te,Rt,we,Ye,Zt,Ot,P,b,G,Z,ie,K,Pe,ue,Ae,Re,ae,ve,ze,Ce,me,Xe;function N(){Ge=new yx(D),Ge.init(),Ce=new iM(D,Ge),Be=new px(D,Ge,e,Ce),Te=new tM(D,Ge),Be.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),Rt=new Ex(D),we=new V1,Ye=new nM(D,Ge,Te,we,Be,Ce,Rt),Zt=new gx(M),Ot=new Mx(M),P=new Pg(D),me=new fx(D,P),b=new Sx(D,P,Rt,me),G=new wx(D,b,P,Rt),ae=new Tx(D,Be,Ye),ue=new mx(we),Z=new H1(M,Zt,Ot,Ge,Be,me,ue),ie=new cM(M,we),K=new W1,Pe=new K1(Ge),Re=new hx(M,Zt,Ot,Te,G,d,l),Ae=new Q1(M,G,Be),Xe=new uM(D,Rt,Be,Te),ve=new dx(D,Ge,Rt),ze=new bx(D,Ge,Rt),Rt.programs=Z.programs,M.capabilities=Be,M.extensions=Ge,M.properties=we,M.renderLists=K,M.shadowMap=Ae,M.state=Te,M.info=Rt}N();const le=new aM(M,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=Ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize($,Q,!1))},this.getSize=function(R){return R.set($,Q)},this.setSize=function(R,O,W=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,Q=O,t.width=Math.floor(R*X),t.height=Math.floor(O*X),W===!0&&(t.style.width=R+"px",t.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set($*X,Q*X).floor()},this.setDrawingBufferSize=function(R,O,W){$=R,Q=O,X=W,t.width=Math.floor(R*W),t.height=Math.floor(O*W),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ye)},this.setViewport=function(R,O,W,q){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,O,W,q),Te.viewport(C.copy(ye).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(Oe)},this.setScissor=function(R,O,W,q){R.isVector4?Oe.set(R.x,R.y,R.z,R.w):Oe.set(R,O,W,q),Te.scissor(U.copy(Oe).multiplyScalar(X).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(R){Te.setScissorTest(at=R)},this.setOpaqueSort=function(R){oe=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,W=!0){let q=0;if(R){let B=!1;if(w!==null){const se=w.texture.format;B=se===vu||se===gu||se===mu}if(B){const se=w.texture.type,ge=se===hi||se===Lr||se===Qs||se===eo||se===du||se===pu,Se=Re.getClearColor(),_e=Re.getClearAlpha(),Ne=Se.r,ke=Se.g,Le=Se.b;ge?(m[0]=Ne,m[1]=ke,m[2]=Le,m[3]=_e,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=Ne,v[1]=ke,v[2]=Le,v[3]=_e,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}O&&(q|=D.DEPTH_BUFFER_BIT),W&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Re.dispose(),K.dispose(),Pe.dispose(),we.dispose(),Zt.dispose(),Ot.dispose(),G.dispose(),me.dispose(),Xe.dispose(),Z.dispose(),le.dispose(),le.removeEventListener("sessionstart",ti),le.removeEventListener("sessionend",Hu),nr.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=Rt.autoReset,O=Ae.enabled,W=Ae.autoUpdate,q=Ae.needsUpdate,B=Ae.type;N(),Rt.autoReset=R,Ae.enabled=O,Ae.autoUpdate=W,Ae.needsUpdate=q,Ae.type=B}function re(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){const O=R.target;O.removeEventListener("dispose",ee),Ee(O)}function Ee(R){He(R),we.remove(R)}function He(R){const O=we.get(R).programs;O!==void 0&&(O.forEach(function(W){Z.releaseProgram(W)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,W,q,B,se){O===null&&(O=Ie);const ge=B.isMesh&&B.matrixWorld.determinant()<0,Se=yp(R,O,W,q,B);Te.setMaterial(q,ge);let _e=W.index,Ne=1;if(q.wireframe===!0){if(_e=b.getWireframeAttribute(W),_e===void 0)return;Ne=2}const ke=W.drawRange,Le=W.attributes.position;let Qe=ke.start*Ne,xt=(ke.start+ke.count)*Ne;se!==null&&(Qe=Math.max(Qe,se.start*Ne),xt=Math.min(xt,(se.start+se.count)*Ne)),_e!==null?(Qe=Math.max(Qe,0),xt=Math.min(xt,_e.count)):Le!=null&&(Qe=Math.max(Qe,0),xt=Math.min(xt,Le.count));const Ft=xt-Qe;if(Ft<0||Ft===1/0)return;me.setup(B,q,Se,W,_e);let Tt,St=ve;if(_e!==null&&(Tt=P.get(_e),St=ze,St.setIndex(Tt)),B.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*nn()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(B.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),Te.setLineWidth(Ue*nn()),B.isLineSegments?St.setMode(D.LINES):B.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else B.isPoints?St.setMode(D.POINTS):B.isSprite&&St.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))St.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ue=B._multiDrawStarts,It=B._multiDrawCounts,lt=B._multiDrawCount,xn=_e?P.get(_e).bytesPerElement:1,Fr=we.get(q).currentProgram.getUniforms();for(let Mn=0;Mn<lt;Mn++)Fr.setValue(D,"_gl_DrawID",Mn),St.render(Ue[Mn]/xn,It[Mn])}else if(B.isInstancedMesh)St.renderInstances(Qe,Ft,B.count);else if(W.isInstancedBufferGeometry){const Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,Ue);St.renderInstances(Qe,Ft,It)}else St.render(Qe,Ft)};function Et(R,O,W){R.transparent===!0&&R.side===ai&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,bo(R,O,W),R.side=Qi,R.needsUpdate=!0,bo(R,O,W),R.side=ai):bo(R,O,W)}this.compile=function(R,O,W=null){W===null&&(W=R),p=Pe.get(W),p.init(O),x.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),R!==W&&R.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const se=B.material;if(se)if(Array.isArray(se))for(let ge=0;ge<se.length;ge++){const Se=se[ge];Et(Se,W,B),q.add(Se)}else Et(se,W,B),q.add(se)}),p=x.pop(),q},this.compileAsync=function(R,O,W=null){const q=this.compile(R,O,W);return new Promise(B=>{function se(){if(q.forEach(function(ge){we.get(ge).currentProgram.isReady()&&q.delete(ge)}),q.size===0){B(R);return}setTimeout(se,10)}Ge.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let mt=null;function mi(R){mt&&mt(R)}function ti(){nr.stop()}function Hu(){nr.start()}const nr=new Od;nr.setAnimationLoop(mi),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(R){mt=R,le.setAnimationLoop(R),R===null?nr.stop():nr.start()},le.addEventListener("sessionstart",ti),le.addEventListener("sessionend",Hu),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,O,w),p=Pe.get(R,x.length),p.init(O),x.push(p),ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ht.setFromProjectionMatrix(ne,ci,O.reversedDepth),J=this.localClippingEnabled,tt=ue.init(this.clippingPlanes,J),g=K.get(R,_.length),g.init(),_.push(g),le.enabled===!0&&le.isPresenting===!0){const se=M.xr.getDepthSensingMesh();se!==null&&Ka(se,O,-1/0,M.sortObjects)}Ka(R,O,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(oe,ce),nt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,nt&&Re.addToRenderList(g,R),this.info.render.frame++,tt===!0&&ue.beginShadows();const W=p.state.shadowsArray;Ae.render(W,R,O),tt===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){const se=O.cameras;if(B.length>0)for(let ge=0,Se=se.length;ge<Se;ge++){const _e=se[ge];Gu(q,B,R,_e)}nt&&Re.render(R);for(let ge=0,Se=se.length;ge<Se;ge++){const _e=se[ge];Vu(g,R,_e,_e.viewport)}}else B.length>0&&Gu(q,B,R,O),nt&&Re.render(R),Vu(g,R,O);w!==null&&A===0&&(Ye.updateMultisampleRenderTarget(w),Ye.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(M,R,O),me.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],tt===!0&&ue.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ka(R,O,W,q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ht.intersectsSprite(R)){q&&Fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const ge=G.update(R),Se=R.material;Se.visible&&g.push(R,ge,Se,W,Fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ht.intersectsObject(R))){const ge=G.update(R),Se=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Fe.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Fe.copy(ge.boundingSphere.center)),Fe.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Se)){const _e=ge.groups;for(let Ne=0,ke=_e.length;Ne<ke;Ne++){const Le=_e[Ne],Qe=Se[Le.materialIndex];Qe&&Qe.visible&&g.push(R,ge,Qe,W,Fe.z,Le)}}else Se.visible&&g.push(R,ge,Se,W,Fe.z,null)}}const se=R.children;for(let ge=0,Se=se.length;ge<Se;ge++)Ka(se[ge],O,W,q)}function Vu(R,O,W,q){const B=R.opaque,se=R.transmissive,ge=R.transparent;p.setupLightsView(W),tt===!0&&ue.setGlobalState(M.clippingPlanes,W),q&&Te.viewport(C.copy(q)),B.length>0&&So(B,O,W),se.length>0&&So(se,O,W),ge.length>0&&So(ge,O,W),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Gu(R,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new er(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?mo:hi,minFilter:wr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const se=p.state.transmissionRenderTarget[q.id],ge=q.viewport||C;se.setSize(ge.z*M.transmissionResolutionScale,ge.w*M.transmissionResolutionScale);const Se=M.getRenderTarget(),_e=M.getActiveCubeFace(),Ne=M.getActiveMipmapLevel();M.setRenderTarget(se),M.getClearColor(H),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),nt&&Re.render(W);const ke=M.toneMapping;M.toneMapping=ji;const Le=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),tt===!0&&ue.setGlobalState(M.clippingPlanes,q),So(R,W,q),Ye.updateMultisampleRenderTarget(se),Ye.updateRenderTargetMipmap(se),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let xt=0,Ft=O.length;xt<Ft;xt++){const Tt=O[xt],St=Tt.object,Ue=Tt.geometry,It=Tt.material,lt=Tt.group;if(It.side===ai&&St.layers.test(q.layers)){const xn=It.side;It.side=_n,It.needsUpdate=!0,Wu(St,W,q,Ue,It,lt),It.side=xn,It.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ye.updateMultisampleRenderTarget(se),Ye.updateRenderTargetMipmap(se))}M.setRenderTarget(Se,_e,Ne),M.setClearColor(H,Y),Le!==void 0&&(q.viewport=Le),M.toneMapping=ke}function So(R,O,W){const q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,se=R.length;B<se;B++){const ge=R[B],Se=ge.object,_e=ge.geometry,Ne=ge.group;let ke=ge.material;ke.allowOverride===!0&&q!==null&&(ke=q),Se.layers.test(W.layers)&&Wu(Se,O,W,_e,ke,Ne)}}function Wu(R,O,W,q,B,se){R.onBeforeRender(M,O,W,q,B,se),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(M,O,W,q,R,se),B.transparent===!0&&B.side===ai&&B.forceSinglePass===!1?(B.side=_n,B.needsUpdate=!0,M.renderBufferDirect(W,O,q,B,R,se),B.side=Qi,B.needsUpdate=!0,M.renderBufferDirect(W,O,q,B,R,se),B.side=ai):M.renderBufferDirect(W,O,q,B,R,se),R.onAfterRender(M,O,W,q,B,se)}function bo(R,O,W){O.isScene!==!0&&(O=Ie);const q=we.get(R),B=p.state.lights,se=p.state.shadowsArray,ge=B.state.version,Se=Z.getParameters(R,B.state,se,O,W),_e=Z.getProgramCacheKey(Se);let Ne=q.programs;q.environment=R.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(R.isMeshStandardMaterial?Ot:Zt).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ne===void 0&&(R.addEventListener("dispose",ee),Ne=new Map,q.programs=Ne);let ke=Ne.get(_e);if(ke!==void 0){if(q.currentProgram===ke&&q.lightsStateVersion===ge)return qu(R,Se),ke}else Se.uniforms=Z.getUniforms(R),R.onBeforeCompile(Se,M),ke=Z.acquireProgram(Se,_e),Ne.set(_e,ke),q.uniforms=Se.uniforms;const Le=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Le.clippingPlanes=ue.uniform),qu(R,Se),q.needsLights=bp(R),q.lightsStateVersion=ge,q.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.directionalShadowMap.value=B.state.directionalShadowMap,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotShadowMap.value=B.state.spotShadowMap,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMap.value=B.state.pointShadowMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=ke,q.uniformsList=null,ke}function Xu(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=na.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function qu(R,O){const W=we.get(R);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function yp(R,O,W,q,B){O.isScene!==!0&&(O=Ie),Ye.resetTextureUnits();const se=O.fog,ge=q.isMeshStandardMaterial?O.environment:null,Se=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:_s,_e=(q.isMeshStandardMaterial?Ot:Zt).get(q.envMap||ge),Ne=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,xt=!!W.morphAttributes.color;let Ft=ji;q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ft=M.toneMapping);const Tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,St=Tt!==void 0?Tt.length:0,Ue=we.get(q),It=p.state.lights;if(tt===!0&&(J===!0||R!==S)){const hn=R===S&&q.id===y;ue.setState(q,R,hn)}let lt=!1;q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==It.state.version||Ue.outputColorSpace!==Se||B.isBatchedMesh&&Ue.batching===!1||!B.isBatchedMesh&&Ue.batching===!0||B.isBatchedMesh&&Ue.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ue.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ue.instancing===!1||!B.isInstancedMesh&&Ue.instancing===!0||B.isSkinnedMesh&&Ue.skinning===!1||!B.isSkinnedMesh&&Ue.skinning===!0||B.isInstancedMesh&&Ue.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ue.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ue.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ue.instancingMorph===!1&&B.morphTexture!==null||Ue.envMap!==_e||q.fog===!0&&Ue.fog!==se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ue.numPlanes||Ue.numIntersection!==ue.numIntersection)||Ue.vertexAlphas!==Ne||Ue.vertexTangents!==ke||Ue.morphTargets!==Le||Ue.morphNormals!==Qe||Ue.morphColors!==xt||Ue.toneMapping!==Ft||Ue.morphTargetsCount!==St)&&(lt=!0):(lt=!0,Ue.__version=q.version);let xn=Ue.currentProgram;lt===!0&&(xn=bo(q,O,B));let Fr=!1,Mn=!1,ws=!1;const Lt=xn.getUniforms(),Cn=Ue.uniforms;if(Te.useProgram(xn.program)&&(Fr=!0,Mn=!0,ws=!0),q.id!==y&&(y=q.id,Mn=!0),Fr||S!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",R.projectionMatrix),Lt.setValue(D,"viewMatrix",R.matrixWorldInverse);const mn=Lt.map.cameraPosition;mn!==void 0&&mn.setValue(D,xe.setFromMatrixPosition(R.matrixWorld)),Be.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Mn=!0,ws=!0)}if(B.isSkinnedMesh){Lt.setOptional(D,B,"bindMatrix"),Lt.setOptional(D,B,"bindMatrixInverse");const hn=B.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Lt.setValue(D,"boneTexture",hn.boneTexture,Ye))}B.isBatchedMesh&&(Lt.setOptional(D,B,"batchingTexture"),Lt.setValue(D,"batchingTexture",B._matricesTexture,Ye),Lt.setOptional(D,B,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",B._indirectTexture,Ye),Lt.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",B._colorsTexture,Ye));const Pn=W.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&ae.update(B,W,xn),(Mn||Ue.receiveShadow!==B.receiveShadow)&&(Ue.receiveShadow=B.receiveShadow,Lt.setValue(D,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Cn.envMap.value=_e,Cn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Cn.envMapIntensity.value=O.environmentIntensity),Mn&&(Lt.setValue(D,"toneMappingExposure",M.toneMappingExposure),Ue.needsLights&&Sp(Cn,ws),se&&q.fog===!0&&ie.refreshFogUniforms(Cn,se),ie.refreshMaterialUniforms(Cn,q,X,Q,p.state.transmissionRenderTarget[R.id]),na.upload(D,Xu(Ue),Cn,Ye)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(na.upload(D,Xu(Ue),Cn,Ye),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Lt.setValue(D,"center",B.center),Lt.setValue(D,"modelViewMatrix",B.modelViewMatrix),Lt.setValue(D,"normalMatrix",B.normalMatrix),Lt.setValue(D,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const hn=q.uniformsGroups;for(let mn=0,Za=hn.length;mn<Za;mn++){const ir=hn[mn];Xe.update(ir,xn),Xe.bind(ir,xn)}}return xn}function Sp(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function bp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,O,W){const q=we.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),we.get(R.texture).__webglTexture=O,we.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){const W=we.get(R);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const Ep=D.createFramebuffer();this.setRenderTarget=function(R,O=0,W=0){w=R,E=O,A=W;let q=!0,B=null,se=!1,ge=!1;if(R){const _e=we.get(R);if(_e.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(_e.__webglFramebuffer===void 0)Ye.setupRenderTarget(R);else if(_e.__hasExternalTextures)Ye.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Le=R.depthTexture;if(_e.__boundDepthTexture!==Le){if(Le!==null&&we.has(Le)&&(R.width!==Le.image.width||R.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(R)}}const Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ge=!0);const ke=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?B=ke[O][W]:B=ke[O],se=!0):R.samples>0&&Ye.useMultisampledRTT(R)===!1?B=we.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?B=ke[W]:B=ke,C.copy(R.viewport),U.copy(R.scissor),k=R.scissorTest}else C.copy(ye).multiplyScalar(X).floor(),U.copy(Oe).multiplyScalar(X).floor(),k=at;if(W!==0&&(B=Ep),Te.bindFramebuffer(D.FRAMEBUFFER,B)&&q&&Te.drawBuffers(R,B),Te.viewport(C),Te.scissor(U),Te.setScissorTest(k),se){const _e=we.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,W)}else if(ge){const _e=O;for(let Ne=0;Ne<R.textures.length;Ne++){const ke=we.get(R.textures[Ne]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ne,ke.__webglTexture,W,_e)}}else if(R!==null&&W!==0){const _e=we.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(R,O,W,q,B,se,ge,Se=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){Te.bindFramebuffer(D.FRAMEBUFFER,_e);try{const Ne=R.textures[Se],ke=Ne.format,Le=Ne.type;if(!Be.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-q&&W>=0&&W<=R.height-B&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(O,W,q,B,Ce.convert(ke),Ce.convert(Le),se))}finally{const Ne=w!==null?we.get(w).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(R,O,W,q,B,se,ge,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(O>=0&&O<=R.width-q&&W>=0&&W<=R.height-B){Te.bindFramebuffer(D.FRAMEBUFFER,_e);const Ne=R.textures[Se],ke=Ne.format,Le=Ne.type;if(!Be.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Qe),D.bufferData(D.PIXEL_PACK_BUFFER,se.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(O,W,q,B,Ce.convert(ke),Ce.convert(Le),0);const xt=w!==null?we.get(w).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,xt);const Ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Y0(D,Ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,se),D.deleteBuffer(Qe),D.deleteSync(Ft),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,W=0){const q=Math.pow(2,-W),B=Math.floor(R.image.width*q),se=Math.floor(R.image.height*q),ge=O!==null?O.x:0,Se=O!==null?O.y:0;Ye.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,ge,Se,B,se),Te.unbindTexture()};const Tp=D.createFramebuffer(),wp=D.createFramebuffer();this.copyTextureToTexture=function(R,O,W=null,q=null,B=0,se=null){se===null&&(B!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=B,B=0):se=0);let ge,Se,_e,Ne,ke,Le,Qe,xt,Ft;const Tt=R.isCompressedTexture?R.mipmaps[se]:R.image;if(W!==null)ge=W.max.x-W.min.x,Se=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Ne=W.min.x,ke=W.min.y,Le=W.isBox3?W.min.z:0;else{const Pn=Math.pow(2,-B);ge=Math.floor(Tt.width*Pn),Se=Math.floor(Tt.height*Pn),R.isDataArrayTexture?_e=Tt.depth:R.isData3DTexture?_e=Math.floor(Tt.depth*Pn):_e=1,Ne=0,ke=0,Le=0}q!==null?(Qe=q.x,xt=q.y,Ft=q.z):(Qe=0,xt=0,Ft=0);const St=Ce.convert(O.format),Ue=Ce.convert(O.type);let It;O.isData3DTexture?(Ye.setTexture3D(O,0),It=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ye.setTexture2DArray(O,0),It=D.TEXTURE_2D_ARRAY):(Ye.setTexture2D(O,0),It=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const lt=D.getParameter(D.UNPACK_ROW_LENGTH),xn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Fr=D.getParameter(D.UNPACK_SKIP_PIXELS),Mn=D.getParameter(D.UNPACK_SKIP_ROWS),ws=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Tt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Le);const Lt=R.isDataArrayTexture||R.isData3DTexture,Cn=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){const Pn=we.get(R),hn=we.get(O),mn=we.get(Pn.__renderTarget),Za=we.get(hn.__renderTarget);Te.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let ir=0;ir<_e;ir++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(R).__webglTexture,B,Le+ir),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(O).__webglTexture,se,Ft+ir)),D.blitFramebuffer(Ne,ke,ge,Se,Qe,xt,ge,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||we.has(R)){const Pn=we.get(R),hn=we.get(O);Te.bindFramebuffer(D.READ_FRAMEBUFFER,Tp),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,wp);for(let mn=0;mn<_e;mn++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pn.__webglTexture,B,Le+mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pn.__webglTexture,B),Cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,se,Ft+mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,se),B!==0?D.blitFramebuffer(Ne,ke,ge,Se,Qe,xt,ge,Se,D.COLOR_BUFFER_BIT,D.NEAREST):Cn?D.copyTexSubImage3D(It,se,Qe,xt,Ft+mn,Ne,ke,ge,Se):D.copyTexSubImage2D(It,se,Qe,xt,Ne,ke,ge,Se);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Cn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(It,se,Qe,xt,Ft,ge,Se,_e,St,Ue,Tt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(It,se,Qe,xt,Ft,ge,Se,_e,St,Tt.data):D.texSubImage3D(It,se,Qe,xt,Ft,ge,Se,_e,St,Ue,Tt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,se,Qe,xt,ge,Se,St,Ue,Tt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,se,Qe,xt,Tt.width,Tt.height,St,Tt.data):D.texSubImage2D(D.TEXTURE_2D,se,Qe,xt,ge,Se,St,Ue,Tt);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Mn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ws),se===0&&O.generateMipmaps&&D.generateMipmap(It),Te.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&Ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ye.setTextureCube(R,0):R.isData3DTexture?Ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ye.setTexture2DArray(R,0):Ye.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){E=0,A=0,w=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}function fM(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function df(n,e,t,i){const r=n.min,s=n.max,o=new z;let a=t,l=i,c=0,f=0;for(const h of[r.x,s.x])for(const u of[r.y,s.y])for(const d of[r.z,s.z]){if(o.set(h,u,d).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const m=(o.x+1)*t/2,v=(o.y+1)*i/2;a=Math.min(a,Math.floor(m)-2),l=Math.min(l,Math.floor(v)-2),c=Math.max(c,Math.ceil(m)+2),f=Math.max(f,Math.ceil(v)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,f)-l)}}let Ze=96,pf=kt.crossing.id,Tn=new Uint8Array(Ze*Ze),Gd=Float64Array.from({length:Ze*Ze},(n,e)=>De(e%Ze-48,Math.floor(e/Ze)-48));const dM=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Ti=new Uint8Array(Ze*Ze),Nc=new Uint8Array(Ti.length),ia=0;const mf=new WeakMap;let Fc=new Uint16Array(Ti.length),ra=new Uint8Array(Ti.length);function Wd(n){pf===n.id&&Ze===n.fog||(pf=n.id,Ze=n.fog,Tn=new Uint8Array(Ze*Ze),Gd=Float64Array.from({length:Ze*Ze},(e,t)=>De(t%Ze-Ze/2,Math.floor(t/Ze)-Ze/2)),Ti=new Uint8Array(Ze*Ze),Nc=new Uint8Array(Ze*Ze),Fc=new Uint16Array(Ze*Ze),ra=new Uint8Array(Ze*Ze),ia++)}function pM(n,e){Wd(rt(e));const t=Ze/2;Ti.fill(0);for(const i of e)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-t,Math.ceil(i.z-i.d/2));r<t&&r<i.z+i.d/2;r++)for(let s=Math.max(-t,Math.ceil(i.x-i.w/2));s<t&&s<i.x+i.w/2;s++)fi(V(s,r),i)&&(Ti[s+t+Ze*(r+t)]=1);Ti.some((i,r)=>i!==Nc[r])&&(ia++,Nc.set(Ti));for(let i=0;i<Tn.length;i++)Tn[i]=Tn[i]>50?108:48;for(const i of n)for(let r of j(i)){const s=Vf(i.vehicle?.kind),o=r.port?.sign??0,a=mf.get(r);if(a&&a.x===r.x&&a.z===r.z&&a.sign===o&&a.range===s&&a.generation===ia){for(let f=0;f<a.cells.length;f++)Tn[a.cells[f]]=255;continue}let l=0;ra.fill(0);const c=De(r.x,r.z);for(const[f,h]of dM)if(!(r.port&&(h*r.port.sign<=0||Math.abs(f)>=3*Math.abs(h))))for(let u=0;u<s;u++){let d=Math.round(r.x+u*f),m=Math.round(r.z+u*h);if(d<-t||d>=t||m<-t||m>=t)break;let v=d+t+Ze*(m+t);if(ra[v]||(ra[v]=1,Fc[l++]=v,Tn[v]=255),Ti[v]&&(!r.port||u>1)||Gd[v]>c+1.55)break}mf.set(r,{x:r.x,z:r.z,range:s,sign:o,generation:ia,cells:Fc.slice(0,l)})}}let Cr=kt.crossing;const qt=new Eu,Ht=new Ln(41,1,.3,230),vt=new hM({antialias:!1});document.body.append(vt.domElement);qt.background=new je(14145216);qt.fog=new bu(14998212,.006);const tn=new wg(16769974,2.55);tn.position.set(-32,47,-18);tn.castShadow=!0;Object.assign(tn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});tn.shadow.mapSize.set(2048,2048);tn.shadow.normalBias=.045;vt.shadowMap.enabled=!0;vt.shadowMap.autoUpdate=!1;vt.shadowMap.needsUpdate=!0;vt.shadowMap.type=Oa;const mM=new Fd(15134463,10784881,1.66),ei=new Eu;ei.background=qt.background;ei.fog=qt.fog;qt.background=null;const Xd=tn.clone();Xd.castShadow=!1;qt.add(Xd,mM);ei.add(tn,new Fd(15134463,10784881,1.66));const Nt=new z(0,0,5);let Pi=.27,Qt=46;function an(n=0,e=1){Pi+=n,Qt=X0.clamp(Qt*e,10,Cr.id==="crossing"?80:120),Nt.clampScalar(-Cr.bound,Cr.bound),Ht.position.set(Math.sin(Pi)*.73,.69,Math.cos(Pi)*.73).multiplyScalar(Qt).add(Nt),Ht.lookAt(Nt),Ht.updateMatrixWorld()}let qd=1;function Yd(n=1,e=1){qd=e;const t=e<=1?Vm:Oa;if(vt.shadowMap.type!==t){vt.shadowMap.type=t;const r=new Set;ei.traverse(s=>{if(s instanceof Xt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;xo()}const i=[512,1024,1536,2048][e];tn.shadow.mapSize.x!==i&&(tn.shadow.map?.dispose(),tn.shadow.map=null,tn.shadow.mapSize.set(i,i),vt.shadowMap.needsUpdate=!0,us=""),vt.setPixelRatio(n),vt.setSize(innerWidth,innerHeight),Ht.aspect=innerWidth/innerHeight,Ht.updateProjectionMatrix(),an()}const Us=new Rg,gM=new ki(new z(0,1,0),0);function En(n,e){Us.setFromCamera(new Je(n/innerWidth*2-1,1-e/innerHeight*2),Ht);const t=Us.ray.intersectPlane(gM,new z);for(let i=0;i<5;i++)Us.ray.at((De(t.x,t.z)-Us.ray.origin.y)/Us.ray.direction.y,t);return t}const Sa=new er(1,1);Sa.depthTexture=new Tu(1,1);let us="",ba=0,$s="";const Ea=new Eu;Ea.background=ei.background;Ea.fog=ei.fog;const Yi=new Ld(Tn,Ze,Ze,ka);Yi.magFilter=Yi.minFilter=jn;const $d=new _t,Dr=new Xt(new Bn(2,2),new Ii({uniforms:{vision:{value:Yi},fogSpan:{value:Ze},playableBound:{value:35.5},inverseVP:{value:$d},img:{value:Sa.texture},depth:{value:Sa.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));Dr.frustumCulled=!1;Dr.renderOrder=-100;qt.add(Dr);let vr,jd=96;function vM(n){if(Cr.id===n.id&&Yi.image.width===n.fog)return;Cr=n,Wd(n),Yi.dispose(),Yi.image={data:Tn,width:Ze,height:Ze},Yi.needsUpdate=!0,Dr.material.uniforms.fogSpan.value=Ze,Dr.material.uniforms.playableBound.value=n.bound+.5;const e=n.id==="crossing"?48:n.extent*4/3;jd=e*2,Object.assign(tn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:n.id==="crossing"?140:n.extent*5}),tn.position.set(-32,47,-18).multiplyScalar(e/48),tn.shadow.camera.updateProjectionMatrix(),Ht.far=Math.max(230,n.extent*4),Ht.updateProjectionMatrix(),an(),xo()}function xo(n){if(n&&us&&!vt.shadowMap.needsUpdate){vr=n,vt.shadowMap.needsUpdate=!0;return}vr=void 0,us="",vt.shadowMap.needsUpdate=!0}const Iu=()=>[Nt.x,Nt.z,Pi,Qt].join();function Kd(){$s=Iu(),ba=0}function _M(){return performance.now()<ba||$s!==Iu()}let zc=!1;function xM(){zc=!1;let{width:n,height:e}=vt.domElement;const t=Iu(),i=performance.now();$s&&t!==$s&&(ba=i+220),$s=t;const r=i<ba,s=[n,e,t].join();if(us!==s||vr||!r&&vt.shadowMap.needsUpdate){zc=!0;const a=Sa,l=1;a.setSize(Math.round(n*l),Math.round(e*l));const c=ei.userData.cutaway?.();c&&(vt.shadowMap.needsUpdate=!0);const f=tn.shadow.map;if(vr&&!r&&!c&&us===s&&f){const u=4*jd/f.width,d=df(vr,tn.shadow.camera,f.width,f.height);d&&(f.scissor.set(d.x,d.y,d.w,d.h),f.scissorTest=!0);const m=df(fM(vr,tn.position,u),Ht,a.width,a.height);m&&(a.scissor.set(m.x,m.y,m.w,m.h),a.scissorTest=!0)}vr=void 0;const h=vt.shadowMap.needsUpdate;r&&(vt.shadowMap.needsUpdate=!1),vt.setRenderTarget(a),vt.render(ei,Ht),a.scissorTest=!1,f&&(f.scissorTest=!1),vt.setRenderTarget(null),r&&(vt.shadowMap.needsUpdate=h),Dr.material.uniforms.img.value=a.texture,Dr.material.uniforms.depth.value=a.depthTexture,$d.multiplyMatrices(Ht.matrixWorld,Ht.projectionMatrixInverse),us=s}const o=vt.shadowMap.needsUpdate;return vt.shadowMap.needsUpdate=!1,vt.render(qt,Ht),vt.shadowMap.needsUpdate=o,r}const bi=document.createElementNS("http://www.w3.org/2000/svg","svg");bi.id="fireArc";bi.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let gf="",vf=[],_f;function MM(n,e,t,i,r){bi.parentElement||document.getElementById("hud").prepend(bi);const s=n?.mg?j(n):[],o=n&&Ms(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(C=>C.route.length||C.walk>.2)){bi.style.display="none";return}bi.style.display="block",bi.classList.toggle("ready",nu(n));const a=[o.x,o.z,n.axis,o.port?.sign,t].join();(_f!==e||a!==gf)&&(_f=e,gf=a,vf=Vp(o,n.axis,e));const l=C=>C.x.toFixed(1)+" "+C.z.toFixed(1),c=C=>new z(C.x,De(C.x,C.z)+.18,C.z).applyMatrix4(Ht.matrixWorldInverse),f=C=>{const U=C.clone().applyMatrix4(Ht.projectionMatrix);return{x:(U.x+1)*i/2,z:(1-U.y)*r/2}},h=c(o),u=vf.map(c),d=-Ht.near,m=(C,U)=>C.clone().lerp(U,(d-C.z)/(U.z-C.z)),v=[h,...u],g=[];let p=v[v.length-1];for(const C of v)C.z<=d!=p.z<=d&&g.push(m(p,C)),C.z<=d&&g.push(C),p=C;if(g.length<3){bi.style.display="none";return}const _=(C,U)=>{const k=bi.children[C];k.getAttribute("d")!==U&&k.setAttribute("d",U)};_(0,"M"+g.map(C=>l(f(C))).join("L")+"Z");const x=u[32];if(h.z>d&&x.z>d){_(1,""),_(2,"");return}const M=f(h.z>d?m(h,x):h),T=f(x.z>d?m(h,x):x),E=L(M,T);_(1,"M"+l(M)+"L"+l(T));const A=(T.x-M.x)/(E||1),w=(T.z-M.z)/(E||1),y=(C,U)=>l({x:M.x+A*C-w*U,z:M.z+w*C+A*U}),S=Math.min(E-3,58);_(2,E<22?"":"M"+y(S-11,6)+"L"+y(S,0)+"L"+y(S-11,-6))}function Ta(n){return n instanceof Uint8Array?n.slice():Array.isArray(n)?n.map(Ta):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Ta(t)])):n}function yM(n,e){const{random:t,...i}=n;return Ta({schema:n.armies.includes(2)||n.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function SM(n){const e=kt[n.state?.worldId??"crossing"];if(!e||n.schema!==1&&n.schema!==2||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==e.fog*e.fog||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const t=Ta(n.state),i=new lu(t.blocks);Object.assign(i,t),Ks(i.blocks,i.worldId),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let hr;function Zd(){if(hr)return hr;const n=new Promise((e,t)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,t(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{hr===n&&(hr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return hr=n,n.catch(()=>{hr===n&&(hr=void 0)}),n}async function bM(n,e){const t=await Zd();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function EM(n){const e=await Zd();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const xf=n=>document.getElementById(n);let Ns=0;function Jd(n,e,t,i,r){return bM(t,yM(n,{x:Nt.x,z:Nt.z,yaw:Pi,zoom:Qt,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Tn.slice()}))}function Qd(n,e,t,i,r){const s=++Ns,o=xf("save");o&&(o.onclick=async()=>{try{await Jd(n,e,"manual",t,i),Ns===s&&(o.textContent="Сохранено",Qd(n,e,t,i,r))}catch{Ns===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=xf(a);EM(a).then(c=>{if(!c||Ns!==s)return;l.hidden=!1;const f=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":ha[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",h=kt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",u=document.createElement("span"),d=document.createElement("span");u.className="saveSummary",u.textContent=f,d.className="saveWorld",d.textContent=h,l.replaceChildren(u,d),l.title=l.ariaLabel=f+" · "+h,l.onclick=()=>{try{r(SM(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&Ns===s&&(o.textContent="Нет доступа")})}}let so=[];const Lu=new Map,Mo=new Map;let oo=0,Ar=0,Oc=[];function TM(n,e){if(oo!==n||Ar!==e){Oc=[];const t=Math.max(70,(n-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=n-80;s+=t)Oc.push(V(s,r))}oo=n,Ar=e,so=[],Lu.clear(),Mo.clear()}function Yo(n,e,t){so.push({...n,w:e,h:t})}function wM(n,e){so.push({...n,w:e*1.35,h:e})}const Du=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],AM=[...Du,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],RM=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function wa(n,e,t,i=Du){if(!(n.x<0||n.x>oo||n.z<0||n.z>Ar-45))for(const[r,s]of i){const o=n.x+r,a=n.z+s;if(!(a<t+54||a>Ar-74||o<e/2||o>oo-e/2)&&!(o<Math.min(153,Ar*.22+18)+e/2&&a<Ar*.22+48)&&!so.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+t)/2+4))return so.push({x:o,z:a,w:e,h:t}),V(o,a)}}function CM(n,e,t){const i=wa(V(e.x,e.z-13),t?107:50,23,Mo.size?AM:Du);return i&&Lu.set(n,i),i}function PM(n,e){return wa(n,Math.max(48,e.length*7+10),14)}function IM(n,e){let t=wa(e,132,30,RM);if(!t&&e.x>=0&&e.x<=oo&&e.z>=0&&e.z<=Ar-45){const i=Oc.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);t=wa(e,132,30,i)}return t&&Mo.set(n,t),t}const Mf=.32;function ep(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function LM(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",f=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,h=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const u of[-1,1]){const d=o.id*2+(u===1?1:0),m=a.x+Math.cos(a.angle)*f*u,v=a.z-Math.sin(a.angle)*f*u,g=n.get(d),p={x:m,z:v,remaining:Mf};if(s.set(d,p),!g)continue;const _=m-g.x,x=v-g.z,M=Math.hypot(_,x);if(M>5)continue;let T=g.remaining;for(;T<=M;T+=Mf){const E=g.x+_*T/M,A=g.z+x*T/M;ep(E,A)&&r({x:E,z:A,width:h,tire:c,angle:Math.atan2(_,x)})}p.remaining=T-M}}n=s}}}function DM(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}function UM(n,e,t,i,r){const s=n.createBufferSource(),o=n.createGain(),a=n.createStereoPanner();let l=!1;function c(f){l||(l=!0,s.onended=null,f&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(t),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let wn,ao;const Xi={},yf=new WeakSet,Pl=new WeakMap,Sf=new WeakMap,ii=new Map,Aa=new Set;let Il=0,bf=-1;function Uu(){if(!wn){let n;try{n=new AudioContext;const e=n.createGain();e.gain.value=0,e.connect(n.destination),wn=n,ao=e,wn.suspend().catch(console.warn)}catch(e){return n?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(t=>t.arrayBuffer()).then(t=>wn.decodeAudioData(t)).then(t=>Xi[e]=t).catch(console.warn)}return!0}function NM(){Uu()&&wn.resume().catch(console.warn)}function FM(){if(wn){ao.gain.cancelScheduledValues(wn.currentTime),ao.gain.value=0;for(const n of Aa)n.dispose();for(const n of ii.values())n.dispose();ii.clear(),wn.suspend().catch(console.warn)}}function Bc(n,e){const t=UM(wn,n,ao,e,()=>Aa.delete(t));return e||Aa.add(t),t}function tp(n,e,t){const i=e.x-Nt.x,r=e.z-Nt.z,s=t/(1+Math.hypot(i,r,Qt*.25)*.075);n.gain.gain.setTargetAtTime(s,wn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Pi)-r*Math.sin(Pi))/Math.max(8,Qt*.43)))}function Fs(n,e,t,i=10){if(!Xi[n]||Aa.size>=i)return;const r=Bc(Xi[n],!1);tp(r,e,t)}function zM(n,e,t,i){if(!wn)return;ao.gain.setTargetAtTime(i?0:1,wn.currentTime,.016),t<bf&&(Il=0),bf=t;const r=new Set;if(!i){Xi.breeze&&(ii.has(-1)||ii.set(-1,Bc(Xi.breeze,!0)),ii.get(-1).gain.gain.setTargetAtTime(.33,wn.currentTime,.4),r.add(-1)),t>=Il&&Xi.distant&&(Fs("distant",{x:-20,z:0},.5,5),Il=t+18+6*Math.sin(t));for(const s of n)if(!yf.has(s)){if(yf.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";Fs(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&Fs("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&Xi.motor){const o=s.men[0];ii.has(s.id)||ii.set(s.id,Bc(Xi.motor,!0));const a=ii.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,tp(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&Pl.has(o)&&Pl.get(o)!==a&&Fs("stride",o,.095,3),Pl.set(o,a),o.reload>0&&o.reload>(Sf.get(o)??0)&&Fs("reload",o,.35,6),Sf.set(o,o.reload)}}}for(const[s,o]of ii)r.has(s)||(o.dispose(),ii.delete(s))}const Hi=new pi(new di,new pn({color:16768914}),64);Hi.frustumCulled=!1;const qa=new Xt(new Es(4.27,4.36,72),new pn({color:16766856,transparent:!0,opacity:.76}));qa.rotation.x=-Math.PI/2;qa.position.y=.21;qt.add(Hi,qa);function OM(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Va(n)}const Nu=OM(),Yn=new pi(new Bn(2.4,2.4),new pn({transparent:!0,map:Nu,opacity:.87,depthWrite:!1}),100);Yn.frustumCulled=!1;qt.add(Yn);const BM=new je;let kc=100;function ns(n,e,t,i,r){Yn.count>=kc||(ft.quaternion.copy(Ht.quaternion),ft.position.set(n,e,t),ft.scale.setScalar(i),ft.updateMatrix(),Yn.setMatrixAt(Yn.count,ft.matrix),Yn.setColorAt(Yn.count++,BM.setHex(r)))}const _r=new pi(new di,new pn({color:5982517}),96);_r.frustumCulled=!1;qt.add(_r);const kM=[0,1].map(()=>{const n=new Xt(new Es(zn-.17,zn,48),new pn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,qt.add(n),n}),ft=new Gt;function Fu(n,e,t,i,r){zM(n,i,r,e),_r.count=0,Yn.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const f=n[c].kind;(f==="impact"||f==="bounce")&&o++}const{clouds:a,fragments:l}=DM(o);kc=100-o*a,GM(i,r),kM.forEach((c,f)=>{const h=t.find(u=>u.team===f&&u.kind==="barrage");c.visible=!!h,h&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(h.from.x,De(h.from.x,h.from.z)+.1,h.from.z))});for(const c of t){if(c.kind==="barrage"){const d=c.duration-c.age;d<.55&&ns(c.to.x,De(c.to.x,c.to.z)+d*30,c.to.z,.24,16766618);continue}const f=c.age/c.duration,h=c.from.x+(c.to.x-c.from.x)*f,u=c.from.z+(c.to.z-c.from.z)*f;ns(h,De(h,u)+2-f+.7*Math.sin(Math.PI*f),u,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const f=c.men[0];for(let h=0;h<9;h++){const u=(r*.45+h/9)%1;ns(f.x+1.6*u,De(f.x,f.z)+1.6+u*4,f.z+.28*Math.sin(h),.25+u*.55,f.hp<=0&&u<.18?16748327:3552305)}}Hi.count=0;for(let c=s;c<n.length;c++){const f=n[c];let h=f.from,u=f.to;if(f.kind==="impact"||f.kind==="bounce"){kc+=a;const v=f.age;for(let g=0;g<l;g++){const p=Math.floor(g*9/l),_=.18+(2+p*.47)*v-6*v*v;_<=0||(ft.position.set(h.x+Math.cos(p*2.4)*v*3,De(h.x,h.z)+_,h.z+Math.sin(p*2.4)*v*3),ft.rotation.set(p+v*8,p-v*4,v*9),ft.scale.set(.12,.1,.27),ft.updateMatrix(),_r.count<96&&_r.setMatrixAt(_r.count++,ft.matrix))}for(let g=0;g<a;g++){const p=a===10?g:g*2*Math.PI/a;ns(h.x+Math.cos(p)*Math.min(.25,v)*7+v,De(h.x,h.z)+.3+v*(p+2)*.28,h.z+Math.sin(p)*Math.min(.25,v)*7,(.55+Math.sqrt(v)*1.7)*(1-v/1.2),f.age<.1?16758849:8680284)}continue}if(f.kind==="cannon"){const v=4/Math.max(1,Math.hypot(h.x-u.x,h.z-u.z));ns(h.x+(u.x-h.x)*v,De(h.x,h.z)+2,h.z+(u.z-h.z)*v,.6-f.age*2,16760649);continue}let d=new z(h.x,De(h.x,h.z)+(f.muzzle??1.4),h.z),m=new z(u.x,De(u.x,u.z)+(f.chest??1),u.z);ft.position.copy(d).lerp(m,.17+f.age*4),ft.lookAt(m),ft.scale.set(.042,.042,d.distanceTo(m)*.23),ft.updateMatrix(),Hi.setMatrixAt(Hi.count++,ft.matrix),ft.position.copy(d).lerp(m,Math.min(1,1.3/Math.max(.01,d.distanceTo(m)))),ft.scale.setScalar(.17),ft.updateMatrix(),Hi.setMatrixAt(Hi.count++,ft.matrix)}_r.instanceMatrix.needsUpdate=!0,Yn.instanceMatrix.needsUpdate=!0,Yn.instanceColor&&(Yn.instanceColor.needsUpdate=!0),Hi.instanceMatrix.needsUpdate=!0}const xr=new pi(new Bn(2.9,2.9),new pn({map:Nu,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);xr.frustumCulled=!1;qt.add(xr);let Ef;function HM(n){if(!(xr.count===n.length&&Ef===n.at(-1))){Ef=n.at(-1),xr.count=0;for(const{x:e,z:t}of n)ft.rotation.set(-Math.PI/2+Math.atan((De(e,t-1)-De(e,t+1))*.5),Math.atan((De(e-1,t)-De(e+1,t))*.5),0),ft.position.set(e,De(e,t)+.055,t),ft.scale.set(1.15,.92,1),ft.updateMatrix(),xr.setMatrixAt(xr.count++,ft.matrix);xr.instanceMatrix.needsUpdate=!0}}const Mr=new pi(new Bn(1,1),new pn({map:Nu,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function np(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,f,h,u)=>{i.fillStyle="rgba(255,255,255,"+u+")",i.fillRect(l,c,f,h)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new pi(new Bn(1,.34),new pn({map:new Va(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,qt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,op(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const ip=np(!1,640),rp=np(!0,240),sp=LM();Mr.frustumCulled=!1;qt.add(Mr);let sa=-1;function VM(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:De(n,e)+.055}function op(n,e,t,i,r){const s=Math.atan((De(n,e-1)-De(n,e+1))*.5),o=Math.atan((De(n+1,e)-De(n-1,e))*.5);return ft.position.set(n,VM(n,e),e),ft.rotation.set(s,0,o),ft.rotateY(t),ft.rotateX(-Math.PI/2),ft.scale.set(i,r,1),ft.updateMatrix(),ft.matrix}function Hc(){sp.reset(),ip.clear(),rp.clear(),sa=-1}function GM(n,e){(e<sa||sa<0)&&Hc(),sa=e,sp.update(n,e,t=>(t.tire?rp:ip).stamp(t)),Mr.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){Mr.count<160&&Mr.setMatrixAt(Mr.count++,op(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);ep(o,a)&&ns(o,De(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}Mr.instanceMatrix.needsUpdate=!0}const gt=n=>document.getElementById(n);function Ra(){const n=qi?.armies[qi.player]??0;return{heavy:"Тяжёлый "+ut(n,"heavy").name,destroyer:"ПТ-САУ "+ut(n,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const Vc=["infantry","mg","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function ap(n){const e=wi[n];return Ra()[n]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const Tf=[7983871,16482405,16241034,10066312],wf=Array.from({length:11},(n,e)=>{const i=new Es(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new Xt(i,new pn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,qt.add(r),r});let qi,Gc=[],Ll;function WM(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?Bt(t,n.player,e)?0:3:1}function XM(n){Nt.set(n.x,0,n.z),an(),gt("hq").hidden=!0}function qM(n){gt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps"></nav>
</section>`),gt("openHQ").onclick=()=>{gt("hq").hidden=!gt("hq").hidden},gt("closeHQ").onclick=()=>gt("hq").hidden=!0;for(const e of Vc){const t=document.createElement("button"),i=wi[e];t.id="buy-"+e,Dn(t,ap(e)),t.onclick=()=>{const r=Gc.length===1?qi.squads[Gc[0]]:void 0;if(e==="barrage"){const o=ou(qi,qi.player,e);if(o){gt("why").textContent=o;return}gt("hq").hidden=!0,n();return}const s=gn(qi,qi.player,e,r);gt("why").textContent=s||(e==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":Ra()[e]+(i.time?" — заказ принят":" — выполнено"))},gt("orders").append(t)}}function YM(n,e,t,i){qi=n,Gc=e;const r=n.supply;if(qa.visible=!r&&!n.annihilation,gt("hud").classList.toggle("supply",!!r),gt("openHQ").hidden=gt("sites").hidden=!r,(i||!r||Ll!==n)&&(gt("hq").hidden=!0),Ll!==n){Ll=n,gt("buy-heavy").hidden=!kl(n.armies[n.player],"heavy"),gt("buy-destroyer").hidden=!kl(n.armies[n.player],"destroyer");for(const h of Vc)Dn(gt("buy-"+h),ap(h));if(gt("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",gt("jumps").replaceChildren(),r)for(const h of[r.nodes.length,...r.nodes.keys()]){const u=document.createElement("button");u.id="go-"+h,u.textContent=h===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][h]:th(r)[h],u.onclick=()=>XM(h===r.nodes.length?Jn(r)[n.player]:r.nodes[h]),gt("jumps").append(u)}wf.forEach((h,u)=>{if(h.visible=!!r&&u<r.nodes.length+2,!r||!h.visible)return;h.geometry.dispose();const d=u>=r.nodes.length?5.95:4.4;h.geometry=new Es(d-.15,d,64),h.geometry.rotateX(-Math.PI/2);const m=u>=r.nodes.length?Jn(r)[u-r.nodes.length]:r.nodes[u];h.position.set(m.x,0,m.z);const v=h.geometry.attributes.position;for(let g=0;g<v.count;g++)v.setY(g,De(m.x+v.getX(g),m.z+v.getZ(g))+(u===3?.21:.12));v.needsUpdate=!0})}if(!r)return;const s=n.player,o=r.teams[s],a=pa(r,s),l=pa(r,1-s),c=o.queue;Dn(gt("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),Dn(gt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let f="";for(const h of[0,1]){const u=n.shells.find(m=>m.kind==="barrage"&&m.team===h);if(!u)continue;const d=Mo.get(h);d&&(f+='<b class="incoming" style="left:'+d.x+"px;top:"+d.z+'px">'+(h===s?"Залп":"Обстрел")+" · "+Math.ceil(u.duration-u.age)+" с</b>")}if(wf.forEach((h,u)=>{if(!h.visible)return;const d=u>=r.nodes.length?Jn(r)[u-r.nodes.length]:r.nodes[u],m=u>=r.nodes.length?u-r.nodes.length===s?0:1:WM(n,u);h.material.color.setHex(Tf[m]);const v=t({x:d.x,z:d.z+(n.player?3.1:-3.1)},.3),g=r.nodes[u],p=g?Math.floor(Math.abs(g.progress)*100):0;let _=u>=r.nodes.length?"База":th(r)[u];g?.contested?_+=" · бой":p>0&&p<100?_+=" "+p+"%":m===3&&(_+=" ×");const x=PM(v,_);x&&(f+='<span style="left:'+x.x+"px;top:"+x.z+"px;color:#"+Tf[m].toString(16)+'">'+_+"</span>")}),Dn(gt("sites"),f),!gt("hq").hidden){gt("limit").textContent="Армия "+ed(n,s)+" / "+Qf,gt("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),gt("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",gt("queue").textContent=c?Ra()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const h of Vc){const u=ou(n,s,h,e.length===1?n.squads[e[0]]:void 0),d=gt("buy-"+h);d.classList.toggle("unavailable",!!u),d.title=u||Ra()[h]}}}const Pr=document.createElement("canvas");Pr.width=Pr.height=216;Pr.id="mini";const be=Pr.getContext("2d");function $M(){document.getElementById("hud").append(Pr),Pr.onpointerdown=n=>{let e=Pr.getBoundingClientRect();Nt.set(((n.clientX-e.left)/e.width-.5)*Cr.extent*2,0,((n.clientY-e.top)/e.height-.5)*Cr.extent*2),an()}}function jM(n,e,t,i,r=!1,s=[],o=[]){const a=rt(n),l=a.extent,c=108/l,f=l/36;if(be.setTransform(c,0,0,c,108,108),be.fillStyle="#4b503e",be.fillRect(-l,-l,l*2,l*2),a.id!=="crossing"){be.strokeStyle="#938468",be.lineWidth=4;for(const[u,d,m,v]of a.roads)be.beginPath(),be.moveTo(u,d),be.lineTo(m,v),be.stroke()}be.fillStyle="#365761",a.river&&be.fillRect(-l,-3,l*2,6),be.fillStyle="#938468";for(let u of a.crossings)be.fillRect(u-3,-3,6,6);for(let u of n)be.fillStyle=u.hp<=0?"#514336":u.kind==="tree"?"#252d1c":"#a49479",be.fillRect(u.x-u.w/2,u.z-u.d/2,u.w,u.d);const h=l/18;for(let u=0;u<36;u++)for(let d=0;d<36;d++){const m=-l+u*h,v=-l+d*h;let g=Tn[Math.floor(m+Ze/2)+Math.floor(v+Ze/2)*Ze];g!=255&&(be.fillStyle=g<60?"#111821bb":"#11182170",be.fillRect(m,v,h,h))}if(be.lineWidth=.64*f,i){for(let u of[0,1]){const d=i.nodes[u];be.strokeStyle=u===t?"#8dbddb98":"#e0937998",be.beginPath(),be.moveTo(Jn(i)[u].x,Jn(i)[u].z),be.lineTo(d.x,d.z);for(const m of rt(n).links?[]:i.nodes.slice(2))be.moveTo(d.x,d.z),be.lineTo(m.x,m.z);be.stroke()}for(const[u,d]of rt(n).links??[]){const m=i.nodes[u],v=i.nodes[d];be.strokeStyle=Bt(i,t,u)&&Bt(i,t,d)?"#77dcff":"#a79c7877",be.beginPath(),be.moveTo(m.x,m.z),be.lineTo(v.x,v.z),be.stroke()}i.nodes.forEach((u,d)=>{be.strokeStyle=u.owner===-1||u.contested?"#ffdf93":u.owner===t?Bt(i,t,d)?"#77dcff":"#888":"#ff7055",be.beginPath(),be.arc(u.x,u.z,4*f,0,7),be.stroke()})}else r||(be.strokeStyle="#ffdf93",be.beginPath(),be.arc(0,0,4*f,0,7),be.stroke());for(const u of o)be.strokeStyle="#ffd3a4",be.lineWidth=.85*f,be.beginPath(),u.vehicle?be.rect(u.x-2.4*f,u.z-2.4*f,4.8*f,4.8*f):be.arc(u.x,u.z,2.5*f,0,Math.PI*2),be.stroke();for(let u of e){const d=he(u);be.fillStyle=u.team==t?"#77dcff":"#ff7055",be.beginPath(),be.arc(d.x,d.z,2*f,0,7),be.fill()}for(const u of[0,1]){const d=s.find(m=>m.kind==="barrage"&&m.team===u);d&&(be.beginPath(),be.arc(d.from.x,d.from.z,zn,0,Math.PI*2),be.fillStyle=u===t?"#ffbb473f":"#ff462050",be.strokeStyle=u===t?"#ffda82":"#ff5636",be.lineWidth=1.1*f,be.fill(),be.stroke())}be.lineWidth=.64*f,be.strokeStyle="#ffffffa6",be.beginPath();for(let[u,d]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let m=En(u,d);be.lineTo(m.x,m.z)}be.closePath(),be.stroke()}function KM(n,e,t,i=16){const r=n.index,s=n.getAttribute("position");if(![e,t,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*t*6||s.count!==(e+1)*(t+1))throw new Error("Некорректная сетка земли");const o=[],a=new z;for(let l=0;l<t;l+=i)for(let c=0;c<e;c+=i){const f=new un,h=[],u=new cn;for(const[d,m]of Object.entries(n.attributes))f.setAttribute(d,m);for(let d=l;d<Math.min(t,l+i);d++)for(let m=c;m<Math.min(e,c+i);m++)for(let v=0;v<6;v++){const g=r.getX((d*e+m)*6+v);h.push(g),u.expandByPoint(a.fromBufferAttribute(s,g))}f.setIndex(h),f.boundingBox=u,f.boundingSphere=u.getBoundingSphere(new Li),o.push(f)}return o}function ZM(n){const e=new Map,t=new cn;for(const[i,r]of n){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new cn;for(const o of r)s.union(t.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function JM(n,e,t=new Li){return t.center.copy(e),t.radius=Math.hypot(Math.max(Math.abs(n.min.x-e.x),Math.abs(n.max.x-e.x)),Math.max(Math.abs(n.min.y-e.y),Math.abs(n.max.y-e.y)),Math.max(Math.abs(n.min.z-e.z),Math.abs(n.max.z-e.z)))+1e-4,t}function QM(n,e=0){const t=new WeakMap,i=new Map;return r=>{const s=Gl(r);let o=t.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s]);o=i.get(a),o?i.delete(a):o={level:s,data:n(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:n(r)};t.set(r,o)}return o.data}}const ey=new di,ty=new Au(.55),ny=new z(-32,47,-18).normalize(),iy=new pn({vertexColors:!0}),Wc=new Xt(new un,iy);function ry(n){const e=[],t=[],i=[],r=new z,s=new z,o=new je,a=new _t,l=new On;function c(h,u,d,m,v,g,p,_=0,x=ey){const M=e.length/3;a.makeRotationFromEuler(l.set(_,0,0)),o.setHex(p);const{position:T,normal:E}=x.attributes;for(let A=0;A<T.count;A++){r.fromBufferAttribute(T,A),r.set(r.x*m,r.y*v,r.z*g).applyMatrix4(a),e.push(r.x+h,r.y+u,r.z+d),s.fromBufferAttribute(E,A).applyMatrix4(a);const w=.64+.65*Math.max(0,s.dot(ny));t.push(o.r*w,o.g*w,o.b*w)}for(let A=0;A<(x.index?.count??T.count);A++)i.push(M+(x.index?.getX(A)??A))}for(const{x:h,z:u,w:d,d:m,kind:v,hp:g}of n){const p=De(h,u);if(g<=0){v!=="tree"&&c(h,p+.12,u,d,.36,m,7365201);continue}if(v==="house"){c(h,p+1.74,u,d,4.6,m,12298634);const _=(17123+(h+60)*541+(u+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const x of[-1,1]){g>130&&c(h,p+4.96,u+x*1.57,d+.65,.22,4.05,_,x*.53);for(let M=-1;M<=1;M++)c(h+M*d*.32,p+2,u+x*m/2,1,2.7,.13,4801593)}}else if(v==="tree")c(h,p+2.6,u,.45,5.4,.45,5718832),c(h,p+6,u,5,7,5,5660724,0,ty);else if(v==="wall"){const _=g>60?.94:.4;c(h,p+_/2-.12,u,d,_,m,9865843)}else c(h,p+.62,u,m>d?.14:d,.64,m>d?m:.14,8941132)}for(const h of rt(n).bridges){c(h,.035,0,6.9,.13,7,7953732);for(const u of[-1,1])c(h+u*3.46,.78,0,.14,.16,7,5326136)}const f=new un;f.setAttribute("position",new wt(e,3)),f.setAttribute("color",new wt(t,3)),f.setIndex(i),Wc.geometry.dispose(),Wc.geometry=f}function sy(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),f=110+85*i()+.38*(128-c);for(let h=0;h<65;h++){let u=i()*6.28,d=i()*23,m=Math.floor(f+i()*64-32);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.ellipse(l+Math.cos(u)*d,c+Math.sin(u)*d,2+i()*4,1+i()*2,u,0,7),e.fill()}}const r=new Va(n);return r.colorSpace=vn,new Cu({map:r,alphaTest:.43,side:ai})}let lo=23;const it=()=>(lo=lo*16807%2147483647)/2147483647,Ca=new Bn,oy=sy(),yr=new di,oa=new wu(.55),is=new vo(.38,.55,1,7),lp=new Ud({roughness:.94,flatShading:!0});function Ya(){return{parts:new Map,groups:new Map([yr,is,Ca,oa].map(n=>[n,[]]))}}let ui=Ya();const zs=new Gt,ay=QM(n=>{ui=Ya(),ly(n);const e=ZM(ui.parts),t=new cn;for(const i of e.values())t.union(i);return{...ui,bounds:t,byGeometry:e}},1024),Dl=new Map,Xc=new Ru(.55);function Ei(n,e,t,i,r,s,o,a,l=0,c=0,f=0){zs.position.set(t,i,r),zs.rotation.set(l,c,f),zs.scale.set(s,o,a),zs.updateMatrix(),ui.parts.has(n)||ui.parts.set(n,[]),ui.parts.get(n).push({matrix:zs.matrix.clone(),color:new je(e)})}const st=Ei.bind(null,yr),co=new rs;ei.add(co);function ly({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=ui.parts,a=ui.groups,l=a.get(yr);lo=Math.abs(17123+(n+60)*541+(e+60)*173)||1;let c=De(n,e);if(s<=0){if(r==="tree"&&Ei(is,4863266,n,c+.27,e,.55,.85,.54),r==="house")for(let h=0;h<16;h++)st(7759443,n+(it()-.5)*t,c+.15,e+(it()-.5)*i,1.4,.58,.42,it(),it()*3);const f=r==="tree"||r==="fence";for(let h=0;h<(r==="house"?85:16);h++)Ei(f?yr:oa,f?7888963:7497814,n+(it()-.5)*t,c+.15,e+(it()-.5)*i,f?.3+it()*1.1:.7,f?.1:.65*it(),f?.14:.65,it(),it());return}if(r==="fence"){const f=i>t,h=Math.max(t,i);for(let u=0;u<=h;u+=1.5){const d=f?n:n-t/2+u,m=f?e-i/2+u:e;st(6377532,d,De(d,m)+.58,m,.13,1.25,.14)}for(let u of[.36,.91])st(8941132,n,c+u,e,f?.08:t,.15,f?i:.08)}else if(r=="house"){c=Of({x:n,z:e,w:t,d:i})-.115,st(6116679,n,c-.49,e,t,1.17,i);for(let u=0;u<12;u++)st(u%3===0?8678736:9533785,n,c+.108,e-i/2+(u+.5)*i/12,t,.014,i/12-.025);for(const u of[-1,1]){for(const d of[-.32,0,.32])st(12101513,n+d*t,c+.4,e+u*i/2,1.08,.13,.33);st(5588021,n+u*(t/2-.2),c+.135,e,.47,.04,1.18)}for(const u of[-1,1])st(9733224,n+u*t/2,c+.17,e,.18,.38,i),st(9733224,n,c+.17,e+u*i/2,t,.38,.18);const f={start:o.get(yr).length,end:0,cut:!1,bounds:new cn(new z(n-t/2-1.6,c-.5,e-i/2-1.6),new z(n+t/2+1.6,c+(s<=130?4.1:6),e+i/2+1.6))};l.push(f);const h=it()>.45?8669491:5001296;st(it()>.4?12891285:10061938,n,c+1.74,e,t,4.6,i);for(let u of[-1,1]){if(s>130){st(h,n,c+4.96,e+u*1.57,t+.65,.22,4.05,u*.53);for(let m=0;m<10;m++)st(3747113,n,c+5.99-m*.203,e+u*(.07+m*.345),t+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let v=0;v<2;v++){const g=n+m*t*.32,p=c+1.03+1.93*v,_=e+u*(i/2+.05);st(2631977,g,p,_,.88,1.28,.12),st(11708043,g,p-.67,_,1.19,.11,.36),st(8550241,g,p,_,.07,1.32,.17);for(let x of[-1,1])st(4543046,g+x*.68,p,_,.35,1.31,.1)}let d=n+u*(t/2+.035);st(5060652,d,c+1.01,e,.12,2.19,1.22),st(7561806,d+u*.23,c+.04,e,.64,.3,1.69),st(6178102,d+u*.16,c+2.22,e,.49,.14,1.65);for(let m of[-1,1])st(3223335,d,c+2.98,e+m*1.5,.11,1.15,.87),st(12297866,d+u*.04,c+2.98,e+m*1.5,.13,1.15,.07),st(12297866,d+u*.04,c+2.98,e+m*1.5,.13,.07,.87),st(9668471,d+u*.04,c+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)st(11903876,n+u*(t/2-.1),c+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){st(4142123,n,c+4.06,e,t,.1,i),f.end=o.get(yr).length;return}st(8611410,n+1.9,c+5.8,e-.55,.74,2,.78),st(4799281,n+1.9,c+6.82,e-.55,.88,.21,.88),f.end=o.get(yr).length}else if(r=="wall"){let f=Math.ceil(Math.max(t,i));for(let h=0;h<f;h++)for(let u=0;u<(s<=60?2:4);u++){let d=h+.5-f/2+u%2*.18,m=n+(t>i?d:0),v=e+(i>t?d:0);st([9865843,7958369,10853255][Math.floor(it()*3)],m,De(m,v)+u*.28-.025,v,t>i?.99:.64,.29,i>t?.99:.64,0,it()*.08)}}else{let f=5+it()*3;const h=[Ca,oa,is].map(u=>{const d={start:o.get(u)?.length??0,end:0,cut:!1,bounds:new cn(new z(n-4.1,c+.4,e-4.1),new z(n+4.1,c+f+3.5,e+4.1))};return a.get(u).push(d),()=>{d.end=o.get(u).length}});Ei(is,5718832,n,c+f*.4,e,.56,f*.95,.56,.08);for(let u=0;u<42;u++){let d=u*2.4,m=Math.sqrt(it())*2.35,v=it()*2.6-m*.76,g=n+m*Math.sin(d),p=e+m*Math.cos(d);u<12&&Ei(oa,3620900,g,c+f+v,p,1.8,1.7,1.8,d,v),u<8&&Ei(is,5522482,n+m*.4*Math.sin(d),c+f-1.9,e+m*.4*Math.cos(d),.18,2.7,.18,.65,d),Ei(Ca,[8622913,7701564,9738322,7702321,8753475][u%5],g,c+f+v,p,3.2+it(),3.7+it(),1,-.6+it()*.9,d)}for(const u of h)u();Ei(is,5718832,n,c+.2,e,.55,.6,.55)}}function cy(n){if(n.id==="railway")for(const e of[-16,-8,8,16]){for(let t=-88;t<=88;t+=1.6)st(5325619,e,De(e,t)+.04,t,3.2,.09,.3);for(const t of[-.9,.9])for(let i=-88;i<88;i+=4)st(9800053,e+t,De(e+t,i)+.12,i+2,.12,.12,4)}for(const e of n.bridges){for(let t=-7;t<=7;t++)st(7953732,e,.035,t*.48,6.9,.13,.465);for(let t of[-1,1]){st(5326136,e+3.46*t,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)st(6639932,e+t*3.46,.1,i,.24,1.85,.24)}}lo=714;for(let e=0;e<(n.id==="crossing"?2400:4500);e++){let t=n.id==="crossing"?it()*86-43:(it()*2-1)*(n.extent+4),i=n.id==="crossing"?it()*80-40:(it()*2-1)*(n.extent+4);if(n.id==="crossing"?Math.abs(t)<3||Math.abs(i)<3:n.roads.some(s=>kf(t,i,s)<3)||n.river&&Math.abs(i)<3)continue;let r=it()*.32;Ei(Xc,e%2?8551485:6645550,t,De(t,i),i,.12+it()*.33,r,.24)}}let Bi=[],qc=0;function Yc(n){const e=n.map(ay);if(e.length===Bi.length&&e.every((a,l)=>a===Bi[l]))return;const t=new cn;for(let a=0;a<Math.max(e.length,Bi.length);a++)e[a]!==Bi[a]&&(Bi[a]&&t.union(Bi[a].bounds),e[a]&&t.union(e[a].bounds));Bi=e,ry(n);const i=new Map,r=new Map,s=new Map;for(let a=0;a<e.length;a++){const l=n[a],c=`${Math.floor(l.x/32)}/${Math.floor(l.z/32)}`;let f=i.get(c);f||(f=Ya(),i.set(c,f),r.set(c,new cn),s.set(c,new Map)),r.get(c).union(e[a].bounds);for(const[h,u]of e[a].parts){const d=s.get(c);d.has(h)||d.set(h,new cn),d.get(h).union(e[a].byGeometry.get(h)),f.parts.has(h)||f.parts.set(h,[]);const m=f.parts.get(h);for(const v of e[a].groups.get(h))f.groups.get(h).push({...v,start:v.start+m.length,end:v.end+m.length});m.push(...u)}}for(const a of Dl.values())a.visible=!1;const o=[];ei.userData.cutaway=()=>{let a=!1;for(const l of o)l()&&(a=!0);return a};for(const[a,{parts:l,groups:c}]of i)for(const[f,h]of l){const u=f.uuid+"/"+a,d=Dl.get(u),m=d&&d.instanceMatrix.count>=h.length?d:new pi(f,f===Ca?oy:lp,Math.ceil(h.length*1.2));m!==d&&(d&&(co.remove(d),d.dispose()),m.castShadow=!0,m.receiveShadow=!0,Dl.set(u,m),co.add(m)),m.visible=!0,m.count=h.length,h.forEach((g,p)=>{m.setMatrixAt(p,g.matrix),m.setColorAt(p,g.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.boundingSphere=r.get(a).getBoundingSphere(new Li),JM(s.get(a).get(f),m.boundingSphere.center,m.boundingSphere);const v=c.get(f);if(v?.length){const g=new yu,p=new z,_=new _t().makeTranslation(0,-100,0);o.push(()=>{g.origin.copy(Nt),g.origin.y=De(Nt.x,Nt.z)+.9,g.direction.subVectors(Ht.position,g.origin).normalize();let x=!1;for(const M of v){const T=Qt<26&&(M.bounds.containsPoint(g.origin)||!!g.intersectBox(M.bounds,p)&&g.origin.distanceTo(p)<Qt);if(T!==M.cut){M.cut=T,x=!0;for(let E=M.start;E<M.end;E++)m.setMatrixAt(E,T?_:h[E].matrix)}}return x&&(m.instanceMatrix.needsUpdate=!0),x})}}return qc++,t.isEmpty()?void 0:t}let Af,Rf="",$o;const os=new rs;os.name="terrain-ground";ei.add(os);let Qr;const Ul=[];function cp(n){const e=rt(n),t=Dp(n);if(Af===e.id&&Rf===t)return Yc(n);if(Af=e.id,Rf=t,$o){for(const v of os.children)v.geometry.dispose();os.clear(),$o.material.map?.dispose(),$o.material.dispose()}Qr&&(Ea.remove(Qr),Qr.geometry.dispose(),Qr.material.dispose());for(const v of Ul)co.remove(v),v.dispose();Ul.length=0,Bi=[],lo=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let v=0;v<7e3;v++)r.fillStyle=v%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(it()*e.span-o,it()*e.span-o,it()*2.3,0,7),r.fill();if(e.id==="farmland")for(let v=-100;v<=100;v+=40)for(let g of[-82,-34,22,70]){r.fillStyle=(v+g)%3?"#a68b4c":"#737d45",r.fillRect(v-14,g-10,28,20),r.fillStyle="#55452c55";for(let p=0;p<32;p++)r.fillRect(v-14+p*.88,g-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const v of[-16,-8,8,16]){r.fillStyle="#473c32";for(let g=-88;g<=88;g+=1.6)r.fillRect(v-1.6,g,3.2,.3);r.fillStyle="#b6ab8a";for(const g of[-.9,.9])r.fillRect(v+g,-90,.16,180)}}if(e.id==="crossing"){for(let v of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*v,20*v,30*v,19*v);for(let g=0;g<52;g++)r.fillStyle="#71583066",r.fillRect(v*(12+g*.57),20*v,.18,19*v)}for(let v=-10;v<=10;v++){r.lineWidth=v==0?4.9:.22,r.strokeStyle=v==0?"#bc9f72":Math.abs(v)==5?"#77543799":"#b09770aa",r.beginPath();for(let g=-65;g<=65;g++)r.lineTo(v*.24+1.32*Math.sin(g*.18)+it()*.19,g);r.stroke();for(let g of[-1,1]){r.beginPath();for(let p=-50;p<50;p++)r.lineTo(p,g*(4.6+Math.sin(p*.21))+v*.168+it()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[v,g]of e.villages){r.fillStyle="#99844f",r.fillRect(v-11,g-8,22,16),r.fillStyle="#645a3566";for(let p=0;p<18;p++)r.fillRect(v-11+p*1.25,g-8,.18,16)}for(const[v,g,p,_]of e.roads){for(const[E,A]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=E,r.strokeStyle=A,r.beginPath(),r.moveTo(v,g),r.lineTo(p,_),r.stroke();const x=Math.hypot(p-v,_-g),M=(_-g)/x,T=(v-p)/x;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const E of[-1,1])r.beginPath(),r.moveTo(v+M*E,g+T*E),r.lineTo(p+M*E,_+T*E),r.stroke()}}for(let v of n){let g=r.createRadialGradient(v.x,v.z,0,v.x,v.z,Math.max(v.w,v.d)*.6+1.8);g.addColorStop(0,"#1f2317bb"),g.addColorStop(1,"#34362200"),r.fillStyle=g,r.fillRect(v.x-8,v.z-8,16,16)}for(let v=0;v<(e.river?95:0);v++)r.fillStyle=v%2?"#d3dec414":"#39565e25",r.fillRect(-o,it()*5.7-2.85,e.span,.14);let a=r.getImageData(0,0,2048,2048),l=a.data;for(let v=0;v<l.length;v+=4){let g=Math.abs(Math.floor(v/8192)/s-o),p=v%8192/4/s-o,_=(it()-.5)*42;if(e.river&&g<2.72+it()*.27&&!e.crossings.some(x=>!e.bridges.includes(x)&&Math.abs(p-x)<=3))l[v]=68+_*.36,l[v+1]=97+_*.36,l[v+2]=95+_*.36;else for(let x=0;x<3;x++)l[v+x]+=_}r.putImageData(a,0,0);const c=new Va(i);c.colorSpace=vn,c.anisotropy=4;const f=new Bn(e.span,e.span,160,160);f.rotateX(-Math.PI/2);let h=f.attributes.position;for(let v=0;v<h.count;v++)h.setY(v,De(h.getX(v),h.getZ(v)));f.computeVertexNormals();const u=new Cu({map:c});for(const v of KM(f,160,160)){const g=new Xt(v,u);g.name="ground",g.receiveShadow=!0,os.add(g)}$o=os.children[0];const d=new Bn(e.span,e.span,48,48);d.rotateX(-Math.PI/2);const m=d.attributes.position;for(let v=0;v<m.count;v++)m.setY(v,De(m.getX(v),m.getZ(v)));Qr=new Xt(d,new pn({map:c,color:15392713})),Ea.add(Wc,Qr),ui=Ya(),cy(e);for(const[v,g]of ui.parts){const p=new Map;for(const _ of g){const x=_.matrix.elements,M=`${Math.floor(x[12]/32)}/${Math.floor(x[14]/32)}`;p.has(M)||p.set(M,[]),p.get(M).push(_)}for(const _ of p.values()){const x=new pi(v,lp,_.length);x.name=v===Xc?"grass":"bridge",x.castShadow=v!==Xc,x.receiveShadow=!0,_.forEach((M,T)=>{x.setMatrixAt(T,M.matrix),x.setColorAt(T,M.color)}),x.computeBoundingSphere(),co.add(x),Ul.push(x)}}Yc(n)}function up(n,e){const t=De(n,e),i=Math.min(3.45-Math.abs(n),3.59-Math.abs(e));return t+Math.max(0,.1-t)*Math.min(1,Math.max(0,.5+i/.48))}function uy(n,e,t,i="armor",r=up){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,f=s?1.08:1,h=s?1.14:1,u=(o?1:l?1.04:a?1.06:1.19)*c,d=(o?1.4:a?1.6:l?1.9:2.16)*h,m=Math.sin(t),v=Math.cos(t),g=(U,k)=>r(n+U*v+k*m,e-U*m+k*v),p=[],_=[];let x=0,M=0,T=0;const E=d/3;for(let U=-3;U<=3;U++){const k=g(-u,U*E),H=g(u,U*E);p.push(k),_.push(H),x+=k+H,M+=H-k,T+=(k+H)*U}const A=x/14;M/=14*u,T/=56*E;const w=-Math.atan(T),y=Math.atan(M*Math.cos(w));for(const U of[-1,1]){const k=U<0?p:_;for(let H=0;H<7;H++){const Y=k[H]-A-M*U*u-T*(H-3)*E;k[H]=Math.max(-.14,Math.min(.14,Y/f))}}function S(U,k){const H=Math.max(0,Math.min(6,3+k*h/E)),Y=Math.min(5,Math.floor(H)),$=U<0?p:_;return $[Y]+($[Y+1]-$[Y])*(H-Y)}function C(U,k){const H=(1+Math.cos(k.angle))/2;if(H<1e-6)return;const Y=(S(U,k.z+.1)-S(U,k.z-.1))/.2;k.y+=H*S(U,k.z),k.angle-=Math.atan(Y)*H}return{y:A,pitch:w,roll:y,offset:S,flex:C}}const Wn=6,Ir=10,Pa=(Wn+1)*(Ir+1);function Cf(n){const e=new un,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=Ir;s++)for(let o=0;o<=Wn;o++){const a=Math.min(o,Wn-o),l=Math.min(s,Ir-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<Wn&&s<Ir){const f=r*Pa+s*(Wn+1)+o;i.push(f,f+Wn+1,f+1,f+1,f+Wn+1,f+Wn+2)}}return e.setAttribute("color",new wt(t,4)),e.setAttribute("position",new Fn(new Float32Array(Pa*n*3),3).setUsage(R0)),e.setIndex(i),e}function hy(n){let e=8,t=0;const i=new Xt(Cf(e),new pn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r){if(t===e){const d=i.geometry;i.geometry=Cf(e*=2),i.geometry.attributes.position.array.set(d.attributes.position.array),d.dispose()}const s=r.men[0],o=r.vehicle.kind,a=Math.sin(s.angle),l=Math.cos(s.angle),c=o==="heavy"?2.42:o==="scout"||o==="carrier"||o==="light"?1.76:2.08,f=o==="heavy"?3.8:o==="scout"||o==="light"?2.8:3.37,h=i.geometry.attributes.position;let u=t++*Pa;for(let d=0;d<=Ir;d++)for(let m=0;m<=Wn;m++){const v=c*(2*m/Wn-1),g=f*(2*d/Ir-1),p=s.x+v*l+g*a,_=s.z-v*a+g*l;h.setXYZ(u++,p,up(p,_)+.034,_)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*Wn*Ir*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*Pa*3),r.needsUpdate=!0}}}function fy(n,e,t,i,r){return(n-t*1.19*i*e)/r}const Hs=2.16,Si=.47,Vs=2*Hs,$c=Math.PI*Si,aa=2*(Vs+$c),hp=50,Pf=aa/hp;function dy(n){let e=(n%aa+aa)%aa;if(e<Vs)return{z:Hs-e,y:.54-Si,angle:0};if(e-=Vs,e<$c){const i=e/Si;return{z:-Hs-Si*Math.sin(i),y:.54-Si*Math.cos(i),angle:i}}if(e-=$c,e<Vs)return{z:e-Hs,y:.54+Si,angle:Math.PI};const t=(e-Vs)/Si;return{z:Hs+Si*Math.sin(t),y:.54+Si*Math.cos(t),angle:Math.PI+t}}const fr=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function py(n,e,t,i,r=n.reload*Hl/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-fr(e/(Sr*.38)))*(1-fr(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,f=s?1-fr((e-.4)/(as-.4))+fr((e-as)/(ru-as)):1,h=.2+(t-.148*a+.014*l-.2)*f,u=(i-.055*a-.027*n.kick)*f,d=Math.sin(c),m=Math.cos(c),v=1-Math.max(0,Math.min(1,r/Hl)),g=(A,w)=>fr((v-A)/(w-A)),p=(g(0,.15)-g(.81,1))*(1-a),_=(g(.18,.43)-g(.49,.74))*(1-a),x=(g(.04,.18)-g(.74,.9))*(1-a),M={x:-.05-.29*_,distance:.54-.235*_,up:-.09-.093*_,fresh:v>=.46||r<=0,lid:x};function T(A,w=0){return{y:h-A*d+w*m,z:u+A*m+w*d}}function E(A){const w=A>0,y=w?T(.26,-.105):T(.575+p*(M.distance-.575),-.063+p*(M.up+.063)),S={x:w?.11:.04+p*(M.x-.135-.04),...y},C=S.x-A*.2,U=S.y-t,k=S.z-i,H=Math.hypot(C,U,k),Y=C/H,$=U/H,Q=k/H,X=A*(.55+.5*fr(n.pose-1)),oe=-1+.55*fr(n.pose-1),ce=Y*X+$*oe,ye=X-ce*Y,Oe=oe-ce*$,at=-ce*Q,ht=Math.sqrt(Math.max(0,.343**2-H**2/4))/Math.hypot(ye,Oe,at),tt={x:A*.2+C/2+ye*ht,y:t+U/2+Oe*ht,z:i+k/2+at*ht};return{hand:S,elbow:tt}}return{y:h,z:u,lower:c,point:T,arm:E,box:M}}function my(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/Sr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),f=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,h=Math.sin(n.angle),u=Math.cos(n.angle),d=De(n.x+c*u+f*h,n.z-c*h+f*u)-De(n.x,n.z)-.05,m=l+a*(d+.02-l);return{x:c,y:m,z:f,opened:a}}const Nl=hy(qt),zu=[new di,new Ga(.5,9,7),new vo(.46,.52,1,9),new Wa(.54,.023,5,26)],gy=[zu[0],new Ga(.5,6,4),new vo(.46,.52,1,5),new Wa(.54,.023,3,16)],fp=new Ha,Fl=new Li,vy=new Cu,dp=new Ud;let bn=!1;function zl(n,e,t){return Fl.center.set(n,De(n,e)+1,e),Fl.radius=t,fp.intersectsSphere(Fl)}const Ia=zu.map((n,e)=>{let t=new pi(n,e===3?new pn:dp,2048);return t.castShadow=!1,t.frustumCulled=!1,qt.add(t),t}),Dt=new Gt,Os=new Gt,pp=new _t,If=new je;function F(n,e,t,i,r,s,o,a,l=0,c=0){Os.position.set(t,i,r),Os.scale.set(s,o,a),Os.rotation.set(l,0,c),Os.updateMatrix();let f=Ia[n];if(f.count===f.instanceMatrix.count){const h=new pi(f.geometry,f.material,f.count*2);h.frustumCulled=!1,h.instanceMatrix.array.set(f.instanceMatrix.array),h.setColorAt(0,If),h.instanceColor.array.set(f.instanceColor.array),h.count=f.count,qt.remove(f),f.dispose(),qt.add(h),f=Ia[n]=h}f.setMatrixAt(f.count,pp.multiplyMatrices(Dt.matrix,Os.matrix)),f.setColorAt(f.count++,If.setHex(e))}function es(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,f=a-r;F(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,f)+.05,e,Math.atan2(f,c),-Math.atan2(l,Math.hypot(c,f)))}function _y(n,e){fp.setFromProjectionMatrix(pp.multiplyMatrices(Ht.projectionMatrix,Ht.matrixWorldInverse)),bn=Qt>54||Qt>30&&qd<=1;const t=bn&&vt.domElement.height/(Qt*.748)<16;Ia.forEach((i,r)=>{i.count=0,i.geometry=(bn?gy:zu)[r],r!==3&&(i.material=bn?vy:dp)}),Nl.begin();for(const i of n)i.vehicle&&zl(i.men[0].x,i.men[0].z,5)&&(Nl.add(i),xy(i,e.includes(i.id)));Nl.finish();for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=as||!zl(r.x,r.z,1.65))){Dt.position.set(r.x,De(r.x,r.z)+.25,r.z),Dt.rotation.set(0,r.angle,0),Dt.updateMatrix(),F(0,3684658,.083,0,.43,.081,.104,.87),F(0,2698797,.083,0,.45,.15,.17,.48),F(0,6579007,-.05,-.09,.54,.18,.21,.26),F(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])es(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of j(i)){if(i.vehicle||!zl(r.x,r.z,1.65))continue;Dt.rotation.set(0,0,0,"XYZ"),Dt.position.set(r.x,(r.port?.floor??De(r.x,r.z))+.05,r.z),Dt.rotation.x=r.hit>0?-.13:0,Dt.rotation.y=r.angle,Dt.updateMatrix();const s=Ke(i)===1,o=Ke(i)===2;let a=o?7566922:s?5527894:8418375,l=o?4673330:s?3949380:4868657,c=3024159;const f=Math.min(1,r.pose),h=Math.max(0,r.pose-1),u=Math.sin(r.phase)*Math.min(1,r.walk/2.6),d=i.retrieval&&r===i.men[i.gunner]&&i.setup<as,m=!d&&i.mg&&i.strength>=2&&r===i.men[i.gunner],v=m&&!r.port&&h>.85&&i.setup>0,g=Math.sin(Math.PI*r.reload/2.6),p=.91-.37*f-.34*h+.045*Math.abs(u),_=-.14*f-.08*h,x=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-as)/.4):0,M=.14+h*1.14+.17*Math.abs(u)+x*(1-h)*1.14,T=p+.5*Math.cos(M),E=_+.5*Math.sin(M),A=m||d&&i.retrieval?.lifting&&i.setup>.4?py(r,i.setup,T,E,i.beltTime,!!i.retrieval&&i.setup<ru):void 0,w=A?.lower??(.5-.29*h)*g,y=A?0:.092*r.kick,S=A?.y??T,C=A?.z??E-y;e.includes(i.id)&&F(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const H of[-1,1]){const Y=H*u,$=H===1,Q=(.485-($?.035:.36)*f)*(1-h)+.124*h,X=(.065+.19*Y+($?.24:-.08)*f)*(1-h)-.62*h,oe=(.28*Y+($?.29:-.47)*f)*(1-h)-1.04*h,ce=.095+.12*Math.max(0,Math.cos(r.phase)*H)*Math.min(1,r.walk/2.6),ye=H*(.115+.09*h);es(l,.2,H*.1,p,_,ye,Q,X),es(l,.166,ye,Q,X,ye,ce,oe),F(0,c,ye,ce,oe+.04,.17,.165,.3,h*.38);const Oe=A?.arm(H),at=$?.28:.61,ht=Oe?.hand.x??.077,tt=Oe?.hand.z??E+at*Math.cos(w)-y,J=Oe?.hand.y??T-at*Math.sin(w)-.055,ne=Oe?.elbow.x??H*.3,xe=Oe?.elbow.y??T-.245-w*.16+.065*h,Fe=Oe?.elbow.z??E+($?.04:.31);es(a,.174,H*.2,T,E,ne,xe,Fe),es(a,.142,ne,xe,Fe,ht,J,tt),!t&&(F(1,11765347,ht,J,tt,.13,.14,.15),F(0,5919029,.17*H,p+.105,_+.165,.146,.18,.09,M))}F(2,a,0,(p+T)/2,(_+E)/2,.505,.62,.37,M),t||F(2,c,0,p+.058,_,.51,.09,.39,M),F(0,l,0,T-.15*Math.cos(M)+.214*Math.sin(M),E-.15*Math.sin(M)-.214*Math.cos(M),.385,.41,.225,M);const U=T+.197-.068*h,k=E+.062+.139*h;if(F(1,11897960,-.025,U,k,.275,.37,.29),F(1,l,-.025,U+.13,k-.025,.406,.279,.413),t||F(2,l,-.025,U+.083,k,.42,.05,.445),!(d&&i.retrieval?.lifting)){if(F(0,m?3684658:5256479,.083,S-.43*Math.sin(w),C+.43*Math.cos(w),.081,.104,.87,w),A){if(!t){const $=A.point(.26,-.09);F(0,3156e3,.083,$.y,$.z,.072,.16,.065,w-.16);const{y:Q,z:X}=A.point(.8,-.025);F(0,2435362,.083,Q,X,.128,.095,.087,w);for(const oe of[-1,1]){const ce=my(r,oe,v?i.setup:0,Q,X,w);es(2501414,.035,.083+oe*.032,Q,X,ce.x,ce.y,ce.z),ce.opened>.5&&F(0,1514777,ce.x,ce.y,ce.z,.076,.034,.1)}F(0,1777180,.083,A.point(.99,.09).y,A.point(.99,.09).z,.034,.097,.041,w)}F(0,2698797,.083,A.point(.45).y,A.point(.45).z,.15,.17,.48,w);const H=A.box,Y=A.point(H.distance,H.up);if(F(0,H.fresh?6579007:4736817,H.x,Y.y,Y.z,.18,.21,.26,w),!t){const $=A.point(.66,.09),Q=w+H.lid*1.12;F(0,4475202,.083,$.y+.135*Math.sin(Q),$.z-.135*Math.cos(Q),.155,.034,.27,Q);const X=A.point(H.distance,H.up+.103);if(F(0,3685416,H.x,X.y,X.z,.19,.026,.27,w),H.fresh)for(let oe=0;oe<Math.min(4,i.belt);oe++){const ce=A.point(H.distance,H.up+.13+.013*oe);F(0,11766595,H.x-.055+.038*oe,ce.y,ce.z,.029,.03,.13,w)}}F(2,3684918,.083,A.point(.87,.022).y,A.point(.87,.022).z,.09,.54,.09,Math.PI/2+w)}F(2,2631202,.083,S+.022-.94*Math.sin(w),C+.94*Math.cos(w),.047,.48,.047,Math.PI/2+w)}}for(let i of Ia)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}function xy(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=Ke(n)===1,o=Ke(n)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,f=uy(t.x,t.z,t.angle,i.kind);Dt.scale.setScalar(1),Dt.position.set(t.x,f.y+(i.kind==="light"?.03:.008),t.z),Dt.rotation.set(f.pitch,t.angle,f.roll,"YXZ"),Dt.updateMatrix();function h(){Dt.rotateY(i.turret-t.angle),r&&(Dt.rotateX(.18),Dt.rotateZ(.16)),Dt.updateMatrix()}function u(p,_,x){const M=t.phase-p*t.angle;for(let T=0;T<x;T++){const E=_+T*.22+(-M%.22+.22)%.22;F(0,l,p,.1+f.offset(p,E),E,.48,.15,.13)}}if(e&&!r&&F(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const p=s?.33:0;F(0,l,0,.62,0,1.73,.54,4.76),F(0,a,0,.92,-.6,2.1,.38,3.8),F(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),F(0,l,0,1.02,2.53,1.55,.61,.09);for(let _=-4;_<=4;_++)F(0,a,_*.16,1.04,2.59,.07,.53,.06);F(0,a,0,1.51,.94,2,.75,.19,-.36),F(0,a,0,1.39,-2.46,2.02,.92,.16,.12),F(0,l,0,1.13,-.98,1.89,.1,2.75);for(const _ of[-1,1]){const x=_*1.04;F(0,a,x,1.42,-.75,.14,.95,3.55,0,_*p),F(0,l,_*.47,1.65,.99,.59,.13,.09,-.36),F(0,a,x,1.04,1.68,.56,.11,1.32),F(1,13547653,_*.79,1.31,2.31,.24,.21,.23),F(0,5654328,_*.68,1.24,-1.07,.42,.18,2.48),F(0,a,x*1.08,.96,-.84,.5,.1,3.07);for(const M of[.075,.78])F(0,c,x,M,-.85,.44,.14,2.78);bn||u(x,-2.18,13);for(const M of[-2,-1.41,-.82,-.23,.36,1.76]){const T=M>1?.97:.66,E=(M>1?.48:.42)+f.offset(_,M);F(2,c,x,E,M,T,.41,T,0,Math.PI/2),F(2,a,x+_*.22,E,M,T*.71,.05,T*.71,0,Math.PI/2),F(2,l,x+_*.26,E,M,.19,.07,.19,0,Math.PI/2),bn||F(0,l,x+_*.25,E+.16*Math.cos((t.phase-x*t.angle)*2/T),M+.16*Math.sin((t.phase-x*t.angle)*2/T),.04,.07,.07)}}if(!bn){for(const _ of[-1,1]){F(0,l,1.14*_,1.55,.65,.045,.36,.15),F(0,a,1.06*_,1.89,-.75,.11,.08,3.55),F(0,l,_*.93,.93,-2.47,.15,.22,.12),F(0,8535085,_*.93,.99,-2.54,.12,.08,.05);for(let x=0;x<3;x++){const M=-1.98+x*.47;F(0,6709833,_*1.14,1.34,M,.21,.53,.42),F(0,l,_*1.26,1.33,M,.025,.54,.055),F(0,l,_*1.26,1.33,M,.025,.048,.42)}for(let x=0;x<8;x++)F(1,9932145,1.14*_,1.73,.79-x*.42,.044,.044,.044);F(0,l,_*.86,1.04,2.52,.11,.07,.29),F(2,l,_*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}F(2,l,-.94,2.69,-2.01,.028,1.93,.028),F(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const _ of[-1,1])F(0,l,_*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let _=0;_<(i.riders??0);_++){const x=_%2?.63:-.63,M=-.31-.7*Math.floor(_/2);if(F(0,s?5527894:8418375,x,1.59,M,.43,.57,.45),F(1,11766377,x,1.9,M,.28,.31,.28),!bn){const T=Math.sign(x),E=s?5527894:8418375;for(const A of[-1,1])F(2,E,x-T*.14,1.61,M+A*.22,.15,.43,.15,0,-T*.49),F(2,4537904,x-T*.28,1.46,M+A*.11,.17,.42,.17,0,Math.PI/2);F(0,5849902,x-T*.22,1.82,M+.16,.065,.83,.09,-.22),F(2,l,x-T*.22,2.31,M+.05,.041,.32,.041,-.22),F(2,s?4014654:5461559,x,1.96,M,.43,.04,.43)}F(1,s?4014654:5461559,x,2.01,M,.42,.27,.42)}F(0,l,0,1.92,0,.09,.83,.09),h(),F(0,l,0,2.28,.08,.21,.19,.68),F(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&F(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const p=i.kind==="scout",_=p?1.39:1.55;F(0,l,0,.68,0,1.52,.62,3.8),F(0,a,0,_-.34,-.16,p?1.88:2.08,.67,3.58),F(0,a,0,_-.5,1.78,p?1.88:2.08,.86,.27,-.7),F(0,a,0,_-.37,-1.92,1.77,.62,.22,.38);for(const M of[-1,1]){const T=M*(p?1:1.06);if(F(0,a,T,1.01,0,.49,.11,4.14),!p){for(const A of[.04,.87])F(0,c,T,A,0,.46,.14,3.73);bn||u(T,-1.85,17)}const E=p?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const A of E){const w=p?.94:s||o?.82:.68,y=(p?.47:w*.5+.075)+f.offset(M,A);if(F(2,c,T,y,A,w,.41,w,0,Math.PI/2),F(2,a,T+M*.217,y,A,w*.68,.055,w*.68,0,Math.PI/2),F(2,l,T+M*.257,y,A,.22,.08,.22,0,Math.PI/2),!bn)for(let S=0;S<4;S++){const C=2*(t.phase-T*t.angle)/w+S*Math.PI/2;F(0,l,T+M*.25,y+.21*Math.cos(C),A+.21*Math.sin(C),.04,.054,.054)}}F(1,14863509,M*.74,_-.14,1.64,.18,.18,.15),F(0,l,M*.47,_+.02,1.11,.44,.07,.29),F(0,a,M*.93,_-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)F(0,l,0,_+.015,-1.05-M*.13,1.15,.048,.077);h(),F(2,l,0,_+.06,0,1.58,.14,1.58),F(o?0:p||!s?2:0,a,o&&!p?.16:0,_+.43,0,o&&p?1.04:1.47,o&&p?.48:.66,o&&p?1.08:1.53),p?(F(2,c,0,_+.77,0,1.15,.045,1.18),F(1,a,.29,_+.84,-.15,.38,.32,.38),F(0,l,0,_+.94,.37,.11,.14,.95)):(F(2,l,.26,_+.79,-.26,.62,.11,.62),F(2,a,.26,_+.89,-.26,.58,.11,.58),F(0,a,0,_+.43,-.69,1.18,.54,.42)),F(2,l,-.56,_+1.24,-.39,.027,1.65,.027),F(0,l,0,_+.43,.75,.66,.42,.26);const x=o?p?.65:1.7:s?1.29:1.67;F(2,a,0,_+.43,.78+x/2-i.recoil,.13,x,.13,Math.PI/2),F(2,l,0,_+.43,.78+x-i.recoil,.15,.22,.15,Math.PI/2);return}const d=i.kind==="heavy",m=d&&!o,v=i.kind==="destroyer";d&&(Dt.scale.set(1.16,1.08,1.14),Dt.updateMatrix()),F(0,l,0,.78,0,2,.85,4.8),F(0,a,0,1.23,-.12,2.56,.68,4.47),F(0,a,0,1.13,2.14,2.48,.94,.35,-.62);for(let p of[-1,1]){let _=p*1.19;const x=fy(t.phase,t.angle,p,Dt.scale.x,Dt.scale.z),M=!bn&&Qt<31;if(F(0,c,_,.94,0,.54,.15,4.5),!M)F(0,c,_,.08,0,.54,.15,4.5);else for(let E=0;E<6;E++){const A=-2.16+.72*E,w=f.offset(p,A),y=f.offset(p,A+.72);F(0,c,_,.08+(w+y)/2,A+.36,.54,.12,Math.hypot(.72,y-w)+.008,-Math.atan2(y-w,.72))}let T=o?d?6:5:s?8:6;for(let E=0;E<T;E++){const A=-1.69+3.38*E/(T-1),w=o||m?.79:s?.48:.64;m&&(_=p*(E%2?1.25:1.13));const y=x*2/w,S=w*.5+.112+f.offset(p,A);if(F(2,c,_,S,A,w,.5,w,0,Math.PI/2),M)for(const C of[-1,1])F(0,l,_+p*.292,S+C*w*.26*Math.cos(y),A+C*w*.26*Math.sin(y),.04,.066,.066,y);F(2,a,_+p*.26,S,A,w*.76,.05,w*.76,0,Math.PI/2),F(2,l,_+p*.29,S,A,.19,.06,.19,0,Math.PI/2)}_=p*1.19;for(let E of[-1,1]){const A=.54+.5*f.offset(p,E*2.16);F(2,c,_,A,2.16*E,.97,.53,.97,0,Math.PI/2),F(2,a,_+.26*p,A,2.16*E,.74,.07,.74,0,Math.PI/2)}if(_=p*1.19,M)for(let E=0;E<hp;E++){const A=dy(E*Pf+x);f.flex(p,A);const w=i.tracks&&p===1&&E%10===0;F(0,w?6766375:E%3===0?4933952:l,_,A.y,A.z,.606,.108,Pf*.86,A.angle)}if(F(0,a,_,1.08,0,.66,.12,5.04),F(1,13942937,p*.93,1.43,2.18,.21,.21,.16),F(0,l,p*.97,1.64,-1.85,.42,.3,.59),m){F(2,l,.64*p,1.26,-2.46,.36,.95,.36),F(2,a,.64*p,1.76,-2.46,.41,.07,.41),F(0,a,p*1.49,1.06,0,.18,.32,4.52);for(let E=0;E<6;E++)F(0,l,p*1.59,1.06,-1.86+.74*E,.04,.25,.042)}else if(s)for(let E=0;E<4;E++)F(0,a,p*1.54,1,-1.58+E*1.03,.08,.95,1)}for(let p=0;p<8;p++)F(0,l,0,1.58,-1.19-p*.14,1.44,.045,.076);if(!bn&&Qt<31){const p=r?l:s?11903094:7502162;for(const _ of[-1,1]){F(2,l,_*.59,1.58,1.54,.64,.06,.65),F(2,a,_*.59,1.64,1.54,.59,.08,.61),F(0,p,_*.59,1.72,1.66,.25,.12,.15),F(0,c,_*.59,1.73,1.742,.18,.052,.025),F(0,l,_*.93,1.55,2.18,.34,.043,.24),F(0,l,_*1.36,1.16,-.54,.25,.08,1.5);for(const x of[-1.12,-.07])F(0,p,_*1.36,1.23,x,.29,.066,.087);if(m){F(2,l,_*.45,1.63,-1.7,.78,.1,.78),F(2,a,_*.45,1.69,-1.7,.32,.08,.32);for(let x=0;x<5;x++)F(0,p,_*.45,1.69,-1.94+x*.12,.58,.04,.039)}}if(!s){F(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const _ of[-1,1])F(2,4209198,.45*_,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&F(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){for(const _ of[-1,1])F(0,a,_*1.08,1.51,-.1,.28,.74,3.62,0,_*.4),F(2,l,_*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2),F(2,a,_*1.23,1.51,-1.97,.45,.07,.45,Math.PI/2);if(v)F(0,a,0,1.93,.22,2.08,.82,2.7),F(0,a,0,2.01,1.52,2.02,.77,.22,-.34),F(0,l,-.55,2.37,-.32,.62,.08,.6),F(2,a,.53,2.4,-.3,.52,.08,.52),h(),F(1,l,0,2.03,1.45,.86,.76,.43);else{h();const _=d?2.26:1.94;F(2,a,0,2.02,.06,_,d?1.04:.79,_*1.06),F(0,a,0,2,-.91,d?1.86:1.49,.6,.71),F(2,l,.48,2.5,-.35,.62,.14,.62),F(2,a,.48,2.6,-.35,.62,.08,.62),F(0,l,0,2.03,1.05,.86,.52,.41)}const p=d?3.8:v?3.55:2.85;F(2,a,0,2.03,1.14+p/2-i.recoil,d?.24:.18,p,d?.24:.18,Math.PI/2),F(2,l,0,2.03,1.14+p-i.recoil,d?.36:.23,d?.48:.2,d?.36:.23,Math.PI/2),F(2,1382163,0,2.03,1.4+p-i.recoil,.13,.025,.13,Math.PI/2),Dt.scale.setScalar(1);return}if(h(),F(2,l,0,1.66,0,1.92,.23,1.92),v){F(2,c,0,1.79,0,1.84,.08,1.88),F(0,a,0,2.1,.88,1.9,.84,.22,-.26),F(0,l,0,2,1.08,.88,.71,.45,-.14);for(const p of[-1,1])F(0,a,p*.94,2.08,-.07,.16,.83,1.93,0,p*.27),F(0,a,p*.54,2.15,-1.08,.92,.69,.48),F(0,l,p*.55,2.5,-1.09,.8,.05,.39),r||(F(1,4474930,p*.48,2.11,-.18,.53,.6,.45),F(1,11305823,p*.48,2.43,-.15,.29,.33,.3),F(1,4343857,p*.48,2.57,-.15,.41,.28,.43));F(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),F(2,l,-.65,2.77,-1,.06,.61,.06),F(0,l,-.65,3.05,-.7,.12,.14,1.28),F(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(m){F(2,a,0,2.07,0,2.12,.95,2.19),F(0,a,0,2.05,-1.1,1.88,.72,.57),F(0,l,0,2.44,-1.1,1.9,.045,.55),F(2,l,.48,2.6,-.42,.77,.24,.77),F(2,a,.48,2.76,-.42,.81,.11,.81),F(2,a,-.42,2.58,.04,.59,.08,.59),F(0,a,0,2.04,.93,1.66,.81,.45);for(let p of[-1,1])for(let _=-1;_<=1;_++)F(0,l,p*1.04,2.13,_*.24,.14,.55,.18);F(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),F(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else F(s?0:2,a,0,2,-.02,1.92,.85,2.19),F(0,a,0,2.02,-1.04,1.5,.69,.55),F(2,l,.48,2.44,-.31,.76,.2,.76),F(2,a,.48,2.58,-.31,.8,.12,.8),F(2,l,-.45,2.44,-.15,.57,.08,.57),F(2,l,-.79,3.01,-.73,.026,1.8,.026),F(0,l,0,2.01,1.02,.97,.6,.32);if(!bn&&Qt<31){if(v)for(const p of[-1,1]){F(0,l,p*.79,2.29,-.47,.15,.19,.66);for(let _=0;_<4;_++)F(2,11571797,p*.79,2.4,-.68+_*.137,.085,.12,.085)}else{const p=m?2.82:2.64,_=m?-.42:-.31;F(0,l,.48,p,_,.24,.078,.073);for(let x=0;x<8;x++){const M=x*Math.PI/4;F(2,a,.48+.338*Math.cos(M),p-.146,_+.338*Math.sin(M),.092,.147,.092)}}F(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let g=m?3.72:v?3.68:s?3.24:2.76;F(2,a,0,2,1+g/2-i.recoil,.18,g,.18,Math.PI/2),F(2,l,0,2,1+g-i.recoil,.23,.24,.23,Math.PI/2),F(2,1447446,0,2,1.13+g-i.recoil,.14,.03,.14,Math.PI/2),Dt.scale.setScalar(1)}function My(n,e,t,i){let r=new Map,s=!1,o=!1,a;const l=vt.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&t(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let f=r.get(c.pointerId);if(!f)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const h=[...r.values()].find(u=>u!==f);if(h){let u=h.clientX,d=h.clientY,m=g=>Math.atan2(g.clientY-d,g.clientX-u),v=g=>Math.max(10,Math.hypot(g.clientY-d,g.clientX-u));an(m(c)-m(f),v(f)/v(c))}else{if(!s&&Math.hypot(c.clientX-f.clientX,c.clientY-f.clientY)<7)return;s=!0,Nt.add(En(f.clientX,f.clientY).sub(En(c.clientX,c.clientY))),an()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&n(c.clientX,c.clientY),o=!1,t(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,t(),r.delete(c.pointerId),s=!0},l.onwheel=c=>an(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>Yd(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&an(c.key=="q"?-.15:.15)}}let ot=-1,Yt=!1,uo=!0,$a=!1,Ve=Bf(),ho=0;cp(Ve);const mp=Lm();let I=new lu(Ve,0,1,Math.random,!0),de=[0],Ki=Xl(),hs=_a(),We=!0,An=!1,ri=mp.muted,Gs=mp.quality,Vi=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause">II</button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const te=n=>document.getElementById(n),jc=te("menu");$M();qM(Ty);const Ws=n=>n.vehicle?ut(Ke(n),n.vehicle.kind).name:n.mg?"ПЛ"+(n.id-4):n.id<4?["А","Б"][n.id%2]:"П"+(n.id-4);function Kc(){const n=qc;vM(rt(Ve)),cp(Ve),qc!==n&&xo()}let La=15;function Ou(){Vi&&I.winner<0&&Jd(I,de,"auto",Ki,hs).catch(()=>{$t="Автосохранение недоступно",Ct=I.time+3})}function yo(){FM(),on=void 0,Da=void 0,pt=!1,ot=-1,Yt=!1,uo=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])te(s).textContent=o;We=!0,jc.hidden=!1,jc.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${I.armies[I.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1>${I.winner<0?"Переправа":I.winner===2?"Ничья":I.winner==I.player?"Победа":"Поражение"}</h1><p id="brief">${I.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(I.time)+" с боя · Выжило "+I.squads.filter(s=>s.team===I.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(I.supply?" бойцов · Захватов "+I.supply.teams[I.player].captured:" из 10")}</p>${Om(I)}
<div id="setup"><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option></select><select id="side" aria-label="Сторона"><option>США</option><option>Германия</option><option>СССР</option></select><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></div>
<div><button id="mute">${ri?"Без звука":"Звук вкл."}</button><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div>${Vi&&I.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${Vi?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${Vi&&I.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,te("help").onclick=Dm,Qd(I,de,Ki,hs,(s,o)=>{I=s,Ve=I.blocks,ho=I.revision,Kc(),Hc(),te("cards").replaceChildren(),Ut=void 0,Tn.set(o.fog),Ur=-1,js=0,de=o.selected,Ki=Xl(o.groups),hs=_a(o.reports),Vi=!0,An=Vt=pt=!1,Ct=0,te("group").className="",Nt.set(o.x,0,o.z),an(o.yaw-Pi,o.zoom/Qt),Kd(),La=I.time+15,Ol()});for(let[s,o]of[["side",I.armies[I.player]],["mode",Pm(I)],["level",I.level],["quality",Gs]])te(s).selectedIndex=o;const n=te("mapSelect");n.value=I.worldId;const e=te("mode"),t=te("lesson");t.value=Im(I);const i=te("brief").textContent;function r(){const s=e.selectedIndex===4;if(n.disabled=s,s&&(n.value="crossing"),yy(),t.hidden=!s,te("level").hidden=s,I.winner>=0)return;te("theatre").textContent="РУБЕЖ 1944 · "+(te("side").selectedIndex===2?"ЕВРОПА":"НОРМАНДИЯ");const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};te("brief").textContent=s?o[t.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+ut(te("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=Cm(te("side").selectedIndex,e.selectedIndex,kt[n.value].allies);a&&(te("brief").textContent+=" "+(Vi?"Новый бой · ":"")+a),n.value!=="crossing"&&(n.value==="valley"&&(te("brief").textContent=te("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода.")),te("brief").textContent+=kt[n.value].description?" "+kt[n.value].description:n.value==="valley"?" Большая карта 144 × 144 м: два моста, центральный брод и шесть деревень.":" Большая карта 192 × 192 м: три направления наступления, дорожные узлы и восемь деревень.",te("theatre").textContent="РУБЕЖ 1944 · "+kt[n.value].name.toUpperCase(),kt[n.value].links&&[2,5].includes(e.selectedIndex)&&(te("brief").textContent+=" Захватывайте арсеналы и топливо, соединяйте точки со штабом. Три передовые позиции снимают очки противника; перерезанная цепь прекращает доход."),kt[n.value].river||(te("brief").textContent=te("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел")))}te("side").onchange=te("level").onchange=r,e.onchange=t.onchange=n.onchange=r,r(),te("mute").onclick=()=>{ri=!ri,ri||Uu(),oh({quality:Gs,muted:ri}),te("mute").textContent=ri?"Без звука":"Звук вкл."},te("quality").onchange=()=>{Gs=te("quality").selectedIndex,oh({quality:Gs,muted:ri}),ja()},te("new").onclick=()=>{Hc(),Ve=eu(e.selectedIndex===4?"crossing":n.value),Ct=0,Kc(),ho=0,I=ud(Ve,te("side").selectedIndex,te("level").selectedIndex,e.selectedIndex,t.value),La=15,te("cards").replaceChildren(),Ut=void 0,Tn.fill(0),Ur=-1,js=0,de=[I.player*2],Ki=Xl(),hs=_a(),Vi=!0,An=!1,Ct=0,Vt=pt=!1,te("group").className="",gp(I.player),Ol()},te("resume")&&(te("resume").onclick=Ol)}let Un=innerWidth,Nn=innerHeight;function ja(){Un=innerWidth,Nn=innerHeight;const n=Gs;Yd(Bm(n,innerWidth,innerHeight,devicePixelRatio),n),uo=!0}function gp(n){Nt.set(0,0,(n?-1:1)*(rt(Ve).hub-4)),an(.27+Math.PI*n-Pi,46/Qt),Kd()}function yy(){Vi||(Ve=eu(te("mode").selectedIndex===4?"crossing":te("mapSelect").value),I=ud(Ve,te("side").selectedIndex,te("level").selectedIndex,te("mode").selectedIndex,te("lesson").value),ho=I.revision,Kc(),de=[I.player*2],hs=_a(),Tn.fill(0),Ur=-1,la=0,te("cards").replaceChildren(),gp(I.player),uo=!0)}function Ol(){$a||(ca=0,ua=performance.now(),Ua=performance.now(),ri||NM(),jc.hidden=!0,We=!1)}function vp(n){ot=-1,Yt=!1,I.armorCourse?.step===0&&n.id===I.armorCourse.unit&&(I.armorCourse.step=1),I.supplyCourse?.step===3&&n.id===I.supplyCourse.unit&&(I.supplyCourse.step=4),I.recoveryCourse?.step===0&&n.id===I.recoveryCourse.infantry&&(I.recoveryCourse.step=1),I.recoveryCourse?.step===4&&n.id===I.recoveryCourse.armor&&(I.recoveryCourse.step=5),I.transportCourse?.step===0&&n.id===I.transportCourse.infantry&&(I.transportCourse.step=1),I.tutorial===0&&!I.armorCourse&&!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse&&(I.tutorial=1,I.trainee=n.id),Vt=pt=!1,An?de.includes(n.id)&&de.length>1?de=de.filter(e=>e!=n.id):de.includes(n.id)||de.push(n.id):de=[n.id]}const Sy=new z;function en(n,e=0){let t=Sy.set(n.x,De(n.x,n.z)+e,n.z).project(Ht);return V((t.x+1)*Un/2,(1-t.y)*Nn/2)}let Xn=[],Ut,Ur=-1,la=0,Lf;function by(){const n=I.side(I.player);I.time>=Ur&&(pM(n,Ve),Yi.needsUpdate=!0,Ur=I.time+.3);const e=I.contacts(I.player),t=Fm(hs,e,n,Ve,I.time);Xn=[...n,...e],de=[...new Set(de.map(u=>I.squads[u].carrier??u))].filter(u=>j(I.squads[u]).length),!de.length&&n.length&&(de=[n[0].id],Vt=pt=!1);for(const[u,d]of Df.entries()){const m=pd(I,Ki[u]);if(d.hidden=!An&&!m.length,d.hidden)continue;const v=(An?m.length?"↻ ":"+ ":"")+(u+1);d.textContent!==v&&(d.textContent=v),d.title=(An?"Назначить группу ":"Выбрать группу ")+(u+1),d.classList.toggle("active",m.length===de.length&&m.every(g=>de.includes(g)))}(I.time>=la||Lf!==Ve||I.time<la-.1)&&(jM(Ve,Xn,I.player,I.supply,I.annihilation,I.shells,t),la=I.time+.1,Lf=Ve);const i=I.armies.map(u=>u===1?"ГЕР":ha[u]);I.annihilation?Dn(te("score"),"<span>"+i[I.player]+"　"+n.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-I.player]+"　видно "+e.length+"</span>"):I.supply||Dn(te("score"),`<span>${i[I.player]}　${Math.ceil(I.score[I.player])}</span><small>${rt(Ve).river?"МОСТ":"УЗЕЛ"}　${I.zone==0?"◇":i[I.zone>0?0:1]+" "+Math.round(Math.abs(I.zone)*100)+"%"}</small><span>${Math.ceil(I.score[1-I.player])}　${i[1-I.player]}</span>`);const r=Xn.filter(u=>u.team!==I.player).flatMap(j);for(let u of n){let d="s"+u.id;if(!te(d)){let x=document.createElement("button");x.id=d,te("cards").append(x),x.onclick=()=>{if(!We){if(de.includes(u.id)&&!An){let M=he(u);Nt.set(M.x,0,M.z),an()}vp(u)}}}let m=te(d),v=u.vehicle?[]:j(u).map(x=>nd(x,u.team,r,Ve)),g=v.filter(Boolean).length,p=v.filter(x=>x>=.5).length;m.classList.toggle("active",de.includes(u.id));const _=String(de.includes(u.id));if(m.getAttribute("aria-pressed")!==_&&m.setAttribute("aria-pressed",_),u.vehicle){const x=u.vehicle;Dn(m,Ws(u)+(x.passenger!=null?" + "+Ws(I.squads[x.passenger]):"")+" · "+(x.repair?"Ремонт":x.traffic?"Уступает":x.tracks?"Ходовая":x.engine?"Мотор":x.gun?"Башня":Math.ceil(u.men[0].hp)+"%")+'<i style="background:linear-gradient(90deg,#91caa2 '+u.men[0].hp+'%,#454b47 0)"></i>');continue}Dn(m,Ws(u)+"　"+j(u).length+"/"+u.men.length+"　"+(u.house!=null?u.inside?"В доме":"К дому":u.boarding!=null?"Посадка":u.stress>.5?"Подавлен":u.mg?j(u).length<2?"Один":u.retrieval&&u.setup<ru?"Подбор":u.beltTime>0?"Лента "+Math.ceil(u.beltTime):nu(u)?"Готов":u.setup>0?"Установка":"Перенос":u.bounding?"Рывок":u.morale<.38?"Дух низок":g?p?"Тяж. "+p+(g>p?" + "+(g-p):""):"Лёгк. "+g:j(u).some(x=>x.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+j(u).reduce((x,M)=>x+M.hp,0)/u.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(u.morale*100)+"%　Опыт "+u.xp+(fa(u)?" · "+["","I","II"][fa(u)]:"")+"</small>")}for(let u of[...te("cards").children])n.some(d=>"s"+d.id==u.id)||u.remove();Um(te("cards"),de);const s=de.length===1?I.squads[de[0]]:void 0,o=te("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg||j(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==ot)&&(ot=-1),o.hidden||(o.textContent=ot>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",ot>=0||s?.vehicle?.facing!=null),MM(o.hidden?void 0:s,Ve,I.revision,Un,Nn);const a=te("stance"),l=te("house");l.hidden=!s||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!Yf(I,s),!l.hidden&&s&&(l.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),a.hidden=s?.house!=null||!s||!!s.vehicle||s.boarding!=null,!a.hidden&&s&&(a.textContent=["Поза · авто","С колена","Лёжа "+j(s).filter(u=>u.pose>1.8).length+"/"+j(s).length][s.stance],a.classList.toggle("active",s.stance>0));const c=te("bounds");c.hidden=a.hidden||!s||j(s).length<2,!c.hidden&&s&&(c.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",c.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.vehicle&&n.some(u=>u.vehicle?.kind==="carrier"&&u.vehicle.passenger==null);te("bomb").hidden=s?.house!=null||!s?.vehicle&&!f||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&Fa(Ke(s),s.vehicle.kind);const h=f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";if(te("bomb").textContent!==h&&(te("bomb").textContent=h),te("bomb").classList.toggle("ride",!!f&&!s?.vehicle),te("bomb").classList.toggle("active",pt||!!s?.vehicle?.aim),te("repair").hidden=te("reverse").hidden=!s?.vehicle,te("repair").classList.toggle("active",!!s?.vehicle?.repair),te("reverse").classList.toggle("active",Vt&&!!s?.vehicle),te("hint").hidden=!!I.supply||We||I.time>5||Nn<450||!!s?.vehicle,te("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",TM(Un,Nn),I.tutorial>=0&&!We){Yo(V(Un/2,80),Un*.8,64);const u=te("lessonTarget");u.hidden||Yo(V(parseFloat(u.style.left),parseFloat(u.style.top)),155,60)}if(Df.some(u=>!u.hidden)){const u=te("squadsBar").getBoundingClientRect();Yo(V(u.x+u.width/2,u.y+u.height/2),u.width,u.height)}if(I.shells.some(u=>u.kind==="barrage"))for(const u of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const d=te(u).getBoundingClientRect();d.width&&d.height&&Yo(V(d.x+d.width/2,d.y+d.height/2),d.width,d.height)}for(const u of[0,1]){const d=I.shells.find(m=>m.kind==="barrage"&&m.team===u);if(d){const m=en(d.from,.6);IM(u,V(m.x,m.z-32))}}for(const u of Xn)if(u.vehicle){const d=he(u);wM(en(d,1.2),Math.min(160,Nn*3.1/Qt))}Dn(te("tags"),(Mo.size?[...Xn].sort((u,d)=>+!!d.vehicle-+!!u.vehicle):Xn).map(u=>{const d=CM(u.id,en(he(u),u.inside?6.5:u.vehicle?3.3:2.25),!!u.vehicle);return d?`<div class="tag ${u.team!=I.player?"enemy":de.includes(u.id)?"sel":""}" style="left:${d.x}px;top:${d.z+13}px">${Ws(u)}　${u.vehicle?Math.ceil(u.men[0].hp)+"%":j(u).length}</div>`:""}).join("")+t.map(u=>{const d=en(u,1.5);if(d.x<16||d.x>Un-16||d.z<64||d.z>Nn-58)return"";const m=Math.min(1,(dd-I.time+u.time)/3);return`<div class="memory ${u.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(d.x)}px;top:${Math.round(d.z)}px;opacity:${m.toFixed(1)}"><b>?</b></div>`}).join("")+(Ut?'<div class="tag" style="left:'+en(Ut).x+"px;top:"+en(Ut).z+'px">⌖</div>':""))}let Da,on;function Bu(n){return de.length===n.length&&n.every((e,t)=>I.squads[de[t]]===e)}function Ey(){const n=te("slotsPreview");if(!on||We||!Bu(on.squads)||Yt||ot>=0){on=void 0,Dn(n,"");return}const e=Xn.filter(s=>s.team!==I.player).flatMap(j);n.classList.toggle("multiple",on.squads.length>1);const t=id(on.squads,on.p,Ve,e,I.squads);if(Dn(n,t?.map(({dest:s,quality:o,squad:a})=>{const l=en(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!t)return"Здесь нельзя построиться";const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(t.length-i-r)}let Vt=!1,pt=!1,$t="",Ct=0;te("turn").onclick=()=>{We||(Yt=pt=Vt=!1,ot=ot<0?de[0]:-1,Ct=0)};function Ty(){ot=-1,Yt=!0,pt=Vt=!1}te("bomb").onclick=()=>{ot=-1,Yt=!1;const n=I.squads[de[0]];if(!(!n||We)&&!(n.vehicle?.kind==="scout"&&Fa(Ke(n),"scout"))){if(!n.vehicle||n.vehicle.kind==="carrier"){pt=Vt=!1;const e=I.side(I.player).sort((i,r)=>L(he(i),he(n))-L(he(r),he(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of j(n))i.route=[];$t="Посадка отменена"}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;$t=su(I,t),$t||(de=[i],$t="Отряд высажен")}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;$t=i?Zf(I,t,i)||"К машине · "+Ws(i):"Нет свободного отряда"}Ct=I.time+2.5;return}pt=!pt,Vt=!1}};te("repair").onclick=()=>{ot=-1,Yt=!1;const n=I.squads[de[0]];if(!(We||!n?.vehicle)){if(pt=!1,I.supply&&!n.vehicle.repair){const e=gn(I,I.player,"repair",n);e&&($t=e,Ct=I.time+2);return}tr(n),n.vehicle.facing=void 0,n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Vt=pt=!1}};te("reverse").onclick=()=>{ot=-1,Yt=!1,pt=!1,Vt=!Vt};function _p(n,e){return Xn.find(t=>{let i=Lu.get(t.id);return i&&Math.abs(i.x-n)<(t.vehicle?43:25)&&Math.abs(i.z-e)<17})??Xn.find(t=>[en(he(t),t.vehicle?3.6:2.6),...j(t).map(i=>en(i,1))].some(i=>L(V(n,e),i)<22))}function xp(n,e){if(on){const{squads:o,p:a}=on;!We&&Bu(o)&&id(o,a,Ve,[],I.squads)&&(rh(o,a,Ve,I.squads),Ut=a,Ct=0);return}if(We)return;if(ot>=0){const o=I.squads[ot];if(ot=-1,o.vehicle){xm(o,En(n,e))?(Ja(I,o.id,"hull",En(n,e)),Ut=void 0,$t="Разворот корпуса"):$t="Укажите точку дальше от машины",Ct=I.time+1.5;return}if(Vl(o,En(n,e))){Zn(o);for(const a of j(o))a.route=[];o.goal=he(o),o.target=-1,Ut=void 0}else $t=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",Ct=I.time+2;return}if(Yt){const o=En(n,e);ot=-1,Yt=!1,$t=gn(I,I.player,"barrage",void 0,V(o.x,o.z))||"Батарея открывает огонь",Ct=I.time+2;return}if(pt&&de.length===1&&I.squads[de[0]].vehicle){const o=I.squads[de[0]];pt=!1,gm(o,En(n,e),Ve)?(Ut=o.vehicle.aim,Ja(I,o.id,"fire",En(n,e))):($t="Цель вне допустимой дальности",Ct=I.time+2);return}const t=_p(n,e);if(t?.team===I.player){vp(t);return}let i=En(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>rt(Ve).bound)return;if(!t&&de.length===1){const o=I.squads[de[0]],a=Ve.find(l=>l.kind==="house"&&l.hp>0&&fi(i,l));if(a&&!o.vehicle&&o.house==null){$t=iu(I,o,a)||"К боковому входу",Ut=o.goal,Ct=I.time+2;return}}const r=de.map(o=>I.squads[o]);if(!t&&I.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Ut=V(i.x,i.z);const o=Nm(r,Ut,Ve,I.squads);Vt=pt=!1,o?($t="Машинам тесно. Выберите другую точку",Ct=I.time+2.5):Ct=0;return}if(!t&&I.tutorial<0&&au(r)){Ut=V(i.x,i.z),rh(r,Ut,Ve,I.squads),Vt=pt=!1,Ct=0;return}const s=I.tutorial<0?po(r,I.squads):[];for(let[o,a]of de.entries()){let l=I.squads[a];if(t){if(l.vehicle&&(tr(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),Zn(l),l.target=t.id,l.mg&&!t.vehicle&&j(l).length>=2){const c=Ms(l),f=j(t).find(h=>L(c,h)<tu.range&&bt(c,h,Ve));if(f&&Vl(l,f)){j(l).forEach(h=>h.route=[]),l.goal=he(l);continue}}L(he(l),he(t))<(l.vehicle?ut(Ke(l),l.vehicle.kind).range-.5:t.vehicle?8:16)?j(l).forEach(c=>c.route=[]):(yt(l,he(t),Ve,!1,s),l.target=t.id)}else{if(I.tutorial<=1&&I.tutorial>=0&&!I.armorCourse&&!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse){const c=I.player?-1:1;l.byRush&&L(i,V(-6*c,6*c))<3.8?(I.tutorial=1,I.lesson=2,I.trainee=l.id):I.tutorial=2}Ct=0,Ut=V(i.x,i.z),yt(l,V(i.x+3*o,i.z),Ve,l.byRush,s),l.vehicle&&(l.vehicle.reverse=Vt,Vt&&Ja(I,l.id,"reverse",i))}}Vt=pt=!1}My(xp,(n,e)=>{if(on){if(We||!Bu(on.squads)||Yt||ot>=0)return!1;const i=En(n,e);return on.p=V(i.x,i.z),!0}if(We||de.length!==1||!I.squads[de[0]]?.vehicle||!pt&&ot!==de[0])return!1;const t=En(n,e);return Da=V(t.x,t.z),!0},()=>{Da=void 0,on=void 0},(n,e)=>{const t=de.map(r=>I.squads[r]);if(We||I.tutorial>=0||Yt||ot>=0||!au(t)||_p(n,e))return!1;const i=En(n,e);return Ve.some(r=>r.hp>0&&r.kind==="house"&&fi(i,r))?!1:(on={squads:t,p:V(i.x,i.z)},!0)});te("house").onclick=()=>{ot=-1;const n=I.squads[de[0]];if(We||!n||n.vehicle||de.length!==1)return;if(n.house!=null){ps(n,Ve);return}const e=Yf(I,n);e&&($t=iu(I,n,e)||"К боковому входу",Ct=I.time+2,Ut=n.goal)};te("bounds").onclick=()=>{const n=I.squads[de[0]];if(!(We||!n||n.vehicle||de.length!==1)){if(ot=-1,Yt=!1,n.bounding){Zn(n);return}n.byRush=!n.byRush,n.byRush||(Ct=0),n.byRush&&I.tutorial<0&&($t="Укажите цель перебежек",Ct=I.time+2)}};te("stance").onclick=()=>{ot=-1;const n=I.squads[de[0]];We||!n||n.vehicle||de.length!==1||(n.stance=(n.stance+1)%3)};function Mp(n,e){if(We||I.winner>=0)return;const t=pd(I,e?de:Ki[n]);if(t.length){if(e)Ki[n]=t,$t="Группа "+(n+1)+" сохранена",Ct=I.time+2;else{if(t.length===de.length&&t.every(i=>de.includes(i))){const i=t.map(r=>he(I.squads[r]));Nt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),an()}de=t,Ct=0}ot=-1,Yt=Vt=pt=An=!1,te("group").classList.remove("active")}}const Df=Ki.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>Mp(e,An),te("squadsBar").append(t),t});addEventListener("keydown",n=>{We||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),Mp(Number(n.key)-1,n.ctrlKey))});te("group").onclick=()=>{ot=-1,Yt=!1,We||(An=!An,Vt=pt=!1,$t="Выберите отряды и номер · ↻ заменить",Ct=An?I.time+4:0,te("group").classList.toggle("active",An))};te("stop").onclick=()=>{if(on){on=void 0;return}if(Yt||pt||ot>=0){pt=!1,ot=-1,Yt=!1;return}if(!We)for(let n of de){Ut=void 0,I.squads[n].inside||ps(I.squads[n],Ve),I.squads[n].retrieval&&Qn(I.squads[n]),Zn(I.squads[n]),I.squads[n].boarding=void 0,I.squads[n].target=-1,pt=Vt=!1;const e=I.squads[n].vehicle;e&&(tr(I.squads[n]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),j(I.squads[n]).forEach(t=>t.route=[])}};te("back").onclick=()=>{if(ot=-1,Yt=!1,!We)for(let n of de)yt(I.squads[n],V(n%2*4,(I.player?-1:1)*(rt(Ve).base-5)),Ve)};te("pause").onclick=()=>{We||yo()};function ku(){We||(Fu([],!0,[],[],I.time),Ou(),yo())}document.addEventListener("visibilitychange",()=>{document.hidden&&ku()});document.addEventListener("freeze",ku);window.addEventListener("pagehide",ku);vt.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),$a=!0,We||(Ou(),yo()),Fu([],!0,[],[],I.time)});vt.domElement.addEventListener("webglcontextrestored",()=>{$a=!1,xo(),Ur=-1,ja()});onresize=ja;ja();yo();ri||Uu();let Ua=performance.now(),js=0,ca=0,ua=Ua,Bl;function ni(n){const e=n?te(n):void 0;e!==Bl&&(Bl?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),Bl=e,n?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function wy(){const n=te("lessonTarget");n.hidden=!0;const e=te("hint");if(e.classList.toggle("practice",I.tutorial>=0),te("hqLesson").hidden=!0,(We||!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse)&&ni(),We||I.tutorial<0)return;e.hidden=!1;const t=I.squads[de[0]],i=I.player?-1:1,r=I.recoveryCourse;if(r){const l=r,c=I.squads[l.infantry],f=I.squads[l.armor],h=te("hq");if(l.step<9&&(!c.men.some(m=>m.hp>0)||!j(f).length)){ni(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const u=l.step<=3?c:f,d=de.length===1&&t?.id===u.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(f.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(h.hidden=!0),l.step===0||l.step===4||l.step<9&&!d){h.hidden=!0,ni("s"+u.id),l.step>0&&l.step!==4&&(e.textContent=u===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(ni(l.step===3?h.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!h.hidden&&(te("hqLesson").hidden=!1,te("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&h.hidden){const m=va(I,l.step===1?"infantry":"armor"),v=en(m,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="К складу",n.style.left=Math.max(70,Math.min(Un-90,v.x))+"px",n.style.top=Math.max(119,Math.min(Nn-184,v.z))+"px",n.onclick=()=>{We||de.length!==1||de[0]!==u.id||(yt(u,m,Ve),Ut=m,Nt.set(m.x,0,m.z+4*i),an())}}return}const s=I.transportCourse;if(s){const l=I.squads[s.infantry],c=I.squads[s.carrier];if(!l.men.some(u=>u.hp>0)||!j(c).length){ni(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const u=de.length===1&&t?.id===c.id;ni(u?"bomb":"s"+c.id),e.textContent=u?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const f=s.step<=2?l:c,h=de.length===1&&t?.id===f.id;if(ni(s.step===0||!h&&s.step<6?"s"+f.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!h){e.textContent=f===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&h){const u=jf(I),d=en(u);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Позиция",n.style.left=Math.max(70,Math.min(Un-90,d.x))+"px",n.style.top=Math.max(119,Math.min(Nn-184,d.z))+"px",n.onclick=()=>{We||de.length!==1||de[0]!==c.id||(yt(c,u,Ve),Ut=u,Nt.set(u.x,0,u.z+4*i),an())}}return}const o=I.supplyCourse;if(o){const l=o,c=te("hq");if(l.step===0&&!c.hidden&&(l.step=1),ni(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const f=te("hqLesson");f.hidden=!1,f.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!j(I.squads[l.unit]).length){ni(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const f=I.squads[l.unit];if(!f||!j(f).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(de.length!==1||t?.id!==l.unit)ni("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const h=I.supply.nodes[3],u=en(h,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Мост",n.style.left=Math.max(70,Math.min(Un-90,u.x))+"px",n.style.top=Math.max(119,Math.min(Nn-184,u.z))+"px",n.onclick=()=>{We||de.length!==1||de[0]!==l.unit||(yt(f,h,Ve),Ut=h,Nt.set(h.x,0,h.z+4*i),an())}}}return}const a=I.armorCourse;if(a&&a.step<7){if(I.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||de.length!==1||t?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&ot===a.unit?"hull":a.step===3&&Vt?"reverse":a.step===5&&pt?"fire":void 0;if(c){const f=Xs(I,c),h=en(f);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",n.style.left=Math.max(70,Math.min(Un-90,h.x))+"px",n.style.top=Math.max(119,Math.min(Nn-184,h.z))+"px",n.onclick=()=>{if(We||de.length!==1||de[0]!==a.unit)return;const u=en(f);xp(u.x,u.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(I.tutorial===1&&t){if(t.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(de.length!==1||j(t).length<2)e.textContent="Выберите один полный отряд";else{const l=V(-6*i,6*i);t.id!==I.trainee&&(I.trainee=t.id,I.lesson=0),I.lesson===0&&t.stance===1&&(I.lesson=1),I.lesson===2&&L(he(t),l)<2.7&&!t.bounding&&(I.lesson=3);const c=I.lesson===3?4:I.lesson===2?3:t.byRush?2:I.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],I.lesson===2&&!t.bounding&&L(he(t),l)>=2.7&&(I.lesson=1),c===2||c===4){const f=c===2?l:V(0,0),h=en(f,.6);n.hidden=!1,n.classList.toggle("wallTarget",c===2),n.textContent=c===2?"Стена":"Мост",n.style.left=Math.max(50,Math.min(Un-76,h.x+(c===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(Nn-184,h.z))+"px",n.onclick=()=>{We||(yt(t,f,Ve,c===2),Ut=f,c===2?I.lesson=2:I.tutorial=2,Nt.set(f.x,0,f.z+4*i),an())}}}return}e.textContent=I.tutorial===0?"1 / 6　Выберите карточку стрелков":I.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const pr=new URLSearchParams(location.search).has("profile"),Zc=[];pr&&Object.assign(window,{frameCosts:Zc});let Uf=!0,Nf=!1;function Jc(n){if($a||We&&!uo&&!Nf&&!_M()){requestAnimationFrame(Jc);return}const e=pr?performance.now():0;for(uo=!1,We||(js+=Math.max(0,Math.min(.5,(n-Ua)/1e3))),Ua=n;js>=.05;)I.step(),js-=.05;!We&&I.time>=La&&(La=I.time+15,Ou()),I.winner>=0&&!We&&yo(),Ut&&!de.some(u=>I.squads[u].vehicle?.aim||I.squads[u].vehicle?.traffic||j(I.squads[u]).some(d=>d.route.length))&&(Ut=void 0);const t=pr?performance.now():0;let i=-1;I.revision!==ho&&(xo(Yc(Ve)),ho=I.revision,pr&&(i=performance.now()-t),Ur=-1),HM(I.craters),by(),YM(I,de,en,We),wy();const r=zm(!We&&de.length===1&&(pt||ot===de[0])?I.squads[de[0]]:void 0,pt,Da,Ve,en),s=Ey();te("hint").classList.toggle("direction",ot>=0||pt||!!s),!We&&ot>=0?(te("hint").hidden=!1,te("hint").textContent=I.squads[ot].vehicle?"Укажите направление лобовой брони":"Коснитесь карты для поворота · 90° / 23 м"):!We&&(Yt||pt||I.time<Ct)&&(te("hint").hidden=!1,te("hint").textContent=Yt?"Укажите видимую точку · Стоп для отмены":pt?"Ведите прицел · 3–"+ut(I.squads[de[0]]?.army??I.armies[I.player],I.squads[de[0]]?.vehicle?.kind).range+" м":$t),r&&(te("hint").textContent=r),s&&(te("hint").hidden=!1,te("hint").textContent=s);const o=pr?performance.now():0,a=I.side(I.player),l=I.squads.filter(u=>u.vehicle&&!j(u).length&&(u.team===I.player||Ri(u.men[0],a,Ve))),c=l.length?[...Xn,...l]:Xn;_y(c,de),Fu(I.shots.filter(u=>Ri(u.from,a,Ve)),ri||We,I.shells.filter(u=>u.kind==="barrage"||Ri(u.from,a,Ve)),c,I.time);const f=pr?performance.now():0,h=xM();Nf=h,Uf&&(Uf=!1,window.dispatchEvent(new Event("game-ready"))),pr&&!We&&Zc.length<1e3&&Zc.push([t-e,o-t,f-o,performance.now()-f,i,I.time,n,Number(h),Number(zc)]),ca++,n-ua>=1500&&(te("fps").textContent=(ca*1e3/(n-ua)).toFixed(1)+" кадр/с",ca=0,ua=n),requestAnimationFrame(Jc)}requestAnimationFrame(Jc);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Автономная загрузка",n));
