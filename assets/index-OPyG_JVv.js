(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ca=["США","Германия","СССР"];function _e(n){return n.army??n.team}function vc(n,e){return n===2||e===(n===1?"heavy":"destroyer")}const $0=["Южный склад","Северный склад","Брод З","Мост","Брод В"],Ld=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],Yt={frontier:kf("frontier",256,152),district:kf("district",320,192),farmland:Of("farmland",120,72),railway:Of("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:$0},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function kf(n,e,t){const i=n==="frontier",r=e-40,s=i?120:152,o=[[-36,34],[36,-34],[-t-24,38],[t+24,-38],[-t+24,-42],[t-24,42],[-56,r-12],[56,-r+12],[-112,s+34],[112,-s-34],[-38,s-34],[38,-s+34],[t+24,s],[-t-24,-s]];return i||o.push([-248,220],[248,-220],[-136,-230],[136,230]),{id:n,name:i?"Широкая долина":"Пограничный округ",extent:e,bound:e-1,fog:i?640:768,span:i?640:768,base:e-18,hub:r,river:i,maxZoom:i?180:220,crossings:[-t,0,t],bridges:i?[-t,t]:[],allies:2,roads:[[0,-e+12,0,e-12],[-t,-r,-t,r],[t,-r,t,r],[-e+18,s,e-18,s],[-e+18,-s,e-18,-s],[-t,0,t,0],[-84,-r,-84,r],[84,-r,84,r],[0,r,-t,s],[0,r,t,s],[0,-r,-t,-s],[0,-r,t,-s],[-t,s,-84,0],[t,-s,84,0]],villages:o,sites:["Южный штаб","Северный штаб","Западный плацдарм","Центральный узел","Восточный плацдарм","Южный арсенал · боеприпасы","Южный парк · топливо","Северный арсенал · боеприпасы","Северный парк · топливо"],sectors:[{x:0,z:r,resource:"manpower"},{x:0,z:-r,resource:"manpower"},{x:-t,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:t,z:0,resource:"victory"},{x:-84,z:s,resource:"ammo"},{x:84,z:s,resource:"fuel"},{x:84,z:-s,resource:"ammo"},{x:-84,z:-s,resource:"fuel"}],links:Ld.map(([a,l])=>[a,l]),description:i?"Огромная карта 512 × 512 м: два моста, центральный брод, 14 поселений, поля и три направления наступления. Девять связанных секторов; дальние маршруты делают транспорт особенно полезным.":"Огромная карта 640 × 640 м: 18 поселений, лесополосы, диагональные дороги и широкие обходы без реки. Девять связанных секторов и три передовые позиции."}}function Of(n,e,t){const i=e-24,r=e===120?52:68;return{id:n,name:n==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:n==="farmland",crossings:[-t,0,t],bridges:n==="farmland"?[-t,t]:[],allies:2,roads:[[0,-e+8,0,e-8],[-t,-i,-t,i],[t,-i,t,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-t,0,t,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-t-15,r],[t+15,-r],[-t+20,-r],[t-20,r],[-22,i-7],[22,-i+7],[-t-15,-22],[t+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-t,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:t,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:Ld.map(([s,o])=>[s,o]),description:n==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const Dd=new WeakMap,Be=n=>Dd.get(n)??Yt.crossing;function Rs(n,e){return Dd.set(n,typeof e=="string"?Yt[e]:e),n}const Os=(n,e)=>Rs(e,Be(n)),Z0=n=>[{x:0,z:n.base},{x:0,z:-n.base}];class K0{items=[];serial=0;get length(){return this.items.length}less(e,t){return e.value.f<t.value.f||e.value.f===t.value.f&&e.serial<t.serial}push(e){const t={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(t);r>0;){const s=r-1>>1;if(!this.less(t,i[s]))break;i[r]=i[s],r=s}i[r]=t}pop(){const e=this.items,t=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return t.value}}const F=(n,e)=>({x:n,z:e}),A=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Le(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function Du(n,e,t=0,i=Yt.crossing){return i.river&&Math.abs(e)<2.7+t&&!i.crossings.some(r=>Math.abs(n-r)<=(i.bridges.includes(r)?3.4:3)-t)}function Ud(n){let e=Le(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Le(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function zd(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const wi=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function ht(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const h of t){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||i&&t[i.index]===h&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===h&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const f=h.x-n.x,p=h.z-n.z,d=h.w/2,g=h.d/2;if(!s&&Math.abs(f)>=d||!o&&Math.abs(p)>=g)continue;const _=s?(f-Math.sign(s)*d)/s:0,v=s?(f+Math.sign(s)*d)/s:1,u=o?(p-Math.sign(o)*g)/o:0,m=o?(p+Math.sign(o)*g)/o:1;if(Math.max(0,_,u)<Math.min(1,v,m))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(A(n,e)*2),l=Le(n.x,n.z)+1.5,c=Le(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(Le(n.x+f*s,n.z+f*o)>l+(c-l)*f)return!1}return!0}const Bf=new WeakMap,J0=[];function nl(n,e,t){if(t>2||e.length<12)return e;let i=Bf.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},Bf.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??J0}function xt(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=Be(e).bound&&!Du(n.x,n.z,t,Be(e))&&!nl(n,e,t).some(i=>i.hp>0&&wi(n,i,t))}function il(n,e){return e.some(t=>A(t,n)<(t.clearance??.95))}function pr(n,e,t=[],i=.32,r){const s=Math.round(n.x),o=Math.round(n.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;const f=F(s+c,o+h);xt(f,e,i)&&!il(f,t)&&(!l||A(f,n)<A(l,n)||r&&A(f,n)===A(l,n)&&A(f,r)<A(l,r))&&(l=f)}if(l)return l}return n}function bi(n,e,t,i=.32,r=1/0){const s=d=>d.z*1024+d.x,o=pr(n,t,[],i),a=r===1/0?0:A(n,o);if(a>r)return[];e=pr(e,t,[],i);const l=new K0,c=new Map,h=new Map([[s(o),a]]);let f=o;for(l.push({p:o,g:a,f:a});l.length;){const{p:d,g}=l.pop();if(!(g>h.get(s(d)))){if(A(d,e)<A(f,e)&&(f=d),A(f,e)<.72||i<1&&g>A(n,e)+22&&A(f,e)<6)break;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++){const u=F(d.x+_,d.z+v),m=g+Math.hypot(_,v);r!==1/0&&m+A(u,e)>r||(h.get(s(u))??1/0)<=m||!xt(u,t,i)||_*v&&(!xt(F(d.x,u.z),t,i)||!xt(F(u.x,d.z),t,i))||(c.set(s(u),d),h.set(s(u),m),l.push({p:u,g:m,f:m+A(u,e)}))}}}let p=[];for(;c.has(s(f));)p.unshift(f),f=c.get(s(f));return A(n,o)>.42&&p.unshift(o),p}function Q0(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(e.engineer?.job&&!r)o=1;else if((e.mortar&&e.mortar.setup>0||e.atGun&&e.atGun.setup>0)&&!r)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=nl(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&wi(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),h=Math.cos(n.angle);e.men.some(f=>f!==n&&f.hp>0&&Math.abs((f.x-n.x)*h-(f.z-n.z)*c)<.48&&Math.abs((f.x-n.x)*c+(f.z-n.z)*h)<1.85)&&(o=1);for(const f of[-1,-.5,.5])if(!xt(F(n.x+f*c,n.z+f*h),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function Nd(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function em(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function co(n){return em(n.pose)+(n.port?n.port.floor-Le(n.x,n.z):0)}function xc(n){return n.port?{...F(n.x,n.z),port:n.port}:F(n.x,n.z)}const Hi=9,rl=79,$n={min:.74,width:.55},Cs=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],tm=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],nm=n=>n===1?"heavy":"destroyer",Ps=(n,e)=>e==="carrier"||n===2&&e==="scout",im={armor:tm,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function Qe(n,e="armor"){return n===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:n===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:im[e][n]}const Uu=n=>n==="scout"?40:30,We=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,er={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4,mortar:4,atGun:5,engineer:4},zu={atGun:{splash:1.4,damage:20,blast:32},mortar:{splash:3,damage:52,blast:48},heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},gi={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},Tn=gi.spread+zu.barrage.splash,rm={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},sm=1.2;function El(n,e,t,i){const r=e-n;if(Math.abs(r)<1e-12)return n>t&&n<i?[-1/0,1/0]:[1,0];const s=(t-n)/r,o=(i-n)/r;return[Math.min(s,o),Math.max(s,o)]}function cr(n,e,t,i,r=()=>!1){const s=Be(t);if(Math.max(Math.abs(e.x),Math.abs(e.z))>s.bound)return!1;if(s.river){const[f,p]=El(n.z,e.z,-2.7-i,2.7+i),d=Math.max(0,f),g=Math.min(1,p);if(g>d+1e-10){const _=n.x+(e.x-n.x)*d,v=n.x+(e.x-n.x)*g;if(!s.crossings.some(u=>{const m=(s.bridges.includes(u)?3.4:3)-i;return Math.abs(_-u)<=m&&Math.abs(v-u)<=m}))return!1}}const o=Math.min(n.x,e.x),a=Math.max(n.x,e.x),l=Math.min(n.z,e.z),c=Math.max(n.z,e.z),h=nl(F((n.x+e.x)/2,(n.z+e.z)/2),t,i+A(n,e)/2);for(const f of h){if(f.hp<=0||a<=f.x-f.w/2-i||o>=f.x+f.w/2+i||c<=f.z-f.d/2-i||l>=f.z+f.d/2+i)continue;const[p,d]=El(n.x,e.x,f.x-f.w/2-i,f.x+f.w/2+i),[g,_]=El(n.z,e.z,f.z-f.d/2-i,f.z+f.d/2+i);if(Math.min(1,d,_)>Math.max(0,p,g)+1e-10)return!1}return!r(n,e)}function om(n,e,t,i,r,s=()=>!1){for(;e.length&&A(n,e[0])<.19&&(!e[1]||cr(n,e[1],i,r));)e.shift();const o=Math.min(5,2.2+Math.abs(t)*.45);let a=0;for(let l=1;l<Math.min(e.length,7)&&!(A(n,e[l])>o);l++)a=l;for(let l=a;l>0;l--)if(cr(n,e[l],i,r,s)){e.splice(0,l);break}return e[0]}function am(n,e,t,i,r=i){const s=Math.abs(t);return s>=1.4?0:Math.min(n*Math.cos(s)**2,Math.sqrt(8*Math.max(0,r-.02)),e*i/(2*Math.max(.05,Math.sin(s))))}function lm(n,e){if(!e.length)return 0;let t=n,i=0;const r=e[0].x-n.x,s=e[0].z-n.z,o=Math.hypot(r,s);for(const a of e){const l=a.x-t.x,c=a.z-t.z,h=Math.hypot(l,c);if(i&&(l*r+c*s<=0||Math.abs(l*s-c*r)>.06*h*o))break;i+=h,t=a}return i}function cm(n,e,t){const i=t.x-e.x,r=t.z-e.z,s=Math.max(0,Math.min(1,((n.x-e.x)*i+(n.z-e.z)*r)/(i*i+r*r||1)));return Math.hypot(n.x-e.x-i*s,n.z-e.z-r*s)}function Fd(n="armor",e){const t=rm[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=sm}const Gf=new WeakMap;function vr(n,e="armor"){let t=Gf.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},Gf.set(n,t));let i=t.types.get(e);return i||(i=Os(n,n.filter(r=>!Fd(e,r))),t.types.set(e,i)),i}function Ei(n,e,t,i,r,s=1/0){const o=vr(t,i),a=bi(n,e,o,r,s),l=pr(n,o,[],r);if(A(n,l)>.19&&(!a.length||A(a[0],l)>.001)&&A(n,l)<=s&&a.unshift(l),a.length&&!cr(n,a[0],o,r-.12)){const c=a[0],f=[F(n.x,c.z),F(c.x,n.z)].find(p=>A(n,p)>.001&&cr(n,p,o,r-.12)&&cr(p,c,o,r-.12));f&&a.unshift(f)}if(s!==1/0){let c=n,h=0;for(const f of a)h+=A(c,f),c=f;if(h>s+1e-8)return[]}return a}function da(n,e){if(!e)return n;const t=n.x-e.origin.x,i=n.z-e.origin.z;return F(t*e.forward.z-i*e.forward.x,t*e.forward.x+i*e.forward.z)}function um(n,e){return F(e.origin.x+n.x*e.forward.z+n.z*e.forward.x,e.origin.z-n.x*e.forward.x+n.z*e.forward.z)}function Hf(n){const e=n.men[0],t=e.route.find(r=>A(e,r)>1)??e.route.at(-1);if(!t)return;const i=A(e,t);return i>.1?F((t.x-e.x)/i,(t.z-e.z)/i):void 0}function Tl(n,e,t){const i=n.men[0],r=Hf(n),s=n.vehicle;if(!r)return!1;const o=e.find(S=>{if(S===n||S.team!==n.team||!S.vehicle||S.vehicle.traffic||S.vehicle.repair||(S.vehicle.trafficDelay??0)>0||S.men[0].hp<=0)return!1;const T=S.men[0],C=Hf(S),b=A(i,T),E=We(s.kind)+We(S.vehicle.kind);return!!C&&b<E+3&&b>.1&&r.x*C.x+r.z*C.z<-.85&&((T.x-i.x)*r.x+(T.z-i.z)*r.z)/b>.85&&Math.abs((T.x-i.x)*r.z-(T.z-i.z)*r.x)<Math.min(We(s.kind),We(S.vehicle.kind))&&(n.goal.x-T.x)*r.x+(n.goal.z-T.z)*r.z>1});if(!o)return!1;const a=n.id>o.id?n:o,l=a===n?o:n,c=a.men[0],h=l.men[0],f=We(a.vehicle.kind),p=A(c,h),d={origin:F((c.x+h.x)/2,(c.z+h.z)/2),forward:F((c.x-h.x)/p,(c.z-h.z)/p)},g=e.filter(S=>S!==a&&S!==l&&S.team===n.team&&S.vehicle),_=Os(t,[...t,...g.map(S=>({x:S.men[0].x,z:S.men[0].z,w:2*(We(S.vehicle.kind)+.24),d:2*(We(S.vehicle.kind)+.24),kind:"hull",hp:1}))]),v=Math.ceil(f+We(l.vehicle.kind)+.7);let u,m=[],x=1/0;const y=S=>xt(S,vr(t,a.vehicle.kind),f)&&!e.some(T=>T.team===n.team&&!T.vehicle&&T.carrier==null&&T.men.some(C=>C.hp>0&&A(C,S)<f+.5))&&!g.some(T=>A(S,T.men[0])<f+We(T.vehicle.kind)+.3||T.vehicle.traffic&&A(S,T.vehicle.traffic.bay)<f+We(T.vehicle.kind)+.3);for(const S of[-1,1])for(const T of[4,8,12,16,20]){const C=um(F(S*v,T),d);if(!y(C))continue;const b=Ei(c,C,_,a.vehicle.kind,f,28),E=b.at(-1);if(!E||!y(E)||A(E,C)>.5||b.some(I=>da(I,d).z<-.1))continue;const L=b.length+A(c,C);L<x&&(u={...E},m=b,x=L)}if(!u)return a.vehicle.trafficDelay=1,!1;a.vehicle.traffic={other:l.id,lane:0,goal:{...a.goal},bay:u,sign:1,reverse:a.vehicle.reverse,phase:"back",elapsed:0,frame:d},c.route=m;const M=m[0]??u;return a.vehicle.reverse=(M.x-c.x)*Math.sin(c.angle)+(M.z-c.z)*Math.cos(c.angle)<0,n===l}function xr(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function Vf(n,e,t){return Os(e,[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=We(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function Wf(n,e,t){xr(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??Ei(n.men[0],n.goal,e,n.vehicle.kind,We(n.vehicle.kind))}function fm(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=We(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+We(e.vehicle.kind)+.7),h=r.filter(u=>u!==n&&u!==e&&u.team===n.team&&u.vehicle),f=Os(t,[...t,...h.map(u=>({x:u.men[0].x,z:u.men[0].z,w:2*We(u.vehicle.kind),d:2*We(u.vehicle.kind),kind:"hull",hp:1}))]),p=u=>h.some(m=>{const x=a+We(m.vehicle.kind)+.3;return A(u,m.men[0])<x||m.vehicle.traffic&&A(u,m.vehicle.traffic.bay)<x});let d,g=[],_=1/0;for(const u of[-1,1])for(const m of[5,7,9,11]){const x=F(i+u*c,l*m);if(p(x)||!xt(x,vr(t,s.kind),a))continue;const y=Ei(o,x,f,s.kind,a);if(A(y.at(-1)??o,x)>.5||y.some(S=>S.z*l<0))continue;const M=y.length+A(o,x);M<_&&(_=M,d=x,g=y)}if(!d)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:d,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=g;const v=g[0]??d;return s.reverse=(v.x-o.x)*Math.sin(o.angle)+(v.z-o.z)*Math.cos(o.angle)<0,!0}function hm(n,e,t,i){const r=n.vehicle,s=n.men[0],o=We(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(A(r.recovery,n.goal)>.1||A(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!n.marchContact&&!r.repair&&r.trafficDelay<=0&&(s.route=Ei(s,n.goal,Vf(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const d=e.find(g=>g.id===a.other&&g.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,A(n.goal,a.goal)>.1||!d||d.men[0].hp<=0||r.repair||a.elapsed>28)return Wf(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&A(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const g=da(d.men[0],a.frame).z*a.sign>=da(a.bay,a.frame).z*a.sign+We(d.vehicle.kind)-.1;if(a.retry<=0&&(g||!d.men[0].route.length)&&A(s,d.men[0])>o+We(d.vehicle.kind)+.3){a.retry=.35;const _=Ei(s,n.goal,Vf(n,t,e),r.kind,o),v=_.find(u=>Math.abs(da(u,a.frame).z)<3);if(v&&(a.frame||Math.abs(v.x-a.lane)<3)&&A(_.at(-1)??s,n.goal)<.75)return Wf(n,t,_),!1}return!0}return!1}if(e.find(d=>d.men[0].hp>0&&d.vehicle?.traffic?.other===n.id&&d.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0)return!1;if(Math.abs(s.z)>7)return Tl(n,e,t);const c=Be(t).crossings.find(d=>Math.abs(s.x-d)<2);if(c==null)return Tl(n,e,t);const h=e.find(d=>d!==n&&d.team===n.team&&d.vehicle&&!d.vehicle.traffic&&(d.vehicle.trafficDelay??0)<=0&&!d.vehicle.repair&&d.men[0].hp>0&&d.men[0].route.length&&Math.abs(d.men[0].x-c)<2&&d.men[0].z*s.z<0&&s.z*n.goal.z<0&&d.men[0].z*d.goal.z<0&&(n.goal.z-s.z)*(d.goal.z-d.men[0].z)<0&&A(s,d.men[0])<o+We(d.vehicle.kind)+3);if(!h)return Tl(n,e,t);const f=n.id>h.id?n:h,p=f===n?h:n;return fm(f,p,t,c,e)?n===p:(f.vehicle.trafficDelay=1,!1)}const dm=2.56,kd=new WeakMap;function Xf(n,e,t){const i=Math.abs(t)<1e-5?0:e*Math.sign(t)/Math.max(.06,Math.abs(t));kd.set(n,Math.max(-.25,Math.min(.25,i)))}function pm(n,e){const t=kd.get(n)??0;return Math.atan2(dm*t,1-e*t)}function mm(n,e,t,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(n.level!==2)return o.coverMove=void 0,!1;const l=t.filter(x=>x.vehicle&&Qe(_e(x),x.vehicle.kind).penetration>0),c=x=>l.some(y=>{const M=y.men[0],S=We(o.kind)+.4;return[x,F(x.x+S,x.z),F(x.x-S,x.z),F(x.x,x.z+S),F(x.x,x.z-S)].some(T=>ht(T,M,n.blocks))}),h=o.coverMove;if(h){if(!h.service&&h.until>n.time&&n.blocks[h.block]?.hp>0&&A(e.goal,h.point)<1.3&&s(h.point)&&!a.route.some(x=>n.shells.some(y=>y.kind==="barrage"&&y.age>0&&A(x,y.from)<Tn+1))&&!c(h.point)&&(a.route.length||A(a,h.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||n.time<(o.coverAfter??0))return!1;const f=Qe(_e(e),o.kind),p=f.penetration*($n.min+$n.width*.5),d=l.filter(x=>{const y=x.men[0],M=Qe(_e(x),x.vehicle.kind);return y.hp>f.damage&&A(a,y)<M.range+2&&ht(a,y,n.blocks)&&M.armor[Bs(y,a)]>p}).sort((x,y)=>A(a,x.men[0])-A(a,y.men[0]))[0];if(!d)return!1;o.coverAfter=n.time+5;const g=n.blocks.map((x,y)=>({b:x,index:y})).filter(({b:x})=>x.kind==="house"&&x.hp>0&&A(a,x)<24).sort((x,y)=>A(a,x.b)-A(a,y.b)).slice(0,6),_=[];for(const{b:x,index:y}of g){const M=[];for(const T of[We(o.kind)+1.5,We(o.kind)+4])for(const C of[-1,0,1])for(const b of[-1,0,1])(C||b)&&M.push(F(x.x+C*(x.w/2+T),x.z+b*(x.d/2+T)));const S=A(x,d.men[0]);if(S>.1)for(const T of[1.5,4,7]){const C=Math.hypot(x.w,x.d)*.5+We(o.kind)+T;M.push(F(x.x+(x.x-d.men[0].x)*C/S,x.z+(x.z-d.men[0].z)*C/S))}for(const T of M){const C=F(Math.round(T.x),Math.round(T.z)),b=A(a,C);b<2||b>22||A(C,d.men[0])<8||c(C)||!s(C)||t.some(E=>!E.vehicle&&O(E).some(L=>A(C,L)<Hi+1.5))||_.push({point:C,block:y,cost:b+A(C,e.goal)*.15})}}_.sort((x,y)=>x.cost-y.cost);let v=0,u=!1;const m=_.slice(0,3).find(x=>{const y=Ei(a,x.point,n.blocks,o.kind,We(o.kind),24);if(!y.length||A(y.at(-1),x.point)>.1)return!1;let M=0,S=0,T=0,C=a.angle,b=a;const E=Math.cos(Math.atan2(y[0].x-a.x,y[0].z-a.z)-a.angle)<-.5;for(const L of y){const I=Math.atan2(L.x-b.x,L.z-b.z)+(E?Math.PI:0),U=Math.abs(fn(I-C));if(C=I,T+=U/f.turn,U>.1&&S++,M+=A(b,L),b=L,A(L,d.men[0])<Math.min(A(a,d.men[0]),8)-.25||n.shells.some(B=>B.kind==="barrage"&&B.age>0&&A(L,B.from)<Tn+1))return!1}return v=Math.max(8,4+M/(f.speed*(E?.53:1))+T+S*.6),u=E,M<=24&&v<=22});return m?(dt(e,m.point,n.blocks),o.reverse=u,o.coverMove={point:{...e.goal},block:m.block,until:n.time+v},o.coverAfter=n.time+v+10,!0):!1}function Pa(n,e,t){const i=e.vehicle,r=O(e)[0];if(!n.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=Qe(_e(e),i.kind),a=We(i.kind),l=vr(n.blocks,i.kind),c=n.shells.filter(m=>m.kind==="barrage"&&m.age>0).map(m=>m.from),h=m=>xt(m,l,a)&&!c.some(x=>A(m,x)<Tn+1)&&!n.squads.some(x=>x!==e&&(x.vehicle?A(m,x.men[0])<a+We(x.vehicle.kind)+.3:O(x).some(y=>A(m,y)<a+.5))),f=m=>{if(!h(m))return!1;const x=Math.ceil(A(r,m)*2);for(let y=1;y<=x;y++){const M=F(r.x+(m.x-r.x)*y/x,r.z+(m.z-r.z)*y/x);if(!xt(M,l,a)||c.some(S=>A(M,S)<Tn+1))return!1}return!0};if(mm(n,e,t,f,!s,h))return!0;if(s)return!1;const p=t.filter(m=>{const x=O(m)[0];if(!m.vehicle||!x||!ht(r,x,n.blocks)||A(r,x)>o.range+3)return!1;const y=Qe(_e(m),m.vehicle.kind);return y.penetration>0&&y.armor[Bs(x,r)]<=o.penetration*($n.min+$n.width)}).sort((m,x)=>A(r,m.men[0])-A(r,x.men[0]))[0];if(!p)return!1;const d=p.men[0],g=A(r,d),_=o.range-1;if(g<.1)return!1;let v,u=!1;if(g<_-2){const m=Math.min(6,_-g);v=F(r.x+(r.x-d.x)*m/g,r.z+(r.z-d.z)*m/g),u=!0}else g>o.range-.8&&(v=F(d.x+(r.x-d.x)*_/g,d.z+(r.z-d.z)*_/g));if(v&&f(v))(A(e.goal,v)>1.3||!r.route.length)&&dt(e,v,n.blocks),i.reverse=u;else{if(g>o.range)return!1;r.route=[],e.goal=F(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(d.x-r.x,d.z-r.z),e.target=p.id,!0}function Ia(n,e,t){return t.find(i=>i.vehicle&&A(te(i),e)<Qe(_e(i),i.vehicle.kind).range&&ht(te(i),e,n.blocks))}function Nu(n,e,t,i=[]){const r=[...i];for(const s of[-3,0,3])for(const o of[-3,0,3])r.push(F(e.x+s,e.z+o));return t.filter(s=>s.vehicle&&r.some(o=>A(te(s),o)<Qe(_e(s),s.vehicle.kind).range&&ht(te(s),o,n.blocks)))}function Fu(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=i.index>=5?Nu(n,n.supply.nodes[i.index],t,O(e))[0]:Ia(n,n.supply.nodes[i.index],t);if(r){const o=te(r);i.last={...F(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||Yn(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function La(n){return n.xp>=12?2:n.xp>=5?1:0}function gm(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=La(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function vm(n){return(1+.045*La(n))*(.7+.3*n.morale)}function pn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function xm(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){pn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&A(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function _c(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function _m(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=_c(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==_c(i)&&n.revision++}!Du(e.x,e.z,0,Be(n.blocks))&&(!Be(n.blocks).river||Math.abs(e.z)>3.6)&&!n.craters.some(i=>A(e,i)<1.45)&&(n.craters.push(F(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function sl(n,e,t){const i=Math.ceil(A(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=F(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&wi(o,a,.06))||Le(o.x,o.z)>Le(n.x,n.z)*(1-s)+Le(e.x,e.z)*s+1.4)return o}return F(e.x,e.z)}function Od(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||Ps(_e(n),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>Be(t).bound)return;const s=sl(r,e,t),o=A(r,s);return{hit:s,distance:o,blocked:A(s,e)>.01,valid:o>=3&&o<=Qe(_e(n),i.kind).range}}function Mm(n,e,t){const i=n.vehicle,r=n.men[0],s=Od(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return n.marchContact=void 0,xr(n),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function ym(n,e,t,i){const r=te(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||A(r,a)>8||A(a,i)>12)continue;const l=a.w>a.d?F(a.x,a.z+Math.sign(r.z-a.z)):F(a.x+Math.sign(r.x-a.x),a.z);if(!xt(l,n.blocks)||!ht(l,t,n.blocks)||A(l,t)>Cs[_e(e)].range-1||go(l,t,n.blocks)<.35)continue;const c=A(r,l)+A(l,i)*.4;c<o&&(s=a,o=c)}return s}function wl(n,e,t,i,r=!1){if(!n.level||!t.length||e.vehicle)return!1;const s=te(e);let o,a=1/0;for(const h of t){const f=te(h),p=A(s,f);if(p>(h.vehicle?8:15)||!O(e).some(g=>ht(g,f,n.blocks)))continue;const d=p+(h.vehicle?-5:O(h).length);d<a&&(a=d,o=h)}if(!o)return!1;const l=te(o);if(!r&&n.time<e.holdUntil)return e.target=o.id,!0;if(!r&&(n.time<e.nextHold||A(s,i)<3.4))return!1;const c=o.vehicle?void 0:ym(n,e,l,i);if(c)dt(e,c,n.blocks);else{if(o.vehicle&&A(l,s)>7)return!1;for(const h of O(e))h.route=[];e.goal=s}return e.target=o.id,e.holdUntil=n.time+(c?6:3),e.nextHold=e.holdUntil+4,!0}function Bd(n,e,t){const i=sl(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&O(r).some(s=>A(s,i)<3.4))}function Mc(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=te(e),s=e.team?-1:1;if(A(r,i)>13||r.z*s<-2)return!1;const o=O(e),a=o[0],l=t.filter(_=>{if(!_.vehicle)return!1;const v=_.men[0],u=Qe(_e(_),_.vehicle.kind).range;return A(v,i)<u&&ht(v,i,n.blocks)||o.some(m=>A(m,v)<u&&ht(m,v,n.blocks))});if(!l.length)return!1;const c=l.filter(_=>Qe(_e(_),_.vehicle.kind).armor[Bs(_.men[0],a)]<rl*($n.min+$n.width)),h=c.find(_=>A(a,_.men[0])<=Hi&&ht(a,_.men[0],n.blocks));if(h&&a.cool<=.5){pn(e);for(const _ of o)_.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&A(a,c[0].men[0])<Hi+4&&A(i,c[0].men[0])<Hi-1)return!1;let f,p=-1/0;for(const _ of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const v of[14,18,22]){const u=F(Math.sign(i.x)*_,s*v);if(!xt(u,n.blocks,1.5))continue;const x=Math.min(...l.map(y=>{const M=y.men[0],S=A(M,u);return S+(ht(M,u,n.blocks)?S>Qe(_e(y),y.vehicle.kind).range?12:0:30)}))-A(u,r)*1.1;x>p&&(f=u,p=x)}if(!f)return!1;dt(e,f,n.blocks),e.regroupUntil=n.time+5;const d=i.x<0?2:4,g=n.supply?.nodes[e.team];return g?.owner===e.team&&!g.contested&&n.supply?.nodes[d].owner!==e.team&&o.length>=3&&e.fordTask?.index!==d&&(e.fordTask={index:d,until:n.time+22}),Fu(n,e,t),!0}function Da(n,e,t,i,r="armor",s=n){const o=xi(n,t,i,e,!1,s);return o.men=[{...o.men[0],x:t,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function fn(n){return Math.atan2(Math.sin(n),Math.cos(n))}function pa(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function Sm(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||A(i,e)<.75?!1:(n.marchContact=void 0,xr(n),t.coverMove=void 0,i.route=[],n.goal=F(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function bm(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Qe(_e(n),r.kind),a=s.angle,l=r.kind==="scout"&&_e(n)===2;r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const c=hm(n,t,e,i),h=vr(e,r.kind),f=We(r.kind);let p=om(s,s.route,r.speed,h,f-.12,(m,x)=>t.some(y=>y!==n&&y.vehicle&&cm(y.men[0],m,x)<f+We(y.vehicle.kind)+.16)),d=0;if(!p&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=pa(s.angle,s.angle+fn(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(fn(r.facing-s.angle))<1e-6&&(r.facing=void 0),p&&!c){const m=Math.atan2(p.x-s.x,p.z-s.z)+(r.reverse?Math.PI:0),x=fn(m-s.angle);s.angle=pa(s.angle,s.angle+x,o.turn*i*(r.tracks?.42:1));const y=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);d=am(y,o.turn*(r.tracks?.42:1),x,A(s,p),lm(s,s.route))*(r.reverse?-1:1)}_e(n)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,fn(r.turret-s.angle)))),r.speed=pa(r.speed,d,i*(Math.abs(d)>Math.abs(r.speed)?2.2:6));const g=Math.sign(r.speed)*Math.min(Math.abs(r.speed*i),p?A(s,p):1/0),_=F(s.x+Math.sin(s.angle)*g,s.z+Math.cos(s.angle)*g),v=t.find(m=>m!==n&&m.vehicle&&A(m.men[0],_)<f+We(m.vehicle.kind)+.12&&A(m.men[0],_)<A(m.men[0],s));if(s.walk=0,!cr(s,_,h,f-.12)||v){if(r.speed=0,l&&Xf(r,0,0),++r.blocked>=6&&!n.marchContact){const m=v?Os(e,[...e,{...F(v.men[0].x,v.men[0].z),w:2*(We(v.vehicle.kind)+.24),d:2*(We(v.vehicle.kind)+.24),kind:"hull",hp:1}]):e;v&&(r.recovery={...n.goal}),s.route=Ei(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,m,r.kind,f),r.blocked=0}return[]}r.blocked=0;const u=[];if(Math.abs(g)>1e-4)for(const m of e)m.hp>0&&Fd(r.kind,m)&&wi(_,m,f-.12)&&(m.hp=0,u.push(m));return Object.assign(s,_),s.walk=Math.abs(r.speed),s.phase+=g,l&&Xf(r,s.angle-a,g),u}function Bs(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function Gd(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=Qe(_e(n),o.kind).armor[Bs(s,e)];if(t*($n.min+r()*$n.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const Hd=n=>Math.max(.1,n/55);function Vd(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=Hd(A(n,o));o=F(e.x+r*l,e.z+s*l)}return o}function Em(n,e,t){const i=e.vehicle,r=e.men[0],s=Qe(_e(e),i.kind);if(i.repair)return;const o=Ps(_e(e),i.kind),a=_e(e)===2&&i.kind==="destroyer";let l,c,h=1/0,f;for(const v of n.side(1-e.team))for(const u of O(v)){if(o&&v.vehicle)continue;const m=A(r,u),x=m-(v.vehicle?18:0)-(v.id===e.target?40:0);m<s.range&&x<h&&ht(r,u,n.blocks)&&(h=x,f=u,l=u,c=v)}if(i.aim?f=i.aim:l&&!o&&l.walk>.1&&(f=Vd(r,l,(c?.vehicle?.speed??0)<0)),!f)return;const p=Math.atan2(f.x-r.x,f.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=p),i.turret=r.angle+Math.max(-.14,Math.min(.14,fn(i.turret-r.angle))));const d=fn(p-i.turret);if(i.turret=pa(i.turret,i.turret+d,s.slew*t*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,fn(i.turret-r.angle)))),Math.abs(a?fn(p-i.turret):d)>.07||r.cool>0)return;if(o&&c&&l){const v=go(l,r,n.blocks),u=n.random()<(r.walk>.2?.24:.51)*(1-v)*Nd(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-v)),u&&(l.hp-=s.damage,l.hit=.16),n.shots.push({from:F(r.x,r.z),to:F(l.x,l.z),muzzle:1.98,chest:co(l)-.1,age:0,hit:u}),r.cool=s.delay*(i.gun?1.7:1);return}const g=(.012+r.walk*.012)*A(r,f);let _=F(f.x+g*(n.random()*2-1),f.z+g*(n.random()*2-1));if(!(!i.aim&&Bd(n,e,_))){if(i.aim){if(r.walk>.1)return;_=i.aim,i.aim=void 0}_=sl(r,_,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:F(r.x,r.z),to:_,age:0,kind:i.kind,duration:Hd(A(r,_)),team:e.team,army:_e(e)}),n.shots.push({from:F(r.x,r.z),to:_,hit:!1,age:0,kind:"cannon"})}}function Tm(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage"||e.kind==="mortar",o=zu[e.kind??"armor"],a=e.kind==="atGun"?Mr[e.army??n.armies[r]]:Qe(e.army??n.armies[r],s?void 0:e.kind);let l=!1;for(let h of n.squads)for(let f of O(h)){const p=A(f,i);h.vehicle?s&&p<(e.kind==="mortar"?2:gi.armorRadius)?(f.hp=Math.max(0,f.hp-Math.round(e.kind==="mortar"?6*(1-p/2):gi.armorDamage*(1-p/gi.armorRadius))),f.hit=.45,h.vehicle.repair=!1,e.kind!=="mortar"&&p<gi.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!s&&p<We(h.vehicle.kind)+.04&&(l=!Gd(h,t,a.penetration,a.damage,n.random)):p<o.splash&&ht(i,f,n.blocks)&&(f.hp-=(1-p/o.splash)*o.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=n.revision;_m(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function wm(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1;if(Pa(n,e,s))return;const a=o?F(0,r*(Be(n.blocks).hub+3)):F(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&A(i,a)<3){t.repair=!0,i.route=[];return}A(e.goal,a)>1.2&&(dt(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}const ol={range:23,damage:15,mag:24,delay:1.75},Gr=1.6,yc=3.7;function _r(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function ku(n){return n.setup>=Gr&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function ci(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function Am(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=_r(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(ci(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){ci(n);return}if(n.setup<Gr){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,Gr-n.setup))}return n.setup=Math.min(Gr,n.setup+e),n.setup>=Gr&&(n.retrieval=void 0),ku(n)?i:void 0}const Wd=Math.PI/4;function Is(n,e,t){const i=A(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(Wd)-1e-9}function Ua(n,e){const t=n.men.filter(a=>a.hp>0),i=_r(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||A(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&ci(n),n.axis=o,!0}function Rm(n,e,t,i=ol.range){const r=[];for(let s=-32;s<=32;s++){const o=e+s*Wd/32,a=Math.sin(o),l=Math.cos(o),c=f=>F(n.x+f*a,n.z+f*l);let h=i;if(!ht(n,c(h),t)){let f=0;for(let p=0;p<9;p++){const d=(f+h)/2;ht(n,c(d),t)?f=d:h=d}h=f}r.push(c(h))}return r}function Xd(n){return _e(n)===2&&n.vehicle?.kind==="destroyer"}function Cm(n,e,t){const i=O(e),r=e.mg&&i.length>=2?_r(e):void 0;let s,o=1/0;for(const a of n.side(1-e.team))for(const l of O(a))for(const c of i){if(t&&c.cool>.2)continue;const h=c===r,f=e.vehicle?Qe(_e(e),e.vehicle.kind).range:h?ol.range:Cs[_e(e)].range,p=A(c,l);if(e.vehicle&&a.vehicle&&Ps(_e(e),e.vehicle.kind)||p>=f||a.vehicle&&!e.vehicle&&(e.mg||c!==i[0]||p>Hi||Qe(_e(a),a.vehicle.kind).armor[Bs(l,c)]>rl*($n.min+$n.width)))continue;const d=p-(a.id===e.target?e.vehicle?40:35:0)-(e.vehicle&&a.vehicle?18:0);d>=o||!ht(c,l,n.blocks)||e.vehicle&&!Ps(_e(e),e.vehicle.kind)&&Bd(n,e,l)||(o=d,s={unit:a,point:l})}return s}function Pm(n,e){const t=n.vehicle,i=n.men[0],r=e.point,s=Qe(_e(n),t.kind);if(Xd(n))return!0;const o=Math.abs(fn(Math.atan2(r.x-i.x,r.z-i.z)-t.turret));if(o<.12)return!1;const a=o/(s.slew*(t.gun?.36:1)),l=e.unit.vehicle?.speed??r.walk,c=r.x+Math.sin(r.angle)*l*a-(i.x+Math.sin(i.angle)*t.speed*a),h=r.z+Math.cos(r.angle)*l*a-(i.z+Math.cos(i.angle)*t.speed*a);return Math.hypot(c,h)>s.range||Math.abs(fn(Math.atan2(c,h)-t.turret))>o*1.45+.03}function Al(n,e,t){const i=e.marchContact;i&&(dt(e,i.goal,n.blocks,i.bounds),e.byRush=i.rush,e.vehicle&&(e.vehicle.reverse=i.reverse),e.target=i.target,e.nextMarchFire=n.time+t)}function Im(n){if(!(n.tutorial>=0&&n.tutorial<3))for(const e of n.squads){if(e.engineer?.job){e.marchContact=void 0;continue}if(e.atGun){e.marchContact=void 0;continue}if(e.mortar){e.marchContact=void 0;continue}if(e.bounding)continue;let t=e.marchContact;const i=O(e),r=e.vehicle;if(!i.length){e.marchContact=void 0;continue}if(t&&A(e.goal,t.goal)>.1){e.marchContact=void 0;continue}if(e.forceMarch||e.carrier!=null||e.boarding!=null||e.house!=null||e.retrieval||r?.repair||r?.aim){e.marchContact=void 0;continue}if(n.shells.some(a=>a.kind==="barrage"&&a.age>0&&i.some(l=>A(l,a.from)<Tn+(r?.passenger!=null?6.5:0)))||n.time<e.regroupUntil||e.stress>.75||e.morale<.35||!!r?.coverMove||!!r&&i[0].hp<35){t&&Al(n,e,.5);continue}if(r&&(r.traffic||n.squads.some(a=>a.vehicle?.traffic?.other===e.id))){e.marchContact=void 0,e.nextMarchFire=n.time+.5;continue}if(t)for(const a of i)a.route=[],a.walk=0;if(!t&&(!i.some(a=>a.route.length)||n.time<(e.nextMarchFire??0)))continue;if(t&&n.time>=t.until){Al(n,e,.75);continue}if(t&&n.time<t.checkAfter)continue;const o=Cm(n,e,!t);if(!o){t?(t.checkAfter=n.time+.2,n.time-t.lastSeen>=.35&&Al(n,e,.15)):e.nextMarchFire=n.time+.2;continue}if(!t){if(r&&!Pm(e,o)){e.nextMarchFire=n.time+.2;continue}if(!i.some(l=>l.cool<=.2)){e.nextMarchFire=n.time+.2;continue}t={goal:{...e.goal},bounds:e.bounding,rush:e.byRush,reverse:r?.reverse??!1,target:e.target,until:n.time+8,lastSeen:n.time,checkAfter:n.time+.2},pn(e);for(const l of i)l.route=[],l.walk=0;e.marchContact=t}if(t.lastSeen=n.time,t.checkAfter=n.time+.2,e.target=o.unit.id,r&&Xd(e))r.facing=Math.atan2(o.point.x-i[0].x,o.point.z-i[0].z);else if(!r&&e.mg){const a=_r(e);a&&!Is(e.axis,a,o.point)&&Ua(e,o.point)}}}const qd=["81-мм M1","81-мм GrW 34","82-мм миномёт"],zt={minimum:10,range:44,setup:2.5,reload:5.5,ammo:3,spread:2.2,splash:zu.mortar.splash};function Lm(n,e,t,i,r){const s=xi(n,e,t,i,!1,r);return s.men=s.men.slice(0,3),s.strength=3,s.mortar={setup:0,cooldown:0},s}function Yd(n){n.mortar&&(n.mortar.setup=0,n.mortar.aim=void 0)}function Po(n,e,t){if(!e.mortar||n.winner>=0||!n.supply)return"Миномёт недоступен";if(!Number.isFinite(t.x+t.z)||Math.max(Math.abs(t.x),Math.abs(t.z))>Be(n.blocks).bound)return"За границей карты";if(e.carrier!=null||e.boarding!=null||e.house!=null)return"Сначала высадите расчёт";if(O(e).length<2)return"Нужны два бойца";const i=A(O(e)[0],t);return i<zt.minimum?"Слишком близко":i>zt.range?"Вне дальности":Yn(t,n.side(e.team),n.blocks)?e.stress>=.75?"Расчёт подавлен":n.supply.teams[e.team].ammo<zt.ammo?"Не хватает боеприпасов":"":"Нужна видимая область"}function Sc(n,e,t){const i=Po(n,e,t);if(i)return i;e.marchContact=void 0,pn(e),e.target=-1,e.goal=te(e);for(const r of O(e))r.route=[];return e.mortar.aim=F(t.x,t.z),""}function Dm(n,e){const t=e.mortar;return O(e).length<2?"Нужны два бойца":e.boarding!=null?"Посадка":O(e).some(i=>i.route.length||i.walk>.2)?"Перенос":e.stress>=.75?"Подавлен":t.setup<zt.setup?"Установка "+Math.ceil(zt.setup-t.setup)+" с":t.aim?Po(n,e,t.aim)||(t.cooldown>0?"Заряжание "+Math.ceil(t.cooldown)+" с":"Огонь"):"Готов"}function Um(n,e,t){const i=e.mortar,r=O(e);i.cooldown=Math.max(0,i.cooldown-t);for(const f of r)f.hit=Math.max(0,f.hit-t),f.kick=Math.max(0,f.kick-t*5),f.reload=f===r[1]&&i.aim&&i.setup>=zt.setup?Math.min(2.6,i.cooldown):0;if(r.length<2||e.carrier!=null||e.boarding!=null||e.house!=null||r.some(f=>f.route.length||f.walk>.2)){i.setup=0;return}if(e.stress>=.75){i.setup=0;return}const s=e.men.indexOf(r[0]);if(e.gunner!==s&&(e.gunner=s,i.setup=0),i.setup=Math.min(zt.setup,i.setup+t),!i.aim||i.setup<zt.setup||i.cooldown>0||Po(n,e,i.aim))return;const o=r[0],a=n.random()*Math.PI*2,l=Math.sqrt(n.random())*zt.spread,c=Be(n.blocks).bound,h=F(Math.max(-c,Math.min(c,i.aim.x+Math.cos(a)*l)),Math.max(-c,Math.min(c,i.aim.z+Math.sin(a)*l)));n.supply.teams[e.team].ammo-=zt.ammo,i.cooldown=zt.reload*(1+e.stress),o.angle=Math.atan2(i.aim.x-o.x,i.aim.z-o.z),o.kick=1,n.shells.push({kind:"mortar",army:_e(e),team:e.team,from:F(o.x,o.z),to:h,age:0,duration:1.8+A(o,h)/35}),n.shots.push({from:F(o.x,o.z),to:F(o.x,o.z),kind:"cannon",age:0,hit:!1,muzzle:.8})}function Ou(n,e,t=n.contacts(e.team)){const i=O(e)[0];if(!i||e.carrier!=null||e.boarding!=null)return;if(t.find(h=>A(i,te(h))<14)||O(e).length<2){const h=e.team?-1:1,f=F(i.x,Math.min(Be(n.blocks).bound-2,Math.max(-Be(n.blocks).bound+2,i.z+h*12)));!i.route.length&&xt(f,n.blocks)&&dt(e,f,n.blocks),Yd(e);return}const s=t.filter(h=>!h.vehicle).flatMap(O).filter(h=>!Po(n,e,h)&&!n.side(e.team).some(f=>O(f).some(p=>A(p,h)<zt.splash+zt.spread))).sort((h,f)=>A(i,h)-A(i,f))[0];if(s){(!e.mortar.aim||A(e.mortar.aim,s)>2)&&Sc(n,e,s);return}if(e.mortar.aim=void 0,i.route.length)return;const o=n.side(e.team).filter(h=>h!==e&&!h.mortar&&!h.atGun&&!h.mg&&h.carrier==null).sort((h,f)=>A(i,te(h))-A(i,te(f)))[0];if(!o)return;const a=te(o),l=F(a.x,a.z+(e.team?-18:18));if(A(i,l)<6||!xt(l,n.blocks)||Math.max(Math.abs(l.x),Math.abs(l.z))>Be(n.blocks).bound||t.some(h=>A(l,te(h))<18))return;const c=bi(i,l,n.blocks);c.length&&A(c.at(-1),l)<1&&dt(e,l,n.blocks)}function za(n,e){const t=n.player?-1:1;return e==="infantry"?F(-t,15*t):F(4*t,14*t)}function zm(n){const e=n.squads[n.player*2],t=n.squads[4+n.player],i=n.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=te(e),t.men[0].hp=60,t.vehicle.engine=!0,n.recoveryCourse={step:0,infantry:e.id,armor:t.id,replacements:n.supply.teams[n.player].replaced,repairStarted:!1},n.tutorial=0,n.level=0}function Go(n,e,t){return kt(n.supply,n.player,n.player)&&e.carrier==null&&e.house==null&&!O(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&A(te(e),za(n,t))<(t==="infantry"?1.8:.8)}function Nm(n){const e=n.recoveryCourse;if(!e||!n.supply||e.step===9)return;const t=n.squads[e.infantry],i=n.squads[e.armor],r=i.vehicle;if(!(!t.men.some(s=>s.hp>0)||!O(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&A(t.goal,za(n,"infantry"))<1&&(e.step=2),e.step===2&&(Go(n,t,"infantry")?e.step=3:O(t).some(s=>s.route.length)||(e.step=1)),e.step===3&&(Go(n,t,"infantry")?O(t).length===t.men.length&&n.supply.teams[n.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&A(i.goal,za(n,"armor"))<1&&(e.step=6),e.step===6&&(Go(n,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!Go(n,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,n.tutorial=2;return}e.step=r.repair?8:7}}function Fm(n){n.supplyCourse={step:0,firstNew:n.squads.length,unit:-1,enemyScore:n.score[1-n.player]},n.tutorial=0,n.level=0}function km(n){const e=n.supplyCourse,t=n.supply;if(!e||!t||e.step===7)return;const i=t.teams[n.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=n.squads.find(a=>a.id>=e.firstNew&&a.team===n.player&&!a.vehicle&&!a.mg&&O(a).length);o&&(e.unit=o.id,e.step=3)}const r=n.squads[e.unit],s=t.nodes[3];!r||!O(r).length||(e.step===4&&A(r.goal,s)<2&&(e.step=5),e.step===5&&kt(t,n.player,3)&&O(r).some(o=>A(o,s)<=4.4)&&(e.enemyScore=n.score[1-n.player],e.step=6),e.step===6&&(kt(t,n.player,3)?n.score[1-n.player]<e.enemyScore-1&&(e.step=7,n.tutorial=2):e.step=5))}const qf=n=>Yt[n?.worldId??"crossing"].sites,li=n=>Z0(Yt[n?.worldId??"crossing"]),jd=4.4,$d=30,Wn={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},mortar:{men:140,ammo:0,fuel:0,time:14},atGun:{men:160,ammo:0,fuel:0,time:16},engineer:{men:110,ammo:0,fuel:0,time:12},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function Kr(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function Yf(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function Om(n="crossing"){const e=Yt[n];return{worldId:n,nodes:e.sectors?.map((t,i)=>({...Kr(t.x,t.z,i<2?i:-1),resource:t.resource}))??[Kr(0,e.hub,0),Kr(0,-e.hub,1),Kr(e.crossings[0],0),Kr(0,0),Kr(e.crossings[2],0)],teams:[Yf(),Yf()]}}function kt(n,e,t){const i=Yt[n.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=n.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[h,f]of i){const p=h===l?f:f===l?h:-1;p>=0&&!o.has(p)&&a.push(p)}}}return o.has(t)}const r=n.nodes[e];if(r.owner!==e||r.contested)return!1;const s=n.nodes[t];return s.owner!==e||s.contested?!1:t===e||t>=2||n.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function En(n,e,t){return A(t,li(n)[e])<=6||n.nodes.some((i,r)=>kt(n,e,r)&&A(i,t)<=jd+1)}function ma(n,e){return Yt[n.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function Na(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{if(kt(n,e,a))if(a<2)t+=1.1,i+=.22,r+=.2;else{const l=ma(n,a);(!Yt[n.worldId??"crossing"].links||l==="victory")&&s++,t+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:t,ammo:i,fuel:r,flags:s}}function Zd(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?er[r.vehicle.kind??"armor"]:r.engineer?er.engineer:r.atGun?er.atGun:r.mortar?er.mortar:r.mg?er.mg:er.infantry),0)+(t?er[t.unit]:0)}function al(n,e,t,i){if(!n.supply||n.winner>=0)return"Бой завершён";const r=n.supply.teams[e],s=Wn[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="mortar"||t==="atGun"||t==="engineer"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&!vc(n.armies[e],t))return"Другая армия";if(r.queue)return"Штаб занят";if(Zd(n,e)+er[t]>$d)return"Лимит армии";if(t!=="mg"&&t!=="mortar"&&t!=="atGun"&&t!=="engineer"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return"Максимум две машины"}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!O(i).length)return"Выберите подразделение";if(t==="replace"&&i.house!=null)return"Покиньте дом";if(t==="replace"&&(i.vehicle||O(i).length===i.men.length))return"Нужен неполный отряд";if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!En(n.supply,e,te(i)))return"Нужна база или связанный сектор"}return t==="barrage"&&(r.nextBarrage??0)>n.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-n.time)+" с":t==="rally"&&r.nextRally>n.time?"Связь восстанавливается":t==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function tn(n,e,t,i,r){const s=al(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=Wn[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>Be(n.blocks).bound||!Yn(r,n.side(e),n.blocks))return"Нужна видимая цель";o.nextBarrage=n.time+gi.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<gi.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*gi.spread;n.shells.push({kind:"barrage",team:e,from:F(r.x,r.z),to:F(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:gi.delay+c*gi.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="mortar"||t==="atGun"||t==="engineer"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=pr(te(i),n.blocks,n.squads.flatMap(O));i.mg&&i.men[i.gunner]?.hp<=0&&(ci(i),i.gunner=i.men.indexOf(_r(i))),i.men[l]={...xi(e,c.x,c.z,i.id,!1,n.armies[e]).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=O(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(i.marchContact=void 0,xr(i),i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function Bm(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=F(o*r,li(n.supply)[e].z),l=i.unit==="engineer"?Hm(e,a.x,a.z,s,n.armies[e]):i.unit==="atGun"?ag(e,a.x,a.z,s,n.armies[e]):i.unit==="mortar"?Lm(e,a.x,a.z,s,n.armies[e]):i.unit!=="infantry"&&i.unit!=="mg"?Da(e,s,a.x,a.z,i.unit,n.armies[e]):xi(e,a.x,a.z,s,i.unit==="mg",n.armies[e]);if(l.men.every(c=>xt(c,n.blocks,l.vehicle?We(l.vehicle.kind):l.atGun&&c===l.men[0]?Et.radius:.32))&&!n.squads.some(c=>c.men.some(h=>(h.hp>0||c.vehicle)&&l.men.some(f=>A(f,h)<(l.vehicle?We(l.vehicle.kind)+.06:l.atGun&&f===l.men[0]?Et.radius:.45)+(c.vehicle?We(c.vehicle.kind)+.06:c.atGun&&h===O(c)[0]?Et.radius:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function Gm(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(O));for(const o of t.nodes){const[a,l]=i.map(h=>h.some(f=>A(o,f)<=jd));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[Na(t,0),Na(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),Bm(n,o);for(const h of n.side(o))h.vehicle?.repair&&!En(t,o,te(h))&&(h.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}km(n),Nm(n),n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}const Kd=["Тыловой эшелон","Пионеры","Сапёры"],kn={cost:20,seconds:8,reach:6,limit:6,hp:140,repairBonus:2};function Hm(n,e,t,i,r){const s=xi(n,e,t,i,!1,r);return s.men=s.men.slice(0,4),s.strength=4,s.engineer={},s}function Ss(n,e,t=!1){const i=e.engineer,r=i?.job;!i||!r||(r.kind==="sandbags"&&n.supply&&(n.supply.teams[e.team].men+=r.paid),i.job=void 0,i.approach=void 0,t&&(i.interruptedUntil=n.time+3))}function ll(n,e){return!e.engineer||!n.supply||n.winner>=0?"Работа недоступна":e.carrier!=null||e.boarding!=null||e.house!=null?"Сначала выйдите из дома или БТР":O(e).length<2?"Нужны два бойца":e.stress>=.65||O(e).some(t=>t.hit>0)?"Расчёт под огнём":""}function Jd(n,e){const t=te(n),i=Math.abs(e.x-t.x)>Math.abs(e.z-t.z);return{x:e.x,z:e.z,w:i?.65:4,d:i?4:.65,hp:kn.hp,kind:"wall",fieldwork:n.team}}function Qd(n,e,t){const i=Be(n.blocks);return!Number.isFinite(t.x+t.z)||Math.abs(t.x)+t.w/2+.4>i.bound||Math.abs(t.z)+t.d/2+.4>i.bound?"За границей карты":i.river&&Math.abs(t.z)<4.2+t.d/2?"Нельзя строить на переправе":[-1,0,1].some(s=>[-1,0,1].some(o=>Du(t.x+s*t.w/2,t.z+o*t.d/2,.3,i)))?"Нужна сухая земля":Yn(t,n.side(e.team),n.blocks)?n.blocks.some(s=>s.hp>0&&Math.abs(t.x-s.x)<(t.w+s.w)/2+.3&&Math.abs(t.z-s.z)<(t.d+s.d)/2+.3)?"Место занято":[...n.side(e.team),...n.contacts(e.team)].some(s=>O(s).some(o=>Math.hypot(Math.max(0,Math.abs(o.x-t.x)-t.w/2),Math.max(0,Math.abs(o.z-t.z)-t.d/2))<(s.vehicle?We(s.vehicle.kind)+.3:.45)))?"Отойдите от места постройки":n.squads.some(s=>s!==e&&s.team===e.team&&s.engineer?.job?.kind==="sandbags"&&!s.engineer.job.cancelled&&Math.abs(s.engineer.job.point.x-t.x)<4.5&&Math.abs(s.engineer.job.point.z-t.z)<4.5)?"Рядом уже идёт постройка":"":"Нужна видимая область"}function Vm(n,e,t){const i=ll(n,e);return i||(e.engineer.job?"Сначала отмените текущую работу":Number.isFinite(t.x+t.z)?O(e).filter(s=>A(s,t)<=kn.reach).length<2?"Подведите двух бойцов ближе: 6 м":n.blocks.filter(s=>s.fieldwork===e.team).length+n.squads.filter(s=>s.team===e.team&&s.engineer?.job?.kind==="sandbags"&&!s.engineer.job.cancelled).length>=kn.limit?"Лимит укреплений: 6 за бой":n.supply.teams[e.team].men<kn.cost?"Не хватает резервов":Qd(n,e,Jd(e,t)):"За границей карты")}function ep(n){pn(n),n.target=-1,n.marchContact=void 0,O(n).forEach(e=>e.route=[]),n.goal=te(n)}function tp(n,e,t){const i=Vm(n,e,t);if(i)return i;const r=Jd(e,t);return ep(e),n.supply.teams[e.team].men-=kn.cost,e.engineer.approach=void 0,e.engineer.interruptedUntil=void 0,e.engineer.job={kind:"sandbags",point:F(t.x,t.z),vertical:r.d>r.w,progress:0,paid:kn.cost},""}function np(n,e,t){return!t.vehicle||t.team!==e.team||!O(t).length?"Нужна своя повреждённая машина":t.men[0].hp>=100?"Ремонт не требуется":t.men[0].route.length||Math.abs(t.vehicle.speed)>.1?"Сначала остановите машину":O(e).filter(i=>A(i,t.men[0])<=kn.reach).length<2?"Подведите двух бойцов ближе: 6 м":!n.supply||!En(n.supply,e.team,te(e))||!En(n.supply,e.team,t.men[0])?"Нужна база или связанный сектор":n.squads.some(i=>i!==e&&i.engineer?.job?.kind==="repair"&&i.engineer.job.target===t.id&&!i.engineer.job.cancelled)?"У машины уже есть расчёт":""}function ip(n,e,t){const i=ll(n,e)||(e.engineer.job?"Сначала отмените текущую работу":"")||np(n,e,t);if(i)return i;if(!t.vehicle.repair){const r=tn(n,e.team,"repair",t);if(r)return r}return ep(e),e.engineer.approach=void 0,e.engineer.interruptedUntil=void 0,e.engineer.job={kind:"repair",target:t.id},""}function Wm(n,e){const t=new Set;for(const i of n.squads){const r=i.engineer,s=r?.job;if(!(!r||!s)){if(s.cancelled||ll(n,i)||O(i).some(o=>o.route.length||o.walk>.2)){Ss(n,i,!0);continue}for(const o of O(i))o.reload=(n.time*2+o.fireteam*.4)%2.6;if(s.kind==="sandbags"){const o={...s.point,w:s.vertical?.65:4,d:s.vertical?4:.65,hp:kn.hp,kind:"wall",fieldwork:i.team};if(O(i).filter(a=>A(a,s.point)<=kn.reach).length<2||Qd(n,i,o)){Ss(n,i,!0);continue}s.progress+=e*O(i).length/4,s.progress>=kn.seconds&&(n.blocks.push(o),n.revision++,r.job=void 0)}else{const o=n.squads[s.target];if(!o||!o.vehicle?.repair||np(n,i,o)||o.men[0].hit>0||t.has(o.id)){Ss(n,i,o?.men[0].hp!==100);continue}t.add(o.id),o.men[0].hp=Math.min(100,o.men[0].hp+e*kn.repairBonus),o.men[0].hp>=100&&(o.vehicle.engine=o.vehicle.tracks=o.vehicle.gun=o.vehicle.repair=!1,r.job=void 0)}}}}function Xm(n,e){const t=e.engineer;return t.job?.kind==="sandbags"?`Мешки ${Math.floor(Math.min(1,t.job.progress/kn.seconds)*100)}%`:t.job?.kind==="repair"?"Помощь в ремонте":(t.interruptedUntil??0)>n.time?"Работа прервана":O(e).length<2?"Нужны два бойца":"Готов к работе"}function Bu(n,e,t=n.contacts(e.team)){const i=e.engineer;if(i.job)return!0;if(ll(n,e)||t.some(s=>A(te(s),te(e))<14))return i.approach=void 0,!1;const r=n.side(e.team).filter(s=>s.vehicle&&s.men[0].hp<95&&En(n.supply,e.team,s.men[0])&&!s.men[0].route.length).sort((s,o)=>A(te(e),s.men[0])-A(te(e),o.men[0]))[0];if(r&&A(te(e),r.men[0])<30){if(!ip(n,e,r))return!0;const s=F(r.men[0].x+4.5,r.men[0].z);if(A(te(e),r.men[0])>kn.reach&&xt(s,n.blocks))return(!O(e).some(o=>o.route.length)||A(e.goal,s)>2)&&dt(e,s,n.blocks),i.approach=r.id,!0}if(i.approach=void 0,(i.nextWork??0)>n.time)return!1;if(i.nextWork=n.time+5,n.supply?.nodes.some(s=>s.owner===e.team&&!s.contested&&A(te(e),s)<3.5)){const s=te(e),o=F(s.x,s.z+(e.team?1:-1)*4.5);if(!tp(n,e,o))return!0}return!1}function rp(n){return F(0,n.player?-12:12)}function qm(n){const e=Da(n.player,n.squads.length,0,n.player?-30:30,"carrier",n.armies[n.player]);n.squads.push(e),n.transportCourse={step:0,infantry:n.player*2,carrier:e.id},n.tutorial=0,n.level=0}function Ym(n){const e=n.transportCourse;if(!e||e.step===0||e.step===6)return;const t=n.squads[e.infantry],i=n.squads[e.carrier],r=i.vehicle;if(!O(i).length||!t.men.some(o=>o.hp>0))return;e.step===1&&t.boarding===i.id&&(e.step=2),e.step===2&&(t.carrier===i.id?e.step=3:t.boarding==null&&(e.step=1));const s=rp(n);if(e.step===3||e.step===4){if(r.passenger!==t.id){e.step=1;return}e.step===3&&A(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=A(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===t.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||A(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&t.carrier==null&&r.passenger==null&&A(te(t),s)<8&&(e.step=6,n.tutorial=2)}function uo(n,e){const t=n.player?-1:1,i=e==="hull"?F(-6,9):e==="reverse"?F(5,18):F(-2,11);return F(i.x*t,i.z*t)}function jm(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=F(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function Rl(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&A(i,uo(n,t))<2&&r.step++}function $m(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=uo(n,"hull");e.step=Math.abs(fn(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=A(r,uo(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&A(s.from,r)<1&&A(s.to,uo(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}const bs=.62,Gu=1.06;function Zm(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>A(i,o)-A(i,a))){const o=A(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const h=F(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!xt(h,e,.25)||t.some(f=>f.vehicle&&A(f.men[0],h)<1.85)){l=!1;break}}if(l){ci(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[F(i.x,i.z)];return}}}function Km(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),ci(n);return}if(A(i,t)>.16){(!i.route.length||t.lifting)&&ci(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function sp(n,e){const t=te(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&A(t,i)<17).sort((i,r)=>A(t,i)-A(t,r))[0]}function Hr(n,e){return F(n.x+e*(n.w/2+1),n.z)}function Hu(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.mortar||e.atGun||e.carrier!=null||e.house!=null||!O(e).length)return"Вход недоступен";if(n.squads.some(l=>l.house===i&&O(l).length&&l.team===e.team))return"Дом занят";const r=te(e),s=[1,-1].filter(l=>xt(Hr(t,l),n.blocks)).sort((l,c)=>A(r,Hr(t,l))-A(r,Hr(t,c)))[0];if(!s)return"Вход закрыт";const o=Hr(t,s),a=O(e).map(l=>bi(l,o,n.blocks));return a.some((l,c)=>A(l.at(-1)??O(e)[c],o)>1.3)?"Нет пути":(pn(e),e.engineer?.job&&(e.engineer.job.cancelled=!0),e.mg&&ci(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,O(e).forEach((l,c)=>l.route=a[c]),"")}function Ls(n,e,t){if(n.house==null)return;n.mg&&ci(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;xt(Hr(i,o),e)&&(n.entry=o)}for(const o of O(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=pr(Hr(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=te(n)}function jf(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=O(e);if(!t||t.hp<=0||!i.length){Ls(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>A(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&O(s).length)){Ls(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Ud(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=te(e))}}function Jm(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>O(e).some(a=>O(o).some(l=>A(a,l)<17&&ht(a,l,n.blocks)))))?!0:(Ls(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||O(e).length<3)return!1;const r=te(e);if(A(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||A(o,i)>13||A(r,o)>8||![1,-1].some(c=>A(r,Hr(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&O(c).some(h=>A(l,h)<15&&ht(l,h,n.blocks)))&&!Hu(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function op(n,e,t){const i=Math.ceil(A(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!xt(F(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function ap(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!O(e).length||t.house!=null||t.vehicle||t.atGun||!O(t).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(n.squads.some(s=>s!==t&&s.boarding===e.id))return"Уже идёт посадка";if(t.stress>.75)return"Отряд подавлен";const r=e.men[0];return e.marchContact=void 0,r.route=[],e.goal=F(r.x,r.z),i.reverse=!1,dt(t,F(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function Vu(n,e){const t=e.vehicle;if(t?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let h=0;h<20&&a.length<o.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,p=F(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!xt(p,n.blocks,.32)||!op(i,p,n.blocks)||a.some(d=>A(d,p)<.96)||l.some(d=>d.vehicle?A(d.men[0],p)<We(d.vehicle.kind)+.45:O(d).some(g=>A(g,p)<.88))||a.push(p)}return!r&&a.length<o.length?"Нет места для высадки":(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=te(s),"")}function $f(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!O(r).length||!O(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of O(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!O(e).every(a=>A(a,o)<4.3&&op(a,o,n.blocks)))continue;s.riders=O(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&Vu(n,t)}}function Qm(n,e){const t=n.contacts(e),i=e?-1:1,r=Be(n.blocks),s=n.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){if(l.engineer&&Bu(n,l,t))continue;if(l.atGun){Yu(n,l,t);continue}if(l.mortar){Ou(n,l,t);continue}const c=te(l),h=d=>A(te(d),c)-(d.vehicle&&l.vehicle?18:0)+(d.vehicle&&!l.vehicle?6:0),f=t.slice().sort((d,g)=>h(d)-h(g))[0],p=r.id==="crossing"?[F(0,i*2),F(0,-i*19),F(20,-i*23),F(23,0),F(20,i*24),F(0,i*28),F(-24,i*23),F(-23,0),F(-23,-i*22),F(-3,-i*30)]:[F(0,i*2),F(0,-i*r.hub),F(r.crossings[2],-i*(r.hub+6)),F(r.crossings[2],0),F(r.crossings[2],i*r.hub),F(0,i*(r.base-2)),F(r.crossings[0],i*r.hub),F(r.crossings[0],0),F(r.crossings[0],-i*r.hub),F(0,-i*r.base)];if(!(l.vehicle?.coverMove&&Pa(n,l,t))){if(n.level>0&&Qe(n.armies[e]).penetration<Qe(n.armies[1-e]).penetration&&n.time<40&&l.vehicle&&c.z*i>-8&&(!f||A(c,te(f))>Qe(_e(l),l.vehicle?.kind).range)){const d=F(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(A(l.goal,d)>1||!O(l)[0].route.length)&&dt(l,d,n.blocks);continue}if(f){if(Pa(n,l,t))continue;l.target=f.id;const d=te(f),g=l.vehicle?Qe(_e(l),l.vehicle?.kind).range:f.vehicle?9:Cs[_e(l)].range,_=A(c,d),u=(!l.vehicle&&f.vehicle?O(l).slice(0,1):O(l)).some(m=>O(f).some(x=>A(m,x)<g&&ht(m,x,n.blocks)));if(!l.vehicle&&n.level>0&&a===1&&_>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const m=F(c.x<0?r.crossings[0]:r.crossings[2],-i*12);A(l.goal,m)>2&&dt(l,m,n.blocks);continue}if(n.level>0&&!l.vehicle&&a===0&&o&&n.time<23&&_>19&&(A(c,te(o))>6||t.some(m=>m.vehicle&&m.men[0].hp>45))){for(const m of O(l))m.route=[];l.goal=c;continue}if(u&&_<g+1){for(const m of O(l))m.route=[];l.goal=c}else{const m=l.vehicle&&n.level>0&&n.time<80?F(d.x+(c.x-d.x)*.46,d.z+(c.z-d.z)*.46):d;(A(m,l.goal)>3||!O(l).some(x=>x.route.length))&&dt(l,m,n.blocks),l.target=f.id}}else O(l).some(d=>d.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),dt(l,p[l.patrol%p.length],n.blocks),l.patrol++)}}}function eg(n,e,t){const i=e.vehicle,r=O(e)[0],s=i?.coverMove,o=n.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(n.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<Wn.repair.fuel||En(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=We(i.kind),c=vr(n.blocks,i.kind),h=[...n.squads.filter(u=>u!==e&&u.team===e.team),...t],f=u=>{if(!xt(u,c,l)||n.shells.some(x=>x.kind==="barrage"&&x.age>0&&A(u,x.from)<Tn+1)||h.some(x=>x.vehicle&&A(u,x.men[0])<l+We(x.vehicle.kind)+.3))return!1;const m=[u,F(u.x+l+.4,u.z),F(u.x-l-.4,u.z),F(u.x,u.z+l+.4),F(u.x,u.z-l-.4)];return!t.some(x=>{const y=x.vehicle&&Qe(_e(x),x.vehicle.kind);return y&&y.penetration<=0?!1:O(x).some(M=>A(u,M)<(y?y.range+2:Hi+1.5)&&m.some(S=>ht(S,M,n.blocks)))})},p=u=>{let m=r,x=0;if(!f(m))return!1;for(const y of u){if(x+=A(m,y),x>40)return!1;const M=Math.ceil(A(m,y)*2);for(let S=1;S<=M;S++)if(!f(F(m.x+(y.x-m.x)*S/M,m.z+(y.z-m.z)*S/M)))return!1;m=y}return!0},d=u=>f(u)&&!h.some(m=>!m.vehicle&&O(m).some(x=>A(u,x)<l+.5));if(s.service)return s.until>n.time&&A(e.goal,s.point)<1.3&&En(o,e.team,s.point)&&d(s.point)&&p(r.route)&&(r.route.length||i.traffic||A(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=n.time||A(r,s.point)>1.5||A(e.goal,s.point)>1.3||(s.serviceAfter??0)>n.time)return!1;s.serviceAfter=n.time+5;const _=[li(o)[e.team],...o.nodes.filter((u,m)=>kt(o,e.team,m))].flatMap(u=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([m,x])=>F(u.x+m,u.z+x))).filter(u=>A(r,u)<=40&&En(o,e.team,u)&&d(u)).sort((u,m)=>A(r,u)-A(r,m)),v=Qe(_e(e),i.kind);for(const u of _.slice(0,4)){const m=Ei(r,u,n.blocks,i.kind,l,40);if(!m.length||A(m.at(-1),u)>.1||!p(m))continue;const x=Math.cos(Math.atan2(m[0].x-r.x,m[0].z-r.z)-r.angle)<-.5;let y=0,M=0,S=r.angle,T=r;for(const b of m){y+=A(T,b);const E=Math.atan2(b.x-T.x,b.z-T.z)+(x?Math.PI:0);M+=Math.abs(fn(E-S))/(v.turn*(i.tracks?.42:1)),S=E,T=b}const C=Math.max(8,6+y/(v.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(x?.53:1))+M);if(!(y>40||C>40))return dt(e,u,n.blocks),i.reverse=x,i.coverMove={...s,point:{...e.goal},until:n.time+C,service:!0},!0}return!1}function Cl(n,e,t,i){const r=n.supply.nodes[e],s=n.supply.nodes[t],o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a);return l>.1?F(r.x+o*i/l,r.z+a*i/l):F(r.x,r.z)}function lp(n,e,t,i){const r=n.supply,s=Be(n.blocks),o=O(e),a=r?.nodes[i];if(n.level!==2||!r||!s.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||o.length<3||e.stress>.65||e.morale<.35||!kt(r,e.team,e.team))return!1;const l=te(e);if(A(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=Nu(n,a,t,o);if(!c.length)return!1;const h=o[0],f=c.find(M=>A(h,M.men[0])<=Hi&&h.cool<=.5&&ht(h,M.men[0],n.blocks)&&Qe(_e(M),M.vehicle.kind).armor[Bs(M.men[0],h)]<rl*($n.min+$n.width));if(f){pn(e);for(const M of o)M.route=[];return e.goal=l,e.target=f.id,!0}const p=[...n.squads.filter(M=>M!==e&&M.team===e.team),...t],d=Rs([...n.blocks,...p.filter(M=>M.vehicle&&(M.team!==e.team||M.men[0].walk<.1)).map(M=>({x:M.men[0].x,z:M.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],s.id),g=n.shells.filter(M=>M.kind==="barrage"&&M.age>0).map(M=>M.from),_=M=>!g.some(S=>A(S,M)<Tn+1),v=M=>_(M)&&c.every(S=>A(M,S.men[0])>Qe(_e(S),S.vehicle.kind).range+1||!ht(M,S.men[0],n.blocks)),u=r.nodes[e.team],m=Math.atan2(u.x-l.x,u.z-l.z),x=[l];for(const M of[0,-.6,.6,-1.2,1.2])for(const S of[6,10,14,18])x.push(F(l.x+Math.sin(m+M)*S,l.z+Math.cos(m+M)*S));const y=x.filter(M=>xt(M,d,1.7)&&v(M)).sort((M,S)=>A(l,M)-A(l,S));for(const M of y.slice(0,2)){const S=p.filter(b=>!b.vehicle).flatMap(O).map(b=>({...F(b.x,b.z),clearance:.9})),T=ju(e,M,n.blocks,S),C=[];for(const{m:b,dest:E}of T){if(!v(E)||!xt(E,d))break;const L=bi(b,E,d,.32,28),I=L.at(-1)??b;if(A(I,E)>.75||!v(I))break;let U=b,B=!0;for(const X of L){const W=Math.max(1,Math.ceil(A(U,X)*2));for(let J=1;J<=W;J++){const Y=F(U.x+(X.x-U.x)*J/W,U.z+(X.z-U.z)*J/W);if(!xt(Y,d)||!_(Y)||c.some(se=>ht(Y,se.men[0],n.blocks)&&A(Y,se.men[0])<A(b,se.men[0])-1.5)){B=!1;break}}if(!B)break;U=X}if(!B)break;C.push({m:b,route:L})}if(C.length===o.length){pn(e),e.goal=F(M.x,M.z),e.target=-1;for(const{m:b,route:E}of C)b.route=E;return e.regroupUntil=n.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:n.time+22}),Fu(n,e,t),!0}}return!1}const Zf=new WeakMap;function tg(n,e){let t=Zf.get(n);return(!t||t.time!==n.time||t.used.has(e))&&(t={time:n.time,used:new Set,contacts:[0,1].map(i=>n.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==n.time).map(s=>({...s}))})).filter(r=>r.men.length))},Zf.set(n,t)),t.used.add(e),t.contacts[e]}function ng(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!kt(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=_=>_.fordTask&&_.fordTask.until>n.time&&_.house==null&&_.boarding==null&&O(_).length>=3&&s.nodes[_.fordTask.index].owner!==o,c=e.vehicle,h=c?t.filter(_=>l(_)&&!r.has(_.fordTask.index)).sort((_,v)=>A(te(e),s.nodes[_.fordTask.index])-A(te(e),s.nodes[v.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,p=s.nodes[f],d=f>=5?Nu(n,p,i,O(h))[0]:Ia(n,p,i),g=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||A(te(e),p)>25)return;if(r.add(f),d){const _=te(d);return A(_,te(e))<Qe(_e(e),c.kind).range-.4&&ht(_,te(e),n.blocks)?(e.men[0].route=[],e.goal=te(e),{index:f,target:d.id}):{index:f,point:f>=5?Cl(n,f,o,6):F(p.x,a*6),target:d.id}}return{index:f,point:f>=5?Cl(n,f,o,g?8:1.5):F(p.x,a*(g?8:1.5))}}if(d){if(f>=5){if(!lp(n,e,i,f)&&A(e.goal,p)<5){for(const _ of O(e))_.route=[];e.goal=te(e)}return{index:f}}if(A(e.goal,p)<5&&!Mc(n,e,i,p)){for(const _ of O(e))_.route=[];e.goal=te(e)}return{index:f}}return g?{index:f}:e.stress>.55?{index:f}:{index:f,point:f>=5?Cl(n,f,o,1.1):F(p.x,a*1.1)}}function cp(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function ig(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!kt(i,t,t)||e.stress>.45)return;const r=cp(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=Be(n.blocks).id==="crossing"?n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):n.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<Be(n.blocks).hub).sort((a,l)=>A(a,F(0,s*10))-A(l,F(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function up(n,e,t,i){const r=t.length?t.reduce((s,o)=>A(s,n)<=A(o,n)?s:o):F(n.x,n.z+(e?5:-5));return go(n,r,i)}function Io(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,We(i.vehicle.kind)+.5);t.push({...F(s.x,s.z),clearance:o}),s!==r&&t.push({...F(r.x,r.z),clearance:o})}else for(const r of O(i)){const s=r.route.at(-1)??r;t.push({...F(s.x,s.z),clearance:s===r?.82:.95})}return t}function fp(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!Wu(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>Be(t).bound||t.some(a=>a.hp>0&&a.kind==="house"&&wi(e,a)))return;const o=Io(s,r);return s.flatMap((a,l)=>ju(a,hp(a,e,l,t),t,o).map(({dest:c})=>({squad:a.id,dest:c,quality:up(c,a.team,i,t)})))}function Wu(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&O(e).length>0)}function hp(n,e,t,i){if(t===0||i.some(l=>l.kind==="wall"&&l.hp>0&&A(l,e)<3.8))return e;const r=te(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=Be(i).bound?F(e.x,a):F(e.x,e.z-s*o*t)}function Kf(n,e,t,i=[]){const r=Io(n,i);n.forEach((s,o)=>dt(s,hp(s,e,o,t),t,s.byRush,r))}function rg(n){const e=new Map;for(const t of n.shells)t.kind==="barrage"&&t.age>0&&e.set(`${t.from.x}/${t.from.z}`,t.from);return[...e.values()]}function sg(n,e,t){const i=te(e),r=Tn+(e.vehicle?.passenger!=null?6.5:0),s=t.reduce((d,g)=>!d||A(i,g)<A(i,d)?g:d,void 0);if(!n.level||!s||A(i,s)>=r)return!1;const o=d=>t.every(g=>A(d,g)>r),a=e.vehicle?We(e.vehicle.kind):.32,l=e.vehicle?vr(n.blocks,e.vehicle.kind):n.blocks;if(!e.vehicle?.repair&&O(e).every(d=>{const g=d.route.at(-1)??d;return o(g)&&xt(g,l,a)}))return!0;const c=Io([e],n.squads),h=c.map(d=>({...d,clearance:(d.clearance??.95)+(e.vehicle?a:0)})),f=Math.atan2(i.x-s.x,i.z-s.z),p=[];for(const d of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let g=0;g<16;g++){const _=f+g*Math.PI/8,v=F(Math.round(s.x+d*Math.sin(_)),Math.round(s.z+d*Math.cos(_)));o(v)&&xt(v,l,a)&&!il(v,h)&&p.push(v)}p.sort((d,g)=>A(i,d)-A(i,g));for(const d of p.slice(0,8)){const g=bi(i,d,l,a);if(!(!g.length||A(g.at(-1),d)>.01))return dt(e,d,n.blocks,!1,[...c,...t.map(_=>({..._,clearance:Tn+.25}))]),!0}return e.vehicle&&(dt(e,i,n.blocks),e.men[0].route=[]),!0}function Pl(n){const e=n.vehicle;return n.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function dp(n,e,t,i){const r=n.nodes[i];return i>=2&&r.z*(t?-1:1)>0&&r.owner!==t&&!r.contested&&e.some(([s,o])=>s===i&&kt(n,t,o)||o===i&&kt(n,t,s))}function pp(n,e){return F(n.x,n.z+e*1.1)}function Jf(n,e,t){const i=n.supply,r=e.team,s=r?-1:1,{links:o}=Be(n.blocks),a=te(e);if(!o)return F(i.nodes[2].owner!==r?i.nodes[2].x:i.nodes[4].x,s*5);const l=i.nodes.filter((c,h)=>dp(i,o,r,h)).sort((c,h)=>A(a,c)-A(a,h));for(const c of l){const h=pp(c,s);if(t.some(p=>A(p,h)<.01))continue;const f=Ei(a,h,n.blocks,"carrier",We("carrier"));if(f.length&&A(f.at(-1),h)<1.5)return h}}function og(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=tg(n,e);cp(n,e);const a=r.filter(u=>u.vehicle),l=r.filter(u=>!u.vehicle&&!u.mortar&&!u.atGun),c=(r.some(u=>u.mortar)?zt.ammo*3:0)+(r.some(u=>u.atGun)?Et.ammo*3:0);if(n.level>0&&i.ammo>=Wn.barrage.ammo+c&&(i.nextBarrage??0)<=n.time){const u=o.flatMap(O),m=r.flatMap(O),x=u.filter(y=>y.walk<.35&&!m.some(M=>A(y,M)<Tn+.2)).map(y=>({m:y,count:u.filter(M=>A(y,M)<4&&M.walk<.35).length})).sort((y,M)=>M.count-y.count)[0];x&&x.count>=4&&tn(n,e,"barrage",void 0,x.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const u=(Math.imul(n.seed^e*9973,48271)>>>0)%3,m=o.some(y=>y.vehicle)?"light":["carrier","light","scout"][u],x=!kt(t,e,e)||a[0].men[0].hp<70||Pl(a[0])?Wn.repair.fuel:0;i.fuel-Wn[m].fuel>=x?tn(n,e,m):i.fuel-Wn.scout.fuel>=x&&tn(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(u=>A(te(u),li(t)[e])<11)&&i.produced>0&&tn(n,e,"carrier"),i.queue||n.level>0&&n.time>30&&l.length>=2&&i.ammo>=Et.ammo*3&&o.some(u=>u.vehicle)&&!n.squads.some(u=>u.team===e&&u.atGun&&u.men.some(m=>m.hp>0))&&tn(n,e,"atGun"),i.queue||n.level>0&&n.time>30&&l.length>=2&&!n.squads.some(u=>u.team===e&&u.engineer&&u.men.some(m=>m.hp>0))&&(a.some(u=>u.men[0].hp<90&&En(t,e,u.men[0]))||n.time>65)&&i.men>=Wn.engineer.men+20&&tn(n,e,"engineer"),!i.queue){const u=n.level>0&&!a.length&&l.length>=2,m=u&&i.fuel>48&&kt(t,e,4)&&l.length>=3;if(!(u&&(n.breakthrough||o.some(y=>y.vehicle))&&!tn(n,e,nm(n.armies[e])))&&(!u||tn(n,e,"armor")&&!m)){const y=n.level>0&&l.length>=2&&!n.squads.some(S=>S.team===e&&S.mg&&S.men.some(T=>T.hp>0))&&o.some(S=>!S.vehicle),M=n.level>0&&n.time>35&&i.ammo>=30&&l.some(S=>S.mg)&&o.some(S=>!S.vehicle)&&!r.some(S=>S.mortar);tn(n,e,y?"mg":M?"mortar":"infantry")}}n.level&&r.some(u=>u.stress>.6||u.morale<.35)&&tn(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&tn(n,e,"drill");const h=rg(n),f=new Set(r.filter(u=>sg(n,u,h)).map(u=>u.id)),p=new Map;for(const u of r.filter(m=>m.atGun))f.has(u.id)||(O(u).length<u.men.length&&En(t,e,te(u))&&tn(n,e,"replace",u),Yu(n,u,o));for(const u of r.filter(m=>m.mortar))f.has(u.id)||(O(u).length<u.men.length&&En(t,e,te(u))&&tn(n,e,"replace",u),Ou(n,u,o));const{links:d}=Be(n.blocks),g=a.filter(u=>u.vehicle?.kind==="carrier");for(const u of g){if(f.has(u.id))continue;const m=te(u),x=d?g.filter(S=>S!==u&&!f.has(S.id)&&n.time<S.holdUntil&&(S.vehicle.passenger!=null||l.some(T=>T.boarding===S.id&&n.time<T.deadline))).map(S=>S.goal):[],y=u.vehicle.passenger;if(y!=null){const S=o.some(T=>A(m,te(T))<13);if(d&&!S&&n.time<u.holdUntil){const T=t.nodes.findIndex((C,b)=>b>=2&&C.z*s>0&&A(u.goal,pp(C,s))<.01);if(T>=0&&!dp(t,d,e,T)){const C=Jf(n,u,x);if(C){dt(u,C,n.blocks);continue}u.holdUntil=n.time}}if(S||A(m,u.goal)<4||n.time>=u.holdUntil){if(u.men[0].route=[],!Vu(n,u)&&S){const T=n.squads[y],C=te(T);h.every(b=>A(C,b)>Tn+8)&&wl(n,T,o,C,!0)}}else u.men[0].route.length||dt(u,u.goal,n.blocks);continue}const M=l.find(S=>!f.has(S.id)&&A(te(S),m)<11&&A(m,li(t)[e])<10&&S.boarding==null&&(!n.level||O(S).length>(S.mg?1:2)));if(M&&!l.some(S=>S.boarding===u.id)){const S=Jf(n,u,x);if(S&&!ap(n,u,M)){u.goal=S;const T=Qe(_e(u),"carrier").speed;u.holdUntil=n.time+(d?Math.max(32,24+A(m,S)/T*1.8):32)}}}const _=new Set;for(const u of l){const m=u.fordTask;m&&Fu(n,u,o),m&&(m.until<=n.time||t.nodes[m.index].owner===e||!kt(t,e,e)||u.boarding!=null||u.house!=null||O(u).length<3)&&(m.until<=n.time&&(u.fordAvoid={index:m.index,until:n.time+10}),u.fordTask=void 0)}let v=!1;for(const u of[...l,...a]){let m=function(L){(u.vehicle?.traffic||u.marchContact)&&A(u.goal,L)<1.35||(A(u.goal,L)>1.35||!O(u).some(I=>I.route.length)&&A(x,L)>4.3)&&dt(u,L,n.blocks,n.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&O(u).length>=3&&A(x,L)>7&&o.length>0&&!n.shells.some(I=>I.kind==="barrage"&&I.age>0&&A(x,I.from)<Tn))};if(f.has(u.id)||u.boarding!=null||u.vehicle?.passenger!=null||l.some(L=>L.boarding===u.id)||(u.vehicle&&(u.vehicle.facing=void 0),u.engineer&&Bu(n,u,o)))continue;const x=te(u),y=o.slice().sort((L,I)=>A(x,te(L))-A(x,te(I)))[0];n.level&&En(t,e,x)&&(!u.vehicle&&O(u).length<u.men.length&&tn(n,e,"replace",u),u.vehicle&&(u.men[0].hp<64||Pl(u))&&tn(n,e,"repair",u));const M=!u.vehicle&&O(u).length<=(u.mg?1:2);if(n.level&&r.length>1&&M&&u.house==null&&En(t,e,x)){pn(u);for(const L of O(u))L.route=[];u.goal=x;continue}if(u.vehicle?.repair||eg(n,u,o)||n.level&&u.stress>.65&&En(t,e,x)&&O(u).length<3)continue;if(n.level&&r.length>1&&(u.vehicle?(u.men[0].hp<32||Pl(u)&&(!y||A(x,te(y))>Qe(_e(u),u.vehicle.kind).range+2))&&i.fuel>=Wn.repair.fuel:M)&&!En(t,e,x)){u.marchContact=void 0,m(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:li(t)[e]),u.forceMarch=!0,u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&n.level&&u.boarding==null&&u.house==null&&O(u).length>=2){const L=_r(u),I=o.find(U=>!U.vehicle&&O(U).some(B=>A(L,B)<22.5&&ht(L,B,n.blocks)));if(I){for(const B of O(u))B.route=[];pn(u),u.goal=x,u.target=I.id;const U=O(I).filter(B=>A(L,B)<22.5&&ht(L,B,n.blocks));U.some(B=>Is(u.axis,L,B))||Ua(u,U[0]);continue}}if(Pa(n,u,o))continue;if(n.level&&u.vehicle?.kind==="heavy"){const L=o.filter(I=>I.vehicle?.kind==="destroyer"&&ht(x,te(I),n.blocks)).sort((I,U)=>A(x,te(I))-A(x,te(U)))[0];if(L){const I=te(L),U=A(x,I),B=Qe(_e(u),"heavy").range-5;U>B+.5?dt(u,F(I.x+(x.x-I.x)*B/U,I.z+(x.z-I.z)*B/U),n.blocks):(u.men[0].route=[],u.goal=x),u.vehicle.facing=Math.atan2(I.x-x.x,I.z-x.z),u.target=L.id;continue}}if(u.vehicle?.kind==="destroyer"){const L=o.filter(I=>I.vehicle&&ht(x,te(I),n.blocks)).sort((I,U)=>A(x,te(I))-A(x,te(U)))[0];if(L){const I=te(L),U=A(x,I);if(U>.1&&U<Qe(_e(u),"destroyer").range+2){const B=Qe(_e(u),"destroyer").range-.8;U<B-1.1?(m(F(x.x+(x.x-I.x)*(B-U)/U,x.z+(x.z-I.z)*(B-U)/U)),u.vehicle.reverse=!0):U<=B+.6?(u.men[0].route=[],u.goal=x):dt(u,F(I.x+(x.x-I.x)*B/U,I.z+(x.z-I.z)*B/U),n.blocks),u.target=L.id;continue}}}if(u.id===4+e&&u.vehicle&&(v||n.breakthrough&&n.level&&n.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&kt(t,e,e)&&l.some(L=>L.house==null&&L.boarding==null&&!L.mg&&L.stress<=.45&&O(L).length>=3&&A(L.goal,t.nodes[3])<7))){m(F(-s*2,s*10));continue}if(n.time<u.regroupUntil&&kt(t,e,e))continue;const S=ng(n,u,l,o,_);if(S){S.point&&m(S.point),S.target!=null&&(u.target=S.target),p.set(S.index,(p.get(S.index)??0)+1);continue}if(n.level&&!u.vehicle&&!u.mg&&u.house==null&&kt(t,e,e)&&O(u).length>=3){const L=t.nodes.find((I,U)=>(U===2||U===4)&&I.owner===e&&A(I,x)<5.5&&Ia(n,I,o));if(L){const I=t.nodes.indexOf(L);p.set(I,(p.get(I)??0)+1);const U=Ia(n,L,o),B=O(u)[0];if(A(B,te(U))<=Hi&&ht(B,te(U),n.blocks)){pn(u);for(const X of O(u))X.route=[];u.goal=x,u.target=U.id}else m(F(L.x,s*2.7));continue}}const T=ig(n,u);if(T){if(T.index!==3&&Mc(n,u,o,T.point))continue;T.index===3&&(v=!0),p.set(T.index,(p.get(T.index)??0)+1),(T.index===3||A(x,T.point)<7||!wl(n,u,o,T.point))&&m(T.point);continue}let C=-1/0,b=3;t.nodes.forEach((L,I)=>{let U=0;I===e?U=kt(t,e,I)?-30:100:I===1-e?U=n.level===2&&t.nodes.slice(2).filter(X=>X.owner===e).length>=2&&L.owner!==e?35:-50:(U=L.owner===e?4:L.owner===-1?32:40,u.vehicle?.kind==="scout"&&I!==3&&(U+=10),I===3&&(U+=n.level?5:14),n.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&I===3&&L.owner===-1&&l.some(X=>A(X.goal,L)<7)&&(U+=12),ma(t,I)==="fuel"&&!a.length&&(U+=6),n.level===2&&I!==3&&Math.sign(L.x)===Math.sign(x.x)&&Math.abs(x.x)>3&&(U+=5),n.level===2&&ma(t,I)==="ammo"&&i.ammo<25&&(U+=5),n.level===2&&L.owner===e&&o.some(X=>A(te(X),L)<10)&&(U+=21),u.vehicle&&l.some(X=>A(X.goal,L)<7)&&!a.some(X=>X!==u&&A(X.goal,L)<8)&&(U+=n.level?20:0));const B=Be(n.blocks).links;if(B&&L.owner!==e&&I>=2){const X=B.some(([W,J])=>W===I&&kt(t,e,J)||J===I&&kt(t,e,W));U+=X?22:-18,ma(t,I)==="victory"&&(U+=8)}L.contested&&(U+=13),u.fordAvoid?.index===I&&u.fordAvoid.until>n.time&&(U-=100),U-=A(L,x)*.51*Math.min(1,144/Be(n.blocks).extent),U-=(p.get(I)??0)*(n.level?24:11),n.level===2&&(U-=o.filter(X=>A(te(X),L)<8).length*3),A(u.goal,L)<4.5&&(U+=7),U>C&&(C=U,b=I)}),p.set(b,(p.get(b)??0)+1);const E=t.nodes[b];(b===2||b===4)&&Mc(n,u,o,E)||lp(n,u,o,b)||Jm(n,u,o,E)||wl(n,u,o,E)||(u.vehicle&&b>=2&&l.some(L=>A(L.goal,E)<7)&&E.owner!==1-e?m(F(E.x,E.z+s*6)):m(F(E.x+s*(p.get(b)-1)*1.5,E.z+s*1.1)),y&&(u.target=o.find(L=>L.vehicle&&u.vehicle)?.id??y.id))}}function go(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=A(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=F(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of nl(o,t,.08))if(wi(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function Yn(n,e,t){return e.some(i=>O(i).some(r=>A(r,n)<Uu(i.vehicle?.kind)&&ht(r,n,t)))}class Xu{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=Be(e).id){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,Rs(e,c);const h=Be(e);for(const f of this.squads){const d=(f.team?-1:1)*(h.hub+(f.id%2?7:4)),g=d-f.men[0].z;for(const _ of f.men)_.z+=g;f.goal.z=d,f.army=l[f.team];for(const _ of f.men)_.ammo=Cs[f.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=Om(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(Da(0,4,4,h.hub+5,a?"destroyer":"armor",l[0]),Da(1,5,-4,-h.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[xi(0,0,19,0),xi(0,-5,22,1),xi(1,0,-19,2),xi(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&O(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:O(i).filter(r=>Yn(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&Yn(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return O(e).some(i=>Yn(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return Qm(this,e);if(this.supply)return og(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.engineer&&Bu(this,o,t))continue;if(o.atGun){Yu(this,o,t);continue}if(o.mortar){Ou(this,o,t);continue}if(o.vehicle){wm(this,o);continue}let a=te(o),l=t.slice().sort((f,p)=>A(te(f),a)-A(te(p),a))[0],c=!1,h=F(0,r*1.6);this.level&&s>0&&(h=F(-6*r,6*r)),this.level&&s===0&&this.time<4&&(h=F(1*r,5*r)),s>0&&this.level&&l&&O(o).length<=2&&i.length>1&&this.time<36?(h=F(0,r*(Be(this.blocks).hub+3)),c=!0):this.level==2&&l&&s>0&&this.time<30&&go(te(l),a,this.blocks)>0?h=F(Be(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(h=F(2*r,r*2)),c&&(o.marchContact=void 0),!(o.marchContact&&A(o.goal,h)<1.1)&&(A(o.goal,h)>1.1||!O(o).some(f=>f.route.length)&&A(a,h)>3)&&dt(o,h,this.blocks),c&&(o.forceMarch=!0),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),Im(this);for(const s of hg(this.squads,this.blocks,e))this.revision++,this.shots.push({from:F(s.x,s.z),to:F(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});jf(this),$f(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(Tm(this,s),!1)),jf(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){O(s).length&&Em(this,s,e);continue}if(gm(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.engineer?.job)continue;if(s.atGun){fg(this,s,e);continue}if(s.mortar){Um(this,s,e);continue}pg(this,s),s.mg&&(Zm(s,this.blocks,this.squads),Km(s,e));const o=Am(s,e),a=this.side(1-s.team).map(l=>({f:l,men:O(l)}));for(let l of O(s)){const c=l===o,h=c?ol:Cs[_e(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,p,d;for(let{f:m,men:x}of a)for(let y of x){if(y.hp<=0||c&&!Is(s.axis,l,y))continue;let M=A(l,y),S=M-(s.target==m.id?35:0);m.vehicle&&(s.mg||l!==O(s)[0]||M>Hi)||M<h.range&&S<f&&ht(l,y,this.blocks)&&(f=S,p=y,d=m)}if(!p||!d){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let g=p;if(l.angle=Math.atan2(g.x-l.x,g.z-l.z),d.vehicle){const m=Gd(d,l,rl,29,this.random);this.shots.push({from:xc(l),to:F(g.x,g.z),kind:"rocket",muzzle:co(l),age:0,hit:m}),m&&(s.xp+=2),l.cool=6;continue}let _=go(g,l,this.blocks),v=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*A(l,g))*(1-.62*s.stress)*(1-_)*Nd(g)*(1-.12*l.fatigue)*vm(s)*(c?.69:1),u=this.random()<v;if(g.alert=3.5,d.stress=Math.min(1,d.stress+(c?.108:.062)*(1-_)),u&&(g.hp-=h.damage*(1-_*.52),g.hit=.18,s.xp++),this.shots.push({from:xc(l),muzzle:co(l),chest:co(g)-.1,to:F(g.x+(u?0:this.random()*2-1),g.z),age:0,hit:u}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=yc);continue}l.cool=(h.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if($f(this),Wm(this,e),Ym(this),$m(this),this.supply)return Gm(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>O(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(O).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}const Mr=[{name:"57-мм M1",range:31,penetration:106,damage:44,reload:4.6},{name:"PaK 40",range:32,penetration:124,damage:52,reload:5.2},{name:"ЗиС-3",range:31,penetration:112,damage:49,reload:5}],Et={setup:2.8,minimum:3,ammo:2,radius:1.05,speed:.52,turn:1.05};function ag(n,e,t,i,r){const s=xi(n,e,t,i,!1,r);return s.men=s.men.slice(0,3),s.men.forEach((o,a)=>Object.assign(o,F(e+(a?a===1?-.8:.8:0),t+(a?(n?-1:1)*1.2:0)))),s.strength=3,s.atGun={setup:0,cooldown:0},s}function lg(n,e,t){const i=bi(n,e,t,Et.radius,A(n,e)+80);if(!i.length||A(i.at(-1),e)>1)return[];const r=pr(n,t,[],Et.radius);return i.length&&A(n,r)>.05&&A(i[0],r)>.01&&i.unshift(r),i}function qu(n,e){const t=O(n)[0];if(!n.atGun||!t||!Number.isFinite(e.x+e.z)||n.carrier!=null||n.boarding!=null||A(t,e)<.25)return!1;const i=Math.atan2(e.x-t.x,e.z-t.z);return(Math.abs(fn(i-n.axis))>.01||O(n).some(r=>r.route.length))&&(n.atGun.setup=0),n.axis=i,n.target=-1,n.marchContact=void 0,pn(n),O(n).forEach(r=>r.route=[]),n.goal=te(n),!0}function cg(n,e,t){return n.winner>=0||!e.atGun||O(e).length<2?"Нужны два бойца":!t.vehicle||t.team===e.team||!n.seen(t,e.team)?"Нужна видимая вражеская машина":qu(e,t.men[0])?(e.target=t.id,""):"Приказ недоступен"}function ug(n,e){const t=e.atGun;return O(e).some(i=>i.route.length||i.walk>.2)?"Перекатка":O(e).length<2?"Нужны два бойца":O(e).filter(i=>A(i,O(e)[0])<3.5).length<2?"Ожидание расчёта":e.stress>=.75?"Подавлен":A(O(e)[0],e.goal)>2?"Нет пути":t.setup<Et.setup?"Установка "+Math.ceil(Et.setup-t.setup)+" с":(n.supply?.teams[e.team].ammo??0)<Et.ammo?"Нет боеприпасов":t.cooldown>0?"Заряжание "+Math.ceil(t.cooldown)+" с":"Сектор готов"}function fg(n,e,t){const i=e.atGun,r=O(e),s=r[0];i.cooldown=Math.max(0,i.cooldown-t);for(const g of r)g.hit=Math.max(0,g.hit-t),g.kick=Math.max(0,g.kick-t*5),g.reload=g===r[1]&&i.setup>=Et.setup?Math.min(2.6,i.cooldown):0;if(!s||r.length<2||r.filter(g=>A(g,s)<3.5).length<2||e.carrier!=null||e.boarding!=null||e.house!=null||e.stress>=.75||r.some(g=>g.route.length||g.walk>.2)){i.setup=0;return}const o=e.men.indexOf(s);if(e.gunner!==o&&(e.gunner=o,i.setup=0),i.setup<Et.setup){const g=fn(e.axis-s.angle);if(s.angle+=Math.max(-1.05*t,Math.min(Et.turn*t,g)),Math.abs(fn(e.axis-s.angle))>.08||(i.setup=Math.min(Et.setup,i.setup+t),i.setup<Et.setup))return}if(!n.supply||i.cooldown>0||n.supply.teams[e.team].ammo<Et.ammo)return;const a=Mr[_e(e)],c=n.side(1-e.team).filter(g=>g.vehicle&&A(s,g.men[0])>=Et.minimum&&A(s,g.men[0])<=a.range&&Is(e.axis,s,g.men[0])&&ht(s,g.men[0],n.blocks)&&Yn(g.men[0],n.side(e.team),n.blocks)).sort((g,_)=>A(s,g.men[0])-(g.id===e.target?100:0)-(A(s,_.men[0])-(_.id===e.target?100:0)))[0];if(!c)return;const h=Vd(s,c.men[0],(c.vehicle.speed??0)<0);if(!Is(e.axis,s,h)||A(s,h)>a.range||A(s,h)<Et.minimum)return;const f=fn(Math.atan2(h.x-s.x,h.z-s.z)-s.angle);if(s.angle+=Math.max(-1.05*t,Math.min(Et.turn*t,f)),Math.abs(f)>.08)return;const p=A(s,h)*.006,d=sl(s,F(h.x+p*(n.random()*2-1),h.z+p*(n.random()*2-1)),n.blocks);n.side(e.team).some(g=>g!==e&&O(g).some(_=>{const v=d.x-s.x,u=d.z-s.z,m=v*v+u*u,x=Math.max(0,Math.min(1,((_.x-s.x)*v+(_.z-s.z)*u)/m));return A(_,F(s.x+v*x,s.z+u*x))<(g.vehicle?2:1.2)}))||(n.supply.teams[e.team].ammo-=Et.ammo,i.cooldown=a.reload*(1+e.stress),s.kick=1,n.shells.push({kind:"atGun",army:_e(e),team:e.team,from:F(s.x,s.z),to:d,age:0,duration:Math.max(.1,A(s,d)/55)}),n.shots.push({kind:"cannon",from:F(s.x,s.z),to:d,age:0,hit:!1}))}function Yu(n,e,t=n.contacts(e.team)){const i=O(e)[0];if(!i)return;const r=e.team?-1:1;if(O(e).length<2||t.some(h=>!h.vehicle&&A(i,te(h))<12)){const h=F(i.x,Math.max(-Be(n.blocks).bound+2,Math.min(Be(n.blocks).bound-2,i.z+r*12)));!i.route.length&&xt(h,n.blocks,Et.radius)&&dt(e,h,n.blocks);return}const s=Mr[_e(e)],o=t.filter(h=>h.vehicle&&A(i,h.men[0])<=s.range&&ht(i,h.men[0],n.blocks)).sort((h,f)=>A(i,h.men[0])-A(i,f.men[0]))[0];if(o){(i.route.length||!Is(e.axis,i,o.men[0]))&&qu(e,o.men[0]),e.target=o.id;return}if(i.route.length)return;const a=n.side(e.team).filter(h=>h!==e&&!h.atGun&&!h.mortar&&h.carrier==null).sort((h,f)=>A(i,te(h))-A(i,te(f)))[0];if(!a)return;const l=te(a),c=F(l.x,l.z+r*10);A(i,c)>7&&xt(c,n.blocks,Et.radius)&&!t.some(h=>A(c,te(h))<14)&&dt(e,c,n.blocks)}function xi(n,e,t,i,r=!1,s=n){return{team:n,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,mortar:void 0,atGun:void 0,engineer:void 0,id:i,goal:F(e,t),target:-1,marchContact:void 0,nextMarchFire:0,nextAntiTank:void 0,forceMarch:!1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(n?-1:1)*(a%3-1)*1.35,z:t+(n?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:Cs[s].mag,hit:0,reload:0,kick:0}))}}const O=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function te(n){let e=O(n);return e.length?e.reduce((t,i)=>F(t.x+i.x/e.length,t.z+i.z/e.length),F(0,0)):n.goal}function dt(n,e,t,i=!1,r=[]){if(n.carrier==null){if(n.engineer&&(n.engineer.job&&(n.engineer.job.cancelled=!0),n.engineer.approach=void 0),n.mortar&&(n.mortar.aim=void 0,n.mortar.setup=0,i=!1),n.atGun){n.atGun.setup=0,i=!1;const s=O(n)[0];s&&A(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(n.marchContact=void 0,n.nextMarchFire=0,n.forceMarch=!1,e=F(e.x,e.z),n.mg){ci(n);const s=te(n);A(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(Ls(n,t,e),pn(n),n.bounding=i&&!n.vehicle&&O(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){xr(n),n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Ei(n.men[0],e,t,n.vehicle.kind,We(n.vehicle.kind));return}if(n.atGun){const s=O(n),o=s[0];if(!o)return;o.route=lg(o,e,t);for(const[a,l]of s.entries()){if(!a)continue;const c=F(e.x+(a===1?-.8:.8),e.z+(n.team?-1:1)*1.2);l.route=o.route.length?bi(l,c,t):[]}return}for(const{m:s,dest:o}of ju(n,e,t,r))s.route=bi(s,o,t)}}function ju(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&A(e,o)<3.8),s=te(n);return O(n).map((o,a)=>{let l=F(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const c=a-(n.mg?1:2),h=r.w>r.d,f=(h?s.z-r.z:s.x-r.x)>0?1:-1;l=h?F(r.x+c,r.z+f):F(r.x+f,r.z+c);for(let p=0;p<6&&il(l,i);p++)l=h?F(l.x,l.z+f):F(l.x+f,l.z)}return l=pr(l,t,i),i.push(l),{m:o,dest:l}})}function hg(n,e,t){const i=[];for(const o of n)o.vehicle&&O(o).length&&i.push(...bm(o,e,n,t));for(const o of n)o.bounding&&xm(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap(O);for(let o of n)for(let a of O(o)){if(o.vehicle)continue;const l=!!o.atGun&&a===O(o)[0],c=l?Et.radius:.24;if(Q0(a,o,e,t),o.inside||a.covering)continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const m of r)if(A(a,m)<1.72){let y=Math.atan2(a.x-m.x,a.z-m.z),M=F(a.x+Math.sin(y)*.24,a.z+Math.cos(y)*.24);xt(M,e,l?c:.22)&&(!l||cr(a,M,e,c))&&Object.assign(a,M)}for(;a.route.length&&A(a,a.route[0])<(l?.05:a.route.length>1?.34:.13);)a.route.shift();const h=a.route[0];if(h&&a.detour!==h&&r.some(m=>m.walk<.1&&A(m,h)<1.76+(l?Et.radius:0))){const m=r.filter(M=>M.walk<.1).map(M=>({x:M.x,z:M.z,kind:"hull",hp:1,w:2.96,d:2.96})),x=a.route.at(-1),y=bi(a,x,Os(e,[...e,...m]),l?Et.radius:.32);y.length&&A(y.at(-1),x)<.01&&(a.route=y),a.detour=a.route[0]}const f=a.route[0];if(a.walk=0,!f)continue;const p=A(a,f);let d=(f.x-a.x)/p,g=(f.z-a.z)/p;for(let m of s)if(m!==a){let x=A(a,m);x<.82&&x>.001&&(d+=(a.x-m.x)*(.82-x)*1.7/x,g+=(a.z-m.z)*(.82-x)*1.7/x)}const _=(d*(f.x-a.x)+g*(f.z-a.z))/p;_<.48&&(d+=(.48-_)*(f.x-a.x)/p+(f.z-a.z)*.35/p,g+=(.48-_)*(f.z-a.z)/p-(f.x-a.x)*.35/p);let v=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.atGun?Et.speed*(O(o).length<2?.5:1):1)*(o.bounding?1.19:o.stance?.78:1),u=F(a.x+d*v*t,a.z+g*v*t);if((!xt(u,e,c)||A(u,f)>=p)&&(u=F(a.x+(f.x-a.x)/p*Math.min(v*t,p),a.z+(f.z-a.z)/p*Math.min(v*t,p))),l&&(!cr(a,u,e,c)||r.some(m=>A(u,m)<1.72+c))){a.walk=0;continue}if(!xt(u,e,l?c:.21)){a.route=bi(a,a.route.at(-1)??o.goal,e,l?c:.32);continue}a.walk=A(a,u)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(d,g),Object.assign(a,u)}return i}const mp=7,$u=20,dg=20,bc=18,gp=70,Zu=["Липкая граната","Фаустпатрон","Граната РПГ-43"];function vp(n,e){return n.winner<0&&n.tutorial<0&&(n.mechanized||n.squads.some(t=>!!t.vehicle))&&!e.vehicle&&!e.mg&&!e.mortar&&!e.atGun&&!e.engineer?.job&&e.house==null&&e.carrier==null&&e.boarding==null&&O(e).length>0}function cl(n,e){if(!vp(n,e))return"Приказ недоступен этому отряду";if(e.stress>=.75)return"Отряд подавлен";if((e.nextAntiTank??0)>n.time)return"ПТ-приказ восстанавливается";const t=n.supply?.teams[e.team];if(t&&t.ammo<$u)return"Не хватает боеприпасов"}function xp(n,e,t){const i=t.men[0];if(!t.vehicle||t.team===e.team||i.hp<=0)return;let r,s=mp;for(const o of O(e)){const a=A(o,i);a>s||r&&a===s||!ht(o,i,n.blocks)||(r=o,s=a)}return r}function _p(n,e,t){const i=cl(n,e);if(i)return i;const r=t?.vehicle,s=t?.men[0];if(!t||!s||!r||t.team===e.team||s.hp<=0)return"Выберите вражескую машину";const o=xp(n,e,t);if(!o)return"Машина вне дальности или за преградой";e.nextAntiTank=n.time+dg;const a=n.supply?.teams[e.team];a&&(a.ammo-=$u),o.alert=3.5,o.kick=1,o.cool=Math.max(o.cool,.8),o.angle=Math.atan2(s.x-o.x,s.z-o.z),s.hp=Math.max(0,s.hp-bc),s.hit=.45,r.repair=!1,s.hp>0&&s.hp<=gp&&(r.engine=!0),s.hp===0&&(r.speed=0,s.route=[]);const l=xc(o),c=F(s.x,s.z);_e(e)===1&&n.shots.push({from:l,to:c,kind:"rocket",muzzle:co(o),age:0,hit:!0}),n.shots.push({from:c,to:c,kind:"impact",age:0,hit:!0}),e.xp+=2}function pg(n,e){if(!(e.team===n.player||n.level<2||cl(n,e))){for(const t of n.side(1-e.team))if(t.vehicle&&!t.vehicle.engine&&t.men[0].hp<=gp+bc&&t.men[0].hp>bc&&!_p(n,e,t))return}}function Mp(n,e,[t,i,r,s]){const o=r-t,a=s-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-l*o,e-i-l*a)}function mg(n){if(n==="crossing")return[];const e=[];for(const t of Yt[n].crossings)for(const i of[-1,1]){const r=n==="railway"&&t===0?20:0;e.push({x:t+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:t+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:t+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const gg=n=>JSON.stringify(n.map(({kind:e,x:t,z:i,w:r,d:s})=>[e,t,i,r,s]));function Ku(n="crossing"){if(n==="crossing")return Rs(zd(),n);const e=Yt[n],t=Rs([],n);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723,frontier:19440916,district:19441007}[n];const r=()=>(i=i*16807%2147483647)/2147483647,s=(f,p,d=4.5)=>e.roads.some(g=>Mp(f,p,g)<d),o=(f,p)=>n==="railway"&&Math.abs(f)<25&&Math.abs(p)<94||!!e.sectors?.some(d=>Math.hypot(d.x-f,d.z-p)<9)||Math.abs(f)<12&&Math.abs(p)>e.hub-4&&Math.abs(p)<e.base+2||Math.hypot(f,p-e.hub)<8||Math.hypot(f,p+e.hub)<8||Math.hypot(f,p-e.base)<10||Math.hypot(f,p+e.base)<10||e.crossings.some(d=>Math.hypot(f-d,p)<7),a=(f,p,d,g,_,v)=>t.push({...F(p,d),kind:f,w:g,d:_,hp:v});for(const[f,p]of e.villages)for(const[d,g]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const _=f+d,v=p+g;s(_,v,7)||o(_,v)||Math.max(Math.abs(_),Math.abs(v))>e.bound-7||(a("house",_,v,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(_,v+6,3)||a("wall",_,v+6,6,.6,105),s(_-6,v,3)||a("fence",_-6,v,.32,7,42))}const l=mg(n),c=l.filter(f=>f.kind==="house");for(let f=t.length-1;f>=0;f--){const p=t[f];(p.kind==="wall"||p.kind==="fence")&&c.some(d=>Math.abs(d.x-p.x)<(d.w+p.w)/2+2&&Math.abs(d.z-p.z)<(d.d+p.d)/2+2)&&t.splice(f,1)}t.push(...l);const h={valley:190,forest:330,farmland:250,railway:420,frontier:760,district:1100}[n];for(let f=0,p=0;f<h&&p<8e3;p++){const d=Math.round((r()*2-1)*(e.bound-3)),g=Math.round((r()*2-1)*(e.bound-3));s(d,g)||o(d,g)||e.river&&Math.abs(g)<7||t.some(_=>wi(F(d,g),_,2.4))||(a("tree",d,g,1,1,65),f++)}return t}function vg(n,e,t=0){return e===4?"":n===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?n?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?n?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(t===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":n?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function xg(n){return n.breakthrough?5:n.tutorial>=0?4:n.annihilation?3:n.supply?2:n.mechanized?0:1}function _g(n){return n.recoveryCourse?"recovery":n.transportCourse?"transport":n.supplyCourse?"supply":n.armorCourse?"armor":"infantry"}function yp(n,e,t,i,r){const s=i===4;s&&Be(n).id!=="crossing"&&(n=Ku("crossing"));const o=e===1?1:0,a=new Xu(n,o,t,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?Be(n).allies:0,1]);return a.annihilation=i===3,a.tutorial=s?0:-1,s&&(a.level=0,r==="armor"&&jm(a),r==="supply"&&Fm(a),r==="transport"&&qm(a),r==="recovery"&&zm(a)),a}const Sp="rubezh.preferences.v1",bp=()=>localStorage;function Mg(n=bp){const e={quality:1,muted:!1};try{const t=JSON.parse(n().getItem(Sp)??"null");t&&typeof t=="object"&&!Array.isArray(t)&&(Number.isInteger(t.quality)&&t.quality>=0&&t.quality<=4&&(e.quality=t.quality===4?1:t.quality),typeof t.muted=="boolean"&&(e.muted=t.muted))}catch{}return e}function Qf(n,e=bp){try{e().setItem(Sp,JSON.stringify({quality:n.quality,muted:n.muted}))}catch{}}function yg(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Пехота против техники","Выберите стрелков, нажмите «ПТ» и коснитесь видимой вражеской машины в пределах 7 м. Попадание может повредить двигатель уже подбитой машины. Приказ восстанавливается 20 секунд, в боях со снабжением он расходует 20 боеприпасов. «Стоп» отменяет выбор цели."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Миномётный расчёт","Закажите миномёт в штабе. Три бойца переносят орудие, для огня нужны хотя бы двое и 2,5 с на установку после остановки. Выберите «Навесной огонь» и видимую своей стороной область в пределах 10–44 м: преграды между расчётом и целью не мешают навесному огню. Каждая мина расходует 3 боеприпаса. При потере видимости или боеприпасов огонь ждёт; новый приказ движения и «Стоп» прекращают обстрел. В домах миномёт не размещается. Посадить расчёт можно через выбранный БТР."],["Противотанковая пушка","Закажите ПТ-пушку в штабе. Расчёт из трёх бойцов медленно перекатывает орудие; для огня нужны двое и 2,8 с после остановки. «Сектор» задаёт направление на 90°, касание видимой вражеской машины выбирает приоритетную цель. Пушка автоматически стреляет по видимой технике в секторе прямой наводкой, за 2 боеприпаса. Дома и рельеф блокируют выстрел; пехота может обойти позицию с фланга. Пушка не садится в БТР и не занимает дом. «Стоп» останавливает перекатку, после установки расчёт снова прикрывает сектор."],["Инженеры и сапёры","Закажите расчёт из четырёх бойцов в штабе. «Мешки» строит укрытие в видимой точке до 6 м: 20 резервов, 8 с полным расчётом, нужны хотя бы двое рядом. Направление мешков выбирается поперёк линии от расчёта к точке. Разрешено 6 укреплений за бой; на переправах строить нельзя. Стоп, движение, посадка, попадание или подавление прерывают работу и возвращают стоимость незавершённых мешков. Готовые мешки дают обычное тяжёлое укрытие и разрушаются обстрелом. «Помочь ремонту» требует двух бойцов у своей остановленной повреждённой машины и связанную зону снабжения. Если ремонт ещё не оплачен, списывается обычная цена 12 топлива; уже работающий ремонт повторно не оплачивается. Помощь ускоряет его, а Стоп расчёта прекращает только помощь, не ремонт машины. Потеря связи прерывает ремонт по обычным правилам."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];n.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const eh=new WeakMap;function Sg(n,e){const t=eh.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((g,_)=>g!==t?.ids[_]),s=r?(t?e.find(g=>!t.ids.includes(g)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=o.offsetWidth,l=o.offsetLeft,c=document.activeElement,h=c instanceof HTMLElement&&n.contains(c),f=h&&!e.includes(Number(c.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&t.targetWidth===a&&t.targetOffset===l&&!f)return;(r||f)&&h&&o.focus({preventScroll:!0}),eh.set(n,{ids:[...e],width:i,target:o,targetWidth:a,targetOffset:l});const p=o.getBoundingClientRect(),d=n.getBoundingClientRect();p.left<d.left?n.scrollLeft+=p.left-d.left:p.right>d.right&&(n.scrollLeft+=p.right-d.right)}function bg(){const n={group:'<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>',back:'<path d="m11 5-7 7 7 7m9-14-7 7 7 7"/>',reverse:'<path d="M20 12H4m6-6-6 6 6 6"/>',repair:'<path d="m14 6 4 4m-9 5-5 5m5-5 6-6M14 3a6 6 0 0 0-5 8L3 17a3 3 0 0 0 4 4l6-6a6 6 0 0 0 8-5l-4 2-5-5 2-4Z"/>'};for(const[t,i]of Object.entries(n)){const r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`;document.getElementById(t).style.setProperty("--order-icon",`url("data:image/svg+xml,${encodeURIComponent(r)}")`)}const e=document.getElementById("hud");new ResizeObserver(([t])=>{e.style.setProperty("--command-height",`${t.borderBoxSize?.[0]?.blockSize??t.target.getBoundingClientRect().height}px`)}).observe(document.getElementById("actions"))}function Ep(n,e,t,i=[],r=!1){const s=Io(n,i),o=n.filter(p=>!p.vehicle),a=n.filter(p=>p.vehicle),l=[...o,...a],c=l.length?te(l[0]).z-e.z:0,h=r?n[0]?.team?1:-1:Math.abs(c)>1?Math.sign(c):n[0]?.team?-1:1;let f=0;for(const[p,d]of l.entries()){if(!O(d).length)continue;const g=d.vehicle?(o.length?(o.length-1)*3+5:0)+(p-o.length)*4.5:p*3,_=e.z+h*g,v=F(e.x,Math.abs(_)<=Be(t).bound?_:e.z-h*g);if(!d.vehicle){dt(d,v,t,!r&&d.byRush,s),r&&(d.forceMarch=!0);continue}const u=We(d.vehicle.kind),m=vr(t,d.vehicle.kind),x=Math.max(2,u+.5),y=s.map(S=>({...S,clearance:(S.clearance??.95)+u})),M=pr(v,m,y,u,te(d));if(xt(M,m,u)&&!il(M,y))dt(d,M,t),r&&(d.forceMarch=!0),s.push({...M,clearance:x});else{f++;const S=d.men[0];s.push({...F(S.x,S.z),clearance:x});const T=S.route.at(-1);T&&s.push({...T,clearance:x})}}return f}const Tp=9;function Fa(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function Eg(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=te(a),c=a.men.reduce((h,f)=>A(h,l)<=A(f,l)?h:f);n.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of n)s.has(a)||(r<l.time||r-l.time>=Tp||Yn(l,t,i)?n.delete(a):o.push(l));return o}const rr=document.createElementNS("http://www.w3.org/2000/svg","svg");rr.id="sight";rr.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const js=(n,e,t)=>F(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),Jn=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function br(n,e){const t=rr.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function Tg(n,e,t,i,r,s){if(!n?.vehicle&&!n?.mortar&&!n?.atGun||!O(n).length){rr.style.display="none";return}rr.parentNode||document.getElementById("hud").prepend(rr),rr.style.display="block";const o=n.mortar||n.atGun?O(n)[0]:n.men[0],a=n.vehicle,l=n.atGun?Mr[_e(n)].range:n.mortar?zt.range:Qe(_e(n),a?.kind).range,c=m=>r(m,.22),h=c(o),f=(m,x=0,y=Math.PI,M=96)=>{let S="",T=!1;for(let C=0;C<=M;C++){const b=js(o,m,x+y*(2*C/M-1)),E=c(b);if(!Number.isFinite(E.x+E.z)||Math.abs(E.z)>innerHeight*4||Math.abs(E.x)>innerWidth*4||Math.max(Math.abs(b.x),Math.abs(b.z))>Be(i).bound){T=!1;continue}S+=(T?"L":"M")+Jn(E),T=!0}return S};br(0,e?f(l):""),br(1,e?f(n.mortar?zt.minimum:3,0,Math.PI,36):"");const p=js(o,4,o.angle);br(2,n.mortar?"":f(3.35,o.angle,Math.acos(.64),24)+"M"+Jn(c(js(o,3.35,o.angle-.18)))+"L"+Jn(c(p))+"L"+Jn(c(js(o,3.35,o.angle+.18)))),br(3,e&&a?"M"+Jn(h)+"L"+Jn(c(js(o,6,a.turret))):"");const d=t&&e&&!n.mortar?Od(n,t,i):void 0,g=t&&n.mortar&&s?Po(s,n,t):"",_=!!t&&(n.mortar?!!g:e?!d?.valid:A(o,t)<.75);rr.dataset.state=_?"invalid":d?.blocked?"blocked":"clear";const v=t&&c(d?.hit??t);return br(4,v?"M"+Jn(h)+"L"+Jn(v):""),br(5,d?.blocked&&v&&t?"M"+Jn(v)+"L"+Jn(c(t)):""),br(6,v?"M"+Jn(v)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?n.mortar?g||`Навесной огонь · ${A(o,t).toFixed(1)} м · ${zt.ammo} боеп.`:e?d?(_?d.distance<3?"Слишком близко":"Вне дальности":d.blocked?"Преграда":"До цели")+" · "+d.distance.toFixed(1)+" м":"За границей карты":_?"Слишком близко":"Отпустите для разворота":void 0}function Ec(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function wp(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&O(s).length&&t.add(s.id)}return[...t]}function wg(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+Ca[n.armies[0]]+"</td><td>"+(n.armies[1]===1?"ГЕР":Ca[n.armies[1]])+"</td></tr></thead><tbody>"+(n.annihilation?"":i("Очки",n.score.map(Math.ceil)))+(n.supply?i("Захваты",n.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(n.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+t+"</small>":"")+"</section>"}function Ap(n){if(n.carrier!=null||n.inside||n.boarding!=null||n.retrieval||!n.men.some(s=>s.hp>0))return;const e=n.marchContact?{goal:n.marchContact.goal,caption:"После боя"}:n.vehicle?.traffic?{goal:n.vehicle.traffic.goal,caption:"После разъезда"}:void 0,t=n.men.find(s=>s.hp>0&&s.route.length),i=e?.goal??t?.route.at(-1);if(!i)return;const r=t?t.route:[];return{goal:i,mover:t,path:r,pending:e}}function Ag(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}const th=new WeakMap;function zn(n,e){th.get(n)!==e&&(th.set(n,e),n.innerHTML=e)}const Ju="180",Rg=0,nh=1,Cg=2,Pg=0,ul=1,Ig=2,zi=3,mr=0,Pn=1,vi=2,ur=0,Es=1,ih=2,rh=3,sh=4,Lg=5,Ur=100,Dg=101,Ug=102,zg=103,Ng=104,Fg=200,kg=201,Og=202,Bg=203,Tc=204,wc=205,Gg=206,Hg=207,Vg=208,Wg=209,Xg=210,qg=211,Yg=212,jg=213,$g=214,Ac=0,Rc=1,Cc=2,Ds=3,Pc=4,Ic=5,Lc=6,Dc=7,Qu=0,Zg=1,Kg=2,fr=0,Jg=1,Qg=2,ev=3,tv=4,nv=5,iv=6,rv=7,Rp=300,Us=301,zs=302,Uc=303,zc=304,fl=306,Nc=1e3,Vr=1001,Fc=1002,Bn=1003,sv=1004,Ho=1005,oi=1006,Il=1007,Wr=1008,Ti=1009,Cp=1010,Pp=1011,vo=1012,ef=1013,Yr=1014,_i=1015,Lo=1016,tf=1017,nf=1018,xo=1020,Ip=35902,Lp=35899,Dp=1021,Up=1022,ai=1023,_o=1026,Mo=1027,hl=1028,rf=1029,zp=1030,sf=1031,of=1033,ga=33776,va=33777,xa=33778,_a=33779,kc=35840,Oc=35841,Bc=35842,Gc=35843,Hc=36196,Vc=37492,Wc=37496,Xc=37808,qc=37809,Yc=37810,jc=37811,$c=37812,Zc=37813,Kc=37814,Jc=37815,Qc=37816,eu=37817,tu=37818,nu=37819,iu=37820,ru=37821,su=36492,ou=36494,au=36495,lu=36283,cu=36284,uu=36285,fu=36286,ov=3200,av=3201,af=0,lv=1,sr="",Rn="srgb",Ns="srgb-linear",ka="linear",At="srgb",Jr=7680,oh=519,cv=512,uv=513,fv=514,Np=515,hv=516,dv=517,pv=518,mv=519,ah=35044,gv=35048,lh="300 es",Mi=2e3,Oa=2001;class Gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ch=1234567;const fo=Math.PI/180,yo=180/Math.PI;function Hs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function lf(n,e){return(n%e+e)%e}function vv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function xv(n,e,t){return n!==e?(t-n)/(e-n):0}function ho(n,e,t){return(1-t)*n+t*e}function _v(n,e,t,i){return ho(n,e,1-Math.exp(-t*i))}function Mv(n,e=1){return e-Math.abs(lf(n,e*2)-e)}function yv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ev(n,e){return n+Math.random()*(e-n)}function Tv(n){return n*(.5-Math.random())}function wv(n){n!==void 0&&(ch=n);let e=ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Av(n){return n*fo}function Rv(n){return n*yo}function Cv(n){return(n&n-1)===0&&n!==0}function Pv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Iv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lv(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),p=o((e-i)/2),d=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*f,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ms(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Dv={DEG2RAD:fo,RAD2DEG:yo,generateUUID:Hs,clamp:lt,euclideanModulo:lf,mapLinear:vv,inverseLerp:xv,lerp:ho,damp:_v,pingpong:Mv,smoothstep:yv,smootherstep:Sv,randInt:bv,randFloat:Ev,randFloatSpread:Tv,seededRandom:wv,degToRad:Av,radToDeg:Rv,isPowerOfTwo:Cv,ceilPowerOfTwo:Pv,floorPowerOfTwo:Iv,setQuaternionFromProperEuler:Lv,normalize:Sn,denormalize:ms};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Do{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const p=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==p||c!==d||h!==g){let v=1-a;const u=l*p+c*d+h*g+f*_,m=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const M=Math.sqrt(x),S=Math.atan2(M,u*m);v=Math.sin(v*S)/M,a=Math.sin(a*S)/M}const y=a*m;if(l=l*v+p*y,c=c*v+d*y,h=h*v+g*y,f=f*v+_*y,v===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],p=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*f+l*d-c*p,e[t+1]=l*g+h*p+c*f-a*d,e[t+2]=c*g+h*d+a*p-l*f,e[t+3]=h*g-a*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),p=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=p*h*f+c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f-p*d*g;break;case"YXZ":this._x=p*h*f+c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f+p*d*g;break;case"ZXY":this._x=p*h*f-c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f-p*d*g;break;case"ZYX":this._x=p*h*f-c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f+p*d*g;break;case"YZX":this._x=p*h*f+c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f-p*d*g;break;case"XZY":this._x=p*h*f-c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=i+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ll=new G,uh=new Do;class $e{constructor(e,t,i,r,s,o,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],d=i[5],g=i[8],_=r[0],v=r[3],u=r[6],m=r[1],x=r[4],y=r[7],M=r[2],S=r[5],T=r[8];return s[0]=o*_+a*m+l*M,s[3]=o*v+a*x+l*S,s[6]=o*u+a*y+l*T,s[1]=c*_+h*m+f*M,s[4]=c*v+h*x+f*S,s[7]=c*u+h*y+f*T,s[2]=p*_+d*m+g*M,s[5]=p*v+d*x+g*S,s[8]=p*u+d*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,p=a*l-h*s,d=c*s-o*l,g=t*f+i*p+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=p*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dl=new $e;function Fp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uv(){const n=Ba("canvas");return n.style.display="block",n}const fh={};function So(n){n in fh||(fh[n]=!0,console.warn(n))}function zv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const hh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nv(){const n={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=Ts(r.r),r.g=Ts(r.g),r.b=Ts(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sr?ka:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return So("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return So("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ns]:{primaries:e,whitePoint:i,transfer:ka,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const vt=Nv();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qr;class Fv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qr===void 0&&(Qr=Ba("canvas")),Qr.width=e.width,Qr.height=e.height;const r=Qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ba("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kv=0;class cf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ul(r[o].image)):s.push(Ul(r[o]))}else s=Ul(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ov=0;const zl=new G;class Mn extends Gs{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,i=Vr,r=Vr,s=oi,o=Wr,a=ai,l=Ti,c=Mn.DEFAULT_ANISOTROPY,h=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=Hs(),this.name="",this.source=new cf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nc:e.x=e.x-Math.floor(e.x);break;case Vr:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nc:e.y=e.y-Math.floor(e.y);break;case Vr:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Rp;Mn.DEFAULT_ANISOTROPY=1;class Wt{constructor(e=0,t=0,i=0,r=1){Wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],d=l[5],g=l[9],_=l[2],v=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+_)<.1&&Math.abs(g+v)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(d+1)/2,M=(u+1)/2,S=(h+p)/4,T=(f+_)/4,C=(g+v)/4;return x>y&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=S/i,s=T/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=C/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=T/s,r=C/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(f-_)*(f-_)+(p-h)*(p-h));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(f-_)/m,this.z=(p-h)/m,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bv extends Gs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Mn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new cf(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gr extends Bv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class kp extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gv extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hn{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Wo.subVectors(this.max,$s),es.subVectors(e.a,$s),ts.subVectors(e.b,$s),ns.subVectors(e.c,$s),Yi.subVectors(ts,es),ji.subVectors(ns,ts),Er.subVectors(es,ns);let t=[0,-Yi.z,Yi.y,0,-ji.z,ji.y,0,-Er.z,Er.y,Yi.z,0,-Yi.x,ji.z,0,-ji.x,Er.z,0,-Er.x,-Yi.y,Yi.x,0,-ji.y,ji.x,0,-Er.y,Er.x,0];return!Nl(t,es,ts,ns,Wo)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,es,ts,ns,Wo))?!1:(Xo.crossVectors(Yi,ji),t=[Xo.x,Xo.y,Xo.z],Nl(t,es,ts,ns,Wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Pi=[new G,new G,new G,new G,new G,new G,new G,new G],Qn=new G,Vo=new hn,es=new G,ts=new G,ns=new G,Yi=new G,ji=new G,Er=new G,$s=new G,Wo=new G,Xo=new G,Tr=new G;function Nl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Tr.fromArray(n,s);const a=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),l=e.dot(Tr),c=t.dot(Tr),h=i.dot(Tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Hv=new hn,Zs=new G,Fl=new G;class qi{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);const t=Zs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Fl)),this.expandByPoint(Zs.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ii=new G,kl=new G,qo=new G,$i=new G,Ol=new G,Yo=new G,Bl=new G;class uf{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kl.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(kl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(qo),a=$i.dot(this.direction),l=-$i.dot(qo),c=$i.lengthSq(),h=Math.abs(1-o*o);let f,p,d,g;if(h>0)if(f=o*l-a,p=o*a-l,g=s*h,f>=0)if(p>=-g)if(p<=g){const _=1/h;f*=_,p*=_,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(kl).addScaledVector(qo,p),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);const i=Ii.dot(this.direction),r=Ii.dot(Ii)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,r,s){Ol.subVectors(t,e),Yo.subVectors(i,e),Bl.crossVectors(Ol,Yo);let o=this.direction.dot(Bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);const l=a*this.direction.dot(Yo.crossVectors($i,Yo));if(l<0)return null;const c=a*this.direction.dot(Ol.cross($i));if(c<0||l+c>o)return null;const h=-a*$i.dot(Bl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,t,i,r,s,o,a,l,c,h,f,p,d,g,_,v){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,p,d,g,_,v)}set(e,t,i,r,s,o,a,l,c,h,f,p,d,g,_,v){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=g,u[11]=_,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/is.setFromMatrixColumn(e,0).length(),s=1/is.setFromMatrixColumn(e,1).length(),o=1/is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const p=o*h,d=o*f,g=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=p-_*c,t[9]=-a*l,t[2]=_-p*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){const p=l*h,d=l*f,g=c*h,_=c*f;t[0]=p+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+p*a,t[10]=o*l}else if(e.order==="ZXY"){const p=l*h,d=l*f,g=c*h,_=c*f;t[0]=p-_*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const p=o*h,d=o*f,g=a*h,_=a*f;t[0]=l*h,t[4]=g*c-d,t[8]=p*c+_,t[1]=l*f,t[5]=_*c+p,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const p=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-p*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+g,t[10]=p-_*f}else if(e.order==="XZY"){const p=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+_,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=_*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Wv)}lookAt(e,t,i){const r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Zi.crossVectors(i,Dn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Zi.crossVectors(i,Dn)),Zi.normalize(),jo.crossVectors(Dn,Zi),r[0]=Zi.x,r[4]=jo.x,r[8]=Dn.x,r[1]=Zi.y,r[5]=jo.y,r[9]=Dn.y,r[2]=Zi.z,r[6]=jo.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],d=i[13],g=i[2],_=i[6],v=i[10],u=i[14],m=i[3],x=i[7],y=i[11],M=i[15],S=r[0],T=r[4],C=r[8],b=r[12],E=r[1],L=r[5],I=r[9],U=r[13],B=r[2],X=r[6],W=r[10],J=r[14],Y=r[3],se=r[7],he=r[11],xe=r[15];return s[0]=o*S+a*E+l*B+c*Y,s[4]=o*T+a*L+l*X+c*se,s[8]=o*C+a*I+l*W+c*he,s[12]=o*b+a*U+l*J+c*xe,s[1]=h*S+f*E+p*B+d*Y,s[5]=h*T+f*L+p*X+d*se,s[9]=h*C+f*I+p*W+d*he,s[13]=h*b+f*U+p*J+d*xe,s[2]=g*S+_*E+v*B+u*Y,s[6]=g*T+_*L+v*X+u*se,s[10]=g*C+_*I+v*W+u*he,s[14]=g*b+_*U+v*J+u*xe,s[3]=m*S+x*E+y*B+M*Y,s[7]=m*T+x*L+y*X+M*se,s[11]=m*C+x*I+y*W+M*he,s[15]=m*b+x*U+y*J+M*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],d=e[14],g=e[3],_=e[7],v=e[11],u=e[15];return g*(+s*l*f-r*c*f-s*a*p+i*c*p+r*a*d-i*l*d)+_*(+t*l*d-t*c*p+s*o*p-r*o*d+r*c*h-s*l*h)+v*(+t*c*f-t*a*d-s*o*f+i*o*d+s*a*h-i*c*h)+u*(-r*a*h-t*l*f+t*a*p+r*o*f-i*o*p+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],d=e[11],g=e[12],_=e[13],v=e[14],u=e[15],m=f*v*c-_*p*c+_*l*d-a*v*d-f*l*u+a*p*u,x=g*p*c-h*v*c-g*l*d+o*v*d+h*l*u-o*p*u,y=h*_*c-g*f*c+g*a*d-o*_*d-h*a*u+o*f*u,M=g*f*l-h*_*l-g*a*p+o*_*p+h*a*v-o*f*v,S=t*m+i*x+r*y+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=m*T,e[1]=(_*p*s-f*v*s-_*r*d+i*v*d+f*r*u-i*p*u)*T,e[2]=(a*v*s-_*l*s+_*r*c-i*v*c-a*r*u+i*l*u)*T,e[3]=(f*l*s-a*p*s-f*r*c+i*p*c+a*r*d-i*l*d)*T,e[4]=x*T,e[5]=(h*v*s-g*p*s+g*r*d-t*v*d-h*r*u+t*p*u)*T,e[6]=(g*l*s-o*v*s-g*r*c+t*v*c+o*r*u-t*l*u)*T,e[7]=(o*p*s-h*l*s+h*r*c-t*p*c-o*r*d+t*l*d)*T,e[8]=y*T,e[9]=(g*f*s-h*_*s-g*i*d+t*_*d+h*i*u-t*f*u)*T,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*u+t*a*u)*T,e[11]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*d-t*a*d)*T,e[12]=M*T,e[13]=(h*_*r-g*f*r+g*i*p-t*_*p-h*i*v+t*f*v)*T,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*v-t*a*v)*T,e[15]=(o*f*r-h*a*r+h*i*l-t*f*l-o*i*p+t*a*p)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,p=s*c,d=s*h,g=s*f,_=o*h,v=o*f,u=a*f,m=l*c,x=l*h,y=l*f,M=i.x,S=i.y,T=i.z;return r[0]=(1-(_+u))*M,r[1]=(d+y)*M,r[2]=(g-x)*M,r[3]=0,r[4]=(d-y)*S,r[5]=(1-(p+u))*S,r[6]=(v+m)*S,r[7]=0,r[8]=(g+x)*T,r[9]=(v-m)*T,r[10]=(1-(p+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=is.set(r[0],r[1],r[2]).length();const o=is.set(r[4],r[5],r[6]).length(),a=is.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);const c=1/s,h=1/o,f=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,t.setFromRotationMatrix(ei),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Mi,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(i-r),p=(t+e)/(t-e),d=(i+r)/(i-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Mi)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Oa)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Mi,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-r),p=-(t+e)/(t-e),d=-(i+r)/(i-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Mi)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Oa)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const is=new G,ei=new Tt,Vv=new G(0,0,0),Wv=new G(1,1,1),Zi=new G,jo=new G,Dn=new G,ph=new Tt,mh=new Do;class Zn{constructor(e=0,t=0,i=0,r=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class ff{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xv=0;const gh=new G,rs=new Do,Li=new Tt,$o=new G,Ks=new G,qv=new G,Yv=new Do,vh=new G(1,0,0),xh=new G(0,1,0),_h=new G(0,0,1),Mh={type:"added"},jv={type:"removed"},ss={type:"childadded",child:null},Gl={type:"childremoved",child:null};class $t extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new G,t=new Zn,i=new Do,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new $e}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(xh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(xh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$o.copy(e):$o.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Ks,$o,this.up):Li.lookAt($o,Ks,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),rs.setFromRotationMatrix(Li),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jv),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,qv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}$t.DEFAULT_UP=new G(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new G,Di=new G,Hl=new G,Ui=new G,os=new G,as=new G,yh=new G,Vl=new G,Wl=new G,Xl=new G,ql=new Wt,Yl=new Wt,jl=new Wt;class ri{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ti.subVectors(e,t),r.cross(ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ti.subVectors(r,t),Di.subVectors(i,t),Hl.subVectors(e,t);const o=ti.dot(ti),a=ti.dot(Di),l=ti.dot(Hl),c=Di.dot(Di),h=Di.dot(Hl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const p=1/f,d=(c*l-a*h)*p,g=(o*h-a*l)*p;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return ql.setScalar(0),Yl.setScalar(0),jl.setScalar(0),ql.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ql,s.x),o.addScaledVector(Yl,s.y),o.addScaledVector(jl,s.z),o}static isFrontFacing(e,t,i,r){return ti.subVectors(i,t),Di.subVectors(e,t),ti.cross(Di).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ti.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ri.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;os.subVectors(r,i),as.subVectors(s,i),Vl.subVectors(e,i);const l=os.dot(Vl),c=as.dot(Vl);if(l<=0&&c<=0)return t.copy(i);Wl.subVectors(e,r);const h=os.dot(Wl),f=as.dot(Wl);if(h>=0&&f<=h)return t.copy(r);const p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(os,o);Xl.subVectors(e,s);const d=os.dot(Xl),g=as.dot(Xl);if(g>=0&&d<=g)return t.copy(s);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(as,a);const v=h*g-d*f;if(v<=0&&f-h>=0&&d-g>=0)return yh.subVectors(s,r),a=(f-h)/(f-h+(d-g)),t.copy(r).addScaledVector(yh,a);const u=1/(v+_+p);return o=_*u,a=p*u,t.copy(i).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function $l(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=lf(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=$l(o,s,e+1/3),this.g=$l(o,s,e),this.b=$l(o,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=Op[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return vt.workingToColorSpace(vn.copy(this),e),Math.round(lt(vn.r*255,0,255))*65536+Math.round(lt(vn.g*255,0,255))*256+Math.round(lt(vn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(vn.copy(this),t);const i=vn.r,r=vn.g,s=vn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Rn){vt.workingToColorSpace(vn.copy(this),e);const t=vn.r,i=vn.g,r=vn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Zo);const i=ho(Ki.h,Zo.h,t),r=ho(Ki.s,Zo.s,t),s=ho(Ki.l,Zo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Je;Je.NAMES=Op;let $v=0;class Vs extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Es,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=wc,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tc&&(i.blendSrc=this.blendSrc),this.blendDst!==wc&&(i.blendDst=this.blendDst),this.blendEquation!==Ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class wn extends Vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new G,Ko=new it;let Zv=0;class jn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ah,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ms(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),r=Sn(r,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ah&&(e.usage=this.usage),e}}class Bp extends jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gp extends jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Dt extends jn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Kv=0;const Vn=new Tt,Zl=new $t,ls=new G,Un=new hn,Js=new hn,ln=new G;class mn extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?Gp:Bp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Un.min,Js.min),Un.expandByPoint(ln),ln.addVectors(Un.max,Js.max),Un.expandByPoint(ln)):(Un.expandByPoint(Js.min),Un.expandByPoint(Js.max))}Un.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(e,c),ln.add(ls)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new G,l[C]=new G;const c=new G,h=new G,f=new G,p=new it,d=new it,g=new it,_=new G,v=new G;function u(C,b,E){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,E),p.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,E),h.sub(c),f.sub(c),d.sub(p),g.sub(p);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(L),v.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[C].add(_),a[b].add(_),a[E].add(_),l[C].add(v),l[b].add(v),l[E].add(v))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let C=0,b=m.length;C<b;++C){const E=m[C],L=E.start,I=E.count;for(let U=L,B=L+I;U<B;U+=3)u(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new G,y=new G,M=new G,S=new G;function T(C){M.fromBufferAttribute(r,C),S.copy(M);const b=a[C];x.copy(b),x.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(S,b);const L=y.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,b=m.length;C<b;++C){const E=m[C],L=E.start,I=E.count;for(let U=L,B=L+I;U<B;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);const r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(e)for(let p=0,d=e.count;p<d;p+=3){const g=e.getX(p+0),_=e.getX(p+1),v=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let u=0;u<h;u++)p[g++]=c[d++]}return new jn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const p=c[h],d=e(p,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new Tt,wr=new uf,Jo=new qi,bh=new G,Qo=new G,ea=new G,ta=new G,Kl=new G,na=new G,Eh=new G,ia=new G;class Jt extends $t{constructor(e=new mn,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){na.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(Kl.fromBufferAttribute(f,e),o?na.addScaledVector(Kl,h):na.addScaledVector(Kl.sub(t),h))}t.add(na)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(Jo.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Jo,bh)===null||wr.origin.distanceToSquared(bh)>(e.far-e.near)**2))&&(Sh.copy(s).invert(),wr.copy(e.ray).applyMatrix4(Sh),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const v=p[g],u=o[v.materialIndex],m=Math.max(v.start,d.start),x=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=m,M=x;y<M;y+=3){const S=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);r=ra(this,u,e,i,c,h,f,S,T,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let v=g,u=_;v<u;v+=3){const m=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);r=ra(this,o,e,i,c,h,f,m,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const v=p[g],u=o[v.materialIndex],m=Math.max(v.start,d.start),x=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let y=m,M=x;y<M;y+=3){const S=y,T=y+1,C=y+2;r=ra(this,u,e,i,c,h,f,S,T,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let v=g,u=_;v<u;v+=3){const m=v,x=v+1,y=v+2;r=ra(this,o,e,i,c,h,f,m,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Jv(n,e,t,i,r,s,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===mr,a),l===null)return null;ia.copy(a),ia.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:n}}function ra(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Qo),n.getVertexPosition(l,ea),n.getVertexPosition(c,ta);const h=Jv(n,e,t,i,Qo,ea,ta,Eh);if(h){const f=new G;ri.getBarycoord(Eh,Qo,ea,ta,f),r&&(h.uv=ri.getInterpolatedAttribute(r,a,l,c,f,new it)),s&&(h.uv1=ri.getInterpolatedAttribute(s,a,l,c,f,new it)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,l,c,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new G,materialIndex:0};ri.getNormal(Qo,ea,ta,p.normal),h.face=p,h.barycoord=f}return h}class Ai extends mn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let p=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2));function g(_,v,u,m,x,y,M,S,T,C,b){const E=y/T,L=M/C,I=y/2,U=M/2,B=S/2,X=T+1,W=C+1;let J=0,Y=0;const se=new G;for(let he=0;he<W;he++){const xe=he*L-U;for(let Ue=0;Ue<X;Ue++){const ct=Ue*E-I;se[_]=ct*m,se[v]=xe*x,se[u]=B,c.push(se.x,se.y,se.z),se[_]=0,se[v]=0,se[u]=S>0?1:-1,h.push(se.x,se.y,se.z),f.push(Ue/T),f.push(1-he/C),J+=1}}for(let he=0;he<C;he++)for(let xe=0;xe<T;xe++){const Ue=p+xe+X*he,ct=p+xe+X*(he+1),_t=p+(xe+1)+X*(he+1),ot=p+(xe+1)+X*he;l.push(Ue,ct,ot),l.push(ct,_t,ot),Y+=6}a.addGroup(d,Y,b),d+=Y,p+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function bn(n){const e={};for(let t=0;t<n.length;t++){const i=Fs(n[t]);for(const r in i)e[r]=i[r]}return e}function Qv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const ex={clone:Fs,merge:bn};var tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends Vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Vp extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new G,Th=new it,wh=new it;class Xn extends Vp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Th,wh),t.subVectors(wh,Th)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cs=-90,us=1;class ix extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xn(cs,us,e,t);r.layers=this.layers,this.add(r);const s=new Xn(cs,us,e,t);s.layers=this.layers,this.add(s);const o=new Xn(cs,us,e,t);o.layers=this.layers,this.add(o);const a=new Xn(cs,us,e,t);a.layers=this.layers,this.add(a);const l=new Xn(cs,us,e,t);l.layers=this.layers,this.add(l);const c=new Xn(cs,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Wp extends Mn{constructor(e=[],t=Us,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rx extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Wp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ai(5,5,5),s=new Xi({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:ur});s.uniforms.tEquirect.value=t;const o=new Jt(r,s),a=t.minFilter;return t.minFilter===Wr&&(t.minFilter=oi),new ix(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class xs extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sx={type:"move"};class Jl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),u=this._getHandJoint(c,_);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new xs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class hf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new hf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class df extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xp extends Mn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Bn,h=Bn,f,p){super(null,o,a,l,c,h,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ah extends jn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fs=new Tt,Rh=new Tt,sa=[],Ch=new hn,ox=new Tt,Qs=new Jt,eo=new qi;class Ri extends Jt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ah(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ox)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fs),Ch.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Ch)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fs),eo.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(i),e.ray.intersectsSphere(eo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fs),Rh.multiplyMatrices(i,fs),Qs.matrixWorld=Rh,Qs.raycast(e,sa);for(let o=0,a=sa.length;o<a;o++){const l=sa[o];l.instanceId=s,l.object=this,t.push(l)}sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ah(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xp(new Float32Array(r*this.count),r,this.count,hl,_i));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ql=new G,ax=new G,lx=new $e;class nr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ql.subVectors(i,t).cross(ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||lx.getNormalMatrix(e),r=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ar=new qi,cx=new it(.5,.5),oa=new G;class dl{constructor(e=new nr,t=new nr,i=new nr,r=new nr,s=new nr,o=new nr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],p=s[6],d=s[7],g=s[8],_=s[9],v=s[10],u=s[11],m=s[12],x=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-o,d-h,u-g,M-m).normalize(),r[1].setComponents(c+o,d+h,u+g,M+m).normalize(),r[2].setComponents(c+a,d+f,u+_,M+x).normalize(),r[3].setComponents(c-a,d-f,u-_,M-x).normalize(),i)r[4].setComponents(l,p,v,y).normalize(),r[5].setComponents(c-l,d-p,u-v,M-y).normalize();else if(r[4].setComponents(c-l,d-p,u-v,M-y).normalize(),t===Mi)r[5].setComponents(c+l,d+p,u+v,M+y).normalize();else if(t===Oa)r[5].setComponents(l,p,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);const t=cx.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(oa.x=r.normal.x>0?e.max.x:e.min.x,oa.y=r.normal.y>0?e.max.y:e.min.y,oa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pl extends Mn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pf extends Mn{constructor(e,t,i=Yr,r,s,o,a=Bn,l=Bn,c,h=_o,f=1){if(h!==_o&&h!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:f};super(p,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class qp extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Uo extends mn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],p=[],d=[];let g=0;const _=[],v=i/2;let u=0;m(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(p,3)),this.setAttribute("uv",new Dt(d,2));function m(){const y=new G,M=new G;let S=0;const T=(t-e)/i;for(let C=0;C<=s;C++){const b=[],E=C/s,L=E*(t-e)+e;for(let I=0;I<=r;I++){const U=I/r,B=U*l+a,X=Math.sin(B),W=Math.cos(B);M.x=L*X,M.y=-E*i+v,M.z=L*W,f.push(M.x,M.y,M.z),y.set(X,T,W).normalize(),p.push(y.x,y.y,y.z),d.push(U,1-E),b.push(g++)}_.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){const E=_[b][C],L=_[b+1][C],I=_[b+1][C+1],U=_[b][C+1];(e>0||b!==0)&&(h.push(E,L,U),S+=3),(t>0||b!==s-1)&&(h.push(L,I,U),S+=3)}c.addGroup(u,S,0),u+=S}function x(y){const M=g,S=new it,T=new G;let C=0;const b=y===!0?e:t,E=y===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,v*E,0),p.push(0,E,0),d.push(.5,.5),g++;const L=g;for(let I=0;I<=r;I++){const B=I/r*l+a,X=Math.cos(B),W=Math.sin(B);T.x=b*W,T.y=v*E,T.z=b*X,f.push(T.x,T.y,T.z),p.push(0,E,0),S.x=X*.5+.5,S.y=W*.5*E+.5,d.push(S.x,S.y),g++}for(let I=0;I<r;I++){const U=M+I,B=L+I;y===!0?h.push(B,B+1,U):h.push(B+1,B,U),C+=3}c.addGroup(u,C,y===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zo extends mn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(s.slice(),3)),this.setAttribute("uv",new Dt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const x=new G,y=new G,M=new G;for(let S=0;S<t.length;S+=3)d(t[S+0],x),d(t[S+1],y),d(t[S+2],M),l(x,y,M,m)}function l(m,x,y,M){const S=M+1,T=[];for(let C=0;C<=S;C++){T[C]=[];const b=m.clone().lerp(y,C/S),E=x.clone().lerp(y,C/S),L=S-C;for(let I=0;I<=L;I++)I===0&&C===S?T[C][I]=b:T[C][I]=b.clone().lerp(E,I/L)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){const E=Math.floor(b/2);b%2===0?(p(T[C][E+1]),p(T[C+1][E]),p(T[C][E])):(p(T[C][E+1]),p(T[C+1][E+1]),p(T[C+1][E]))}}function c(m){const x=new G;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(m),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const m=new G;for(let x=0;x<s.length;x+=3){m.x=s[x+0],m.y=s[x+1],m.z=s[x+2];const y=v(m)/2/Math.PI+.5,M=u(m)/Math.PI+.5;o.push(y,1-M)}g(),f()}function f(){for(let m=0;m<o.length;m+=6){const x=o[m+0],y=o[m+2],M=o[m+4],S=Math.max(x,y,M),T=Math.min(x,y,M);S>.9&&T<.1&&(x<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),M<.2&&(o[m+4]+=1))}}function p(m){s.push(m.x,m.y,m.z)}function d(m,x){const y=m*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){const m=new G,x=new G,y=new G,M=new G,S=new it,T=new it,C=new it;for(let b=0,E=0;b<s.length;b+=9,E+=6){m.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),M.copy(m).add(x).add(y).divideScalar(3);const L=v(M);_(S,E+0,m,L),_(T,E+2,x,L),_(C,E+4,y,L)}}function _(m,x,y,M){M<0&&m.x===1&&(o[x]=m.x-1),y.x===0&&y.z===0&&(o[x]=M/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.vertices,e.indices,e.radius,e.details)}}class mf extends zo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mf(e.radius,e.detail)}}class gf extends zo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gf(e.radius,e.detail)}}class vf extends zo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vf(e.radius,e.detail)}}class Kn extends mn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,p=t/l,d=[],g=[],_=[],v=[];for(let u=0;u<h;u++){const m=u*p-o;for(let x=0;x<c;x++){const y=x*f-s;g.push(y,-m,0),_.push(0,0,1),v.push(x/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<a;m++){const x=m+c*u,y=m+c*(u+1),M=m+1+c*(u+1),S=m+1+c*u;d.push(x,y,S),d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ws extends mn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const p=(t-e)/r,d=new G,g=new it;for(let _=0;_<=r;_++){for(let v=0;v<=i;v++){const u=s+v/i*o;d.x=f*Math.cos(u),d.y=f*Math.sin(u),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=p}for(let _=0;_<r;_++){const v=_*(i+1);for(let u=0;u<i;u++){const m=u+v,x=m,y=m+i+1,M=m+i+2,S=m+1;a.push(x,y,S),a.push(y,M,S)}}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ml extends mn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new G,p=new G,d=[],g=[],_=[],v=[];for(let u=0;u<=i;u++){const m=[],x=u/i;let y=0;u===0&&o===0?y=.5/t:u===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){const S=M/t;f.x=-e*Math.cos(r+S*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+S*s)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),v.push(S+y,1-x),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<t;m++){const x=h[u][m+1],y=h[u][m],M=h[u+1][m],S=h[u+1][m+1];(u!==0||o>0)&&d.push(x,y,S),(u!==i-1||l<Math.PI)&&d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gl extends mn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new G,f=new G,p=new G;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){const _=g/r*s,v=d/i*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(_),f.y=(e+t*Math.cos(v))*Math.sin(_),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){const _=(r+1)*d+g-1,v=(r+1)*(d-1)+g-1,u=(r+1)*(d-1)+g,m=(r+1)*d+g;o.push(_,v,m),o.push(v,u,m)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yp extends Vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=af,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xf extends Vs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=af,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ux extends Vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fx extends Vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class jp extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class hx extends jp{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ec=new Tt,Ph=new G,Ih=new G;class dx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ph),Ih.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ih),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $p extends Vp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class px extends dx{constructor(){super(new $p(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mx extends jp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new px}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class gx extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Lh=new Tt;class vx{constructor(e,t,i=0,r=1/0){this.ray=new uf(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ff,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lh),this}intersectObject(e,t=!0,i=[]){return hu(e,this,i,t),i.sort(Dh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)hu(e[r],this,i,t);return i.sort(Dh),i}}function Dh(n,e){return n.distance-e.distance}function hu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)hu(s[o],e,t,!0)}}function Uh(n,e,t,i){const r=xx(i);switch(t){case Dp:return n*e;case hl:return n*e/r.components*r.byteLength;case rf:return n*e/r.components*r.byteLength;case zp:return n*e*2/r.components*r.byteLength;case sf:return n*e*2/r.components*r.byteLength;case Up:return n*e*3/r.components*r.byteLength;case ai:return n*e*4/r.components*r.byteLength;case of:return n*e*4/r.components*r.byteLength;case ga:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:case Gc:return Math.max(n,16)*Math.max(e,8)/4;case kc:case Bc:return Math.max(n,8)*Math.max(e,8)/2;case Hc:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case su:case ou:case au:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lu:case cu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uu:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(n){switch(n){case Ti:case Cp:return{byteLength:1,components:1};case vo:case Pp:case Lo:return{byteLength:2,components:1};case tf:case nf:return{byteLength:2,components:4};case Yr:case ef:case _i:return{byteLength:4,components:1};case Ip:case Lp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ju}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ju);function Zp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function _x(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){const g=f[p],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,f[p]=_)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ux=`#ifdef USE_BUMPMAP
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
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,x1=`struct PhysicalMaterial {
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
}`,_1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r_=`float getShadowMask() {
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
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const __=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M_=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,R_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,z_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,k_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,G_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,V_=`#define STANDARD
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
}`,W_=`#define STANDARD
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
}`,X_=`#define TOON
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
}`,q_=`#define TOON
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
}`,Y_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Mx,alphahash_pars_fragment:yx,alphamap_fragment:Sx,alphamap_pars_fragment:bx,alphatest_fragment:Ex,alphatest_pars_fragment:Tx,aomap_fragment:wx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Px,beginnormal_vertex:Ix,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Ux,clipping_planes_fragment:zx,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:kx,color_fragment:Ox,color_pars_fragment:Bx,color_pars_vertex:Gx,color_vertex:Hx,common:Vx,cube_uv_reflection_fragment:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:jx,emissivemap_pars_fragment:$x,colorspace_fragment:Zx,colorspace_pars_fragment:Kx,envmap_fragment:Jx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:e1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:h1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:r1,fog_fragment:s1,fog_pars_fragment:o1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:u1,lights_pars_begin:f1,lights_toon_fragment:d1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:v1,lights_physical_pars_fragment:x1,lights_fragment_begin:_1,lights_fragment_maps:M1,lights_fragment_end:y1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:b1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:T1,map_fragment:w1,map_pars_fragment:A1,map_particle_fragment:R1,map_particle_pars_fragment:C1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:I1,morphinstance_vertex:L1,morphcolor_vertex:D1,morphnormal_vertex:U1,morphtarget_pars_vertex:z1,morphtarget_vertex:N1,normal_fragment_begin:F1,normal_fragment_maps:k1,normal_pars_fragment:O1,normal_pars_vertex:B1,normal_vertex:G1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:j1,premultiplied_alpha_fragment:$1,project_vertex:Z1,dithering_fragment:K1,dithering_pars_fragment:J1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:r_,skinbase_vertex:s_,skinning_pars_vertex:o_,skinning_vertex:a_,skinnormal_vertex:l_,specularmap_fragment:c_,specularmap_pars_fragment:u_,tonemapping_fragment:f_,tonemapping_pars_fragment:h_,transmission_fragment:d_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:v_,worldpos_vertex:x_,background_vert:__,background_frag:M_,backgroundCube_vert:y_,backgroundCube_frag:S_,cube_vert:b_,cube_frag:E_,depth_vert:T_,depth_frag:w_,distanceRGBA_vert:A_,distanceRGBA_frag:R_,equirect_vert:C_,equirect_frag:P_,linedashed_vert:I_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:U_,meshlambert_vert:z_,meshlambert_frag:N_,meshmatcap_vert:F_,meshmatcap_frag:k_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:G_,meshphong_frag:H_,meshphysical_vert:V_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:q_,points_vert:Y_,points_frag:j_,shadow_vert:$_,shadow_frag:Z_,sprite_vert:K_,sprite_frag:J_},pe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},mi={basic:{uniforms:bn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:bn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:bn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:bn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:bn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:bn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:bn([pe.points,pe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:bn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:bn([pe.common,pe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:bn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:bn([pe.sprite,pe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:bn([pe.common,pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:bn([pe.lights,pe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};mi.physical={uniforms:bn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const aa={r:0,b:0,g:0},Rr=new Zn,Q_=new Tt;function eM(n,e,t,i,r,s,o){const a=new Je(0);let l=s===!0?0:1,c,h,f=null,p=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1;const M=g(x);M===null?u(a,l):M&&M.isColor&&(u(M,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===fl)?(h===void 0&&(h=new Jt(new Ai(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:Fs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Rr.copy(y.backgroundRotation),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(Rr)),h.material.toneMapped=vt.getTransfer(M.colorSpace)!==At,(f!==M||p!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,p=M.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Jt(new Kn(2,2),new Xi({name:"BackgroundMaterial",uniforms:Fs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=vt.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,p=M.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,y){x.getRGB(aa,Hp(n)),i.buffers.color.setClear(aa.r,aa.g,aa.b,y,o)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(a,l)},render:_,addToRenderList:v,dispose:m}}function tM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,o=!1;function a(E,L,I,U,B){let X=!1;const W=f(U,I,L);s!==W&&(s=W,c(s.object)),X=d(E,U,I,B),X&&g(E,U,I,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(E,L,I,U),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function f(E,L,I){const U=I.wireframe===!0;let B=i[E.id];B===void 0&&(B={},i[E.id]=B);let X=B[L.id];X===void 0&&(X={},B[L.id]=X);let W=X[U];return W===void 0&&(W=p(l()),X[U]=W),W}function p(E){const L=[],I=[],U=[];for(let B=0;B<t;B++)L[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:U,object:E,attributes:{},index:null}}function d(E,L,I,U){const B=s.attributes,X=L.attributes;let W=0;const J=I.getAttributes();for(const Y in J)if(J[Y].location>=0){const he=B[Y];let xe=X[Y];if(xe===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(xe=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(xe=E.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function g(E,L,I,U){const B={},X=L.attributes;let W=0;const J=I.getAttributes();for(const Y in J)if(J[Y].location>=0){let he=X[Y];he===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(he=E.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),B[Y]=xe,W++}s.attributes=B,s.attributesNum=W,s.index=U}function _(){const E=s.newAttributes;for(let L=0,I=E.length;L<I;L++)E[L]=0}function v(E){u(E,0)}function u(E,L){const I=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;I[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),B[E]!==L&&(n.vertexAttribDivisor(E,L),B[E]=L)}function m(){const E=s.newAttributes,L=s.enabledAttributes;for(let I=0,U=L.length;I<U;I++)L[I]!==E[I]&&(n.disableVertexAttribArray(I),L[I]=0)}function x(E,L,I,U,B,X,W){W===!0?n.vertexAttribIPointer(E,L,I,B,X):n.vertexAttribPointer(E,L,I,U,B,X)}function y(E,L,I,U){_();const B=U.attributes,X=I.getAttributes(),W=L.defaultAttributeValues;for(const J in X){const Y=X[J];if(Y.location>=0){let se=B[J];if(se===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){const he=se.normalized,xe=se.itemSize,Ue=e.get(se);if(Ue===void 0)continue;const ct=Ue.buffer,_t=Ue.type,ot=Ue.bytesPerElement,ee=_t===n.INT||_t===n.UNSIGNED_INT||se.gpuType===ef;if(se.isInterleavedBufferAttribute){const ie=se.data,ye=ie.stride,ke=se.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<Y.locationSize;Re++)u(Y.location+Re,ie.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<Y.locationSize;Re++)v(Y.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Re=0;Re<Y.locationSize;Re++)x(Y.location+Re,xe/Y.locationSize,_t,he,ye*ot,(ke+xe/Y.locationSize*Re)*ot,ee)}else{if(se.isInstancedBufferAttribute){for(let ie=0;ie<Y.locationSize;ie++)u(Y.location+ie,se.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ie=0;ie<Y.locationSize;ie++)v(Y.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ie=0;ie<Y.locationSize;ie++)x(Y.location+ie,xe/Y.locationSize,_t,he,xe*ot,xe/Y.locationSize*ie*ot,ee)}}else if(W!==void 0){const he=W[J];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Y.location,he);break;case 3:n.vertexAttrib3fv(Y.location,he);break;case 4:n.vertexAttrib4fv(Y.location,he);break;default:n.vertexAttrib1fv(Y.location,he)}}}}m()}function M(){C();for(const E in i){const L=i[E];for(const I in L){const U=L[I];for(const B in U)h(U[B].object),delete U[B];delete L[I]}delete i[E]}}function S(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const I in L){const U=L[I];for(const B in U)h(U[B].object),delete U[B];delete L[I]}delete i[E.id]}function T(E){for(const L in i){const I=i[L];if(I[E.id]===void 0)continue;const U=I[E.id];for(const B in U)h(U[B].object),delete U[B];delete I[E.id]}}function C(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:v,disableUnusedAttributes:m}}function nM(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,i,1)}function l(c,h,f,p){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*p[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function iM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==ai&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===Lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ti&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_i&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function rM(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new nr,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||i!==0||r;return r=p,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,d){const g=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,u=n.get(f);if(!r||g===null||g.length===0||s&&!v)s?h(null):c();else{const m=s?0:i,x=m*4;let y=u.clippingState||null;l.value=y,y=h(g,p,x,d);for(let M=0;M!==x;++M)y[M]=t[M];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,d,g){const _=f!==null?f.length:0;let v=null;if(_!==0){if(v=l.value,g!==!0||v===null){const u=d+_*4,m=p.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<u)&&(v=new Float32Array(u));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(f[x]).applyMatrix4(m,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function sM(n){let e=new WeakMap;function t(o,a){return a===Uc?o.mapping=Us:a===zc&&(o.mapping=zs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uc||a===zc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new rx(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const _s=4,zh=[.125,.215,.35,.446,.526,.582],zr=20,tc=new $p,Nh=new Je;let nc=null,ic=0,rc=0,sc=!1;const Lr=(1+Math.sqrt(5))/2,hs=1/Lr,Fh=[new G(-Lr,hs,0),new G(Lr,hs,0),new G(-hs,0,Lr),new G(hs,0,Lr),new G(0,Lr,-hs),new G(0,Lr,hs),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],oM=new G;class kh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=oM}=s;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ic,rc),this._renderer.xr.enabled=sc,e.scissorTest=!1,la(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Lo,format:ai,colorSpace:Ns,depthBuffer:!1},r=Oh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aM(s)),this._blurMaterial=lM(s,e,t)}return r}_compileMaterial(e){const t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,tc)}_sceneToCubeUV(e,t,i,r,s){const l=new Xn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Nh),f.toneMapping=fr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const _=new wn({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),v=new Jt(new Ai,_);let u=!1;const m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,u=!0):(_.color.copy(Nh),u=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));const M=this._cubeSize;la(r,y*M,x>2?M:0,M,M),f.setRenderTarget(r),u&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Us||e.mapping===zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;la(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,tc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fh[(r-s-1)%Fh.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Jt(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*zr-1),_=s/g,v=isFinite(s)?1+Math.floor(h*_):zr;v>zr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${zr}`);const u=[];let m=0;for(let T=0;T<zr;++T){const C=T/_,b=Math.exp(-C*C/2);u.push(b),T===0?m+=b:T<v&&(m+=2*b)}for(let T=0;T<u.length;T++)u[T]=u[T]/m;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-i;const y=this._sizeLods[r],M=3*y*(r>x-_s?r-x+_s:0),S=4*(this._cubeSize-y);la(t,M,S,3*y,2*y),l.setRenderTarget(t),l.render(f,tc)}}function aM(n){const e=[],t=[],i=[];let r=n;const s=n-_s+1+zh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-_s?l=zh[o-n+_s-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,v=2,u=1,m=new Float32Array(_*g*d),x=new Float32Array(v*g*d),y=new Float32Array(u*g*d);for(let S=0;S<d;S++){const T=S%3*2/3-1,C=S>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];m.set(b,_*g*S),x.set(p,v*g*S);const E=[S,S,S,S,S,S];y.set(E,u*g*S)}const M=new mn;M.setAttribute("position",new jn(m,_)),M.setAttribute("uv",new jn(x,v)),M.setAttribute("faceIndex",new jn(y,u)),e.push(M),r>_s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Oh(n,e,t){const i=new gr(n,e,t);return i.texture.mapping=fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function la(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function lM(n,e,t){const i=new Float32Array(zr),r=new G(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_f(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Bh(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Gh(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function _f(){return`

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
	`}function cM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Uc||l===zc,h=l===Us||l===zs;if(c||h){let f=e.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new kh(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new kh(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function uM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&So("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fM(n,e,t,i){const r={},s=new WeakMap;function o(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];const d=s.get(p);d&&(e.remove(d),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(f){const p=f.attributes;for(const d in p)e.update(p[d],n.ARRAY_BUFFER)}function c(f){const p=[],d=f.index,g=f.attributes.position;let _=0;if(d!==null){const m=d.array;_=d.version;for(let x=0,y=m.length;x<y;x+=3){const M=m[x+0],S=m[x+1],T=m[x+2];p.push(M,S,S,T,T,M)}}else if(g!==void 0){const m=g.array;_=g.version;for(let x=0,y=m.length/3-1;x<y;x+=3){const M=x+0,S=x+1,T=x+2;p.push(M,S,S,T,T,M)}}else return;const v=new(Fp(p)?Gp:Bp)(p,1);v.version=_;const u=s.get(f);u&&e.remove(u),s.set(f,v)}function h(f){const p=s.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function hM(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,s,p*o),t.update(d,i,1)}function c(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,p*o,g),t.update(d,i,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,g);let v=0;for(let u=0;u<g;u++)v+=d[u];t.update(v,i,1)}function f(p,d,g,_){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<p.length;u++)c(p[u]/o,d[u],_[u]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,s,p,0,_,0,g);let u=0;for(let m=0;m<g;m++)u+=d[m]*_[m];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function dM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function pM(n,e,t){const i=new WeakMap,r=new Wt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==f){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var d=E;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*S*4*f),C=new kp(T,M,S,f);C.type=_i,C.needsUpdate=!0;const b=y*4;for(let L=0;L<f;L++){const I=u[L],U=m[L],B=x[L],X=M*S*4*L;for(let W=0;W<I.count;W++){const J=W*b;g===!0&&(r.fromBufferAttribute(I,W),T[X+J+0]=r.x,T[X+J+1]=r.y,T[X+J+2]=r.z,T[X+J+3]=0),_===!0&&(r.fromBufferAttribute(U,W),T[X+J+4]=r.x,T[X+J+5]=r.y,T[X+J+6]=r.z,T[X+J+7]=0),v===!0&&(r.fromBufferAttribute(B,W),T[X+J+8]=r.x,T[X+J+9]=r.y,T[X+J+10]=r.z,T[X+J+11]=B.itemSize===4?r.w:1)}}p={count:f,texture:C,size:new it(M,S)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function mM(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Kp=new Mn,Hh=new pf(1,1),Jp=new kp,Qp=new Gv,e0=new Wp,Vh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function Xs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Vh[r];if(s===void 0&&(s=new Float32Array(r),Vh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vl(n,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function xM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function _M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function MM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;Yh.set(i),n.uniformMatrix2fv(this.addr,!1,Yh),on(t,i)}}function yM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;qh.set(i),n.uniformMatrix3fv(this.addr,!1,qh),on(t,i)}}function SM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;Xh.set(i),n.uniformMatrix4fv(this.addr,!1,Xh),on(t,i)}}function bM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function EM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function TM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function wM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function AM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function RM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function CM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function PM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function IM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Hh.compareFunction=Np,s=Hh):s=Kp,t.setTexture2D(e||s,r)}function LM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Qp,r)}function DM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||e0,r)}function UM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Jp,r)}function zM(n){switch(n){case 5126:return gM;case 35664:return vM;case 35665:return xM;case 35666:return _M;case 35674:return MM;case 35675:return yM;case 35676:return SM;case 5124:case 35670:return bM;case 35667:case 35671:return EM;case 35668:case 35672:return TM;case 35669:case 35673:return wM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return UM}}function NM(n,e){n.uniform1fv(this.addr,e)}function FM(n,e){const t=Xs(e,this.size,2);n.uniform2fv(this.addr,t)}function kM(n,e){const t=Xs(e,this.size,3);n.uniform3fv(this.addr,t)}function OM(n,e){const t=Xs(e,this.size,4);n.uniform4fv(this.addr,t)}function BM(n,e){const t=Xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function GM(n,e){const t=Xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function HM(n,e){const t=Xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function VM(n,e){n.uniform1iv(this.addr,e)}function WM(n,e){n.uniform2iv(this.addr,e)}function XM(n,e){n.uniform3iv(this.addr,e)}function qM(n,e){n.uniform4iv(this.addr,e)}function YM(n,e){n.uniform1uiv(this.addr,e)}function jM(n,e){n.uniform2uiv(this.addr,e)}function $M(n,e){n.uniform3uiv(this.addr,e)}function ZM(n,e){n.uniform4uiv(this.addr,e)}function KM(n,e,t){const i=this.cache,r=e.length,s=vl(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Kp,s[o])}function JM(n,e,t){const i=this.cache,r=e.length,s=vl(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Qp,s[o])}function QM(n,e,t){const i=this.cache,r=e.length,s=vl(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||e0,s[o])}function ey(n,e,t){const i=this.cache,r=e.length,s=vl(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jp,s[o])}function ty(n){switch(n){case 5126:return NM;case 35664:return FM;case 35665:return kM;case 35666:return OM;case 35674:return BM;case 35675:return GM;case 35676:return HM;case 5124:case 35670:return VM;case 35667:case 35671:return WM;case 35668:case 35672:return XM;case 35669:case 35673:return qM;case 5125:return YM;case 36294:return jM;case 36295:return $M;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return ey}}class ny{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zM(t.type)}}class iy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ty(t.type)}}class ry{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const oc=/(\w+)(\])?(\[|\.)?/g;function jh(n,e){n.seq.push(e),n.map[e.id]=e}function sy(n,e,t){const i=n.name,r=i.length;for(oc.lastIndex=0;;){const s=oc.exec(i),o=oc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){jh(t,c===void 0?new ny(a,n,e):new iy(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new ry(a),jh(t,f)),t=f}}}class Ma{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);sy(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function $h(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const oy=37297;let ay=0;function ly(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Zh=new $e;function cy(n){vt._getMatrix(Zh,vt.workingColorSpace,n);const e=`mat3( ${Zh.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case ka:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ly(n.getShaderSource(e),a)}else return s}function uy(n,e){const t=cy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fy(n,e){let t;switch(e){case Jg:t="Linear";break;case Qg:t="Reinhard";break;case ev:t="Cineon";break;case tv:t="ACESFilmic";break;case iv:t="AgX";break;case rv:t="Neutral";break;case nv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new G;function hy(){vt.getLuminanceCoefficients(ca);const n=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function py(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function my(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oo(n){return n!==""}function Jh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(gy,xy)}const vy=new Map;function xy(n,e){let t=Ke[e];if(t===void 0){const i=vy.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return du(t)}const _y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(n){return n.replace(_y,My)}function My(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function td(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function yy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ul?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ig?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Sy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case zs:e="ENVMAP_TYPE_CUBE";break;case fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function by(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===zs&&(e="ENVMAP_MODE_REFRACTION"),e}function Ey(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qu:e="ENVMAP_BLENDING_MULTIPLY";break;case Zg:e="ENVMAP_BLENDING_MIX";break;case Kg:e="ENVMAP_BLENDING_ADD";break}return e}function Ty(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function wy(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=yy(t),c=Sy(t),h=by(t),f=Ey(t),p=Ty(t),d=dy(t),g=py(s),_=r.createProgram();let v,u,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oo).join(`
`),u.length>0&&(u+=`
`)):(v=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),u=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?Ke.tonemapping_pars_fragment:"",t.toneMapping!==fr?fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,uy("linearToOutputTexel",t.outputColorSpace),hy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),o=du(o),o=Jh(o,t),o=Qh(o,t),a=du(a),a=Jh(a,t),a=Qh(a,t),o=ed(o),a=ed(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=m+v+o,y=m+u+a,M=$h(r,r.VERTEX_SHADER,x),S=$h(r,r.FRAGMENT_SHADER,y);r.attachShader(_,M),r.attachShader(_,S),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(L){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",U=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(S)||"",X=I.trim(),W=U.trim(),J=B.trim();let Y=!0,se=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,M,S);else{const he=Kh(r,M,"vertex"),xe=Kh(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+he+`
`+xe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||J==="")&&(se=!1);se&&(L.diagnostics={runnable:Y,programLog:X,vertexShader:{log:W,prefix:v},fragmentShader:{log:J,prefix:u}})}r.deleteShader(M),r.deleteShader(S),C=new Ma(r,_),b=my(r,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,oy)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ay++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}let Ay=0;class Ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Cy(e),t.set(e,i)),i}}class Cy{constructor(e){this.id=Ay++,this.code=e,this.usedTimes=0}}function Py(n,e,t,i,r,s,o){const a=new ff,l=new Ry,c=new Set,h=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,E,L,I,U){const B=I.fog,X=U.geometry,W=b.isMeshStandardMaterial?I.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),Y=J&&J.mapping===fl?J.image.height:null,se=g[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=he!==void 0?he.length:0;let Ue=0;X.morphAttributes.position!==void 0&&(Ue=1),X.morphAttributes.normal!==void 0&&(Ue=2),X.morphAttributes.color!==void 0&&(Ue=3);let ct,_t,ot,ee;if(se){const yt=mi[se];ct=yt.vertexShader,_t=yt.fragmentShader}else ct=b.vertexShader,_t=b.fragmentShader,l.update(b),ot=l.getVertexShaderID(b),ee=l.getFragmentShaderID(b);const ie=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,Re=U.isBatchedMesh===!0,rt=!!b.map,en=!!b.matcap,N=!!J,Ct=!!b.aoMap,Ye=!!b.lightMap,Ge=!!b.bumpMap,we=!!b.normalMap,Ft=!!b.displacementMap,Ae=!!b.emissiveMap,Ze=!!b.metalnessMap,an=!!b.roughnessMap,Xt=b.anisotropy>0,D=b.clearcoat>0,w=b.dispersion>0,q=b.iridescence>0,Q=b.sheen>0,re=b.transmission>0,Z=Xt&&!!b.anisotropyMap,De=D&&!!b.clearcoatMap,fe=D&&!!b.clearcoatNormalMap,Ce=D&&!!b.clearcoatRoughnessMap,Pe=q&&!!b.iridescenceMap,le=q&&!!b.iridescenceThicknessMap,ve=Q&&!!b.sheenColorMap,Oe=Q&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,me=!!b.specularColorMap,je=!!b.specularIntensityMap,k=re&&!!b.transmissionMap,ce=re&&!!b.thicknessMap,de=!!b.gradientMap,be=!!b.alphaMap,oe=b.alphaTest>0,ne=!!b.alphaHash,Te=!!b.extensions;let qe=fr;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(qe=n.toneMapping);const It={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:ct,fragmentShader:_t,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Re,batchingColor:Re&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ns,alphaToCoverage:!!b.alphaToCoverage,map:rt,matcap:en,envMap:N,envMapMode:N&&J.mapping,envMapCubeUVHeight:Y,aoMap:Ct,lightMap:Ye,bumpMap:Ge,normalMap:we,displacementMap:p&&Ft,emissiveMap:Ae,normalMapObjectSpace:we&&b.normalMapType===lv,normalMapTangentSpace:we&&b.normalMapType===af,metalnessMap:Ze,roughnessMap:an,anisotropy:Xt,anisotropyMap:Z,clearcoat:D,clearcoatMap:De,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:w,iridescence:q,iridescenceMap:Pe,iridescenceThicknessMap:le,sheen:Q,sheenColorMap:ve,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:me,specularIntensityMap:je,transmission:re,transmissionMap:k,thicknessMap:ce,gradientMap:de,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:be,alphaTest:oe,alphaHash:ne,combine:b.combine,mapUv:rt&&_(b.map.channel),aoMapUv:Ct&&_(b.aoMap.channel),lightMapUv:Ye&&_(b.lightMap.channel),bumpMapUv:Ge&&_(b.bumpMap.channel),normalMapUv:we&&_(b.normalMap.channel),displacementMapUv:Ft&&_(b.displacementMap.channel),emissiveMapUv:Ae&&_(b.emissiveMap.channel),metalnessMapUv:Ze&&_(b.metalnessMap.channel),roughnessMapUv:an&&_(b.roughnessMap.channel),anisotropyMapUv:Z&&_(b.anisotropyMap.channel),clearcoatMapUv:De&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(b.sheenRoughnessMap.channel),specularMapUv:Ie&&_(b.specularMap.channel),specularColorMapUv:me&&_(b.specularColorMap.channel),specularIntensityMapUv:je&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:ce&&_(b.thicknessMap.channel),alphaMapUv:be&&_(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(we||Xt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(rt||be),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ue,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:rt&&b.map.isVideoTexture===!0&&vt.getTransfer(b.map.colorSpace)===At,decodeVideoTextureEmissive:Ae&&b.emissiveMap.isVideoTexture===!0&&vt.getTransfer(b.emissiveMap.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vi,flipSided:b.side===Pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function u(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)E.push(L),E.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(m(E,b),x(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function m(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function x(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const E=g[b.type];let L;if(E){const I=mi[E];L=ex.clone(I.uniforms)}else L=b.uniforms;return L}function M(b,E){let L;for(let I=0,U=h.length;I<U;I++){const B=h[I];if(B.cacheKey===E){L=B,++L.usedTimes;break}}return L===void 0&&(L=new wy(n,E,b,s),h.push(L)),L}function S(b){if(--b.usedTimes===0){const E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function Iy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ly(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function nd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function id(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,p,d,g,_,v){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:v},n[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=v),e++,u}function a(f,p,d,g,_,v){const u=o(f,p,d,g,_,v);d.transmission>0?i.push(u):d.transparent===!0?r.push(u):t.push(u)}function l(f,p,d,g,_,v){const u=o(f,p,d,g,_,v);d.transmission>0?i.unshift(u):d.transparent===!0?r.unshift(u):t.unshift(u)}function c(f,p){t.length>1&&t.sort(f||Ly),i.length>1&&i.sort(p||nd),r.length>1&&r.sort(p||nd)}function h(){for(let f=e,p=n.length;f<p;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Dy(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new id,n.set(i,[o])):r>=s.length?(o=new id,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Uy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Je};break;case"SpotLight":t={position:new G,direction:new G,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function zy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ny=0;function Fy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ky(n){const e=new Uy,t=zy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,s=new Tt,o=new Tt;function a(c){let h=0,f=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,_=0,v=0,u=0,m=0,x=0,y=0,M=0,S=0,T=0;c.sort(Fy);for(let b=0,E=c.length;b<E;b++){const L=c[b],I=L.color,U=L.intensity,B=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=I.r*U,f+=I.g*U,p+=I.b*U;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],U);T++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,Y=t.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=L.shadow.matrix,m++}i.directional[d]=W,d++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(I).multiplyScalar(U),W.distance=B,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;const J=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,J.updateMatrices(L),L.castShadow&&S++),i.spotLightMatrix[_]=J.matrix,L.castShadow){const Y=t.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=X,y++}_++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(I).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=W,v++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,Y=t.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,Y.shadowCameraNear=J.camera.near,Y.shadowCameraFar=J.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,x++}i.point[g]=W,g++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(U),W.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[u]=W,u++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==v||C.hemiLength!==u||C.numDirectionalShadows!==m||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=v,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=v,C.hemiLength=u,C.numDirectionalShadows=m,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=T,i.version=Ny++)}function l(c,h){let f=0,p=0,d=0,g=0,_=0;const v=h.matrixWorldInverse;for(let u=0,m=c.length;u<m;u++){const x=c[u];if(x.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),f++}else if(x.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),d++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),o.identity(),s.copy(x.matrixWorld),s.premultiply(v),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),p++}else if(x.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:l,state:i}}function rd(n){const e=new ky(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Oy(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new rd(n),e.set(r,[a])):s>=o.length?(a=new rd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`;function Hy(n,e,t){let i=new dl;const r=new it,s=new it,o=new Wt,a=new ux({depthPacking:av}),l=new fx,c={},h=t.maxTextureSize,f={[mr]:Pn,[Pn]:mr,[vi]:vi},p=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:By,fragmentShader:Gy}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new mn;g.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Jt(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ul;let u=this.type;this.render=function(S,T,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ur),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=u!==zi&&this.type===zi,B=u===zi&&this.type!==zi;for(let X=0,W=S.length;X<W;X++){const J=S[X],Y=J.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const se=Y.getFrameExtents();if(r.multiply(se),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,Y.mapSize.y=s.y)),Y.map===null||U===!0||B===!0){const xe=this.type!==zi?{minFilter:Bn,magFilter:Bn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new gr(r.x,r.y,xe),Y.map.texture.name=J.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const he=Y.getViewportCount();for(let xe=0;xe<he;xe++){const Ue=Y.getViewport(xe);o.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),I.viewport(o),Y.updateMatrices(J,xe),i=Y.getFrustum(),y(T,C,Y.camera,J,this.type)}Y.isPointLightShadow!==!0&&this.type===zi&&m(Y,C),Y.needsUpdate=!1}u=this.type,v.needsUpdate=!1,n.setRenderTarget(b,E,L)};function m(S,T){const C=e.update(_);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new gr(r.x,r.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,C,p,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,C,d,_,null)}function x(S,T,C,b){let E=null;const L=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const I=E.uuid,U=T.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let X=B[U];X===void 0&&(X=E.clone(),B[U]=X,T.addEventListener("dispose",M)),E=X}if(E.visible=T.visible,E.wireframe=T.wireframe,b===zi?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:f[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=n.properties.get(E);I.light=C}return E}function y(S,T,C,b,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===zi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const U=e.update(S),B=S.material;if(Array.isArray(B)){const X=U.groups;for(let W=0,J=X.length;W<J;W++){const Y=X[W],se=B[Y.materialIndex];if(se&&se.visible){const he=x(S,se,b,E);S.onBeforeShadow(n,S,T,C,U,he,Y),n.renderBufferDirect(C,null,U,he,S,Y),S.onAfterShadow(n,S,T,C,U,he,Y)}}}else if(B.visible){const X=x(S,B,b,E);S.onBeforeShadow(n,S,T,C,U,X,null),n.renderBufferDirect(C,null,U,X,S,null),S.onAfterShadow(n,S,T,C,U,X,null)}}const I=S.children;for(let U=0,B=I.length;U<B;U++)y(I[U],T,C,b,E)}function M(S){S.target.removeEventListener("dispose",M);for(const C in c){const b=c[C],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const Vy={[Ac]:Rc,[Cc]:Lc,[Pc]:Dc,[Ds]:Ic,[Rc]:Ac,[Lc]:Cc,[Dc]:Pc,[Ic]:Ds};function Wy(n,e){function t(){let k=!1;const ce=new Wt;let de=null;const be=new Wt(0,0,0,0);return{setMask:function(oe){de!==oe&&!k&&(n.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){k=oe},setClear:function(oe,ne,Te,qe,It){It===!0&&(oe*=qe,ne*=qe,Te*=qe),ce.set(oe,ne,Te,qe),be.equals(ce)===!1&&(n.clearColor(oe,ne,Te,qe),be.copy(ce))},reset:function(){k=!1,de=null,be.set(-1,0,0,0)}}}function i(){let k=!1,ce=!1,de=null,be=null,oe=null;return{setReversed:function(ne){if(ce!==ne){const Te=e.get("EXT_clip_control");ne?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ce=ne;const qe=oe;oe=null,this.setClear(qe)}},getReversed:function(){return ce},setTest:function(ne){ne?ie(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ne){de!==ne&&!k&&(n.depthMask(ne),de=ne)},setFunc:function(ne){if(ce&&(ne=Vy[ne]),be!==ne){switch(ne){case Ac:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Cc:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Ic:n.depthFunc(n.GEQUAL);break;case Lc:n.depthFunc(n.GREATER);break;case Dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=ne}},setLocked:function(ne){k=ne},setClear:function(ne){oe!==ne&&(ce&&(ne=1-ne),n.clearDepth(ne),oe=ne)},reset:function(){k=!1,de=null,be=null,oe=null,ce=!1}}}function r(){let k=!1,ce=null,de=null,be=null,oe=null,ne=null,Te=null,qe=null,It=null;return{setTest:function(yt){k||(yt?ie(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(yt){ce!==yt&&!k&&(n.stencilMask(yt),ce=yt)},setFunc:function(yt,Ci,fi){(de!==yt||be!==Ci||oe!==fi)&&(n.stencilFunc(yt,Ci,fi),de=yt,be=Ci,oe=fi)},setOp:function(yt,Ci,fi){(ne!==yt||Te!==Ci||qe!==fi)&&(n.stencilOp(yt,Ci,fi),ne=yt,Te=Ci,qe=fi)},setLocked:function(yt){k=yt},setClear:function(yt){It!==yt&&(n.clearStencil(yt),It=yt)},reset:function(){k=!1,ce=null,de=null,be=null,oe=null,ne=null,Te=null,qe=null,It=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},p=new WeakMap,d=[],g=null,_=!1,v=null,u=null,m=null,x=null,y=null,M=null,S=null,T=new Je(0,0,0),C=0,b=!1,E=null,L=null,I=null,U=null,B=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=J>=2);let se=null,he={};const xe=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),ct=new Wt().fromArray(xe),_t=new Wt().fromArray(Ue);function ot(k,ce,de,be){const oe=new Uint8Array(4),ne=n.createTexture();n.bindTexture(k,ne),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<de;Te++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ce+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ne}const ee={};ee[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Ds),Ge(!1),we(nh),ie(n.CULL_FACE),Ct(ur);function ie(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ye(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ke(k,ce){return f[k]!==ce?(n.bindFramebuffer(k,ce),f[k]=ce,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Re(k,ce){let de=d,be=!1;if(k){de=p.get(ce),de===void 0&&(de=[],p.set(ce,de));const oe=k.textures;if(de.length!==oe.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Te=oe.length;ne<Te;ne++)de[ne]=n.COLOR_ATTACHMENT0+ne;de.length=oe.length,be=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,be=!0);be&&n.drawBuffers(de)}function rt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const en={[Ur]:n.FUNC_ADD,[Dg]:n.FUNC_SUBTRACT,[Ug]:n.FUNC_REVERSE_SUBTRACT};en[zg]=n.MIN,en[Ng]=n.MAX;const N={[Fg]:n.ZERO,[kg]:n.ONE,[Og]:n.SRC_COLOR,[Tc]:n.SRC_ALPHA,[Xg]:n.SRC_ALPHA_SATURATE,[Vg]:n.DST_COLOR,[Gg]:n.DST_ALPHA,[Bg]:n.ONE_MINUS_SRC_COLOR,[wc]:n.ONE_MINUS_SRC_ALPHA,[Wg]:n.ONE_MINUS_DST_COLOR,[Hg]:n.ONE_MINUS_DST_ALPHA,[qg]:n.CONSTANT_COLOR,[Yg]:n.ONE_MINUS_CONSTANT_COLOR,[jg]:n.CONSTANT_ALPHA,[$g]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(k,ce,de,be,oe,ne,Te,qe,It,yt){if(k===ur){_===!0&&(ye(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),k!==Lg){if(k!==v||yt!==b){if((u!==Ur||y!==Ur)&&(n.blendEquation(n.FUNC_ADD),u=Ur,y=Ur),yt)switch(k){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ih:n.blendFunc(n.ONE,n.ONE);break;case rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ih:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}m=null,x=null,M=null,S=null,T.set(0,0,0),C=0,v=k,b=yt}return}oe=oe||ce,ne=ne||de,Te=Te||be,(ce!==u||oe!==y)&&(n.blendEquationSeparate(en[ce],en[oe]),u=ce,y=oe),(de!==m||be!==x||ne!==M||Te!==S)&&(n.blendFuncSeparate(N[de],N[be],N[ne],N[Te]),m=de,x=be,M=ne,S=Te),(qe.equals(T)===!1||It!==C)&&(n.blendColor(qe.r,qe.g,qe.b,It),T.copy(qe),C=It),v=k,b=!1}function Ye(k,ce){k.side===vi?ye(n.CULL_FACE):ie(n.CULL_FACE);let de=k.side===Pn;ce&&(de=!de),Ge(de),k.blending===Es&&k.transparent===!1?Ct(ur):Ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const be=k.stencilWrite;a.setTest(be),be&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ae(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(k){E!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),E=k)}function we(k){k!==Rg?(ie(n.CULL_FACE),k!==L&&(k===nh?n.cullFace(n.BACK):k===Cg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),L=k}function Ft(k){k!==I&&(W&&n.lineWidth(k),I=k)}function Ae(k,ce,de){k?(ie(n.POLYGON_OFFSET_FILL),(U!==ce||B!==de)&&(n.polygonOffset(ce,de),U=ce,B=de)):ye(n.POLYGON_OFFSET_FILL)}function Ze(k){k?ie(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function an(k){k===void 0&&(k=n.TEXTURE0+X-1),se!==k&&(n.activeTexture(k),se=k)}function Xt(k,ce,de){de===void 0&&(se===null?de=n.TEXTURE0+X-1:de=se);let be=he[de];be===void 0&&(be={type:void 0,texture:void 0},he[de]=be),(be.type!==k||be.texture!==ce)&&(se!==de&&(n.activeTexture(de),se=de),n.bindTexture(k,ce||ee[k]),be.type=k,be.texture=ce)}function D(){const k=he[se];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(k){ct.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ct.copy(k))}function Oe(k){_t.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),_t.copy(k))}function Ie(k,ce){let de=c.get(ce);de===void 0&&(de=new WeakMap,c.set(ce,de));let be=de.get(k);be===void 0&&(be=n.getUniformBlockIndex(ce,k.name),de.set(k,be))}function me(k,ce){const be=c.get(ce).get(k);l.get(ce)!==be&&(n.uniformBlockBinding(ce,be,k.__bindingPointIndex),l.set(ce,be))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},se=null,he={},f={},p=new WeakMap,d=[],g=null,_=!1,v=null,u=null,m=null,x=null,y=null,M=null,S=null,T=new Je(0,0,0),C=0,b=!1,E=null,L=null,I=null,U=null,B=null,ct.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:ye,bindFramebuffer:ke,drawBuffers:Re,useProgram:rt,setBlending:Ct,setMaterial:Ye,setFlipSided:Ge,setCullFace:we,setLineWidth:Ft,setPolygonOffset:Ae,setScissorTest:Ze,activeTexture:an,bindTexture:Xt,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:Pe,texImage3D:le,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:Q,texSubImage3D:re,compressedTexSubImage2D:Z,compressedTexSubImage3D:De,scissor:ve,viewport:Oe,reset:je}}function Xy(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return d?new OffscreenCanvas(D,w):Ba("canvas")}function _(D,w,q){let Q=1;const re=Xt(D);if((re.width>q||re.height>q)&&(Q=q/Math.max(re.width,re.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(Q*re.width),De=Math.floor(Q*re.height);f===void 0&&(f=g(Z,De));const fe=w?g(Z,De):f;return fe.width=Z,fe.height=De,fe.getContext("2d").drawImage(D,0,0,Z,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Z+"x"+De+")."),fe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function v(D){return D.generateMipmaps}function u(D){n.generateMipmap(D)}function m(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(D,w,q,Q,re=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=w;if(w===n.RED&&(q===n.FLOAT&&(Z=n.R32F),q===n.HALF_FLOAT&&(Z=n.R16F),q===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.R8UI),q===n.UNSIGNED_SHORT&&(Z=n.R16UI),q===n.UNSIGNED_INT&&(Z=n.R32UI),q===n.BYTE&&(Z=n.R8I),q===n.SHORT&&(Z=n.R16I),q===n.INT&&(Z=n.R32I)),w===n.RG&&(q===n.FLOAT&&(Z=n.RG32F),q===n.HALF_FLOAT&&(Z=n.RG16F),q===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RG8UI),q===n.UNSIGNED_SHORT&&(Z=n.RG16UI),q===n.UNSIGNED_INT&&(Z=n.RG32UI),q===n.BYTE&&(Z=n.RG8I),q===n.SHORT&&(Z=n.RG16I),q===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),q===n.UNSIGNED_INT&&(Z=n.RGB32UI),q===n.BYTE&&(Z=n.RGB8I),q===n.SHORT&&(Z=n.RGB16I),q===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),q===n.UNSIGNED_INT&&(Z=n.RGBA32UI),q===n.BYTE&&(Z=n.RGBA8I),q===n.SHORT&&(Z=n.RGBA16I),q===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){const De=re?ka:vt.getTransfer(Q);q===n.FLOAT&&(Z=n.RGBA32F),q===n.HALF_FLOAT&&(Z=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Z=De===At?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(D,w){let q;return D?w===null||w===Yr||w===xo?q=n.DEPTH24_STENCIL8:w===_i?q=n.DEPTH32F_STENCIL8:w===vo&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yr||w===xo?q=n.DEPTH_COMPONENT24:w===_i?q=n.DEPTH_COMPONENT32F:w===vo&&(q=n.DEPTH_COMPONENT16),q}function M(D,w){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Bn&&D.minFilter!==oi?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function S(D){const w=D.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function T(D){const w=D.target;w.removeEventListener("dispose",T),E(w)}function C(D){const w=i.get(D);if(w.__webglInit===void 0)return;const q=D.source,Q=p.get(q);if(Q){const re=Q[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(D),Object.keys(Q).length===0&&p.delete(q)}i.remove(D)}function b(D){const w=i.get(D);n.deleteTexture(w.__webglTexture);const q=D.source,Q=p.get(q);delete Q[w.__cacheKey],o.memory.textures--}function E(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let re=0;re<w.__webglFramebuffer[Q].length;re++)n.deleteFramebuffer(w.__webglFramebuffer[Q][re]);else n.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[Q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const q=D.textures;for(let Q=0,re=q.length;Q<re;Q++){const Z=i.get(q[Q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(q[Q])}i.remove(D)}let L=0;function I(){L=0}function U(){const D=L;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),L+=1,D}function B(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function X(D,w){const q=i.get(D);if(D.isVideoTexture&&Ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(q,D,w);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function W(D,w){const q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ee(q,D,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function J(D,w){const q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ee(q,D,w);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function Y(D,w){const q=i.get(D);if(D.version>0&&q.__version!==D.version){ie(q,D,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}const se={[Nc]:n.REPEAT,[Vr]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},he={[Bn]:n.NEAREST,[sv]:n.NEAREST_MIPMAP_NEAREST,[Ho]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[Il]:n.LINEAR_MIPMAP_NEAREST,[Wr]:n.LINEAR_MIPMAP_LINEAR},xe={[cv]:n.NEVER,[mv]:n.ALWAYS,[uv]:n.LESS,[Np]:n.LEQUAL,[fv]:n.EQUAL,[pv]:n.GEQUAL,[hv]:n.GREATER,[dv]:n.NOTEQUAL};function Ue(D,w){if(w.type===_i&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===oi||w.magFilter===Il||w.magFilter===Ho||w.magFilter===Wr||w.minFilter===oi||w.minFilter===Il||w.minFilter===Ho||w.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,se[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,se[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,se[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,he[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bn||w.minFilter!==Ho&&w.minFilter!==Wr||w.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ct(D,w){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",S));const Q=w.source;let re=p.get(Q);re===void 0&&(re={},p.set(Q,re));const Z=B(w);if(Z!==D.__cacheKey){re[Z]===void 0&&(re[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),re[Z].usedTimes++;const De=re[D.__cacheKey];De!==void 0&&(re[D.__cacheKey].usedTimes--,De.usedTimes===0&&b(w)),D.__cacheKey=Z,D.__webglTexture=re[Z].texture}return q}function _t(D,w,q){return Math.floor(Math.floor(D/q)/w)}function ot(D,w,q,Q){const Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,Q,w.data);else{Z.sort((le,ve)=>le.start-ve.start);let De=0;for(let le=1;le<Z.length;le++){const ve=Z[De],Oe=Z[le],Ie=ve.start+ve.count,me=_t(Oe.start,w.width,4),je=_t(ve.start,w.width,4);Oe.start<=Ie+1&&me===je&&_t(Oe.start+Oe.count-1,w.width,4)===me?ve.count=Math.max(ve.count,Oe.start+Oe.count-ve.start):(++De,Z[De]=Oe)}Z.length=De+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let le=0,ve=Z.length;le<ve;le++){const Oe=Z[le],Ie=Math.floor(Oe.start/4),me=Math.ceil(Oe.count/4),je=Ie%w.width,k=Math.floor(Ie/w.width),ce=me,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,je,k,ce,de,q,Q,w.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function ee(D,w,q){let Q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=n.TEXTURE_3D);const re=ct(D,w),Z=w.source;t.bindTexture(Q,D.__webglTexture,n.TEXTURE0+q);const De=i.get(Z);if(Z.version!==De.__version||re===!0){t.activeTexture(n.TEXTURE0+q);const fe=vt.getPrimaries(vt.workingColorSpace),Ce=w.colorSpace===sr?null:vt.getPrimaries(w.colorSpace),Pe=w.colorSpace===sr||fe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let le=_(w.image,!1,r.maxTextureSize);le=an(w,le);const ve=s.convert(w.format,w.colorSpace),Oe=s.convert(w.type);let Ie=x(w.internalFormat,ve,Oe,w.colorSpace,w.isVideoTexture);Ue(Q,w);let me;const je=w.mipmaps,k=w.isVideoTexture!==!0,ce=De.__version===void 0||re===!0,de=Z.dataReady,be=M(w,le);if(w.isDepthTexture)Ie=y(w.format===Mo,w.type),ce&&(k?t.texStorage2D(n.TEXTURE_2D,1,Ie,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ie,le.width,le.height,0,ve,Oe,null));else if(w.isDataTexture)if(je.length>0){k&&ce&&t.texStorage2D(n.TEXTURE_2D,be,Ie,je[0].width,je[0].height);for(let oe=0,ne=je.length;oe<ne;oe++)me=je[oe],k?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Oe,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,ve,Oe,me.data);w.generateMipmaps=!1}else k?(ce&&t.texStorage2D(n.TEXTURE_2D,be,Ie,le.width,le.height),de&&ot(w,le,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ie,le.width,le.height,0,ve,Oe,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,je[0].width,je[0].height,le.depth);for(let oe=0,ne=je.length;oe<ne;oe++)if(me=je[oe],w.format!==ai)if(ve!==null)if(k){if(de)if(w.layerUpdates.size>0){const Te=Uh(me.width,me.height,w.format,w.type);for(const qe of w.layerUpdates){const It=me.data.subarray(qe*Te/me.data.BYTES_PER_ELEMENT,(qe+1)*Te/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,qe,me.width,me.height,1,ve,It)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,le.depth,ve,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,me.width,me.height,le.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,le.depth,ve,Oe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,me.width,me.height,le.depth,0,ve,Oe,me.data)}else{k&&ce&&t.texStorage2D(n.TEXTURE_2D,be,Ie,je[0].width,je[0].height);for(let oe=0,ne=je.length;oe<ne;oe++)me=je[oe],w.format!==ai?ve!==null?k?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Oe,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,ve,Oe,me.data)}else if(w.isDataArrayTexture)if(k){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,le.width,le.height,le.depth),de)if(w.layerUpdates.size>0){const oe=Uh(le.width,le.height,w.format,w.type);for(const ne of w.layerUpdates){const Te=le.data.subarray(ne*oe/le.data.BYTES_PER_ELEMENT,(ne+1)*oe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,ve,Oe,Te)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,Oe,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,le.width,le.height,le.depth,0,ve,Oe,le.data);else if(w.isData3DTexture)k?(ce&&t.texStorage3D(n.TEXTURE_3D,be,Ie,le.width,le.height,le.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,Oe,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,le.width,le.height,le.depth,0,ve,Oe,le.data);else if(w.isFramebufferTexture){if(ce)if(k)t.texStorage2D(n.TEXTURE_2D,be,Ie,le.width,le.height);else{let oe=le.width,ne=le.height;for(let Te=0;Te<be;Te++)t.texImage2D(n.TEXTURE_2D,Te,Ie,oe,ne,0,ve,Oe,null),oe>>=1,ne>>=1}}else if(je.length>0){if(k&&ce){const oe=Xt(je[0]);t.texStorage2D(n.TEXTURE_2D,be,Ie,oe.width,oe.height)}for(let oe=0,ne=je.length;oe<ne;oe++)me=je[oe],k?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ve,Oe,me):t.texImage2D(n.TEXTURE_2D,oe,Ie,ve,Oe,me);w.generateMipmaps=!1}else if(k){if(ce){const oe=Xt(le);t.texStorage2D(n.TEXTURE_2D,be,Ie,oe.width,oe.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,le)}else t.texImage2D(n.TEXTURE_2D,0,Ie,ve,Oe,le);v(w)&&u(Q),De.__version=Z.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ie(D,w,q){if(w.image.length!==6)return;const Q=ct(D,w),re=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);const Z=i.get(re);if(re.version!==Z.__version||Q===!0){t.activeTexture(n.TEXTURE0+q);const De=vt.getPrimaries(vt.workingColorSpace),fe=w.colorSpace===sr?null:vt.getPrimaries(w.colorSpace),Ce=w.colorSpace===sr||De===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!Pe&&!le?ve[ne]=_(w.image[ne],!0,r.maxCubemapSize):ve[ne]=le?w.image[ne].image:w.image[ne],ve[ne]=an(w,ve[ne]);const Oe=ve[0],Ie=s.convert(w.format,w.colorSpace),me=s.convert(w.type),je=x(w.internalFormat,Ie,me,w.colorSpace),k=w.isVideoTexture!==!0,ce=Z.__version===void 0||Q===!0,de=re.dataReady;let be=M(w,Oe);Ue(n.TEXTURE_CUBE_MAP,w);let oe;if(Pe){k&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,je,Oe.width,Oe.height);for(let ne=0;ne<6;ne++){oe=ve[ne].mipmaps;for(let Te=0;Te<oe.length;Te++){const qe=oe[Te];w.format!==ai?Ie!==null?k?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,qe.width,qe.height,Ie,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,je,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,qe.width,qe.height,Ie,me,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,je,qe.width,qe.height,0,Ie,me,qe.data)}}}else{if(oe=w.mipmaps,k&&ce){oe.length>0&&be++;const ne=Xt(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Ie,me,ve[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,ve[ne].width,ve[ne].height,0,Ie,me,ve[ne].data);for(let Te=0;Te<oe.length;Te++){const It=oe[Te].image[ne].image;k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,It.width,It.height,Ie,me,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,je,It.width,It.height,0,Ie,me,It.data)}}else{k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ie,me,ve[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,Ie,me,ve[ne]);for(let Te=0;Te<oe.length;Te++){const qe=oe[Te];k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,Ie,me,qe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,je,Ie,me,qe.image[ne])}}}v(w)&&u(n.TEXTURE_CUBE_MAP),Z.__version=re.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ye(D,w,q,Q,re,Z){const De=s.convert(q.format,q.colorSpace),fe=s.convert(q.type),Ce=x(q.internalFormat,De,fe,q.colorSpace),Pe=i.get(w),le=i.get(q);if(le.__renderTarget=w,!Pe.__hasExternalTextures){const ve=Math.max(1,w.width>>Z),Oe=Math.max(1,w.height>>Z);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Z,Ce,ve,Oe,w.depth,0,De,fe,null):t.texImage2D(re,Z,Ce,ve,Oe,0,De,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,re,le.__webglTexture,0,Ft(w)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,re,le.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(D,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){const Q=w.depthTexture,re=Q&&Q.isDepthTexture?Q.type:null,Z=y(w.stencilBuffer,re),De=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Ft(w);Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,D)}else{const Q=w.textures;for(let re=0;re<Q.length;re++){const Z=Q[re],De=s.convert(Z.format,Z.colorSpace),fe=s.convert(Z.type),Ce=x(Z.internalFormat,De,fe,Z.colorSpace),Pe=Ft(w);q&&Ae(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ce,w.width,w.height):Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const re=Q.__webglTexture,Z=Ft(w);if(w.depthTexture.format===_o)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(w.depthTexture.format===Mo)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function rt(D){const w=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",re)};Q.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=Q}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const Q=D.texture.mipmaps;Q&&Q.length>0?Re(w.__webglFramebuffer[0],D):Re(w.__webglFramebuffer,D)}else if(q){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=n.createRenderbuffer(),ke(w.__webglDepthbuffer[Q],D,!1);else{const re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Z)}}else{const Q=D.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ke(w.__webglDepthbuffer,D,!1);else{const re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function en(D,w,q){const Q=i.get(D);w!==void 0&&ye(Q.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&rt(D)}function N(D){const w=D.texture,q=i.get(D),Q=i.get(w);D.addEventListener("dispose",T);const re=D.textures,Z=D.isWebGLCubeRenderTarget===!0,De=re.length>1;if(De||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=w.version,o.memory.textures++),Z){q.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)q.__webglFramebuffer[fe][Ce]=n.createFramebuffer()}else q.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)q.__webglFramebuffer[fe]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(De)for(let fe=0,Ce=re.length;fe<Ce;fe++){const Pe=i.get(re[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ae(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Ce=re[fe];q.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[fe]);const Pe=s.convert(Ce.format,Ce.colorSpace),le=s.convert(Ce.type),ve=x(Ce.internalFormat,Pe,le,Ce.colorSpace,D.isXRRenderTarget===!0),Oe=Ft(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ve,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,q.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)ye(q.__webglFramebuffer[fe][Ce],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else ye(q.__webglFramebuffer[fe],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);v(w)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let fe=0,Ce=re.length;fe<Ce;fe++){const Pe=re[fe],le=i.get(Pe);let ve=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,le.__webglTexture),Ue(ve,Pe),ye(q.__webglFramebuffer,D,Pe,n.COLOR_ATTACHMENT0+fe,ve,0),v(Pe)&&u(ve)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),Ue(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)ye(q.__webglFramebuffer[Ce],D,w,n.COLOR_ATTACHMENT0,fe,Ce);else ye(q.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,fe,0);v(w)&&u(fe),t.unbindTexture()}D.depthBuffer&&rt(D)}function Ct(D){const w=D.textures;for(let q=0,Q=w.length;q<Q;q++){const re=w[q];if(v(re)){const Z=m(D),De=i.get(re).__webglTexture;t.bindTexture(Z,De),u(Z),t.unbindTexture()}}}const Ye=[],Ge=[];function we(D){if(D.samples>0){if(Ae(D)===!1){const w=D.textures,q=D.width,Q=D.height;let re=n.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(D),fe=w.length>1;if(fe)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Ce=D.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const le=i.get(w[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,q,Q,0,0,q,Q,re,n.NEAREST),l===!0&&(Ye.length=0,Ge.length=0,Ye.push(n.COLOR_ATTACHMENT0+Pe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ye.push(Z),Ge.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const le=i.get(w[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ft(D){return Math.min(r.maxSamples,D.samples)}function Ae(D){const w=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ze(D){const w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function an(D,w){const q=D.colorSpace,Q=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Ns&&q!==sr&&(vt.getTransfer(q)===At?(Q!==ai||re!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function Xt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=Y,this.rebindTextures=en,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ae}function qy(n,e){function t(i,r=sr){let s;const o=vt.getTransfer(r);if(i===Ti)return n.UNSIGNED_BYTE;if(i===tf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ip)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cp)return n.BYTE;if(i===Pp)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===ef)return n.INT;if(i===Yr)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===Lo)return n.HALF_FLOAT;if(i===Dp)return n.ALPHA;if(i===Up)return n.RGB;if(i===ai)return n.RGBA;if(i===_o)return n.DEPTH_COMPONENT;if(i===Mo)return n.DEPTH_STENCIL;if(i===hl)return n.RED;if(i===rf)return n.RED_INTEGER;if(i===zp)return n.RG;if(i===sf)return n.RG_INTEGER;if(i===of)return n.RGBA_INTEGER;if(i===ga||i===va||i===xa||i===_a)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===Oc||i===Bc||i===Gc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hc||i===Vc||i===Wc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Hc||i===Vc)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xc||i===qc||i===Yc||i===jc||i===$c||i===Zc||i===Kc||i===Jc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===ru)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ru)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===su||i===ou||i===au)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===su)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===uu||i===fu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===lu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`;class $y{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new qp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Xi({vertexShader:Yy,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zy extends Gs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",v=new $y,u={},m=t.getContextAttributes();let x=null,y=null;const M=[],S=[],T=new it;let C=null;const b=new Xn;b.viewport=new Wt;const E=new Xn;E.viewport=new Wt;const L=[b,E],I=new gx;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ie=M[ee];return ie===void 0&&(ie=new Jl,M[ee]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(ee){let ie=M[ee];return ie===void 0&&(ie=new Jl,M[ee]=ie),ie.getGripSpace()},this.getHand=function(ee){let ie=M[ee];return ie===void 0&&(ie=new Jl,M[ee]=ie),ie.getHandSpace()};function X(ee){const ie=S.indexOf(ee.inputSource);if(ie===-1)return;const ye=M[ie];ye!==void 0&&(ye.update(ee.inputSource,ee.frame,c||o),ye.dispatchEvent({type:ee.type,data:ee.inputSource}))}function W(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",J);for(let ee=0;ee<M.length;ee++){const ie=S[ee];ie!==null&&(S[ee]=null,M[ee].disconnect(ie))}U=null,B=null,v.reset();for(const ee in u)delete u[ee];e.setRenderTarget(x),d=null,p=null,f=null,r=null,y=null,ot.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",W),r.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ke=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=m.stencil?Mo:_o,ke=m.stencil?xo:Yr);const rt={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(rt),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new gr(p.textureWidth,p.textureHeight,{format:ai,type:Ti,depthTexture:new pf(p.textureWidth,p.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new gr(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ot.setContext(r),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(ee){for(let ie=0;ie<ee.removed.length;ie++){const ye=ee.removed[ie],ke=S.indexOf(ye);ke>=0&&(S[ke]=null,M[ke].disconnect(ye))}for(let ie=0;ie<ee.added.length;ie++){const ye=ee.added[ie];let ke=S.indexOf(ye);if(ke===-1){for(let rt=0;rt<M.length;rt++)if(rt>=S.length){S.push(ye),ke=rt;break}else if(S[rt]===null){S[rt]=ye,ke=rt;break}if(ke===-1)break}const Re=M[ke];Re&&Re.connect(ye)}}const Y=new G,se=new G;function he(ee,ie,ye){Y.setFromMatrixPosition(ie.matrixWorld),se.setFromMatrixPosition(ye.matrixWorld);const ke=Y.distanceTo(se),Re=ie.projectionMatrix.elements,rt=ye.projectionMatrix.elements,en=Re[14]/(Re[10]-1),N=Re[14]/(Re[10]+1),Ct=(Re[9]+1)/Re[5],Ye=(Re[9]-1)/Re[5],Ge=(Re[8]-1)/Re[0],we=(rt[8]+1)/rt[0],Ft=en*Ge,Ae=en*we,Ze=ke/(-Ge+we),an=Ze*-Ge;if(ie.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(an),ee.translateZ(Ze),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Re[10]===-1)ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Xt=en+Ze,D=N+Ze,w=Ft-an,q=Ae+(ke-an),Q=Ct*N/D*Xt,re=Ye*N/D*Xt;ee.projectionMatrix.makePerspective(w,q,Q,re,Xt,D),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function xe(ee,ie){ie===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ie.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ie=ee.near,ye=ee.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),I.near=E.near=b.near=ie,I.far=E.far=b.far=ye,(U!==I.near||B!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=ee.layers.mask|6,b.layers.mask=I.layers.mask&3,E.layers.mask=I.layers.mask&5;const ke=ee.parent,Re=I.cameras;xe(I,ke);for(let rt=0;rt<Re.length;rt++)xe(Re[rt],ke);Re.length===2?he(I,b,E):I.projectionMatrix.copy(b.projectionMatrix),Ue(ee,I,ke)};function Ue(ee,ie,ye){ye===null?ee.matrix.copy(ie.matrixWorld):(ee.matrix.copy(ye.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ie.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=yo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(ee){l=ee,p!==null&&(p.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(ee){return u[ee]};let ct=null;function _t(ee,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){const ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ke=!1;ye.length!==I.cameras.length&&(I.cameras.length=0,ke=!0);for(let N=0;N<ye.length;N++){const Ct=ye[N];let Ye=null;if(d!==null)Ye=d.getViewport(Ct);else{const we=f.getViewSubImage(p,Ct);Ye=we.viewport,N===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let Ge=L[N];Ge===void 0&&(Ge=new Xn,Ge.layers.enable(N),Ge.viewport=new Wt,L[N]=Ge),Ge.matrix.fromArray(Ct.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ct.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),N===0&&(I.matrix.copy(Ge.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ke===!0&&I.cameras.push(Ge)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const N=f.getDepthInformation(ye[0]);N&&N.isValid&&N.texture&&v.init(N,r.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let N=0;N<ye.length;N++){const Ct=ye[N].camera;if(Ct){let Ye=u[Ct];Ye||(Ye=new qp,u[Ct]=Ye);const Ge=f.getCameraImage(Ct);Ye.sourceTexture=Ge}}}}for(let ye=0;ye<M.length;ye++){const ke=S[ye],Re=M[ye];ke!==null&&Re!==void 0&&Re.update(ke,ie,c||o)}ct&&ct(ee,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const ot=new Zp;ot.setAnimationLoop(_t),this.setAnimationLoop=function(ee){ct=ee},this.dispose=function(){}}}const Cr=new Zn,Ky=new Tt;function Jy(n,e){function t(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,Hp(n)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,m,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(v,u):u.isMeshToonMaterial?(s(v,u),f(v,u)):u.isMeshPhongMaterial?(s(v,u),h(v,u)):u.isMeshStandardMaterial?(s(v,u),p(v,u),u.isMeshPhysicalMaterial&&d(v,u,y)):u.isMeshMatcapMaterial?(s(v,u),g(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),_(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(o(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,m,x):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,t(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,t(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Pn&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,t(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Pn&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,t(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,t(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);const m=e.get(u),x=m.envMap,y=m.envMapRotation;x&&(v.envMap.value=x,Cr.copy(y),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),v.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(Cr)),v.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,v.aoMapTransform))}function o(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,t(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,m,x){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*m,v.scale.value=x*.5,u.map&&(v.map.value=u.map,t(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,t(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function f(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function p(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function d(v,u,m){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Pn&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,u){u.matcap&&(v.matcap.value=u.matcap)}function _(v,u){const m=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Qy(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,x){const y=x.program;i.uniformBlockBinding(m,y)}function c(m,x){let y=r[m.id];y===void 0&&(g(m),y=h(m),r[m.id]=y,m.addEventListener("dispose",v));const M=x.program;i.updateUBOMapping(m,M);const S=e.render.frame;s[m.id]!==S&&(p(m),s[m.id]=S)}function h(m){const x=f();m.__bindingPointIndex=x;const y=n.createBuffer(),M=m.__size,S=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function f(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(m){const x=r[m.id],y=m.uniforms,M=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,T=y.length;S<T;S++){const C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,E=C.length;b<E;b++){const L=C[b];if(d(L,S,b,M)===!0){const I=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let X=0;X<U.length;X++){const W=U[X],J=_(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,I+B,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(m,x,y,M){const S=m.value,T=x+"_"+y;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{const C=M[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(m){const x=m.uniforms;let y=0;const M=16;for(let T=0,C=x.length;T<C;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,L=b.length;E<L;E++){const I=b[E],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,X=U.length;B<X;B++){const W=U[B],J=_(W),Y=y%M,se=Y%J.boundary,he=Y+se;y+=se,he!==0&&M-he<J.storage&&(y+=M-he),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=J.storage}}}const S=y%M;return S>0&&(y+=M-S),m.__size=y,m.__cache={},this}function _(m){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=48,x.storage=48):m.isMatrix4?(x.boundary=64,x.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),x}function v(m){const x=m.target;x.removeEventListener("dispose",v);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function u(){for(const m in r)n.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class e2{constructor(e={}){const{canvas:t=Uv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let v=null,u=null;const m=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=Rn;let S=0,T=0,C=null,b=-1,E=null;const L=new Wt,I=new Wt;let U=null;const B=new Je(0);let X=0,W=t.width,J=t.height,Y=1,se=null,he=null;const xe=new Wt(0,0,W,J),Ue=new Wt(0,0,W,J);let ct=!1;const _t=new dl;let ot=!1,ee=!1;const ie=new Tt,ye=new G,ke=new Wt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function en(){return C===null?Y:1}let N=i;function Ct(R,H){return t.getContext(R,H)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ju}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",oe,!1),N===null){const H="webgl2";if(N=Ct(H,R),N===null)throw Ct(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ye,Ge,we,Ft,Ae,Ze,an,Xt,D,w,q,Q,re,Z,De,fe,Ce,Pe,le,ve,Oe,Ie,me,je;function k(){Ye=new uM(N),Ye.init(),Ie=new qy(N,Ye),Ge=new iM(N,Ye,e,Ie),we=new Wy(N,Ye),Ge.reversedDepthBuffer&&p&&we.buffers.depth.setReversed(!0),Ft=new dM(N),Ae=new Iy,Ze=new Xy(N,Ye,we,Ae,Ge,Ie,Ft),an=new sM(y),Xt=new cM(y),D=new _x(N),me=new tM(N,D),w=new fM(N,D,Ft,me),q=new mM(N,w,D,Ft),le=new pM(N,Ge,Ze),fe=new rM(Ae),Q=new Py(y,an,Xt,Ye,Ge,me,fe),re=new Jy(y,Ae),Z=new Dy,De=new Oy(Ye),Pe=new eM(y,an,Xt,we,q,d,l),Ce=new Hy(y,q,Ge),je=new Qy(N,Ft,Ge,we),ve=new nM(N,Ye,Ft),Oe=new hM(N,Ye,Ft),Ft.programs=Q.programs,y.capabilities=Ge,y.extensions=Ye,y.properties=Ae,y.renderLists=Z,y.shadowMap=Ce,y.state=we,y.info=Ft}k();const ce=new Zy(y,N);this.xr=ce,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=Ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(W,J,!1))},this.getSize=function(R){return R.set(W,J)},this.setSize=function(R,H,j=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,J=H,t.width=Math.floor(R*Y),t.height=Math.floor(H*Y),j===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(W*Y,J*Y).floor()},this.setDrawingBufferSize=function(R,H,j){W=R,J=H,Y=j,t.width=Math.floor(R*j),t.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(xe)},this.setViewport=function(R,H,j,$){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,H,j,$),we.viewport(L.copy(xe).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(Ue)},this.setScissor=function(R,H,j,$){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,H,j,$),we.scissor(I.copy(Ue).multiplyScalar(Y).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(R){we.setScissorTest(ct=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,j=!0){let $=0;if(R){let V=!1;if(C!==null){const ae=C.texture.format;V=ae===of||ae===sf||ae===rf}if(V){const ae=C.texture.type,ge=ae===Ti||ae===Yr||ae===vo||ae===xo||ae===tf||ae===nf,Ee=Pe.getClearColor(),Me=Pe.getClearAlpha(),Fe=Ee.r,He=Ee.g,ze=Ee.b;ge?(g[0]=Fe,g[1]=He,g[2]=ze,g[3]=Me,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Fe,_[1]=He,_[2]=ze,_[3]=Me,N.clearBufferiv(N.COLOR,0,_))}else $|=N.COLOR_BUFFER_BIT}H&&($|=N.DEPTH_BUFFER_BIT),j&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Pe.dispose(),Z.dispose(),De.dispose(),Ae.dispose(),an.dispose(),Xt.dispose(),q.dispose(),me.dispose(),je.dispose(),Q.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",fi),ce.removeEventListener("sessionend",Lf),yr.stop()};function de(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=Ft.autoReset,H=Ce.enabled,j=Ce.autoUpdate,$=Ce.needsUpdate,V=Ce.type;k(),Ft.autoReset=R,Ce.enabled=H,Ce.autoUpdate=j,Ce.needsUpdate=$,Ce.type=V}function oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){const H=R.target;H.removeEventListener("dispose",ne),Te(H)}function Te(R){qe(R),Ae.remove(R)}function qe(R){const H=Ae.get(R).programs;H!==void 0&&(H.forEach(function(j){Q.releaseProgram(j)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,$,V,ae){H===null&&(H=Re);const ge=V.isMesh&&V.matrixWorld.determinant()<0,Ee=V0(R,H,j,$,V);we.setMaterial($,ge);let Me=j.index,Fe=1;if($.wireframe===!0){if(Me=w.getWireframeAttribute(j),Me===void 0)return;Fe=2}const He=j.drawRange,ze=j.attributes.position;let at=He.start*Fe,wt=(He.start+He.count)*Fe;ae!==null&&(at=Math.max(at,ae.start*Fe),wt=Math.min(wt,(ae.start+ae.count)*Fe)),Me!==null?(at=Math.max(at,0),wt=Math.min(wt,Me.count)):ze!=null&&(at=Math.max(at,0),wt=Math.min(wt,ze.count));const Vt=wt-at;if(Vt<0||Vt===1/0)return;me.setup(V,$,Ee,j,Me);let Ut,Pt=ve;if(Me!==null&&(Ut=D.get(Me),Pt=Oe,Pt.setIndex(Ut)),V.isMesh)$.wireframe===!0?(we.setLineWidth($.wireframeLinewidth*en()),Pt.setMode(N.LINES)):Pt.setMode(N.TRIANGLES);else if(V.isLine){let Ne=$.linewidth;Ne===void 0&&(Ne=1),we.setLineWidth(Ne*en()),V.isLineSegments?Pt.setMode(N.LINES):V.isLineLoop?Pt.setMode(N.LINE_LOOP):Pt.setMode(N.LINE_STRIP)}else V.isPoints?Pt.setMode(N.POINTS):V.isSprite&&Pt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)So("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))Pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ne=V._multiDrawStarts,Ot=V._multiDrawCounts,mt=V._multiDrawCount,In=Me?D.get(Me).bytesPerElement:1,Zr=Ae.get($).currentProgram.getUniforms();for(let Ln=0;Ln<mt;Ln++)Zr.setValue(N,"_gl_DrawID",Ln),Pt.render(Ne[Ln]/In,Ot[Ln])}else if(V.isInstancedMesh)Pt.renderInstances(at,Vt,V.count);else if(j.isInstancedBufferGeometry){const Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ot=Math.min(j.instanceCount,Ne);Pt.renderInstances(at,Vt,Ot)}else Pt.render(at,Vt)};function It(R,H,j){R.transparent===!0&&R.side===vi&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,Bo(R,H,j),R.side=mr,R.needsUpdate=!0,Bo(R,H,j),R.side=vi):Bo(R,H,j)}this.compile=function(R,H,j=null){j===null&&(j=R),u=De.get(j),u.init(H),x.push(u),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),R!==j&&R.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const $=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ae=V.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){const Ee=ae[ge];It(Ee,j,V),$.add(Ee)}else It(ae,j,V),$.add(ae)}),u=x.pop(),$},this.compileAsync=function(R,H,j=null){const $=this.compile(R,H,j);return new Promise(V=>{function ae(){if($.forEach(function(ge){Ae.get(ge).currentProgram.isReady()&&$.delete(ge)}),$.size===0){V(R);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let yt=null;function Ci(R){yt&&yt(R)}function fi(){yr.stop()}function Lf(){yr.start()}const yr=new Zp;yr.setAnimationLoop(Ci),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(R){yt=R,ce.setAnimationLoop(R),R===null?yr.stop():yr.start()},ce.addEventListener("sessionstart",fi),ce.addEventListener("sessionend",Lf),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,C),u=De.get(R,x.length),u.init(H),x.push(u),ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),_t.setFromProjectionMatrix(ie,Mi,H.reversedDepth),ee=this.localClippingEnabled,ot=fe.init(this.clippingPlanes,ee),v=Z.get(R,m.length),v.init(),m.push(v),ce.enabled===!0&&ce.isPresenting===!0){const ae=y.xr.getDepthSensingMesh();ae!==null&&Sl(ae,H,-1/0,y.sortObjects)}Sl(R,H,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(se,he),rt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,rt&&Pe.addToRenderList(v,R),this.info.render.frame++,ot===!0&&fe.beginShadows();const j=u.state.shadowsArray;Ce.render(j,R,H),ot===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=v.opaque,V=v.transmissive;if(u.setupLights(),H.isArrayCamera){const ae=H.cameras;if(V.length>0)for(let ge=0,Ee=ae.length;ge<Ee;ge++){const Me=ae[ge];Uf($,V,R,Me)}rt&&Pe.render(R);for(let ge=0,Ee=ae.length;ge<Ee;ge++){const Me=ae[ge];Df(v,R,Me,Me.viewport)}}else V.length>0&&Uf($,V,R,H),rt&&Pe.render(R),Df(v,R,H);C!==null&&T===0&&(Ze.updateMultisampleRenderTarget(C),Ze.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,H),me.resetDefaultState(),b=-1,E=null,x.pop(),x.length>0?(u=x[x.length-1],ot===!0&&fe.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Sl(R,H,j,$){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||_t.intersectsSprite(R)){$&&ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);const ge=q.update(R),Ee=R.material;Ee.visible&&v.push(R,ge,Ee,j,ke.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||_t.intersectsObject(R))){const ge=q.update(R),Ee=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ke.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ke.copy(ge.boundingSphere.center)),ke.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(Ee)){const Me=ge.groups;for(let Fe=0,He=Me.length;Fe<He;Fe++){const ze=Me[Fe],at=Ee[ze.materialIndex];at&&at.visible&&v.push(R,ge,at,j,ke.z,ze)}}else Ee.visible&&v.push(R,ge,Ee,j,ke.z,null)}}const ae=R.children;for(let ge=0,Ee=ae.length;ge<Ee;ge++)Sl(ae[ge],H,j,$)}function Df(R,H,j,$){const V=R.opaque,ae=R.transmissive,ge=R.transparent;u.setupLightsView(j),ot===!0&&fe.setGlobalState(y.clippingPlanes,j),$&&we.viewport(L.copy($)),V.length>0&&Oo(V,H,j),ae.length>0&&Oo(ae,H,j),ge.length>0&&Oo(ge,H,j),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Uf(R,H,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new gr(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Lo:Ti,minFilter:Wr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const ae=u.state.transmissionRenderTarget[$.id],ge=$.viewport||L;ae.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);const Ee=y.getRenderTarget(),Me=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),rt&&Pe.render(j);const He=y.toneMapping;y.toneMapping=fr;const ze=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),ot===!0&&fe.setGlobalState(y.clippingPlanes,$),Oo(R,j,$),Ze.updateMultisampleRenderTarget(ae),Ze.updateRenderTargetMipmap(ae),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let wt=0,Vt=H.length;wt<Vt;wt++){const Ut=H[wt],Pt=Ut.object,Ne=Ut.geometry,Ot=Ut.material,mt=Ut.group;if(Ot.side===vi&&Pt.layers.test($.layers)){const In=Ot.side;Ot.side=Pn,Ot.needsUpdate=!0,zf(Pt,j,$,Ne,Ot,mt),Ot.side=In,Ot.needsUpdate=!0,at=!0}}at===!0&&(Ze.updateMultisampleRenderTarget(ae),Ze.updateRenderTargetMipmap(ae))}y.setRenderTarget(Ee,Me,Fe),y.setClearColor(B,X),ze!==void 0&&($.viewport=ze),y.toneMapping=He}function Oo(R,H,j){const $=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ae=R.length;V<ae;V++){const ge=R[V],Ee=ge.object,Me=ge.geometry,Fe=ge.group;let He=ge.material;He.allowOverride===!0&&$!==null&&(He=$),Ee.layers.test(j.layers)&&zf(Ee,H,j,Me,He,Fe)}}function zf(R,H,j,$,V,ae){R.onBeforeRender(y,H,j,$,V,ae),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(y,H,j,$,R,ae),V.transparent===!0&&V.side===vi&&V.forceSinglePass===!1?(V.side=Pn,V.needsUpdate=!0,y.renderBufferDirect(j,H,$,V,R,ae),V.side=mr,V.needsUpdate=!0,y.renderBufferDirect(j,H,$,V,R,ae),V.side=vi):y.renderBufferDirect(j,H,$,V,R,ae),R.onAfterRender(y,H,j,$,V,ae)}function Bo(R,H,j){H.isScene!==!0&&(H=Re);const $=Ae.get(R),V=u.state.lights,ae=u.state.shadowsArray,ge=V.state.version,Ee=Q.getParameters(R,V.state,ae,H,j),Me=Q.getProgramCacheKey(Ee);let Fe=$.programs;$.environment=R.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(R.isMeshStandardMaterial?Xt:an).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",ne),Fe=new Map,$.programs=Fe);let He=Fe.get(Me);if(He!==void 0){if($.currentProgram===He&&$.lightsStateVersion===ge)return Ff(R,Ee),He}else Ee.uniforms=Q.getUniforms(R),R.onBeforeCompile(Ee,y),He=Q.acquireProgram(Ee,Me),Fe.set(Me,He),$.uniforms=Ee.uniforms;const ze=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=fe.uniform),Ff(R,Ee),$.needsLights=X0(R),$.lightsStateVersion=ge,$.needsLights&&(ze.ambientLightColor.value=V.state.ambient,ze.lightProbe.value=V.state.probe,ze.directionalLights.value=V.state.directional,ze.directionalLightShadows.value=V.state.directionalShadow,ze.spotLights.value=V.state.spot,ze.spotLightShadows.value=V.state.spotShadow,ze.rectAreaLights.value=V.state.rectArea,ze.ltc_1.value=V.state.rectAreaLTC1,ze.ltc_2.value=V.state.rectAreaLTC2,ze.pointLights.value=V.state.point,ze.pointLightShadows.value=V.state.pointShadow,ze.hemisphereLights.value=V.state.hemi,ze.directionalShadowMap.value=V.state.directionalShadowMap,ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ze.spotShadowMap.value=V.state.spotShadowMap,ze.spotLightMatrix.value=V.state.spotLightMatrix,ze.spotLightMap.value=V.state.spotLightMap,ze.pointShadowMap.value=V.state.pointShadowMap,ze.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=He,$.uniformsList=null,He}function Nf(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Ma.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Ff(R,H){const j=Ae.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function V0(R,H,j,$,V){H.isScene!==!0&&(H=Re),Ze.resetTextureUnits();const ae=H.fog,ge=$.isMeshStandardMaterial?H.environment:null,Ee=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ns,Me=($.isMeshStandardMaterial?Xt:an).get($.envMap||ge),Fe=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,He=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ze=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,wt=!!j.morphAttributes.color;let Vt=fr;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Vt=y.toneMapping);const Ut=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pt=Ut!==void 0?Ut.length:0,Ne=Ae.get($),Ot=u.state.lights;if(ot===!0&&(ee===!0||R!==E)){const yn=R===E&&$.id===b;fe.setState($,R,yn)}let mt=!1;$.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ot.state.version||Ne.outputColorSpace!==Ee||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==Me||$.fog===!0&&Ne.fog!==ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==fe.numPlanes||Ne.numIntersection!==fe.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==He||Ne.morphTargets!==ze||Ne.morphNormals!==at||Ne.morphColors!==wt||Ne.toneMapping!==Vt||Ne.morphTargetsCount!==Pt)&&(mt=!0):(mt=!0,Ne.__version=$.version);let In=Ne.currentProgram;mt===!0&&(In=Bo($,H,V));let Zr=!1,Ln=!1,Ys=!1;const Bt=In.getUniforms(),Gn=Ne.uniforms;if(we.useProgram(In.program)&&(Zr=!0,Ln=!0,Ys=!0),$.id!==b&&(b=$.id,Ln=!0),Zr||E!==R){we.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Bt.setValue(N,"projectionMatrix",R.projectionMatrix),Bt.setValue(N,"viewMatrix",R.matrixWorldInverse);const An=Bt.map.cameraPosition;An!==void 0&&An.setValue(N,ye.setFromMatrixPosition(R.matrixWorld)),Ge.logarithmicDepthBuffer&&Bt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Bt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,Ln=!0,Ys=!0)}if(V.isSkinnedMesh){Bt.setOptional(N,V,"bindMatrix"),Bt.setOptional(N,V,"bindMatrixInverse");const yn=V.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Bt.setValue(N,"boneTexture",yn.boneTexture,Ze))}V.isBatchedMesh&&(Bt.setOptional(N,V,"batchingTexture"),Bt.setValue(N,"batchingTexture",V._matricesTexture,Ze),Bt.setOptional(N,V,"batchingIdTexture"),Bt.setValue(N,"batchingIdTexture",V._indirectTexture,Ze),Bt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Bt.setValue(N,"batchingColorTexture",V._colorsTexture,Ze));const Hn=j.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&le.update(V,j,In),(Ln||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Bt.setValue(N,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Gn.envMap.value=Me,Gn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Gn.envMapIntensity.value=H.environmentIntensity),Ln&&(Bt.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&W0(Gn,Ys),ae&&$.fog===!0&&re.refreshFogUniforms(Gn,ae),re.refreshMaterialUniforms(Gn,$,Y,J,u.state.transmissionRenderTarget[R.id]),Ma.upload(N,Nf(Ne),Gn,Ze)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ma.upload(N,Nf(Ne),Gn,Ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Bt.setValue(N,"center",V.center),Bt.setValue(N,"modelViewMatrix",V.modelViewMatrix),Bt.setValue(N,"normalMatrix",V.normalMatrix),Bt.setValue(N,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const yn=$.uniformsGroups;for(let An=0,bl=yn.length;An<bl;An++){const Sr=yn[An];je.update(Sr,In),je.bind(Sr,In)}}return In}function W0(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function X0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,j){const $=Ae.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ae.get(R.texture).__webglTexture=H,Ae.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const j=Ae.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};const q0=N.createFramebuffer();this.setRenderTarget=function(R,H=0,j=0){C=R,S=H,T=j;let $=!0,V=null,ae=!1,ge=!1;if(R){const Me=Ae.get(R);if(Me.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(Me.__webglFramebuffer===void 0)Ze.setupRenderTarget(R);else if(Me.__hasExternalTextures)Ze.rebindTextures(R,Ae.get(R.texture).__webglTexture,Ae.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ze=R.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&Ae.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(R)}}const Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);const He=Ae.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[H])?V=He[H][j]:V=He[H],ae=!0):R.samples>0&&Ze.useMultisampledRTT(R)===!1?V=Ae.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[j]:V=He,L.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else L.copy(xe).multiplyScalar(Y).floor(),I.copy(Ue).multiplyScalar(Y).floor(),U=ct;if(j!==0&&(V=q0),we.bindFramebuffer(N.FRAMEBUFFER,V)&&$&&we.drawBuffers(R,V),we.viewport(L),we.scissor(I),we.setScissorTest(U),ae){const Me=Ae.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,j)}else if(ge){const Me=H;for(let Fe=0;Fe<R.textures.length;Fe++){const He=Ae.get(R.textures[Fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Fe,He.__webglTexture,j,Me)}}else if(R!==null&&j!==0){const Me=Ae.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(R,H,j,$,V,ae,ge,Ee=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){we.bindFramebuffer(N.FRAMEBUFFER,Me);try{const Fe=R.textures[Ee],He=Fe.format,ze=Fe.type;if(!Ge.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-$&&j>=0&&j<=R.height-V&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(H,j,$,V,Ie.convert(He),Ie.convert(ze),ae))}finally{const Fe=C!==null?Ae.get(C).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,$,V,ae,ge,Ee=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me)if(H>=0&&H<=R.width-$&&j>=0&&j<=R.height-V){we.bindFramebuffer(N.FRAMEBUFFER,Me);const Fe=R.textures[Ee],He=Fe.format,ze=Fe.type;if(!Ge.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.bufferData(N.PIXEL_PACK_BUFFER,ae.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(H,j,$,V,Ie.convert(He),Ie.convert(ze),0);const wt=C!==null?Ae.get(C).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,wt);const Vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await zv(N,Vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ae),N.deleteBuffer(at),N.deleteSync(Vt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,j=0){const $=Math.pow(2,-j),V=Math.floor(R.image.width*$),ae=Math.floor(R.image.height*$),ge=H!==null?H.x:0,Ee=H!==null?H.y:0;Ze.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,ge,Ee,V,ae),we.unbindTexture()};const Y0=N.createFramebuffer(),j0=N.createFramebuffer();this.copyTextureToTexture=function(R,H,j=null,$=null,V=0,ae=null){ae===null&&(V!==0?(So("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=V,V=0):ae=0);let ge,Ee,Me,Fe,He,ze,at,wt,Vt;const Ut=R.isCompressedTexture?R.mipmaps[ae]:R.image;if(j!==null)ge=j.max.x-j.min.x,Ee=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,He=j.min.y,ze=j.isBox3?j.min.z:0;else{const Hn=Math.pow(2,-V);ge=Math.floor(Ut.width*Hn),Ee=Math.floor(Ut.height*Hn),R.isDataArrayTexture?Me=Ut.depth:R.isData3DTexture?Me=Math.floor(Ut.depth*Hn):Me=1,Fe=0,He=0,ze=0}$!==null?(at=$.x,wt=$.y,Vt=$.z):(at=0,wt=0,Vt=0);const Pt=Ie.convert(H.format),Ne=Ie.convert(H.type);let Ot;H.isData3DTexture?(Ze.setTexture3D(H,0),Ot=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ze.setTexture2DArray(H,0),Ot=N.TEXTURE_2D_ARRAY):(Ze.setTexture2D(H,0),Ot=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const mt=N.getParameter(N.UNPACK_ROW_LENGTH),In=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Zr=N.getParameter(N.UNPACK_SKIP_PIXELS),Ln=N.getParameter(N.UNPACK_SKIP_ROWS),Ys=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ut.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,He),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ze);const Bt=R.isDataArrayTexture||R.isData3DTexture,Gn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const Hn=Ae.get(R),yn=Ae.get(H),An=Ae.get(Hn.__renderTarget),bl=Ae.get(yn.__renderTarget);we.bindFramebuffer(N.READ_FRAMEBUFFER,An.__webglFramebuffer),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,bl.__webglFramebuffer);for(let Sr=0;Sr<Me;Sr++)Bt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(R).__webglTexture,V,ze+Sr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(H).__webglTexture,ae,Vt+Sr)),N.blitFramebuffer(Fe,He,ge,Ee,at,wt,ge,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||Ae.has(R)){const Hn=Ae.get(R),yn=Ae.get(H);we.bindFramebuffer(N.READ_FRAMEBUFFER,Y0),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,j0);for(let An=0;An<Me;An++)Bt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Hn.__webglTexture,V,ze+An):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Hn.__webglTexture,V),Gn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yn.__webglTexture,ae,Vt+An):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yn.__webglTexture,ae),V!==0?N.blitFramebuffer(Fe,He,ge,Ee,at,wt,ge,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):Gn?N.copyTexSubImage3D(Ot,ae,at,wt,Vt+An,Fe,He,ge,Ee):N.copyTexSubImage2D(Ot,ae,at,wt,Fe,He,ge,Ee);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Gn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ot,ae,at,wt,Vt,ge,Ee,Me,Pt,Ne,Ut.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Ot,ae,at,wt,Vt,ge,Ee,Me,Pt,Ut.data):N.texSubImage3D(Ot,ae,at,wt,Vt,ge,Ee,Me,Pt,Ne,Ut):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ae,at,wt,ge,Ee,Pt,Ne,Ut.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ae,at,wt,Ut.width,Ut.height,Pt,Ut.data):N.texSubImage2D(N.TEXTURE_2D,ae,at,wt,ge,Ee,Pt,Ne,Ut);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,In),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Zr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ln),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ys),ae===0&&H.generateMipmaps&&N.generateMipmap(Ot),we.unbindTexture()},this.initRenderTarget=function(R){Ae.get(R).__webglFramebuffer===void 0&&Ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ze.setTextureCube(R,0):R.isData3DTexture?Ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ze.setTexture2DArray(R,0):Ze.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,we.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}function t2(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function sd(n,e,t,i){const r=n.min,s=n.max,o=new G;let a=t,l=i,c=0,h=0;for(const f of[r.x,s.x])for(const p of[r.y,s.y])for(const d of[r.z,s.z]){if(o.set(f,p,d).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const g=(o.x+1)*t/2,_=(o.y+1)*i/2;a=Math.min(a,Math.floor(g)-2),l=Math.min(l,Math.floor(_)-2),c=Math.max(c,Math.ceil(g)+2),h=Math.max(h,Math.ceil(_)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,h)-l)}}let et=96,od=Yt.crossing.id,qn=new Uint8Array(et*et),t0=Float64Array.from({length:et*et},(n,e)=>Le(e%et-48,Math.floor(e/et)-48));const n2=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Bi=new Uint8Array(et*et),pu=new Uint8Array(Bi.length),ks=0,mu,ad;const Mf=new WeakMap;let Ms;function gu(n){n?qn.set(n):qn.fill(0),Ms=void 0}function n0(n,e,t){const i=Mf.get(n);return i&&i.x===n.x&&i.z===n.z&&i.sign===t&&i.range===e&&i.generation===ks?i:void 0}let ya=new Uint32Array(Bi.length),Sa=new Uint8Array(Bi.length);function i0(n){od===n.id&&et===n.fog||(od=n.id,et=n.fog,qn=new Uint8Array(et*et),t0=Float64Array.from({length:et*et},(e,t)=>Le(t%et-et/2,Math.floor(t/et)-et/2)),Bi=new Uint8Array(et*et),pu=new Uint8Array(et*et),ya=new Uint32Array(et*et),Sa=new Uint8Array(et*et),mu=void 0,Ms=void 0,ks++)}function i2(n,e,t){if(!(t!==void 0&&n===mu&&t===ad)){mu=n,ad=t,Bi.fill(0);for(const i of n)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-e,Math.ceil(i.z-i.d/2));r<e&&r<i.z+i.d/2;r++)for(let s=Math.max(-e,Math.ceil(i.x-i.w/2));s<e&&s<i.x+i.w/2;s++)wi(F(s,r),i)&&(Bi[s+e+et*(r+e)]=1);Bi.some((i,r)=>i!==pu[r])&&(ks++,pu.set(Bi))}}function r2(n,e,t){i0(Be(e));const i=et/2;i2(e,i,t);const r=n.flatMap(s=>O(s).map(o=>({man:o,range:Uu(s.vehicle?.kind),sign:o.port?.sign??0})));return Ms?.generation===ks&&Ms.observers.length===r.length&&r.every(({man:s,range:o,sign:a},l)=>n0(s,o,a)===Ms?.observers[l])?!1:(s2(n,i),Ms={generation:ks,observers:r.map(({man:s})=>Mf.get(s))},!0)}function s2(n,e){for(let t=0;t<qn.length;t++)qn[t]=qn[t]>50?108:48;for(const t of n)for(let i of O(t)){const r=Uu(t.vehicle?.kind),s=i.port?.sign??0,o=n0(i,r,s);if(o){for(let c=0;c<o.cells.length;c++)qn[o.cells[c]]=255;continue}let a=0;const l=Le(i.x,i.z);for(const[c,h]of n2)if(!(i.port&&(h*i.port.sign<=0||Math.abs(c)>=3*Math.abs(h))))for(let f=0;f<r;f++){let p=Math.round(i.x+f*c),d=Math.round(i.z+f*h);if(p<-e||p>=e||d<-e||d>=e)break;let g=p+e+et*(d+e);if(Sa[g]||(Sa[g]=1,ya[a++]=g,qn[g]=255),Bi[g]&&(!i.port||f>1)||t0[g]>l+1.55)break}for(let c=0;c<a;c++)Sa[ya[c]]=0;Mf.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:ks,cells:ya.slice(0,a)})}}let yi=Yt.crossing;const Qt=new df,jt=new Xn(41,1,.3,230),bt=new e2({antialias:!1});document.body.append(bt.domElement);Qt.background=new Je(14145216);Qt.fog=new hf(14998212,.006);const dn=new mx(16772559,2.35);dn.position.set(-32,47,-18);dn.castShadow=!0;Object.assign(dn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});dn.shadow.mapSize.set(2048,2048);dn.shadow.normalBias=.045;bt.shadowMap.enabled=!0;bt.shadowMap.autoUpdate=!1;bt.shadowMap.needsUpdate=!0;bt.shadowMap.type=ul;const r0=new hx(14872063,9606013,1.72),ui=new df;ui.background=Qt.background;ui.fog=Qt.fog;Qt.background=null;const s0=dn.clone();s0.castShadow=!1;Qt.add(s0,r0);ui.add(dn,r0.clone());const Gt=new G(0,0,5);let Wi=.27,rn=46;function _n(n=0,e=1){Wi+=n,rn=Dv.clamp(rn*e,10,yi.maxZoom??(yi.id==="crossing"?80:120)),Gt.clampScalar(-yi.bound,yi.bound),jt.position.set(Math.sin(Wi)*.73,.69,Math.cos(Wi)*.73).multiplyScalar(rn).add(Gt),jt.lookAt(Gt),jt.updateMatrixWorld()}let o0=1;function a0(n=1,e=1){o0=e;const t=e<=1?Pg:ul;if(bt.shadowMap.type!==t){bt.shadowMap.type=t;const r=new Set;ui.traverse(s=>{if(s instanceof Jt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;No()}const i=[512,1024,1536,2048][e];dn.shadow.mapSize.x!==i&&(dn.shadow.map?.dispose(),dn.shadow.map=null,dn.shadow.mapSize.set(i,i),bt.shadowMap.needsUpdate=!0,ws=""),bt.setPixelRatio(n),bt.setSize(innerWidth,innerHeight),jt.aspect=innerWidth/innerHeight,jt.updateProjectionMatrix(),_n()}const to=new vx,o2=new nr(new G(0,1,0),0);function xn(n,e){to.setFromCamera(new it(n/innerWidth*2-1,1-e/innerHeight*2),jt);const t=to.ray.intersectPlane(o2,new G);for(let i=0;i<5;i++)to.ray.at((Le(t.x,t.z)-to.ray.origin.y)/to.ray.direction.y,t);return t}const Ga=new gr(1,1);Ga.depthTexture=new pf(1,1);let ws="",Ha=0,po="";const Va=new df;Va.background=ui.background;Va.fog=ui.fog;const Gi=new Xp(qn,et,et,hl);Gi.magFilter=Gi.minFilter=oi;const l0=new Tt,jr=new Jt(new Kn(2,2),new Xi({uniforms:{vision:{value:Gi},fogSpan:{value:et},playableBound:{value:35.5},inverseVP:{value:l0},img:{value:Ga.texture},depth:{value:Ga.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));jr.frustumCulled=!1;jr.renderOrder=-100;Qt.add(jr);let Nr,c0=96;function a2(n){if(yi.id===n.id&&Gi.image.width===n.fog)return;yi=n,i0(n),Gi.dispose(),Gi.image={data:qn,width:et,height:et},Gi.needsUpdate=!0,jr.material.uniforms.fogSpan.value=et,jr.material.uniforms.playableBound.value=n.bound+.5;const e=n.id==="crossing"?48:n.extent*4/3;c0=e*2,Object.assign(dn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:n.id==="crossing"?140:n.extent*5}),dn.position.set(-32,47,-18).multiplyScalar(e/48),dn.shadow.camera.updateProjectionMatrix(),jt.far=Math.max(230,n.extent*4),jt.updateProjectionMatrix(),_n(),No()}function No(n){if(n&&ws&&!bt.shadowMap.needsUpdate){Nr=n,bt.shadowMap.needsUpdate=!0;return}Nr=void 0,ws="",bt.shadowMap.needsUpdate=!0}const yf=()=>[Gt.x,Gt.z,Wi,rn].join();function u0(){po=yf(),Ha=0}function l2(){return performance.now()<Ha||po!==yf()}let vu=!1;function c2(){vu=!1;let{width:n,height:e}=bt.domElement;const t=yf(),i=performance.now();po&&t!==po&&(Ha=i+220),po=t;const r=i<Ha,s=[n,e,t].join();if(ws!==s||Nr||!r&&bt.shadowMap.needsUpdate){vu=!0;const a=Ga,l=1;a.setSize(Math.round(n*l),Math.round(e*l));const c=ui.userData.cutaway?.();c&&(bt.shadowMap.needsUpdate=!0);const h=dn.shadow.map;if(Nr&&!r&&!c&&ws===s&&h){const p=4*c0/h.width,d=sd(Nr,dn.shadow.camera,h.width,h.height);d&&(h.scissor.set(d.x,d.y,d.w,d.h),h.scissorTest=!0);const g=sd(t2(Nr,dn.position,p),jt,a.width,a.height);g&&(a.scissor.set(g.x,g.y,g.w,g.h),a.scissorTest=!0)}Nr=void 0;const f=bt.shadowMap.needsUpdate;r&&(bt.shadowMap.needsUpdate=!1),bt.setRenderTarget(a),bt.render(ui,jt),a.scissorTest=!1,h&&(h.scissorTest=!1),bt.setRenderTarget(null),r&&(bt.shadowMap.needsUpdate=f),jr.material.uniforms.img.value=a.texture,jr.material.uniforms.depth.value=a.depthTexture,l0.multiplyMatrices(jt.matrixWorld,jt.projectionMatrixInverse),ws=s}const o=bt.shadowMap.needsUpdate;return bt.shadowMap.needsUpdate=!1,bt.render(Qt,jt),bt.shadowMap.needsUpdate=o,r}const Ni=document.createElementNS("http://www.w3.org/2000/svg","svg");Ni.id="fireArc";Ni.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let ld="",cd=[],ud;function u2(n,e,t,i,r){Ni.parentElement||document.getElementById("hud").prepend(Ni);const s=n?.mg||n?.atGun?O(n):[],o=n&&_r(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(I=>I.route.length||I.walk>.2)){Ni.style.display="none";return}Ni.style.display="block",Ni.classList.toggle("ready",n.atGun?n.atGun.setup>=Et.setup:ku(n));const a=n.atGun?Mr[_e(n)].range:void 0,l=[n.id,o.x,o.z,n.axis,a,o.port?.sign,t].join();(ud!==e||l!==ld)&&(ud=e,ld=l,cd=Rm(o,n.axis,e,a));const c=I=>I.x.toFixed(1)+" "+I.z.toFixed(1),h=I=>new G(I.x,Le(I.x,I.z)+.18,I.z).applyMatrix4(jt.matrixWorldInverse),f=I=>{const U=I.clone().applyMatrix4(jt.projectionMatrix);return{x:(U.x+1)*i/2,z:(1-U.y)*r/2}},p=h(o),d=cd.map(h),g=-jt.near,_=(I,U)=>I.clone().lerp(U,(g-I.z)/(U.z-I.z)),v=[p,...d],u=[];let m=v[v.length-1];for(const I of v)I.z<=g!=m.z<=g&&u.push(_(m,I)),I.z<=g&&u.push(I),m=I;if(u.length<3){Ni.style.display="none";return}const x=(I,U)=>{const B=Ni.children[I];B.getAttribute("d")!==U&&B.setAttribute("d",U)};x(0,"M"+u.map(I=>c(f(I))).join("L")+"Z");const y=d[32];if(p.z>g&&y.z>g){x(1,""),x(2,"");return}const M=f(p.z>g?_(p,y):p),S=f(y.z>g?_(p,y):y),T=A(M,S);x(1,"M"+c(M)+"L"+c(S));const C=(S.x-M.x)/(T||1),b=(S.z-M.z)/(T||1),E=(I,U)=>c({x:M.x+C*I-b*U,z:M.z+b*I+C*U}),L=Math.min(T-3,58);x(2,T<22?"":"M"+E(L-11,6)+"L"+E(L,0)+"L"+E(L-11,-6))}function Wa(n){return n instanceof Uint8Array?n.slice():Array.isArray(n)?n.map(Wa):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Wa(t)])):n}function f2(n,e){const{random:t,...i}=n;return Wa({schema:n.armies.includes(2)||n.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function h2(n){const e=Yt[n.state?.worldId??"crossing"];if(!e||n.schema!==1&&n.schema!==2||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==e.fog*e.fog||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const t=Wa(n.state),i=new Xu(t.blocks);Object.assign(i,t),Rs(i.blocks,i.worldId),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let Pr;function f0(){if(Pr)return Pr;const n=new Promise((e,t)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,t(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{Pr===n&&(Pr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return Pr=n,n.catch(()=>{Pr===n&&(Pr=void 0)}),n}async function d2(n,e){const t=await f0();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function p2(n){const e=await f0();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const fd=n=>document.getElementById(n);let no=0;function h0(n,e,t,i,r){return d2(t,f2(n,{x:Gt.x,z:Gt.z,yaw:Wi,zoom:rn,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:qn.slice()}))}function d0(n,e,t,i,r){const s=++no,o=fd("save");o&&(o.onclick=async()=>{try{await h0(n,e,"manual",t,i),no===s&&(o.textContent="Сохранено",d0(n,e,t,i,r))}catch{no===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=fd(a);p2(a).then(c=>{if(!c||no!==s)return;l.hidden=!1;const h=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":Ca[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",f=Yt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",p=document.createElement("span"),d=document.createElement("span");p.className="saveSummary",p.textContent=h,d.className="saveWorld",d.textContent=f,l.replaceChildren(p,d),l.title=l.ariaLabel=h+" · "+f,l.onclick=()=>{try{r(h2(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&no===s&&(o.textContent="Нет доступа")})}}let bo=[];const Sf=new Map,Fo=new Map;let Eo=0,Xr=0,xu=[];function m2(n,e){if(Eo!==n||Xr!==e){xu=[];const t=Math.max(70,(n-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=n-80;s+=t)xu.push(F(s,r))}Eo=n,Xr=e,bo=[],Sf.clear(),Fo.clear()}function ua(n,e,t){bo.push({...n,w:e,h:t})}function g2(n,e){bo.push({...n,w:e*1.35,h:e})}const bf=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],v2=[...bf,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],x2=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function Xa(n,e,t,i=bf){if(!(n.x<0||n.x>Eo||n.z<0||n.z>Xr-45))for(const[r,s]of i){const o=n.x+r,a=n.z+s;if(!(a<t+54||a>Xr-74||o<e/2||o>Eo-e/2)&&!(o<Math.min(153,Xr*.22+18)+e/2&&a<Xr*.22+48)&&!bo.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+t)/2+4))return bo.push({x:o,z:a,w:e,h:t}),F(o,a)}}function _2(n,e,t){const i=Xa(F(e.x,e.z-13),t?107:50,23,Fo.size?v2:bf);return i&&Sf.set(n,i),i}function M2(n,e){return Xa(n,Math.max(48,e.length*7+10),14)}function y2(n,e){let t=Xa(e,132,30,x2);if(!t&&e.x>=0&&e.x<=Eo&&e.z>=0&&e.z<=Xr-45){const i=xu.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);t=Xa(e,132,30,i)}return t&&Fo.set(n,t),t}const hd=.32;function p0(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function S2(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const p of[-1,1]){const d=o.id*2+(p===1?1:0),g=a.x+Math.cos(a.angle)*h*p,_=a.z-Math.sin(a.angle)*h*p,v=n.get(d),u={x:g,z:_,remaining:hd};if(s.set(d,u),!v)continue;const m=g-v.x,x=_-v.z,y=Math.hypot(m,x);if(y>5)continue;let M=v.remaining;for(;M<=y;M+=hd){const S=v.x+m*M/y,T=v.z+x*M/y;p0(S,T)&&r({x:S,z:T,width:f,tire:c,angle:Math.atan2(m,x)})}u.remaining=M-y}}n=s}}}function b2(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}function E2(n,e,t,i,r){const s=n.createBufferSource(),o=n.createGain(),a=n.createStereoPanner();let l=!1;function c(h){l||(l=!0,s.onended=null,h&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(t),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let On,To;const or={},dd=new WeakSet,ac=new WeakMap,pd=new WeakMap,di=new Map,qa=new Set;let lc=0,md=-1;function Ef(){if(!On){let n;try{n=new AudioContext;const e=n.createGain();e.gain.value=0,e.connect(n.destination),On=n,To=e,On.suspend().catch(console.warn)}catch(e){return n?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(t=>t.arrayBuffer()).then(t=>On.decodeAudioData(t)).then(t=>or[e]=t).catch(console.warn)}return!0}function T2(){Ef()&&On.resume().catch(console.warn)}function w2(){if(On){To.gain.cancelScheduledValues(On.currentTime),To.gain.value=0;for(const n of qa)n.dispose();for(const n of di.values())n.dispose();di.clear(),On.suspend().catch(console.warn)}}function _u(n,e){const t=E2(On,n,To,e,()=>qa.delete(t));return e||qa.add(t),t}function m0(n,e,t){const i=e.x-Gt.x,r=e.z-Gt.z,s=t/(1+Math.hypot(i,r,rn*.25)*.075);n.gain.gain.setTargetAtTime(s,On.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Wi)-r*Math.sin(Wi))/Math.max(8,rn*.43)))}function io(n,e,t,i=10){if(!or[n]||qa.size>=i)return;const r=_u(or[n],!1);m0(r,e,t)}function A2(n,e,t,i){if(!On)return;To.gain.setTargetAtTime(i?0:1,On.currentTime,.016),t<md&&(lc=0),md=t;const r=new Set;if(!i){or.breeze&&(di.has(-1)||di.set(-1,_u(or.breeze,!0)),di.get(-1).gain.gain.setTargetAtTime(.33,On.currentTime,.4),r.add(-1)),t>=lc&&or.distant&&(io("distant",{x:-20,z:0},.5,5),lc=t+18+6*Math.sin(t));for(const s of n)if(!dd.has(s)){if(dd.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";io(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&io("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&or.motor){const o=s.men[0];di.has(s.id)||di.set(s.id,_u(or.motor,!0));const a=di.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,m0(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&ac.has(o)&&ac.get(o)!==a&&io("stride",o,.095,3),ac.set(o,a),o.reload>0&&o.reload>(pd.get(o)??0)&&io("reload",o,.35,6),pd.set(o,o.reload)}}}for(const[s,o]of di)r.has(s)||(o.dispose(),di.delete(s))}const ir=new Ri(new Ai,new wn({color:16768914}),64);ir.frustumCulled=!1;const xl=new Jt(new Ws(4.27,4.36,72),new wn({color:16766856,transparent:!0,opacity:.76}));xl.rotation.x=-Math.PI/2;xl.position.y=.21;Qt.add(ir,xl);function R2(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new pl(n)}const Tf=R2(),si=new Ri(new Kn(2.4,2.4),new wn({transparent:!0,map:Tf,opacity:.87,depthWrite:!1}),100);si.frustumCulled=!1;Qt.add(si);const C2=new Je;let Mu=100;function gs(n,e,t,i,r){si.count>=Mu||(Mt.quaternion.copy(jt.quaternion),Mt.position.set(n,e,t),Mt.scale.setScalar(i),Mt.updateMatrix(),si.setMatrixAt(si.count,Mt.matrix),si.setColorAt(si.count++,C2.setHex(r)))}const Fr=new Ri(new Ai,new wn({color:5982517}),96);Fr.frustumCulled=!1;Qt.add(Fr);const P2=[0,1].map(()=>{const n=new Jt(new Ws(Tn-.17,Tn,48),new wn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,Qt.add(n),n}),Mt=new $t;function wf(n,e,t,i,r){A2(n,i,r,e),Fr.count=0,si.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const h=n[c].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:l}=b2(o);Mu=100-o*a,D2(i,r),P2.forEach((c,h)=>{const f=t.find(p=>p.team===h&&p.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,Le(f.from.x,f.from.z)+.1,f.from.z))});for(const c of t){if(c.kind==="barrage"){const d=c.duration-c.age;d<.55&&gs(c.to.x,Le(c.to.x,c.to.z)+d*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,p=c.from.z+(c.to.z-c.from.z)*h;gs(f,Le(f,p)+2-h+(c.kind==="mortar"?9:.7)*Math.sin(Math.PI*h),p,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const p=(r*.45+f/9)%1;gs(h.x+1.6*p,Le(h.x,h.z)+1.6+p*4,h.z+.28*Math.sin(f),.25+p*.55,h.hp<=0&&p<.18?16748327:3552305)}}ir.count=0;for(let c=s;c<n.length;c++){const h=n[c];let f=h.from,p=h.to;if(h.kind==="impact"||h.kind==="bounce"){Mu+=a;const _=h.age;for(let v=0;v<l;v++){const u=Math.floor(v*9/l),m=.18+(2+u*.47)*_-6*_*_;m<=0||(Mt.position.set(f.x+Math.cos(u*2.4)*_*3,Le(f.x,f.z)+m,f.z+Math.sin(u*2.4)*_*3),Mt.rotation.set(u+_*8,u-_*4,_*9),Mt.scale.set(.12,.1,.27),Mt.updateMatrix(),Fr.count<96&&Fr.setMatrixAt(Fr.count++,Mt.matrix))}for(let v=0;v<a;v++){const u=a===10?v:v*2*Math.PI/a;gs(f.x+Math.cos(u)*Math.min(.25,_)*7+_,Le(f.x,f.z)+.3+_*(u+2)*.28,f.z+Math.sin(u)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const _=4/Math.max(1,Math.hypot(f.x-p.x,f.z-p.z));gs(f.x+(p.x-f.x)*_,Le(f.x,f.z)+2,f.z+(p.z-f.z)*_,.6-h.age*2,16760649);continue}let d=new G(f.x,Le(f.x,f.z)+(h.muzzle??1.4),f.z),g=new G(p.x,Le(p.x,p.z)+(h.chest??1),p.z);Mt.position.copy(d).lerp(g,.17+h.age*4),Mt.lookAt(g),Mt.scale.set(.042,.042,d.distanceTo(g)*.23),Mt.updateMatrix(),ir.setMatrixAt(ir.count++,Mt.matrix),Mt.position.copy(d).lerp(g,Math.min(1,1.3/Math.max(.01,d.distanceTo(g)))),Mt.scale.setScalar(.17),Mt.updateMatrix(),ir.setMatrixAt(ir.count++,Mt.matrix)}Fr.instanceMatrix.needsUpdate=!0,si.instanceMatrix.needsUpdate=!0,si.instanceColor&&(si.instanceColor.needsUpdate=!0),ir.instanceMatrix.needsUpdate=!0}const kr=new Ri(new Kn(2.9,2.9),new wn({map:Tf,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);kr.frustumCulled=!1;Qt.add(kr);let gd;function I2(n){if(!(kr.count===n.length&&gd===n.at(-1))){gd=n.at(-1),kr.count=0;for(const{x:e,z:t}of n)Mt.rotation.set(-Math.PI/2+Math.atan((Le(e,t-1)-Le(e,t+1))*.5),Math.atan((Le(e-1,t)-Le(e+1,t))*.5),0),Mt.position.set(e,Le(e,t)+.055,t),Mt.scale.set(1.15,.92,1),Mt.updateMatrix(),kr.setMatrixAt(kr.count++,Mt.matrix);kr.instanceMatrix.needsUpdate=!0}}const Or=new Ri(new Kn(1,1),new wn({map:Tf,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function g0(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,h,f,p)=>{i.fillStyle="rgba(255,255,255,"+p+")",i.fillRect(l,c,h,f)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new Ri(new Kn(1,.34),new wn({map:new pl(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,Qt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,M0(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const v0=g0(!1,640),x0=g0(!0,240),_0=S2();Or.frustumCulled=!1;Qt.add(Or);let ba=-1;function L2(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Le(n,e)+.055}function M0(n,e,t,i,r){const s=Math.atan((Le(n,e-1)-Le(n,e+1))*.5),o=Math.atan((Le(n+1,e)-Le(n-1,e))*.5);return Mt.position.set(n,L2(n,e),e),Mt.rotation.set(s,0,o),Mt.rotateY(t),Mt.rotateX(-Math.PI/2),Mt.scale.set(i,r,1),Mt.updateMatrix(),Mt.matrix}function yu(){_0.reset(),v0.clear(),x0.clear(),ba=-1}function D2(n,e){(e<ba||ba<0)&&yu(),ba=e,_0.update(n,e,t=>(t.tire?x0:v0).stamp(t)),Or.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){Or.count<160&&Or.setMatrixAt(Or.count++,M0(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);p0(o,a)&&gs(o,Le(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}Or.instanceMatrix.needsUpdate=!0}const St=n=>document.getElementById(n);function Ya(){const n=ar?.armies[ar.player]??0;return{heavy:"Тяжёлый "+Qe(n,"heavy").name,destroyer:"ПТ-САУ "+Qe(n,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",mortar:"Миномёт · "+qd[n],atGun:"ПТ-пушка · "+Mr[n].name,engineer:Kd[n]+" · 4",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const Su=["infantry","mg","mortar","atGun","engineer","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function y0(n){const e=Wn[n];return Ya()[n]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const vd=[7983871,16482405,16241034,10066312],xd=Array.from({length:11},(n,e)=>{const i=new Ws(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new Jt(i,new wn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Qt.add(r),r});let ar,bu=[],cc;function U2(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?kt(t,n.player,e)?0:3:1}function z2(n){Gt.set(n.x,0,n.z),_n(),St("hq").hidden=!0}function N2(n){St("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps" aria-label="Переход к секторам"></nav>
</section>`),St("openHQ").onclick=()=>{St("hq").hidden=!St("hq").hidden},St("closeHQ").onclick=()=>St("hq").hidden=!0;for(const e of Su){const t=document.createElement("button"),i=Wn[e];t.id="buy-"+e,zn(t,y0(e)),t.onclick=()=>{const r=bu.length===1?ar.squads[bu[0]]:void 0;if(e==="barrage"){const o=al(ar,ar.player,e);if(o){St("why").textContent=o;return}St("hq").hidden=!0,n();return}const s=tn(ar,ar.player,e,r);St("why").textContent=s||(e==="engineer"?"Заказ принят. «Мешки» — укрепление за 20 резервов. «Помочь ремонту» — к своей машине у связанного сектора; обычный ремонт стоит 12 топлива.":e==="atGun"?`Заказ принят. «Сектор» задаёт направление огня. Два бойца, установка ${Et.setup} с; выстрел — ${Et.ammo} боеп. Перекатка медленная, посадка в БТР недоступна.`:e==="mortar"?`Заказ принят. Три бойца, установка ${zt.setup} с. «Навесной огонь» — по видимой области, ${zt.ammo} боеп. за мину.`:e==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":Ya()[e]+(i.time?" — заказ принят":" — выполнено"))},St("orders").append(t)}}function F2(n,e,t,i){ar=n,bu=e;const r=n.supply;if(xl.visible=!r&&!n.annihilation,St("hud").classList.toggle("supply",!!r),St("openHQ").hidden=St("sites").hidden=!r,(i||!r||cc!==n)&&(St("hq").hidden=!0),cc!==n){cc=n,St("buy-heavy").hidden=!vc(n.armies[n.player],"heavy"),St("buy-destroyer").hidden=!vc(n.armies[n.player],"destroyer");for(const f of Su)zn(St("buy-"+f),y0(f));if(St("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",St("jumps").replaceChildren(),r)for(const f of[r.nodes.length,...r.nodes.keys()]){const p=document.createElement("button");p.id="go-"+f,p.textContent=f===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][f]:qf(r)[f],p.onclick=()=>z2(f===r.nodes.length?li(r)[n.player]:r.nodes[f]),St("jumps").append(p)}xd.forEach((f,p)=>{if(f.visible=!!r&&p<r.nodes.length+2,!r||!f.visible)return;f.geometry.dispose();const d=p>=r.nodes.length?5.95:4.4;f.geometry=new Ws(d-.15,d,64),f.geometry.rotateX(-Math.PI/2);const g=p>=r.nodes.length?li(r)[p-r.nodes.length]:r.nodes[p];f.position.set(g.x,0,g.z);const _=f.geometry.attributes.position;for(let v=0;v<_.count;v++)_.setY(v,Le(g.x+_.getX(v),g.z+_.getZ(v))+(p===3?.21:.12));_.needsUpdate=!0})}if(!r)return;const s=n.player,o=r.teams[s],a=Na(r,s),l=Na(r,1-s),c=o.queue;zn(St("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),zn(St("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let h="";for(const f of[0,1]){const p=n.shells.find(g=>g.kind==="barrage"&&g.team===f);if(!p)continue;const d=Fo.get(f);d&&(h+='<b class="incoming" style="left:'+d.x+"px;top:"+d.z+'px">'+(f===s?"Залп":"Обстрел")+" · "+Math.ceil(p.duration-p.age)+" с</b>")}if(xd.forEach((f,p)=>{if(!f.visible)return;const d=p>=r.nodes.length?li(r)[p-r.nodes.length]:r.nodes[p],g=p>=r.nodes.length?p-r.nodes.length===s?0:1:U2(n,p);f.material.color.setHex(vd[g]);const _=t({x:d.x,z:d.z+(n.player?3.1:-3.1)},.3),v=r.nodes[p],u=v?Math.floor(Math.abs(v.progress)*100):0;let m=p>=r.nodes.length?"База":qf(r)[p];v?.contested?m+=" · бой":u>0&&u<100?m+=" "+u+"%":g===3&&(m+=" ×");const x=M2(_,m);x&&(h+='<span style="left:'+x.x+"px;top:"+x.z+"px;color:#"+vd[g].toString(16)+'">'+m+"</span>")}),zn(St("sites"),h),!St("hq").hidden){St("limit").textContent="Армия "+Zd(n,s)+" / "+$d,St("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),St("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",St("queue").textContent=c?Ya()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const f of Su){const p=al(n,s,f,e.length===1?n.squads[e[0]]:void 0),d=St("buy-"+f);d.classList.toggle("unavailable",!!p),d.title=p||Ya()[f]}}}const hr=document.createElement("canvas");hr.width=hr.height=216;hr.id="mini";const Se=hr.getContext("2d");function k2(){document.getElementById("hud").append(hr),hr.onpointerdown=n=>{let e=hr.getBoundingClientRect();Gt.set(((n.clientX-e.left)/e.width-.5)*yi.extent*2,0,((n.clientY-e.top)/e.height-.5)*yi.extent*2),_n()}}const ja=document.createElement("canvas");ja.width=ja.height=hr.width;const un=ja.getContext("2d",{alpha:!1});let _d,Md=-1,yd=-1;function O2(n,e,t){if(n===_d&&e===Md&&t===yd)return;const i=Be(n),r=i.extent,s=108/r;if(un.setTransform(s,0,0,s,108,108),un.fillStyle="#4b503e",un.fillRect(-r,-r,r*2,r*2),i.id!=="crossing"){un.strokeStyle="#938468",un.lineWidth=4;for(const[a,l,c,h]of i.roads)un.beginPath(),un.moveTo(a,l),un.lineTo(c,h),un.stroke()}un.fillStyle="#365761",i.river&&un.fillRect(-r,-3,r*2,6),un.fillStyle="#938468";for(let a of i.crossings)un.fillRect(a-3,-3,6,6);for(let a of n)un.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",un.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);const o=r/18;for(let a=0;a<36;a++)for(let l=0;l<36;l++){const c=-r+a*o,h=-r+l*o;let f=qn[Math.floor(c+et/2)+Math.floor(h+et/2)*et];f!=255&&(un.fillStyle=f<60?"#111821bb":"#11182170",un.fillRect(c,h,o,o))}_d=n,Md=e,yd=t}function B2(n,e,t,i,r,s,o,a,l,c){const h=Be(n),f=h.extent,p=108/f,d=f/36;if(O2(n,l,c),Se.setTransform(1,0,0,1,0,0),Se.drawImage(ja,0,0),Se.setTransform(p,0,0,p,108,108),Se.lineWidth=.64*d,i){for(let g of[0,1]){const _=i.nodes[g];Se.strokeStyle=g===t?"#8dbddb98":"#e0937998",Se.beginPath(),Se.moveTo(li(i)[g].x,li(i)[g].z),Se.lineTo(_.x,_.z);for(const v of Be(n).links?[]:i.nodes.slice(2))Se.moveTo(_.x,_.z),Se.lineTo(v.x,v.z);Se.stroke()}for(const[g,_]of Be(n).links??[]){const v=i.nodes[g],u=i.nodes[_];Se.strokeStyle=kt(i,t,g)&&kt(i,t,_)?"#77dcff":"#a79c7877",Se.beginPath(),Se.moveTo(v.x,v.z),Se.lineTo(u.x,u.z),Se.stroke()}i.nodes.forEach((g,_)=>{Se.strokeStyle=g.owner===-1||g.contested?"#ffdf93":g.owner===t?kt(i,t,_)?"#77dcff":"#888":"#ff7055",Se.beginPath(),Se.arc(g.x,g.z,4*d,0,7),Se.stroke()})}else r||(Se.strokeStyle="#ffdf93",Se.beginPath(),Se.arc(0,0,4*d,0,7),Se.stroke());for(const g of o)Se.strokeStyle="#ffd3a4",Se.lineWidth=.85*d,Se.beginPath(),g.vehicle?Se.rect(g.x-2.4*d,g.z-2.4*d,4.8*d,4.8*d):Se.arc(g.x,g.z,2.5*d,0,Math.PI*2),Se.stroke();for(const g of e){if(g.team!==t||!a.includes(g.id))continue;const _=Ap(g);if(!_)continue;if(_.mover){Se.beginPath(),Se.moveTo(_.mover.x,_.mover.z);for(const x of _.path)Se.lineTo(x.x,x.z);Se.lineWidth=d,Se.strokeStyle="#b7ebff",Se.stroke()}const{x:v,z:u}=_.goal,m=2.8*d;Se.beginPath(),Se.moveTo(v,u-m),Se.lineTo(v+m,u),Se.lineTo(v,u+m),Se.lineTo(v-m,u),Se.closePath(),Se.fillStyle=_.pending?"#ffd68a":"#b7ebff",Se.fill(),Se.lineWidth=.6*d,Se.strokeStyle="#142326",Se.stroke()}for(let g of e){const _=te(g);Se.fillStyle=g.team==t?"#77dcff":"#ff7055",Se.beginPath(),Se.arc(_.x,_.z,2*d,0,7),Se.fill()}for(const g of[0,1]){const _=s.find(v=>v.kind==="barrage"&&v.team===g);_&&(Se.beginPath(),Se.arc(_.from.x,_.from.z,Tn,0,Math.PI*2),Se.fillStyle=g===t?"#ffbb473f":"#ff462050",Se.strokeStyle=g===t?"#ffda82":"#ff5636",Se.lineWidth=1.1*d,Se.fill(),Se.stroke())}Se.lineWidth=.64*d,Se.strokeStyle="#ffffffa6",Se.beginPath();for(let[g,_]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let v=xn(g,_);Se.lineTo(v.x,v.z)}Se.closePath(),Se.stroke()}function G2(n,e,t,i=16){const r=n.index,s=n.getAttribute("position");if(![e,t,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*t*6||s.count!==(e+1)*(t+1))throw new Error("Некорректная сетка земли");const o=[],a=new G;for(let l=0;l<t;l+=i)for(let c=0;c<e;c+=i){const h=new mn,f=[],p=new hn;for(const[d,g]of Object.entries(n.attributes))h.setAttribute(d,g);for(let d=l;d<Math.min(t,l+i);d++)for(let g=c;g<Math.min(e,c+i);g++)for(let _=0;_<6;_++){const v=r.getX((d*e+g)*6+_);f.push(v),p.expandByPoint(a.fromBufferAttribute(s,v))}h.setIndex(f),h.boundingBox=p,h.boundingSphere=p.getBoundingSphere(new qi),o.push(h)}return o}function H2(n){const e=new Map,t=new hn;for(const[i,r]of n){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new hn;for(const o of r)s.union(t.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function V2(n,e,t=new qi){return t.center.copy(e),t.radius=Math.hypot(Math.max(Math.abs(n.min.x-e.x),Math.abs(n.max.x-e.x)),Math.max(Math.abs(n.min.y-e.y),Math.abs(n.max.y-e.y)),Math.max(Math.abs(n.min.z-e.z),Math.abs(n.max.z-e.z)))+1e-4,t}function W2(n,e=0){const t=new WeakMap,i=new Map;return r=>{const s=_c(r);let o=t.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s,r.fieldwork]);o=i.get(a),o?i.delete(a):o={level:s,data:n(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:n(r)};t.set(r,o)}return o.data}}const X2=new Ai,q2=new gf(.55),Y2=new G(-32,47,-18).normalize(),j2=new wn({vertexColors:!0}),Eu=new Jt(new mn,j2);function $2(n){const e=[],t=[],i=[],r=new G,s=new G,o=new Je,a=new Tt,l=new Zn;function c(f,p,d,g,_,v,u,m=0,x=X2){const y=e.length/3;a.makeRotationFromEuler(l.set(m,0,0)),o.setHex(u);const{position:M,normal:S}=x.attributes;for(let T=0;T<M.count;T++){r.fromBufferAttribute(M,T),r.set(r.x*g,r.y*_,r.z*v).applyMatrix4(a),e.push(r.x+f,r.y+p,r.z+d),s.fromBufferAttribute(S,T).applyMatrix4(a);const C=.64+.65*Math.max(0,s.dot(Y2));t.push(o.r*C,o.g*C,o.b*C)}for(let T=0;T<(x.index?.count??M.count);T++)i.push(y+(x.index?.getX(T)??T))}for(const{x:f,z:p,w:d,d:g,kind:_,hp:v}of n){const u=Le(f,p);if(v<=0){_!=="tree"&&c(f,u+.12,p,d,.36,g,7365201);continue}if(_==="house"){c(f,u+1.74,p,d,4.6,g,12298634);const m=(17123+(f+60)*541+(p+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const x of[-1,1]){v>130&&c(f,u+4.96,p+x*1.57,d+.65,.22,4.05,m,x*.53);for(let y=-1;y<=1;y++)c(f+y*d*.32,u+2,p+x*g/2,1,2.7,.13,4801593)}}else if(_==="tree")c(f,u+2.6,p,.45,5.4,.45,5718832),c(f,u+6,p,5,7,5,5660724,0,q2);else if(_==="wall"){const m=v>60?.94:.4;c(f,u+m/2-.12,p,d,m,g,9865843)}else c(f,u+.62,p,g>d?.14:d,.64,g>d?g:.14,8941132)}for(const f of Be(n).bridges){c(f,.035,0,6.9,.13,7,7953732);for(const p of[-1,1])c(f+p*3.46,.78,0,.14,.16,7,5326136)}const h=new mn;h.setAttribute("position",new Dt(e,3)),h.setAttribute("color",new Dt(t,3)),h.setIndex(i),Eu.geometry.dispose(),Eu.geometry=h}function Z2(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let p=i()*6.28,d=i()*23,g=Math.floor(h+i()*64-32);e.fillStyle="rgb("+g+","+g+","+g+")",e.beginPath(),e.ellipse(l+Math.cos(p)*d,c+Math.sin(p)*d,2+i()*4,1+i()*2,p,0,7),e.fill()}}const r=new pl(n);return r.colorSpace=Rn,new xf({map:r,alphaTest:.43,side:vi})}const Af=6.9,S0=.13,b0=.465,$a=.48,Tu=7,E0=.035,T0=E0+S0/2,w0=Tu*$a+b0/2;function K2(n,e,t,i){return Math.abs(e)<=w0&&t.bridges.some(r=>Math.abs(n-r)<=Af/2)?Math.max(i,T0):i}let wo=23;const ut=()=>(wo=wo*16807%2147483647)/2147483647,Za=new Kn,J2=Z2(),Br=new Ai,Ea=new mf(.55),vs=new Uo(.38,.55,1,7),A0=new Yp({roughness:.94,flatShading:!0});function _l(){return{parts:new Map,groups:new Map([Br,vs,Za,Ea].map(n=>[n,[]]))}}let Si=_l();const ro=new $t,Q2=W2(n=>{Si=_l(),eS(n);const e=H2(Si.parts),t=new hn;for(const i of e.values())t.union(i);return{...Si,bounds:t,byGeometry:e}},1024),uc=new Map,wu=new vf(.55);function Fi(n,e,t,i,r,s,o,a,l=0,c=0,h=0){ro.position.set(t,i,r),ro.rotation.set(l,c,h),ro.scale.set(s,o,a),ro.updateMatrix(),Si.parts.has(n)||Si.parts.set(n,[]),Si.parts.get(n).push({matrix:ro.matrix.clone(),color:new Je(e)})}const pt=Fi.bind(null,Br),Ao=new xs;ui.add(Ao);function eS({x:n,z:e,w:t,d:i,kind:r,hp:s,fieldwork:o}){const a=Si.parts,l=Si.groups,c=l.get(Br);wo=Math.abs(17123+(n+60)*541+(e+60)*173)||1;let h=Le(n,e);if(s<=0){if(r==="tree"&&Fi(vs,4863266,n,h+.27,e,.55,.85,.54),r==="house")for(let p=0;p<16;p++)pt(7759443,n+(ut()-.5)*t,h+.15,e+(ut()-.5)*i,1.4,.58,.42,ut(),ut()*3);const f=r==="tree"||r==="fence";for(let p=0;p<(r==="house"?85:16);p++)Fi(f?Br:Ea,f?7888963:7497814,n+(ut()-.5)*t,h+.15,e+(ut()-.5)*i,f?.3+ut()*1.1:.7,f?.1:.65*ut(),f?.14:.65,ut(),ut());return}if(r==="fence"){const f=i>t,p=Math.max(t,i);for(let d=0;d<=p;d+=1.5){const g=f?n:n-t/2+d,_=f?e-i/2+d:e;pt(6377532,g,Le(g,_)+.58,_,.13,1.25,.14)}for(let d of[.36,.91])pt(8941132,n,h+d,e,f?.08:t,.15,f?i:.08)}else if(r=="house"){h=Ud({x:n,z:e,w:t,d:i})-.115,pt(6116679,n,h-.49,e,t,1.17,i);for(let d=0;d<12;d++)pt(d%3===0?8678736:9533785,n,h+.108,e-i/2+(d+.5)*i/12,t,.014,i/12-.025);for(const d of[-1,1]){for(const g of[-.32,0,.32])pt(12101513,n+g*t,h+.4,e+d*i/2,1.08,.13,.33);pt(5588021,n+d*(t/2-.2),h+.135,e,.47,.04,1.18)}for(const d of[-1,1])pt(9733224,n+d*t/2,h+.17,e,.18,.38,i),pt(9733224,n,h+.17,e+d*i/2,t,.38,.18);const f={start:a.get(Br).length,end:0,cut:!1,bounds:new hn(new G(n-t/2-1.6,h-.5,e-i/2-1.6),new G(n+t/2+1.6,h+(s<=130?4.1:6),e+i/2+1.6))};c.push(f);const p=ut()>.45?8669491:5001296;pt(ut()>.4?12891285:10061938,n,h+1.74,e,t,4.6,i);for(let d of[-1,1]){if(s>130){pt(p,n,h+4.96,e+d*1.57,t+.65,.22,4.05,d*.53);for(let _=0;_<10;_++)pt(3747113,n,h+5.99-_*.203,e+d*(.07+_*.345),t+.72,.042,.065)}for(let _=-1;_<=1;_++)for(let v=0;v<2;v++){const u=n+_*t*.32,m=h+1.03+1.93*v,x=e+d*(i/2+.05);pt(2631977,u,m,x,.88,1.28,.12),pt(11708043,u,m-.67,x,1.19,.11,.36),pt(8550241,u,m,x,.07,1.32,.17);for(let y of[-1,1])pt(4543046,u+y*.68,m,x,.35,1.31,.1)}let g=n+d*(t/2+.035);pt(5060652,g,h+1.01,e,.12,2.19,1.22),pt(7561806,g+d*.23,h+.04,e,.64,.3,1.69),pt(6178102,g+d*.16,h+2.22,e,.49,.14,1.65);for(let _ of[-1,1])pt(3223335,g,h+2.98,e+_*1.5,.11,1.15,.87),pt(12297866,g+d*.04,h+2.98,e+_*1.5,.13,1.15,.07),pt(12297866,g+d*.04,h+2.98,e+_*1.5,.13,.07,.87),pt(9668471,g+d*.04,h+2.37,e+_*1.5,.27,.1,1.1);if(s>130)for(let _=0;_<7;_++)pt(11903876,n+d*(t/2-.1),h+4+_*.29,e,.2,.32,6-_*.86)}if(s<=130){pt(4142123,n,h+4.06,e,t,.1,i),f.end=a.get(Br).length;return}pt(8611410,n+1.9,h+5.8,e-.55,.74,2,.78),pt(4799281,n+1.9,h+6.82,e-.55,.88,.21,.88),f.end=a.get(Br).length}else if(r=="wall"){if(o!=null){const p=Math.ceil(Math.max(t,i)/.67);for(let d=0;d<(s<=60?1:3);d++)for(let g=0;g<p;g++){const _=(g+.5-p/2)*.66+(d%2?.12:0),v=n+(t>i?_:0),u=e+(i>t?_:0);pt([10128225,9010516,10523246][(g+d)%3],v,Le(v,u)+.12+d*.23,u,t>i?.64:.54,.24,i>t?.64:.54,0,(ut()-.5)*.08)}return}let f=Math.ceil(Math.max(t,i));for(let p=0;p<f;p++)for(let d=0;d<(s<=60?2:4);d++){let g=p+.5-f/2+d%2*.18,_=n+(t>i?g:0),v=e+(i>t?g:0);pt([9865843,7958369,10853255][Math.floor(ut()*3)],_,Le(_,v)+d*.28-.025,v,t>i?.99:.64,.29,i>t?.99:.64,0,ut()*.08)}}else{let f=5+ut()*3;const p=[Za,Ea,vs].map(d=>{const g={start:a.get(d)?.length??0,end:0,cut:!1,bounds:new hn(new G(n-4.1,h+.4,e-4.1),new G(n+4.1,h+f+3.5,e+4.1))};return l.get(d).push(g),()=>{g.end=a.get(d).length}});Fi(vs,5718832,n,h+f*.4,e,.56,f*.95,.56,.08);for(let d=0;d<42;d++){let g=d*2.4,_=Math.sqrt(ut())*2.35,v=ut()*2.6-_*.76,u=n+_*Math.sin(g),m=e+_*Math.cos(g);d<12&&Fi(Ea,3620900,u,h+f+v,m,1.8,1.7,1.8,g,v),d<8&&Fi(vs,5522482,n+_*.4*Math.sin(g),h+f-1.9,e+_*.4*Math.cos(g),.18,2.7,.18,.65,g),Fi(Za,[8622913,7701564,9738322,7702321,8753475][d%5],u,h+f+v,m,3.2+ut(),3.7+ut(),1,-.6+ut()*.9,g)}for(const d of p)d();Fi(vs,5718832,n,h+.2,e,.55,.6,.55)}}function tS(n){if(n.id==="railway")for(const e of[-16,-8,8,16]){for(let t=-88;t<=88;t+=1.6)pt(5325619,e,Le(e,t)+.04,t,3.2,.09,.3);for(const t of[-.9,.9])for(let i=-88;i<88;i+=4)pt(9800053,e+t,Le(e+t,i)+.12,i+2,.12,.12,4)}for(const e of n.bridges){for(let t=-Tu;t<=Tu;t++)pt(7953732,e,E0,t*$a,Af,S0,b0);for(let t of[-1,1]){pt(5326136,e+3.46*t,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)pt(6639932,e+t*3.46,.1,i,.24,1.85,.24)}}wo=714;for(let e=0;e<(n.id==="crossing"?2400:4500);e++){let t=n.id==="crossing"?ut()*86-43:(ut()*2-1)*(n.extent+4),i=n.id==="crossing"?ut()*80-40:(ut()*2-1)*(n.extent+4);if(n.id==="crossing"?Math.abs(t)<3||Math.abs(i)<3:n.roads.some(s=>Mp(t,i,s)<3)||n.river&&Math.abs(i)<3)continue;let r=ut()*.32;Fi(wu,e%2?8551485:6645550,t,Le(t,i),i,.12+ut()*.33,r,.24)}}let tr=[],Au=0;function Ru(n){const e=n.map(Q2);if(e.length===tr.length&&e.every((f,p)=>f===tr[p]))return;const t=new hn;for(let f=0;f<Math.max(e.length,tr.length);f++)e[f]!==tr[f]&&(tr[f]&&t.union(tr[f].bounds),e[f]&&t.union(e[f].bounds));tr=e,$2(n);const i=new Map,r=new Map,s=new Map;for(let f=0;f<e.length;f++){const p=n[f],d=`${Math.floor(p.x/32)}/${Math.floor(p.z/32)}`;let g=i.get(d);g||(g=_l(),i.set(d,g),r.set(d,new hn),s.set(d,new Map)),r.get(d).union(e[f].bounds);for(const[_,v]of e[f].parts){const u=s.get(d);u.has(_)||u.set(_,new hn),u.get(_).union(e[f].byGeometry.get(_)),g.parts.has(_)||g.parts.set(_,[]);const m=g.parts.get(_);for(const x of e[f].groups.get(_))g.groups.get(_).push({...x,start:x.start+m.length,end:x.end+m.length});m.push(...v)}}for(const f of uc.values())f.visible=!1;const o=new uf,a=new G,l=new Tt().makeTranslation(0,-100,0),c=[];let h=!1;ui.userData.cutaway=()=>{const f=rn<26;if(!f&&!h)return!1;h=f,f&&(o.origin.copy(Gt),o.origin.y=Le(Gt.x,Gt.z)+.9,o.direction.subVectors(jt.position,o.origin).normalize());let p=!1;for(const d of c)d(f)&&(p=!0);return p};for(const[f,{parts:p,groups:d}]of i)for(const[g,_]of p){const v=g.uuid+"/"+f,u=uc.get(v),m=u&&u.instanceMatrix.count>=_.length?u:new Ri(g,g===Za?J2:A0,Math.ceil(_.length*1.2));m!==u&&(u&&(Ao.remove(u),u.dispose()),m.castShadow=!0,m.receiveShadow=!0,uc.set(v,m),Ao.add(m)),m.visible=!0,m.count=_.length,_.forEach((y,M)=>{m.setMatrixAt(M,y.matrix),m.setColorAt(M,y.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.boundingSphere=r.get(f).getBoundingSphere(new qi),V2(s.get(f).get(g),m.boundingSphere.center,m.boundingSphere);const x=d.get(g);if(x?.length){const y=new hn;for(const S of x)y.union(S.bounds);let M=!1;c.push(S=>{const T=S&&(y.containsPoint(o.origin)||!!o.intersectBox(y,a));if(!T&&!M)return!1;M=!1;let C=!1;for(const b of x){const E=T&&(b.bounds.containsPoint(o.origin)||!!o.intersectBox(b.bounds,a)&&o.origin.distanceTo(a)<rn);if(M||=E,E!==b.cut){b.cut=E,C=!0;for(let L=b.start;L<b.end;L++)m.setMatrixAt(L,E?l:_[L].matrix)}}return C&&(m.instanceMatrix.needsUpdate=!0),C})}}return Au++,t.isEmpty()?void 0:t}let Sd,bd="",fa;const ys=new xs;ys.name="terrain-ground";ui.add(ys);let ds;const fc=[];function R0(n){const e=Be(n),t=gg(n);if(Sd===e.id&&bd===t)return Ru(n);if(Sd=e.id,bd=t,fa){for(const u of ys.children)u.geometry.dispose();ys.clear(),fa.material.map?.dispose(),fa.material.dispose()}ds&&(Va.remove(ds),ds.geometry.dispose(),ds.material.dispose());for(const u of fc)Ao.remove(u),u.dispose();fc.length=0,tr=[],wo=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":e.id==="district"?"#73805d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let u=0;u<7e3;u++)r.fillStyle=u%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(ut()*e.span-o,ut()*e.span-o,ut()*2.3,0,7),r.fill();if(e.id==="frontier"){for(let u=-e.extent+32;u<e.extent-20;u+=48)for(let m=-e.extent+28;m<e.extent-20;m+=48)if(!(Math.abs(m)<14)){r.fillStyle=Math.round(u+m)%5?"#a29255":"#657844",r.fillRect(u-15,m-13,30,26),r.fillStyle="#534d2e40";for(let x=0;x<24;x++)r.fillRect(u-15+x*1.25,m-13,.2,26)}}if(e.id==="district")for(const[u,m]of e.villages)r.fillStyle="#a19a7655",r.fillRect(u-18,m-16,36,32),r.strokeStyle="#d2c49b77",r.lineWidth=2,r.strokeRect(u-16,m-14,32,28);if(e.id==="farmland")for(let u=-100;u<=100;u+=40)for(let m of[-82,-34,22,70]){r.fillStyle=(u+m)%3?"#a68b4c":"#737d45",r.fillRect(u-14,m-10,28,20),r.fillStyle="#55452c55";for(let x=0;x<32;x++)r.fillRect(u-14+x*.88,m-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const u of[-16,-8,8,16]){r.fillStyle="#5c5650",r.fillRect(u-2.3,-90,4.6,180),r.fillStyle="#40332b";for(let m=-88;m<=88;m+=1.6)r.fillRect(u-1.6,m,3.2,.3);r.fillStyle="#c8bfaa";for(const m of[-.9,.9])r.fillRect(u+m,-90,.16,180)}}if(e.id==="crossing"){for(let u of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*u,20*u,30*u,19*u);for(let m=0;m<52;m++)r.fillStyle="#71583066",r.fillRect(u*(12+m*.57),20*u,.18,19*u)}for(let u=-10;u<=10;u++){r.lineWidth=u==0?4.9:.22,r.strokeStyle=u==0?"#bc9f72":Math.abs(u)==5?"#77543799":"#b09770aa",r.beginPath();for(let m=-65;m<=65;m++)r.lineTo(u*.24+1.32*Math.sin(m*.18)+ut()*.19,m);r.stroke();for(let m of[-1,1]){r.beginPath();for(let x=-50;x<50;x++)r.lineTo(x,m*(4.6+Math.sin(x*.21))+u*.168+ut()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[u,m]of e.villages){r.fillStyle="#99844f",r.fillRect(u-11,m-8,22,16),r.fillStyle="#645a3566";for(let x=0;x<18;x++)r.fillRect(u-11+x*1.25,m-8,.18,16)}for(const[u,m,x,y]of e.roads){for(const[C,b]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=C,r.strokeStyle=b,r.beginPath(),r.moveTo(u,m),r.lineTo(x,y),r.stroke();const M=Math.hypot(x-u,y-m),S=(y-m)/M,T=(u-x)/M;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const C of[-1,1])r.beginPath(),r.moveTo(u+S*C,m+T*C),r.lineTo(x+S*C,y+T*C),r.stroke()}}for(let u of n){let m=r.createRadialGradient(u.x,u.z,0,u.x,u.z,Math.max(u.w,u.d)*.6+1.8);m.addColorStop(0,"#1f2317bb"),m.addColorStop(1,"#34362200"),r.fillStyle=m,r.fillRect(u.x-8,u.z-8,16,16)}for(let u=0;u<(e.river?95:0);u++)r.fillStyle=u%2?"#d3dec414":"#39565e25",r.fillRect(-o,ut()*5.7-2.85,e.span,.14);const a=new Float32Array(2048);for(let u=0;u<a.length;u++)a[u]=Math.sin(u/(s*5.7));let l=r.getImageData(0,0,2048,2048),c=l.data,h=0;for(let u=0;u<c.length;u+=4){const m=u>>>13;(u&8191)===0&&(h=Math.sin(m/(s*6.3)));let x=Math.abs(m/s-o),y=u%8192/4/s-o,M=(ut()-.5)*42;if(e.river&&x<2.72+ut()*.27&&!e.crossings.some(S=>!e.bridges.includes(S)&&Math.abs(y-S)<=3))c[u]=68+M*.36,c[u+1]=97+M*.36,c[u+2]=95+M*.36;else{const S=a[(u&8191)>>>2]*h;c[u]+=M+S*7,c[u+1]+=M+S*9,c[u+2]+=M+S*5}}r.putImageData(l,0,0);const f=new pl(i);f.colorSpace=Rn,f.anisotropy=4;const p=new Kn(e.span,e.span,160,160);p.rotateX(-Math.PI/2);let d=p.attributes.position;for(let u=0;u<d.count;u++)d.setY(u,Le(d.getX(u),d.getZ(u)));p.computeVertexNormals();const g=new xf({map:f});for(const u of G2(p,160,160)){const m=new Jt(u,g);m.name="ground",m.receiveShadow=!0,ys.add(m)}fa=ys.children[0];const _=new Kn(e.span,e.span,48,48);_.rotateX(-Math.PI/2);const v=_.attributes.position;for(let u=0;u<v.count;u++)v.setY(u,Le(v.getX(u),v.getZ(u)));ds=new Jt(_,new wn({map:f,color:15392713})),Va.add(Eu,ds),Si=_l(),tS(e);for(const[u,m]of Si.parts){const x=new Map;for(const y of m){const M=y.matrix.elements,S=`${Math.floor(M[12]/32)}/${Math.floor(M[14]/32)}`;x.has(S)||x.set(S,[]),x.get(S).push(y)}for(const y of x.values()){const M=new Ri(u,A0,y.length);M.name=u===wu?"grass":"bridge",M.castShadow=u!==wu,M.receiveShadow=!0,y.forEach((S,T)=>{M.setMatrixAt(T,S.matrix),M.setColorAt(T,S.color)}),M.computeBoundingSphere(),Ao.add(M),fc.push(M)}}Ru(n)}const nS=2*Math.PI;function iS(n,e,t){const i=n/nS,r=Math.min(1,Math.max(0,e/.65)),s=Math.min(1,t),o=Math.max(0,t-1),a=.38-.12*s-.08*o,l=.19-.06*s-.08*o,c=(.5-.5*Math.cos(2*n))*r,h=.91-.37*s-.34*o+(.031-.022*o)*c,f=-.14*s-.08*o,p=r*(.07+.24*s)*(1-o);function d(g){const _=i+(g===1?0:.5),v=_-Math.floor(_),u=Math.max(0,2*v-1),m=v<.5?1-4*v:2*u*u*(3-2*u)-1,x=l*Math.sin(Math.PI*u)**2*r,y=g===1,M=(.485-(y?.035:.36)*s)*(1-o)+.124*o,S=(.065+(y?.24:-.08)*s)*(1-o)-.62*o,T=(y?.29:-.47)*s*(1-o)-1.04*o,C=(.49-.23*s)*(1-o)+.124*o,b=(.1+.04*s)*(1-o)-.62*o;return{kneeY:M+(C-M)*r+.66*x,kneeZ:S+(b-S+a*m*.6)*r+x*.46,footY:.095+x,footZ:T*(1-r)+(f-.82*o+a*m)*r,toe:.38*o+x*(.9-2*u)}}return{hip:h,back:f,lean:p,kneel:s,prone:o,leg:d}}const Rf=.3,C0=.04,P0=.165,hc=Rf/2;function rS(n,e,t,i,r){const s=Math.sin(i),o=Math.cos(i);function a(l,c){const h=e+l*o+c*s,f=t-l*s+c*o;return K2(h,f,n,Le(h,f))}return(l,c,h)=>{const f=c+C0,p=a(l,f-hc),d=a(l,f+hc),g=-Math.atan2(d-p,Rf),_=Math.abs(Math.sin(h))*hc+(Math.cos(h)-1)*(P0/2);return{lift:(p+d)/2-r-.045+_,pitch:h+g}}}const ni=6,qr=10,Ka=(ni+1)*(qr+1);function Ed(n){const e=new mn,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=qr;s++)for(let o=0;o<=ni;o++){const a=Math.min(o,ni-o),l=Math.min(s,qr-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<ni&&s<qr){const h=r*Ka+s*(ni+1)+o;i.push(h,h+ni+1,h+1,h+1,h+ni+1,h+ni+2)}}return e.setAttribute("color",new Dt(t,4)),e.setAttribute("position",new jn(new Float32Array(Ka*n*3),3).setUsage(gv)),e.setIndex(i),e}function sS(n){let e=8,t=0;const i=new Jt(Ed(e),new wn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r,s){if(t===e){const g=i.geometry;i.geometry=Ed(e*=2),i.geometry.attributes.position.array.set(g.attributes.position.array),g.dispose()}const o=r.men[0],a=r.vehicle.kind,l=Math.sin(o.angle),c=Math.cos(o.angle),h=a==="heavy"?2.42:a==="scout"||a==="carrier"||a==="light"?1.76:2.08,f=a==="heavy"?3.8:a==="scout"||a==="light"?2.8:3.37,p=i.geometry.attributes.position;let d=t++*Ka;for(let g=0;g<=qr;g++)for(let _=0;_<=ni;_++){const v=h*(2*_/ni-1),u=f*(2*g/qr-1),m=o.x+v*c+u*l,x=o.z-v*l+u*c;p.setXYZ(d++,m,s(m,x)+.034,x)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*ni*qr*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*Ka*3),r.needsUpdate=!0}}}function I0(n,e,t=Yt.crossing){const i=Le(n,e),r=w0-Math.abs(e);if(r<=-$a/2)return i;let s=-1/0;for(const o of t.bridges)s=Math.max(s,Math.min(Af/2-Math.abs(n-o),r));return i+Math.max(0,T0-i)*Math.min(1,Math.max(0,.5+s/$a))}function oS(n,e,t,i="armor",r=I0){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,h=s?1.08:1,f=s?1.14:1,p=(o?1:l?1.04:a?1.06:1.19)*c,d=(o?1.4:a?1.6:l?1.9:2.16)*f,g=Math.sin(t),_=Math.cos(t),v=(I,U)=>r(n+I*_+U*g,e-I*g+U*_),u=[],m=[];let x=0,y=0,M=0;const S=d/3;for(let I=-3;I<=3;I++){const U=v(-p,I*S),B=v(p,I*S);u.push(U),m.push(B),x+=U+B,y+=B-U,M+=(U+B)*I}const T=x/14;y/=14*p,M/=56*S;const C=-Math.atan(M),b=Math.atan(y*Math.cos(C));for(const I of[-1,1]){const U=I<0?u:m;for(let B=0;B<7;B++){const X=U[B]-T-y*I*p-M*(B-3)*S;U[B]=Math.max(-.14,Math.min(.14,X/h))}}function E(I,U){const B=Math.max(0,Math.min(6,3+U*f/S)),X=Math.min(5,Math.floor(B)),W=I<0?u:m;return W[X]+(W[X+1]-W[X])*(B-X)}function L(I,U){const B=(1+Math.cos(U.angle))/2;if(B<1e-6)return;const X=(E(I,U.z+.1)-E(I,U.z-.1))/.2;U.y+=B*E(I,U.z),U.angle-=Math.atan(X)*B}return{y:T,pitch:C,roll:b,offset:E,flex:L}}function aS(n,e,t,i,r){return(n-t*1.19*i*e)/r}function L0(n,e,t,i){const r=2*n,s=Math.PI*e,o=2*(r+s);return{count:i,length:o,pitch:o/i,pose(a){let l=(a%o+o)%o;if(l<r)return{z:n-l,y:t-e,angle:0};if(l-=r,l<s){const h=l/e;return{z:-n-e*Math.sin(h),y:t-e*Math.cos(h),angle:h}}if(l-=s,l<r)return{z:l-n,y:t+e,angle:Math.PI};const c=(l-r)/e;return{z:n+e*Math.sin(c),y:t+e*Math.cos(c),angle:Math.PI+c}}}}const lS=L0(2.16,.47,.54,50),{count:cS,pitch:Td,pose:uS}=lS,ha=L0(1.73,.42,.46,42),Ir=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function fS(n,e,t,i,r=n.reload*yc/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-Ir(e/(Gr*.38)))*(1-Ir(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,h=s?1-Ir((e-.4)/(bs-.4))+Ir((e-bs)/(Gu-bs)):1,f=.2+(t-.148*a+.014*l-.2)*h,p=(i-.055*a-.027*n.kick)*h,d=Math.sin(c),g=Math.cos(c),_=1-Math.max(0,Math.min(1,r/yc)),v=(T,C)=>Ir((_-T)/(C-T)),u=(v(0,.15)-v(.81,1))*(1-a),m=(v(.18,.43)-v(.49,.74))*(1-a),x=(v(.04,.18)-v(.74,.9))*(1-a),y={x:-.05-.29*m,distance:.54-.235*m,up:-.09-.093*m,fresh:_>=.46||r<=0,lid:x};function M(T,C=0){return{y:f-T*d+C*g,z:p+T*g+C*d}}function S(T){const C=T>0,b=C?M(.26,-.105):M(.575+u*(y.distance-.575),-.063+u*(y.up+.063)),E={x:C?.11:.04+u*(y.x-.135-.04),...b},L=E.x-T*.2,I=E.y-t,U=E.z-i,B=Math.hypot(L,I,U),X=L/B,W=I/B,J=U/B,Y=T*(.55+.5*Ir(n.pose-1)),se=-1+.55*Ir(n.pose-1),he=X*Y+W*se,xe=Y-he*X,Ue=se-he*W,ct=-he*J,_t=Math.sqrt(Math.max(0,.343**2-B**2/4))/Math.hypot(xe,Ue,ct),ot={x:T*.2+L/2+xe*_t,y:t+I/2+Ue*_t,z:i+U/2+ct*_t};return{hand:E,elbow:ot}}return{y:f,z:p,lower:c,point:M,arm:S,box:y}}function hS(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/Gr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,f=Math.sin(n.angle),p=Math.cos(n.angle),d=Le(n.x+c*p+h*f,n.z-c*f+h*p)-Le(n.x,n.z)-.05,g=l+a*(d+.02-l);return{x:c,y:g,z:h,opened:a}}function qs(n,e=!1){const t=[],i=[],r=n[0].points.length;for(const a of n)for(const[l,c]of a.points)t.push(l,a.y,c);for(let a=0;a<n.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,h=a*r+(l+1)%r;i.push(c,c+r,h,h,c+r,h+r)}for(const a of[!1,!0]){const l=n[a?n.length-1:0],c=a?(n.length-1)*r:0,h=t.length/3;t.push(l.points.reduce((f,p)=>f+p[0],0)/r,l.y,l.points.reduce((f,p)=>f+p[1],0)/r);for(let f=0;f<r;f++){const p=c+f,d=c+(f+1)%r;i.push(...a?[h,d,p]:[h,p,d])}}const s=new mn;s.setAttribute("position",new Dt(t,3)),s.setIndex(i);const o=e?s:s.toNonIndexed();return e||s.dispose(),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function dS(){return qs([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function pS(){return qs([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function mS(){const n=(e,t,i,r)=>({y:e,points:Array.from({length:16},(s,o)=>{const a=-Math.PI/2+o*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[t*c,l*(l>0?i:r)-.08]})});return qs([n(1.63,.87,.86,.95),n(1.89,1.12,1.09,1.19),n(2.28,1.01,.96,1.14),n(2.47,.77,.64,.94)],!0)}function gS(){return qs([{y:.61,points:[[-.64,-1.78],[.64,-1.78],[.82,-1.33],[.83,1.43],[.5,1.99],[-.5,1.99],[-.83,1.43],[-.82,-1.33]]},{y:1.03,points:[[-.71,-1.62],[.71,-1.62],[.92,-1.18],[.91,1.37],[.49,1.88],[-.49,1.88],[-.91,1.37],[-.92,-1.18]]},{y:1.46,points:[[-.48,-1.22],[.48,-1.22],[.65,-.92],[.64,.85],[.4,1.06],[-.4,1.06],[-.64,.85],[-.65,-.92]]}])}function vS(){return qs([{y:1.47,points:[[-.34,-.52],[.34,-.52],[.54,-.16],[.5,.36],[.28,.55],[-.28,.55],[-.5,.36],[-.54,-.16]]},{y:2.06,points:[[-.28,-.48],[.28,-.48],[.45,-.15],[.42,.33],[.24,.49],[-.24,.49],[-.42,.33],[-.45,-.15]]}])}function xS(){return qs([{y:1.58,points:[[-.65,-.68],[.56,-.68],[.72,.13],[.43,.78],[-.43,.78],[-.69,.19]]},{y:2.18,points:[[-.47,-.55],[.43,-.55],[.56,.12],[.32,.61],[-.33,.61],[-.51,.15]]}])}const dc=sS(Qt),ki=[new Ai,new ml(.5,9,7),new Uo(.46,.52,1,9),new gl(.54,.023,5,26),dS(),pS(),mS(),gS(),vS(),xS()],_S=[ki[0],new ml(.5,6,4),new Uo(.46,.52,1,5),new gl(.54,.023,3,16),ki[4],ki[5],ki[6],ki[7],ki[8],ki[9]],D0=new dl,pc=new qi,MS=new xf,U0=new Yp;let Kt=!1;function ps(n,e,t){return pc.center.set(n,Le(n,e)+1,e),pc.radius=t,D0.intersectsSphere(pc)}const Ja=ki.map((n,e)=>{let t=new Ri(n,e===3?new wn:U0,2048);return t.castShadow=!1,t.frustumCulled=!1,Qt.add(t),t}),gt=new $t,so=new $t,z0=new Tt,wd=new Je;function z(n,e,t,i,r,s,o,a,l=0,c=0,h=0){so.position.set(t,i,r),so.scale.set(s,o,a),so.rotation.set(l,h,c,"YXZ"),so.updateMatrix();let f=Ja[n];if(f.count===f.instanceMatrix.count){const p=new Ri(f.geometry,f.material,f.count*2);p.frustumCulled=!1,p.instanceMatrix.array.set(f.instanceMatrix.array),p.setColorAt(0,wd),p.instanceColor.array.set(f.instanceColor.array),p.count=f.count,Qt.remove(f),f.dispose(),Qt.add(p),f=Ja[n]=p}f.setMatrixAt(f.count,z0.multiplyMatrices(gt.matrix,so.matrix)),f.setColorAt(f.count++,wd.setHex(e))}function Qi(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,h=a-r;z(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function yS(n,e){D0.setFromProjectionMatrix(z0.multiplyMatrices(jt.projectionMatrix,jt.matrixWorldInverse)),Kt=rn>54||rn>30&&o0<=1;const t=Kt&&bt.domElement.height/(rn*.748)<16;Ja.forEach((i,r)=>{i.count=0,i.geometry=(Kt?_S:ki)[r],r!==3&&(i.material=Kt?MS:U0)}),dc.begin();for(const i of n)i.vehicle&&ps(i.men[0].x,i.men[0].z,5)&&(dc.add(i,N0),SS(i,e.includes(i.id)));dc.finish();for(const i of n){const r=i.engineer?.job;if(r?.kind!=="sandbags"||!e.includes(i.id)||!ps(r.point.x,r.point.z,4))continue;const s=r.point;gt.position.set(s.x,Le(s.x,s.z)+.04,s.z),gt.rotation.set(0,r.vertical?Math.PI/2:0,0),gt.updateMatrix();for(const o of[-1,1])z(0,13741666,o*2,.2,0,.07,.4,.07);for(let o=0;o<Math.ceil(Math.min(1,r.progress/8)*3);o++)for(let a=0;a<6;a++)z(0,9732954,(a-2.5)*.66+(o%2?.12:0),.12+o*.23,0,.64,.24,.54)}for(const i of n){if(!i.atGun)continue;const r=O(i)[0];if(!r||!ps(r.x,r.z,4))continue;gt.position.set(r.x,Le(r.x,r.z)+.06,r.z),gt.rotation.set(0,r.angle,0),gt.updateMatrix();const s=_e(i),o=s===1?6054742:s===2?5661500:6710084,a=s===1?2.45:s===2?2.1:1.8;e.includes(i.id)&&z(3,7988470,0,.03,0,2.2,2.2,2.2,Math.PI/2),z(0,o,0,.4,.1,1.5,.16,.38),z(0,o,0,.9,.35,1.45,.78,.1,-.12),z(0,o,0,.88,.2-r.kick*.13,.28,.25,.6),z(2,3291438,0,.94,.35+a/2-r.kick*.13,.13,a,.13,Math.PI/2),s===1&&z(0,3423025,0,.94,.38+a-r.kick*.13,.24,.19,.27);for(const l of[-1,1])z(2,2435879,l*.82,.43,.24,.76,.2,.76,0,Math.PI/2),z(2,o,l*.94,.43,.24,.5,.035,.5,0,Math.PI/2),z(0,3488816,l*.97,.43,.24,.04,.52,.06,r.phase*.4),Qi(o,.075,l*.24,.32,0,l*.58,.11,-1.2),z(0,o,l*.58,.08,-1.2,.3,.12,.24)}for(const i of n){if(!i.mortar||i.carrier!=null)continue;const r=O(i)[0];if(!r||!ps(r.x,r.z,3))continue;const s=i.mortar.setup>0,o=i.mortar.aim?Math.atan2(i.mortar.aim.x-r.x,i.mortar.aim.z-r.z):r.angle;gt.position.set(r.x,Le(r.x,r.z)+.06,r.z),gt.rotation.set(0,o,0),gt.updateMatrix();const a=_e(i)===1?4870475:_e(i)===2?5660987:6447174;if(s){z(2,a,0,.04,.65,.7,.09,.7),z(2,2962481,0,.56-r.kick*.05,.85,.15,1.15,.15,Math.PI/5);for(const l of[-1,1])Qi(a,.035,l*.42,.02,1.04,0,.65,.92);z(0,a,.64,.14,.5,.37,.28,.58)}else z(2,a,0,1.15,-.3,.16,1.12,.16,-.2),z(0,a,0,.95,-.44,.62,.09,.62,Math.PI/2)}for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=bs||!ps(r.x,r.z,1.65))){gt.position.set(r.x,Le(r.x,r.z)+.25,r.z),gt.rotation.set(0,r.angle,0),gt.updateMatrix(),z(0,3684658,.083,0,.43,.081,.104,.87),z(0,2698797,.083,0,.45,.15,.17,.48),z(0,6579007,-.05,-.09,.54,.18,.21,.26),z(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])Qi(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of O(i)){if(i.vehicle||!ps(r.x,r.z,1.65))continue;gt.rotation.set(0,0,0,"XYZ");const s=r.port?.floor??Le(r.x,r.z);gt.position.set(r.x,s+.05,r.z),gt.rotation.x=r.hit>0?-.13:0,gt.rotation.y=r.angle,gt.updateMatrix();const o=_e(i)===1,a=_e(i)===2;let l=a?7566922:o?5527894:8418375,c=a?4673330:o?3949380:4868657,h=3024159;const{prone:f,hip:p,back:d,lean:g,leg:_}=iS(r.phase,r.walk,r.pose),v=!Kt&&!r.port&&r.hit<=0?rS(yi,r.x,r.z,r.angle,s):void 0,u=i.retrieval&&r===i.men[i.gunner]&&i.setup<bs,m=!u&&i.mg&&i.strength>=2&&r===i.men[i.gunner],x=m&&!r.port&&f>.85&&i.setup>0,y=Math.sin(Math.PI*r.reload/2.6),M=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-bs)/.4):0,S=.14+f*1.14+g+M*(1-f)*1.14,T=p+.5*Math.cos(S),C=d+.5*Math.sin(S),b=m||u&&i.retrieval?.lifting&&i.setup>.4?fS(r,i.setup,T,C,i.beltTime,!!i.retrieval&&i.setup<Gu):void 0,E=b?.lower??(.5-.29*f)*y,L=b?0:.092*r.kick,I=b?.y??T,U=b?.z??C-L;e.includes(i.id)&&z(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const W of[-1,1]){const J=W===1,{kneeY:Y,kneeZ:se,footY:he,footZ:xe,toe:Ue}=_(W),ct=W*(.115+.09*f),_t=v?.(ct,xe,Ue),ot=_t?.lift??0,ee=Y+ot*.38;Qi(c,.2,W*.1,p,d,ct,ee,se),Qi(c,.166,ct,ee,se,ct,he+ot,xe),z(0,h,ct,he+ot,xe+C0,.17,P0,Rf,_t?.pitch??Ue);const ie=b?.arm(W),ye=J?.28:.61,ke=ie?.hand.x??.077,Re=ie?.hand.z??C+ye*Math.cos(E)-L,rt=ie?.hand.y??T-ye*Math.sin(E)-.055,en=ie?.elbow.x??W*.3,N=ie?.elbow.y??T-.245-E*.16+.065*f,Ct=ie?.elbow.z??C+(J?.04:.31);Qi(l,.174,W*.2,T,C,en,N,Ct),Qi(l,.142,en,N,Ct,ke,rt,Re),!t&&(z(1,11765347,ke,rt,Re,.13,.14,.15),z(0,5919029,.17*W,p+.105,d+.165,.146,.18,.09,S))}z(2,l,0,(p+T)/2,(d+C)/2,.505,.62,.37,S),t||z(2,h,0,p+.058,d,.51,.09,.39,S),z(0,c,0,T-.15*Math.cos(S)+.214*Math.sin(S),C-.15*Math.sin(S)-.214*Math.cos(S),.385,.41,.225,S);const B=T+.197-.068*f,X=C+.062+.139*f;if(z(1,11897960,-.025,B,X,.275,.37,.29),z(1,c,-.025,B+.13,X-.025,.406,.279,.413),t||z(2,c,-.025,B+.083,X,.42,.05,.445),!(u&&i.retrieval?.lifting)){if(i.engineer){z(0,5133115,0,T-.1,C-.23,.34,.4,.16);const W=!!i.engineer.job;if(z(2,7822649,W?.3:-.22,W?T-.14:T,W?C+.38:C-.33,.04,.65,.04,W?-.6:.2),z(0,4080704,W?.3:-.22,W?T-.4:T-.3,W?C+.55:C-.38,.18,.24,.045,W?-.6:.2),W)continue}if(!((i.mortar||i.atGun)&&r===O(i)[0])){if(z(0,m?3684658:5256479,.083,I-.43*Math.sin(E),U+.43*Math.cos(E),.081,.104,.87,E),b){if(!t){const Y=b.point(.26,-.09);z(0,3156e3,.083,Y.y,Y.z,.072,.16,.065,E-.16);const{y:se,z:he}=b.point(.8,-.025);z(0,2435362,.083,se,he,.128,.095,.087,E);for(const xe of[-1,1]){const Ue=hS(r,xe,x?i.setup:0,se,he,E);Qi(2501414,.035,.083+xe*.032,se,he,Ue.x,Ue.y,Ue.z),Ue.opened>.5&&z(0,1514777,Ue.x,Ue.y,Ue.z,.076,.034,.1)}z(0,1777180,.083,b.point(.99,.09).y,b.point(.99,.09).z,.034,.097,.041,E)}z(0,2698797,.083,b.point(.45).y,b.point(.45).z,.15,.17,.48,E);const W=b.box,J=b.point(W.distance,W.up);if(z(0,W.fresh?6579007:4736817,W.x,J.y,J.z,.18,.21,.26,E),!t){const Y=b.point(.66,.09),se=E+W.lid*1.12;z(0,4475202,.083,Y.y+.135*Math.sin(se),Y.z-.135*Math.cos(se),.155,.034,.27,se);const he=b.point(W.distance,W.up+.103);if(z(0,3685416,W.x,he.y,he.z,.19,.026,.27,E),W.fresh)for(let xe=0;xe<Math.min(4,i.belt);xe++){const Ue=b.point(W.distance,W.up+.13+.013*xe);z(0,11766595,W.x-.055+.038*xe,Ue.y,Ue.z,.029,.03,.13,E)}}z(2,3684918,.083,b.point(.87,.022).y,b.point(.87,.022).z,.09,.54,.09,Math.PI/2+E)}z(2,2631202,.083,I+.022-.94*Math.sin(E),U+.94*Math.cos(E),.047,.48,.047,Math.PI/2+E)}}}for(let i of Ja)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}const N0=(n,e)=>I0(n,e,yi);function SS(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=_e(n)===1,o=_e(n)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,h=oS(t.x,t.z,t.angle,i.kind,N0);gt.scale.setScalar(1),gt.position.set(t.x,h.y+(i.kind==="light"?.03:.008),t.z),gt.rotation.set(h.pitch,t.angle,h.roll,"YXZ"),gt.updateMatrix();function f(){gt.rotateY(i.turret-t.angle),r&&(gt.rotateX(.18),gt.rotateZ(.16)),gt.updateMatrix()}function p(u,m,x){const y=t.phase-u*t.angle;for(let M=0;M<x;M++){const S=m+M*.22+(-y%.22+.22)%.22;z(0,l,u,.1+h.offset(u,S),S,.48,.15,.13)}}if(e&&!r&&z(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const u=s?.33:0;z(0,l,0,.62,0,1.73,.54,4.76),z(0,a,0,.92,-.6,2.1,.38,3.8),z(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),z(0,l,0,1.02,2.53,1.55,.61,.09);for(let m=-4;m<=4;m++)z(0,a,m*.16,1.04,2.59,.07,.53,.06);z(0,a,0,1.51,.94,2,.75,.19,-.36),z(0,a,0,1.39,-2.46,2.02,.92,.16,.12),z(0,l,0,1.13,-.98,1.89,.1,2.75);for(const m of[-1,1]){const x=m*1.04;z(0,a,x,1.42,-.75,.14,.95,3.55,0,m*u),z(0,l,m*.47,1.65,.99,.59,.13,.09,-.36),z(0,a,x,1.04,1.68,.56,.11,1.32),z(1,13547653,m*.79,1.31,2.31,.24,.21,.23),z(0,5654328,m*.68,1.24,-1.07,.42,.18,2.48),z(0,a,x*1.08,.96,-.84,.5,.1,3.07);for(const y of[.075,.78])z(0,c,x,y,-.85,.44,.14,2.78);Kt||p(x,-2.18,13);for(const y of[-2,-1.41,-.82,-.23,.36,1.76]){const M=y>1?.97:.66,S=(y>1?.48:.42)+h.offset(m,y);z(2,c,x,S,y,M,.41,M,0,Math.PI/2),z(2,a,x+m*.22,S,y,M*.71,.05,M*.71,0,Math.PI/2),z(2,l,x+m*.26,S,y,.19,.07,.19,0,Math.PI/2),Kt||z(0,l,x+m*.25,S+.16*Math.cos((t.phase-x*t.angle)*2/M),y+.16*Math.sin((t.phase-x*t.angle)*2/M),.04,.07,.07)}}if(!Kt){for(const m of[-1,1]){z(0,l,1.14*m,1.55,.65,.045,.36,.15),z(0,a,1.06*m,1.89,-.75,.11,.08,3.55),z(0,l,m*.93,.93,-2.47,.15,.22,.12),z(0,8535085,m*.93,.99,-2.54,.12,.08,.05);for(let x=0;x<3;x++){const y=-1.98+x*.47;z(0,6709833,m*1.14,1.34,y,.21,.53,.42),z(0,l,m*1.26,1.33,y,.025,.54,.055),z(0,l,m*1.26,1.33,y,.025,.048,.42)}for(let x=0;x<8;x++)z(1,9932145,1.14*m,1.73,.79-x*.42,.044,.044,.044);z(0,l,m*.86,1.04,2.52,.11,.07,.29),z(2,l,m*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}z(2,l,-.94,2.69,-2.01,.028,1.93,.028),z(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const m of[-1,1])z(0,l,m*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let m=0;m<(i.riders??0);m++){const x=m%2?.63:-.63,y=-.31-.7*Math.floor(m/2);if(z(0,s?5527894:8418375,x,1.59,y,.43,.57,.45),z(1,11766377,x,1.9,y,.28,.31,.28),!Kt){const M=Math.sign(x),S=s?5527894:8418375;for(const T of[-1,1])z(2,S,x-M*.14,1.61,y+T*.22,.15,.43,.15,0,-M*.49),z(2,4537904,x-M*.28,1.46,y+T*.11,.17,.42,.17,0,Math.PI/2);z(0,5849902,x-M*.22,1.82,y+.16,.065,.83,.09,-.22),z(2,l,x-M*.22,2.31,y+.05,.041,.32,.041,-.22),z(2,s?4014654:5461559,x,1.96,y,.43,.04,.43)}z(1,s?4014654:5461559,x,2.01,y,.42,.27,.42)}z(0,l,0,1.92,0,.09,.83,.09),f(),z(0,l,0,2.28,.08,.21,.19,.68),z(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&z(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const u=i.kind==="scout",m=u?1.39:1.55;z(0,l,0,.68,0,1.52,.62,3.8),o&&u?(z(7,a,0,0,0,1,1,1),z(0,l,0,1.37,.97,.58,.11,.06,-.48),Kt||z(0,a,0,1.46,.93,.71,.045,.17)):o?(z(4,a,0,.17,0,.84,.88,.84),z(0,a,-.37,1.46,.93,.55,.1,.48,-.16),z(0,l,-.37,1.52,1.11,.24,.055,.08)):(z(0,a,0,m-.34,-.16,u?1.88:2.08,.67,3.58),z(0,a,0,m-.5,1.78,u?1.88:2.08,.86,.27,-.7),z(0,a,0,m-.37,-1.92,1.77,.62,.22,.38));for(const M of[-1,1]){const S=M*(u?1:1.06);if(o&&u)for(const C of[-1.28,1.28])z(0,a,S,.96,C,.48,.095,1.25);else z(0,a,S,1.01,0,.49,.11,4.14);if(!u)if(o&&!Kt&&rn<31){const C=t.phase-S*t.angle;for(let b=0;b<ha.count;b++){const E=ha.pose(b*ha.pitch+C);h.flex(M,E),z(0,i.tracks&&M===1&&b%10===0?6766375:l,S,E.y,E.z,.46,.1,ha.pitch*.88,E.angle)}}else{for(const C of[.04,.87])z(0,c,S,C,0,.46,.14,3.73);!o&&!Kt&&p(S,-1.85,17)}const T=u?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const C of T){const b=u?.94:s||o?.82:.68,E=(u?.47:b*.5+.075)+h.offset(M,C),L=o&&u&&C>0&&!Kt&&!r?pm(i,S):0,I=Math.cos(L),U=Math.sin(L),B=(X,W,J,Y)=>z(2,X,S+W*I,E,C-W*U,J,Y,J,0,Math.PI/2,L);if(B(c,0,b,.41),B(a,M*.217,b*.68,.055),B(l,M*.257,.22,.08),!Kt)for(let X=0;X<4;X++){const W=2*(t.phase-S*t.angle)/b+X*Math.PI/2,J=M*.25,Y=.21*Math.sin(W);z(0,l,S+J*I+Y*U,E+.21*Math.cos(W),C-J*U+Y*I,.04,.054,.054,0,0,L)}}z(1,14863509,M*.74,m-.14,1.64,.18,.18,.15),z(0,l,M*.47,m+.02,1.11,.44,.07,.29),z(0,a,M*.93,m-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)z(0,l,0,m+.015,-1.05-M*.13,1.15,.048,.077);f();const x=o&&!u?.16:0;o&&u?(z(8,a,0,0,0,1,1,1),z(0,l,0,2.065,-.035,.54,.025,.64),z(0,l,0,m+.43,.49,.2,.18,.37)):o?(z(9,a,x,0,0,1,1,1),z(0,a,x,2.2,-.18,.72,.065,.68),z(0,l,x,m+.43,.69,.45,.32,.26),Kt||z(2,l,x-.42,2.43,-.4,.027,.58,.027)):(z(2,l,0,m+.06,0,1.58,.14,1.58),z(u||!s?2:0,a,0,m+.43,0,1.47,.66,1.53),u?(z(2,c,0,m+.77,0,1.15,.045,1.18),z(1,a,.29,m+.84,-.15,.38,.32,.38),z(0,l,0,m+.94,.37,.11,.14,.95)):(z(2,l,.26,m+.79,-.26,.62,.11,.62),z(2,a,.26,m+.89,-.26,.58,.11,.58),z(0,a,0,m+.43,-.69,1.18,.54,.42)),z(2,l,-.56,m+1.24,-.39,.027,1.65,.027),z(0,l,0,m+.43,.75,.66,.42,.26));const y=o?u?.65:1.7:s?1.29:1.67;z(2,a,x,m+.43,.78+y/2-i.recoil,.13,y,.13,Math.PI/2),z(2,l,x,m+.43,.78+y-i.recoil,.15,.22,.15,Math.PI/2);return}const d=i.kind==="heavy",g=d&&!o,_=i.kind==="destroyer";d&&(gt.scale.set(1.16,1.08,1.14),gt.updateMatrix()),z(0,l,0,.78,0,2,.85,4.8),o?z(4,a,0,0,0,1,1,1):(z(0,a,0,1.23,-.12,2.56,.68,4.47),z(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let u of[-1,1]){let m=u*1.19;const x=aS(t.phase,t.angle,u,gt.scale.x,gt.scale.z),y=!Kt&&rn<31;if(z(0,c,m,.94,0,.54,.15,4.5),!y)z(0,c,m,.08,0,.54,.15,4.5);else for(let S=0;S<6;S++){const T=-2.16+.72*S,C=h.offset(u,T),b=h.offset(u,T+.72);z(0,c,m,.08+(C+b)/2,T+.36,.54,.12,Math.hypot(.72,b-C)+.008,-Math.atan2(b-C,.72))}let M=o?d?6:5:s?8:6;for(let S=0;S<M;S++){const T=-1.69+3.38*S/(M-1),C=o||g?.79:s?.48:.64;g&&(m=u*(S%2?1.25:1.13));const b=x*2/C,E=C*.5+.112+h.offset(u,T);if(z(2,c,m,E,T,C,.5,C,0,Math.PI/2),y)for(const L of[-1,1])z(0,l,m+u*.292,E+L*C*.26*Math.cos(b),T+L*C*.26*Math.sin(b),.04,.066,.066,b);z(2,a,m+u*.26,E,T,C*.76,.05,C*.76,0,Math.PI/2),z(2,l,m+u*.29,E,T,.19,.06,.19,0,Math.PI/2)}m=u*1.19;for(let S of[-1,1]){const T=.54+.5*h.offset(u,S*2.16);z(2,c,m,T,2.16*S,.97,.53,.97,0,Math.PI/2),z(2,a,m+.26*u,T,2.16*S,.74,.07,.74,0,Math.PI/2)}if(m=u*1.19,y)for(let S=0;S<cS;S++){const T=uS(S*Td+x);h.flex(u,T);const C=i.tracks&&u===1&&S%10===0;z(0,C?6766375:S%3===0?4933952:l,m,T.y,T.z,.606,.108,Td*.86,T.angle)}if(z(0,a,m,1.08,0,.66,.12,5.04),z(1,13942937,u*.93,1.43,2.18,.21,.21,.16),z(0,l,u*.97,1.64,-1.85,.42,.3,.59),g){z(2,l,.64*u,1.26,-2.46,.36,.95,.36),z(2,a,.64*u,1.76,-2.46,.41,.07,.41),z(0,a,u*1.49,1.06,0,.18,.32,4.52);for(let S=0;S<6;S++)z(0,l,u*1.59,1.06,-1.86+.74*S,.04,.25,.042)}else if(s)for(let S=0;S<4;S++)z(0,a,u*1.54,1,-1.58+S*1.03,.08,.95,1)}for(let u=0;u<8;u++)z(0,l,0,1.58,-1.19-u*.14,1.44,.045,.076);if(!Kt&&rn<31){const u=r?l:s?11903094:7502162;for(const m of[-1,1]){o||(z(2,l,m*.59,1.58,1.54,.64,.06,.65),z(2,a,m*.59,1.64,1.54,.59,.08,.61),z(0,u,m*.59,1.72,1.66,.25,.12,.15),z(0,c,m*.59,1.73,1.742,.18,.052,.025)),z(0,l,m*.93,1.55,2.18,.34,.043,.24),z(0,l,m*1.36,1.16,-.54,.25,.08,1.5);for(const x of[-1.12,-.07])z(0,u,m*1.36,1.23,x,.29,.066,.087);if(g){z(2,l,m*.45,1.63,-1.7,.78,.1,.78),z(2,a,m*.45,1.69,-1.7,.32,.08,.32);for(let x=0;x<5;x++)z(0,u,m*.45,1.69,-1.94+x*.12,.58,.04,.039)}}if(!s){z(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const m of[-1,1])z(2,4209198,.45*m,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&z(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){_||(z(0,l,-.48,1.37,1.84,.68,.065,.61,.59),z(0,a,-.48,1.41,1.81,.59,.055,.53,.59),z(0,l,-.48,1.6,1.61,.32,.1,.07,.59),z(1,l,.68,1.36,1.84,.23,.22,.24));for(const m of[-1,1]){z(2,a,m*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const x of[-1.97,-.67])z(2,l,m*1.23,1.51,x,.43,.055,.43,Math.PI/2);if(!Kt)for(const x of[-1.73,-.91])z(2,l,m*1.23,1.51,x,.45,.045,.45,Math.PI/2)}if(_)z(0,a,0,1.93,.22,2.08,.82,2.7),z(0,a,0,2.01,1.52,2.02,.77,.22,-.34),z(0,l,-.55,2.37,-.32,.62,.08,.6),z(2,a,.53,2.4,-.3,.52,.08,.52),f(),z(1,l,0,2.03,1.45,.86,.76,.43);else{if(f(),z(d?6:5,a,0,0,0,1,1,1),d)z(2,l,-.43,2.48,-.45,.58,.19,.58),z(2,a,-.43,2.61,-.45,.62,.075,.62),z(2,a,.43,2.47,-.12,.54,.06,.54),z(1,a,0,2.03,.98,1.05,.7,.69);else{for(const m of[-1,1])z(2,l,m*.36,2.305,-.16,.51,.04,.55),z(2,a,m*.36,2.34,-.16,.46,.04,.49);z(0,a,0,2.02,.91,.88,.48,.33)}if(!Kt){z(0,l,-.37,d?2.67:2.39,.17,.2,.12,.11),z(2,l,.47,d?2.48:2.3,-.56,.035,.47,.035);for(const m of[-1,1]){z(0,l,m*(d?1.01:.85),2.02,-.19,.04,.055,.63);for(const x of[-.46,.08])z(0,a,m*(d?1.01:.85),1.96,x,.06,.15,.055)}}}const u=d?3.8:_?3.55:2.85;if(z(2,a,0,2.03,1.14+u/2-i.recoil,d?.24:.18,u,d?.24:.18,Math.PI/2),d){const m=1.14+u-i.recoil;z(0,l,0,2.03,m+.1,.39,.31,.5);for(const x of[-1,1])for(const y of[-.04,.2])z(0,1316370,x*.198,2.03,m+y,.012,.17,.13)}else z(2,l,0,2.03,1.14+u-i.recoil,.23,.2,.23,Math.PI/2);z(2,1382163,0,2.03,1.14+u+(d?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),gt.scale.setScalar(1);return}if(f(),z(2,l,0,1.66,0,1.92,.23,1.92),_){z(2,c,0,1.79,0,1.84,.08,1.88),z(0,a,0,2.1,.88,1.9,.84,.22,-.26),z(0,l,0,2,1.08,.88,.71,.45,-.14);for(const u of[-1,1])z(0,a,u*.94,2.08,-.07,.16,.83,1.93,0,u*.27),z(0,a,u*.54,2.15,-1.08,.92,.69,.48),z(0,l,u*.55,2.5,-1.09,.8,.05,.39),r||(z(1,4474930,u*.48,2.11,-.18,.53,.6,.45),z(1,11305823,u*.48,2.43,-.15,.29,.33,.3),z(1,4343857,u*.48,2.57,-.15,.41,.28,.43));z(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),z(2,l,-.65,2.77,-1,.06,.61,.06),z(0,l,-.65,3.05,-.7,.12,.14,1.28),z(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(g){z(2,a,0,2.07,0,2.12,.95,2.19),z(0,a,0,2.05,-1.1,1.88,.72,.57),z(0,l,0,2.44,-1.1,1.9,.045,.55),z(2,l,.48,2.6,-.42,.77,.24,.77),z(2,a,.48,2.76,-.42,.81,.11,.81),z(2,a,-.42,2.58,.04,.59,.08,.59),z(0,a,0,2.04,.93,1.66,.81,.45);for(let u of[-1,1])for(let m=-1;m<=1;m++)z(0,l,u*1.04,2.13,m*.24,.14,.55,.18);z(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),z(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else z(s?0:2,a,0,2,-.02,1.92,.85,2.19),z(0,a,0,2.02,-1.04,1.5,.69,.55),z(2,l,.48,2.44,-.31,.76,.2,.76),z(2,a,.48,2.58,-.31,.8,.12,.8),z(2,l,-.45,2.44,-.15,.57,.08,.57),z(2,l,-.79,3.01,-.73,.026,1.8,.026),z(0,l,0,2.01,1.02,.97,.6,.32);if(!Kt&&rn<31){if(_)for(const u of[-1,1]){z(0,l,u*.79,2.29,-.47,.15,.19,.66);for(let m=0;m<4;m++)z(2,11571797,u*.79,2.4,-.68+m*.137,.085,.12,.085)}else{const u=g?2.82:2.64,m=g?-.42:-.31;z(0,l,.48,u,m,.24,.078,.073);for(let x=0;x<8;x++){const y=x*Math.PI/4;z(2,a,.48+.338*Math.cos(y),u-.146,m+.338*Math.sin(y),.092,.147,.092)}}z(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let v=g?3.72:_?3.68:s?3.24:2.76;z(2,a,0,2,1+v/2-i.recoil,.18,v,.18,Math.PI/2),z(2,l,0,2,1+v-i.recoil,.23,.24,.23,Math.PI/2),z(2,1447446,0,2,1.13+v-i.recoil,.14,.03,.14,Math.PI/2),gt.scale.setScalar(1)}function bS(n,e,t,i){let r=new Map,s=!1,o=!1,a;const l=bt.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&t(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let h=r.get(c.pointerId);if(!h)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const f=[...r.values()].find(p=>p!==h);if(f){let p=f.clientX,d=f.clientY,g=v=>Math.atan2(v.clientY-d,v.clientX-p),_=v=>Math.max(10,Math.hypot(v.clientY-d,v.clientX-p));_n(g(c)-g(h),_(h)/_(c))}else{if(!s&&Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY)<7)return;s=!0,Gt.add(xn(h.clientX,h.clientY).sub(xn(c.clientX,c.clientY))),_n()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&n(c.clientX,c.clientY),o=!1,t(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,t(),r.delete(c.pointerId),s=!0},l.onwheel=c=>_n(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>a0(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&_n(c.key=="q"?-.15:.15)}}let nt=-1,tt=-1,qt=-1,lr="sandbags",Ht=!1,Ro=!0,Ml=!1,Xe=zd(),Co=0;R0(Xe);const F0=Mg();let P=new Xu(Xe,0,1,Math.random,!0),ue=[0],dr=Ec(),As=Fa(),Ve=!0,Cn=!1,pi=F0.muted,ao=F0.quality,Oi=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions" role="group" aria-label="Приказы выбранному отряду"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button><button id="antiTank" hidden>ПТ</button><button id="bags" hidden>Мешки · 20 Р</button><button id="fieldRepair" hidden>Помочь ремонту</button></div><button id="reverse" hidden>Назад</button><button id="repair" hidden>Ремонт</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const K=n=>document.getElementById(n),Ta=K("menu");k2();N2(RS);bg();const lo=n=>n.vehicle?Qe(_e(n),n.vehicle.kind).name:n.atGun?"ПТ-пушка "+Mr[_e(n)].name:n.engineer?Kd[_e(n)]:n.mortar?"Миномёт "+qd[_e(n)]:n.mg?"ПЛ"+(n.id-4):n.id<4?["А","Б"][n.id%2]:"П"+(n.id-4);function Cu(){const n=Au;a2(Be(Xe)),R0(Xe),Au!==n&&No()}let Qa=15;function Cf(){Oi&&P.winner<0&&h0(P,ue,"auto",dr,As).catch(()=>{Rt="Автосохранение недоступно",ft=P.time+3})}function ko(){w2(),nn=void 0,el=void 0,st=!1,nt=-1,tt=-1,Ht=!1,Ro=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])K(s).textContent=o;Ve=!0,Ta.hidden=!1,Ta.setAttribute("aria-labelledby","menuTitle"),Ta.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${P.armies[P.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1 id="menuTitle">${P.winner<0?Oi?"Пауза":"Переправа":P.winner===2?"Ничья":P.winner==P.player?"Победа":"Поражение"}</h1><p id="brief">${P.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(P.time)+" с боя · Выжило "+P.squads.filter(s=>s.team===P.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(P.supply?" бойцов · Захватов "+P.supply.teams[P.player].captured:" из 10")}</p><p id="mapBrief" hidden></p>${wg(P)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option><option value="frontier">Широкая долина · 512 м</option><option value="district">Пограничный округ · 640 м</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${pi?"Без звука":"Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${Oi&&P.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${Oi?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${Oi&&P.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,K("help").onclick=yg,d0(P,ue,dr,As,(s,o)=>{P=s,Xe=P.blocks,Co=P.revision,Cu(),yu(),K("cards").replaceChildren(),Lt=void 0,gu(o.fog),$r=-1,mo=0,ue=o.selected,dr=Ec(o.groups),As=Fa(o.reports),Oi=!0,Cn=Nt=st=!1,ft=0,K("group").className="",Gt.set(o.x,0,o.z),_n(o.yaw-Wi,o.zoom/rn),u0(),Qa=P.time+15,mc()});for(let[s,o]of[["side",P.armies[P.player]],["mode",xg(P)],["level",P.level],["quality",ao]])K(s).selectedIndex=o;const n=K("mapSelect");n.value=P.worldId;const e=K("mode"),t=K("lesson");t.value=_g(P);const i=K("brief").textContent;function r(){const s=e.selectedIndex===4;if(n.disabled=s,s&&(n.value="crossing"),ES(),t.hidden=!s,K("level").hidden=s,t.parentElement.hidden=!s,K("level").parentElement.hidden=s,P.winner>=0)return;K("theatre").textContent="РУБЕЖ 1944",Oi||(K("menuTitle").textContent=Yt[n.value].name);const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};K("brief").textContent=s?o[t.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+Qe(K("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=vg(K("side").selectedIndex,e.selectedIndex,Yt[n.value].allies);a&&(K("brief").textContent+=" "+a);const l=K("mapBrief");if(l.hidden=n.value==="crossing",n.value!=="crossing"){n.value==="valley"&&(K("brief").textContent=K("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода."));const c=Yt[n.value];l.textContent=c.description??(c.id==="valley"?"144 × 144 м · Два моста, центральный брод и шесть деревень.":"192 × 192 м · Три направления наступления и восемь деревень."),Yt[n.value].links&&[2,5].includes(e.selectedIndex)&&(K("brief").textContent="Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника."),Yt[n.value].river||(K("brief").textContent=K("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел"))}}K("side").onchange=K("level").onchange=r,e.onchange=t.onchange=n.onchange=r,r(),K("mute").onclick=()=>{pi=!pi,pi||Ef(),Qf({quality:ao,muted:pi}),K("mute").textContent=pi?"Без звука":"Звук вкл."},K("quality").onchange=()=>{ao=K("quality").selectedIndex,Qf({quality:ao,muted:pi}),yl()},K("new").onclick=()=>{yu(),Xe=Ku(e.selectedIndex===4?"crossing":n.value),ft=0,Cu(),Co=0,P=yp(Xe,K("side").selectedIndex,K("level").selectedIndex,e.selectedIndex,t.value),Qa=15,K("cards").replaceChildren(),Lt=void 0,gu(),$r=-1,mo=0,ue=[P.player*2],dr=Ec(),As=Fa(),Oi=!0,Cn=!1,ft=0,Nt=st=!1,K("group").className="",k0(P.player),mc()},K("resume")&&(K("resume").onclick=mc)}let Nn=innerWidth,Fn=innerHeight;function yl(){Nn=innerWidth,Fn=innerHeight;const n=ao;a0(Ag(n,innerWidth,innerHeight,devicePixelRatio),n),Ro=!0}function k0(n){Gt.set(0,0,(n?-1:1)*(Be(Xe).hub-4)),_n(.27+Math.PI*n-Wi,46/rn),u0()}function ES(){Oi||(Xe=Ku(K("mode").selectedIndex===4?"crossing":K("mapSelect").value),P=yp(Xe,K("side").selectedIndex,K("level").selectedIndex,K("mode").selectedIndex,K("lesson").value),Co=P.revision,Cu(),ue=[P.player*2],As=Fa(),gu(),$r=-1,wa=0,K("cards").replaceChildren(),k0(P.player),Ro=!0)}function mc(){Ml||(Aa=0,Ra=performance.now(),tl=performance.now(),pi||T2(),Ta.hidden=!0,Ve=!1)}function O0(n){nt=-1,tt=-1,Ht=!1,P.armorCourse?.step===0&&n.id===P.armorCourse.unit&&(P.armorCourse.step=1),P.supplyCourse?.step===3&&n.id===P.supplyCourse.unit&&(P.supplyCourse.step=4),P.recoveryCourse?.step===0&&n.id===P.recoveryCourse.infantry&&(P.recoveryCourse.step=1),P.recoveryCourse?.step===4&&n.id===P.recoveryCourse.armor&&(P.recoveryCourse.step=5),P.transportCourse?.step===0&&n.id===P.transportCourse.infantry&&(P.transportCourse.step=1),P.tutorial===0&&!P.armorCourse&&!P.supplyCourse&&!P.transportCourse&&!P.recoveryCourse&&(P.tutorial=1,P.trainee=n.id),Nt=st=!1,Cn?ue.includes(n.id)&&ue.length>1?ue=ue.filter(e=>e!=n.id):ue.includes(n.id)||ue.push(n.id):ue=[n.id]}const TS=new G;function cn(n,e=0){let t=TS.set(n.x,Le(n.x,n.z)+e,n.z).project(jt);return F((t.x+1)*Nn/2,(1-t.y)*Fn/2)}let ii=[],Lt,Ad=0,$r=-1,wa=0,Rd;function wS(){const n=P.side(P.player);P.time>=$r&&(r2(n,Xe,P.revision)&&(Ad++,Gi.needsUpdate=!0),$r=P.time+.3);const e=P.contacts(P.player),t=Eg(As,e,n,Xe,P.time);ii=[...n,...e],ue=[...new Set(ue.map(M=>P.squads[M].carrier??M))].filter(M=>O(P.squads[M]).length),!ue.length&&n.length&&(ue=[n[0].id],Nt=st=!1);for(const[M,S]of Cd.entries()){const T=wp(P,dr[M]);if(S.hidden=!Cn&&!T.length,S.hidden)continue;const C=(Cn?T.length?"↻ ":"+ ":"")+(M+1);S.textContent!==C&&(S.textContent=C),S.title=(Cn?"Назначить группу ":"Выбрать группу ")+(M+1),S.classList.toggle("active",T.length===ue.length&&T.every(b=>ue.includes(b)))}(P.time>=wa||Rd!==Xe||P.time<wa-.1)&&(B2(Xe,ii,P.player,P.supply,P.annihilation,P.shells,t,ue,P.revision,Ad),wa=P.time+.1,Rd=Xe);const i=P.armies.map(M=>M===1?"ГЕР":Ca[M]);P.annihilation?zn(K("score"),"<span>"+i[P.player]+"　"+n.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-P.player]+"　видно "+e.length+"</span>"):P.supply||zn(K("score"),`<span>${i[P.player]}　${Math.ceil(P.score[P.player])}</span><small>${Be(Xe).river?"МОСТ":"УЗЕЛ"}　${P.zone==0?"◇":i[P.zone>0?0:1]+" "+Math.round(Math.abs(P.zone)*100)+"%"}</small><span>${Math.ceil(P.score[1-P.player])}　${i[1-P.player]}</span>`);const r=ii.filter(M=>M.team!==P.player).flatMap(O);for(let M of n){let S="s"+M.id;if(!K(S)){let I=document.createElement("button");I.id=S,K("cards").append(I),I.onclick=()=>{if(!Ve){if(ue.includes(M.id)&&!Cn){let U=te(M);Gt.set(U.x,0,U.z),_n()}O0(M)}}}let T=K(S),C=M.vehicle?[]:O(M).map(I=>up(I,M.team,r,Xe)),b=C.filter(Boolean).length,E=C.filter(I=>I>=.5).length;T.classList.toggle("active",ue.includes(M.id));const L=String(ue.includes(M.id));if(T.getAttribute("aria-pressed")!==L&&T.setAttribute("aria-pressed",L),M.vehicle){const I=M.vehicle,U=[I.tracks?"Ходовая":"",I.engine?"Мотор":"",I.gun?"Орудие":""].filter(Boolean);T.title=U.length?"Повреждения: "+U.join(", ")+". Требуется ремонт.":"",zn(T,lo(M)+(I.passenger!=null?" + "+lo(P.squads[I.passenger]):"")+(M.marchContact?" · Бой":"")+" · "+Math.ceil(M.men[0].hp)+"%"+(I.repair?" · Ремонт":I.traffic?" · Уступает":"")+'<i style="background:linear-gradient(90deg,#91caa2 '+M.men[0].hp+'%,#454b47 0)"></i>'+(U.length?'<small class="spirit faults">'+U.join(" · ")+"</small>":""));continue}zn(T,lo(M)+(M.marchContact?" · Бой":"")+"　"+O(M).length+"/"+M.men.length+"　"+(M.house!=null?M.inside?"В доме":"К дому":M.boarding!=null?"Посадка":M.atGun?ug(P,M):M.engineer?Xm(P,M):M.mortar?Dm(P,M):M.stress>.5?"Подавлен":M.mg?O(M).length<2?"Один":M.retrieval&&M.setup<Gu?"Подбор":M.beltTime>0?"Лента "+Math.ceil(M.beltTime):ku(M)?"Готов":M.setup>0?"Установка":"Перенос":M.bounding?"Рывок":M.morale<.38?"Дух низок":b?E?"Тяж. "+E+(b>E?" + "+(b-E):""):"Лёгк. "+b:O(M).some(I=>I.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+O(M).reduce((I,U)=>I+U.hp,0)/M.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(M.morale*100)+"%　Опыт "+M.xp+(La(M)?" · "+["","I","II"][La(M)]:"")+"</small>")}for(let M of[...K("cards").children])n.some(S=>"s"+S.id==M.id)||M.remove();Sg(K("cards"),ue);const s=ue.length===1?P.squads[ue[0]]:void 0;(Ve||!s?.engineer||s.id!==qt||Cn||st||Ht||nt>=0||tt>=0)&&(qt=-1),K("maneuvers").classList.toggle("engineer",!!s?.engineer),K("bags").hidden=!s?.engineer||s.boarding!=null||s.house!=null||s.engineer.job?.kind==="repair",K("fieldRepair").hidden=!s?.engineer||s.boarding!=null||s.house!=null||s.engineer.job?.kind==="sandbags",K("bags").textContent=s?.engineer?.job?.kind==="sandbags"?"Отменить мешки":qt>=0&&lr==="sandbags"?"Отмена":"Мешки · 20 Р",K("fieldRepair").textContent=s?.engineer?.job?.kind==="repair"?"Прервать помощь":qt>=0&&lr==="repair"?"Отмена":"Помочь ремонту",K("bags").title="Мешки с песком: 20 резервов, до 6 м, 6 укреплений за бой. При отмене резервы возвращаются.",K("fieldRepair").title="Ускорить оплаченный ремонт своей машины у связанного сектора. Без действующего ремонта — 12 топлива; Стоп прекращает только помощь.",K("bags").classList.toggle("active",s?.engineer?.job?.kind==="sandbags"||qt>=0&&lr==="sandbags"),K("fieldRepair").classList.toggle("active",s?.engineer?.job?.kind==="repair"||qt>=0&&lr==="repair");const o=K("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg&&!s?.atGun||O(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==nt)&&(nt=-1),o.hidden||(o.textContent=nt>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",nt>=0||s?.vehicle?.facing!=null),u2(o.hidden?void 0:s,Xe,P.revision,Nn,Fn);const a=K("antiTank");if(a.hidden=!s||!vp(P,s),(a.hidden||s?.id!==tt)&&(tt=-1),!a.hidden&&s){const M=Zu[_e(s)],S=Math.ceil((s.nextAntiTank??0)-P.time),T=tt>=0?"Отмена":S>0?`ПТ · ${S} с`:"ПТ";a.textContent!==T&&(a.textContent=T),a.title=M+(P.supply?` · ${$u} боеп.`:""),a.setAttribute("aria-label",tt>=0?"Отменить противотанковый приказ":a.title)}a.classList.toggle("active",tt>=0);const l=K("stance"),c=K("house");c.hidden=!s||!!s.mortar||!!s.atGun||!!s.engineer?.job||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!sp(P,s),!c.hidden&&s&&(c.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),l.hidden=s?.house!=null||!s||!!s.vehicle||!!s.mortar||!!s.atGun||!!s.engineer?.job||s.boarding!=null,!l.hidden&&s&&(l.textContent=["Поза · авто","С колена","Лёжа "+O(s).filter(M=>M.pose>1.8).length+"/"+O(s).length][s.stance],l.classList.toggle("active",s.stance>0));const h=K("bounds");h.hidden=l.hidden||!s||O(s).length<2,!h.hidden&&s&&(h.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",h.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.mortar&&!s.atGun&&!s.vehicle&&n.some(M=>M.vehicle?.kind==="carrier"&&M.vehicle.passenger==null);K("bomb").hidden=s?.house!=null||!s?.vehicle&&!s?.mortar&&!f||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&Ps(_e(s),s.vehicle.kind);const p=s?.mortar?"Навесной огонь":f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";K("bomb").textContent!==p&&(K("bomb").textContent=p),K("bomb").classList.toggle("ride",!!f&&!s?.vehicle),K("bomb").classList.toggle("active",st||!!s?.vehicle?.aim||!!s?.mortar?.aim),K("bomb").title=s?.mortar?`${zt.minimum}–${zt.range} м · ${zt.ammo} боеп. за мину · только видимая область`:"",K("repair").hidden=K("reverse").hidden=!s?.vehicle;const d=K("repair"),g=!!s?.vehicle?.repair;if(d.classList.toggle("active",g),s?.vehicle){const M=P.supply&&!g?al(P,P.player,"repair",s):"",S=P.supply?Wn.repair.fuel+" топлива":"Без затрат",T=g?"ремонт":M==="Нужна база или связанный сектор"?"К базе":M==="Ремонт не требуется"?"Не нужен":M==="Не хватает топлива"?"Нет топлива":M?"Недоступен":S,C=g?"Прервать ремонт"+(P.supply?". Топливо не возвращается":""):"Ремонт · "+S+". "+(M||"Машина остановится до завершения ремонта");zn(d,(g?"Прервать":"Ремонт")+"<small>"+T+"</small>"),d.title=C,d.setAttribute("aria-label",C),d.dataset.unavailable=String(!!M)}if(K("reverse").classList.toggle("active",Nt&&!!s?.vehicle),K("hint").hidden=!!P.supply||Ve||P.time>5||Fn<450||!!s?.vehicle,K("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",m2(Nn,Fn),P.tutorial>=0&&!Ve){ua(F(Nn/2,80),Nn*.8,64);const M=K("lessonTarget");M.hidden||ua(F(parseFloat(M.style.left),parseFloat(M.style.top)),155,60)}if(Cd.some(M=>!M.hidden)){const M=K("squadsBar").getBoundingClientRect();ua(F(M.x+M.width/2,M.y+M.height/2),M.width,M.height)}if(P.shells.some(M=>M.kind==="barrage"))for(const M of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const S=K(M).getBoundingClientRect();S.width&&S.height&&ua(F(S.x+S.width/2,S.y+S.height/2),S.width,S.height)}for(const M of[0,1]){const S=P.shells.find(T=>T.kind==="barrage"&&T.team===M);if(S){const T=cn(S.from,.6);y2(M,F(T.x,T.z-32))}}for(const M of ii)if(M.vehicle){const S=te(M);g2(cn(S,1.2),Math.min(160,Fn*3.1/rn))}const _=ue.length===1?P.squads[ue[0]]:void 0,v=_?.team===P.player?Ap(_)?.pending:void 0,u=v&&cn(v.goal),m=u&&u.x>=65&&u.x<=Nn-65&&u.z>=65&&u.z<=Fn-80,x=tt>=0?P.squads[tt]:void 0,y=x&&!cl(P,x);zn(K("tags"),(Fo.size?[...ii].sort((M,S)=>+!!S.vehicle-+!!M.vehicle):ii).map(M=>{const S=_2(M.id,cn(te(M),M.inside?6.5:M.vehicle?3.3:2.25),!!M.vehicle);if(!S)return"";const T=y&&M.vehicle&&xp(P,x,M);return`<div class="tag ${M.team!=P.player?"enemy":ue.includes(M.id)?"sel":""}${T?" antiTankTarget":""}" style="left:${S.x}px;top:${S.z+13}px">${lo(M)}　${M.vehicle?Math.ceil(M.men[0].hp)+"%":O(M).length}</div>`}).join("")+t.map(M=>{const S=cn(M,1.5);if(S.x<16||S.x>Nn-16||S.z<64||S.z>Fn-58)return"";const T=Math.min(1,(Tp-P.time+M.time)/3);return`<div class="memory ${M.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(S.x)}px;top:${Math.round(S.z)}px;opacity:${T.toFixed(1)}"><b>?</b></div>`}).join("")+(v&&m?`<div class="tag pendingOrder" style="left:${u.x}px;top:${u.z}px">${v.caption}</div>`:Lt&&!v?'<div class="tag" style="left:'+cn(Lt).x+"px;top:"+cn(Lt).z+'px">⌖</div>':""))}let el,nn;function Pf(n){return ue.length===n.length&&n.every((e,t)=>P.squads[ue[t]]===e)}function AS(){const n=K("slotsPreview");if(!nn||Ve||!Pf(nn.squads)||Ht||nt>=0){nn=void 0,zn(n,"");return}const e=ii.filter(s=>s.team!==P.player).flatMap(O);n.classList.toggle("multiple",nn.squads.length>1);const t=fp(nn.squads,nn.p,Xe,e,P.squads);if(zn(n,t?.map(({dest:s,quality:o,squad:a})=>{const l=cn(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!t)return"Здесь нельзя построиться";const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(t.length-i-r)}let Nt=!1,st=!1,Rt="",ft=0;function B0(n){const e=P.squads[ue[0]];if(!(Ve||ue.length!==1||!e?.engineer)){if(e.engineer.job){Ss(P,e),qt=-1;return}if(qt===e.id&&lr===n){qt=-1;return}Ht=st=Nt=!1,nt=tt=-1,nn=void 0,lr=n,qt=e.id,ft=0}}K("bags").onclick=()=>B0("sandbags");K("fieldRepair").onclick=()=>B0("repair");K("turn").onclick=()=>{Ve||(tt=-1,Ht=st=Nt=!1,nt=nt<0?ue[0]:-1,ft=0)};function RS(){nt=-1,tt=-1,Ht=!0,st=Nt=!1}K("antiTank").onclick=()=>{const n=ue.length===1?P.squads[ue[0]]:void 0;if(Ve||!n)return;if(tt===n.id){tt=-1;return}nt=-1,Ht=st=Nt=!1,nn=void 0;const e=cl(P,n);if(e){Rt=e,ft=P.time+2.5;return}tt=n.id,ft=0};K("bomb").onclick=()=>{nt=-1,tt=-1,Ht=!1;const n=P.squads[ue[0]];if(!(!n||Ve)){if(n.mortar){st=!st,Nt=!1;return}if(!(n.vehicle?.kind==="scout"&&Ps(_e(n),"scout"))){if(!n.vehicle||n.vehicle.kind==="carrier"){st=Nt=!1;const e=P.side(P.player).sort((i,r)=>A(te(i),te(n))-A(te(r),te(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of O(n))i.route=[];Rt="Посадка отменена"}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;Rt=Vu(P,t),Rt||(ue=[i],Rt="Отряд высажен")}else{const i=n.vehicle?e.find(r=>!r.vehicle&&!r.atGun&&r.boarding==null&&r.house==null):n;Rt=i?ap(P,t,i)||"К машине · "+lo(i):"Нет свободного отряда"}ft=P.time+2.5;return}st=!st,Nt=!1}}};K("repair").onclick=()=>{nt=-1,tt=-1,Ht=!1;const n=P.squads[ue[0]];if(!(Ve||!n?.vehicle)){if(st=!1,P.supply&&!n.vehicle.repair){const e=tn(P,P.player,"repair",n);e&&(Rt=e,ft=P.time+2);return}n.marchContact=void 0,xr(n),n.vehicle.facing=void 0,n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Nt=st=!1}};K("reverse").onclick=()=>{nt=-1,tt=-1,Ht=!1,st=!1,Nt=!Nt};function Pu(n,e,t=!1){const i=t?ii.filter(r=>r.team!==P.player&&r.vehicle):ii;return i.find(r=>{let s=Sf.get(r.id);return s&&Math.abs(s.x-n)<(r.vehicle?43:25)&&Math.abs(s.z-e)<17})??i.find(r=>[cn(te(r),r.vehicle?3.6:2.6),...O(r).map(s=>cn(s,1))].some(s=>A(F(n,e),s)<22))}function G0(n,e){if(nn){const{squads:o,p:a}=nn;!Ve&&Pf(o)&&fp(o,a,Xe,[],P.squads)&&(Kf(o,a,Xe,P.squads),Lt=a,ft=0);return}if(Ve)return;if(qt>=0){const o=P.squads[qt];if(qt=-1,lr==="sandbags")Rt=tp(P,o,xn(n,e))||"Мешки: работа началась";else{const a=Pu(n,e);Rt=a?ip(P,o,P.squads[a.id]):"Выберите свою повреждённую машину"}ft=P.time+3;return}if(nt>=0){const o=P.squads[nt];if(nt=-1,tt=-1,o.vehicle){Sm(o,xn(n,e))?(Rl(P,o.id,"hull",xn(n,e)),Lt=void 0,Rt="Разворот корпуса"):Rt="Укажите точку дальше от машины",ft=P.time+1.5;return}if(o.atGun?qu(o,xn(n,e)):Ua(o,xn(n,e))){o.marchContact=void 0,pn(o);for(const a of O(o))a.route=[];o.goal=te(o),o.target=-1,Lt=void 0}else Rt=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",ft=P.time+2;return}if(Ht){const o=xn(n,e);nt=-1,tt=-1,Ht=!1,Rt=tn(P,P.player,"barrage",void 0,F(o.x,o.z))||"Батарея открывает огонь",ft=P.time+2;return}if(st&&ue.length===1&&(P.squads[ue[0]].vehicle||P.squads[ue[0]].mortar)){const o=P.squads[ue[0]];if(st=!1,o.mortar){Rt=Sc(P,o,xn(n,e))||"Миномёт: огонь по области · Стоп для прекращения",Lt=o.mortar.aim,ft=P.time+3;return}Mm(o,xn(n,e),Xe)?(Lt=o.vehicle.aim,Rl(P,o.id,"fire",xn(n,e))):(Rt="Цель вне допустимой дальности",ft=P.time+2);return}const t=Pu(n,e,tt>=0);if(tt>=0){const o=P.squads[tt],a=t&&P.squads[t.id],l=_p(P,o,a);l||(tt=-1),Rt=l||`${Zu[_e(o)]} · ${a?.vehicle?.engine?"двигатель повреждён":"машина поражена"}`,ft=P.time+2.5;return}if(t?.team===P.player){O0(t);return}let i=xn(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>Be(Xe).bound)return;if(!t&&ue.length===1){const o=P.squads[ue[0]],a=Xe.find(l=>l.kind==="house"&&l.hp>0&&wi(i,l));if(a&&!o.vehicle&&o.house==null){Rt=Hu(P,o,a)||"К боковому входу",Lt=o.goal,ft=P.time+2;return}}const r=ue.map(o=>P.squads[o]);if(!t&&P.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Lt=F(i.x,i.z);const o=Ep(r,Lt,Xe,P.squads);Nt=st=!1,o?(Rt="Машинам тесно. Выберите другую точку",ft=P.time+2.5):ft=0;return}if(!t&&P.tutorial<0&&Wu(r)){Lt=F(i.x,i.z),Kf(r,Lt,Xe,P.squads),Nt=st=!1,ft=0;return}const s=P.tutorial<0?Io(r,P.squads):[];for(let[o,a]of ue.entries()){let l=P.squads[a];if(t){if(l.atGun){Rt=cg(P,l,P.squads[t.id])||"ПТ-пушка: приоритетная цель",ft=P.time+2;continue}if(Ss(P,l),l.mortar){Rt=Sc(P,l,te(t))||"Миномёт: огонь по области",ft=P.time+2;continue}if(l.marchContact=void 0,l.vehicle&&(xr(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),pn(l),l.target=t.id,l.mg&&!t.vehicle&&O(l).length>=2){const c=_r(l),h=O(t).find(f=>A(c,f)<ol.range&&ht(c,f,Xe));if(h&&Ua(l,h)){O(l).forEach(f=>f.route=[]),l.goal=te(l);continue}}A(te(l),te(t))<(l.vehicle?Qe(_e(l),l.vehicle.kind).range-.5:t.vehicle?8:16)?O(l).forEach(c=>c.route=[]):(dt(l,te(t),Xe,!1,s),l.target=t.id)}else{if(P.tutorial<=1&&P.tutorial>=0&&!P.armorCourse&&!P.supplyCourse&&!P.transportCourse&&!P.recoveryCourse){const c=P.player?-1:1;l.byRush&&A(i,F(-6*c,6*c))<3.8?(P.tutorial=1,P.lesson=2,P.trainee=l.id):P.tutorial=2}ft=0,Lt=F(i.x,i.z),dt(l,F(i.x+3*o,i.z),Xe,l.byRush,s),l.vehicle&&(l.vehicle.reverse=Nt,Nt&&Rl(P,l.id,"reverse",i))}}Nt=st=!1}bS(G0,(n,e)=>{if(nn){if(Ve||!Pf(nn.squads)||Ht||qt>=0||tt>=0||nt>=0)return!1;const i=xn(n,e);return nn.p=F(i.x,i.z),!0}if(Ve||ue.length!==1||!P.squads[ue[0]]?.vehicle&&!P.squads[ue[0]]?.mortar&&!P.squads[ue[0]]?.atGun||!st&&nt!==ue[0])return!1;const t=xn(n,e);return el=F(t.x,t.z),!0},()=>{el=void 0,nn=void 0},(n,e)=>{const t=ue.map(r=>P.squads[r]);if(Ve||P.tutorial>=0||Ht||qt>=0||tt>=0||nt>=0||!Wu(t)||Pu(n,e))return!1;const i=xn(n,e);return Xe.some(r=>r.hp>0&&r.kind==="house"&&wi(i,r))?!1:(nn={squads:t,p:F(i.x,i.z)},!0)});K("house").onclick=()=>{qt=-1,nt=-1,tt=-1;const n=P.squads[ue[0]];if(Ve||!n||n.vehicle||ue.length!==1)return;if(n.house!=null){Ls(n,Xe);return}const e=sp(P,n);e&&(Rt=Hu(P,n,e)||"К боковому входу",ft=P.time+2,Lt=n.goal)};K("bounds").onclick=()=>{const n=P.squads[ue[0]];if(!(Ve||!n||n.vehicle||ue.length!==1)){if(nt=-1,tt=-1,Ht=!1,n.bounding){pn(n);return}n.byRush=!n.byRush,n.marchContact&&(n.marchContact.rush=n.byRush,n.marchContact.bounds=n.byRush),n.byRush||(ft=0),n.byRush&&P.tutorial<0&&(Rt="Укажите цель перебежек",ft=P.time+2)}};K("stance").onclick=()=>{qt=-1,nt=-1,tt=-1;const n=P.squads[ue[0]];Ve||!n||n.vehicle||ue.length!==1||(n.stance=(n.stance+1)%3)};function H0(n,e){if(Ve||P.winner>=0)return;const t=wp(P,e?ue:dr[n]);if(t.length){if(e)dr[n]=t,Rt="Группа "+(n+1)+" сохранена",ft=P.time+2;else{if(t.length===ue.length&&t.every(i=>ue.includes(i))){const i=t.map(r=>te(P.squads[r]));Gt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),_n()}ue=t,ft=0}nt=-1,tt=-1,Ht=Nt=st=Cn=!1,K("group").classList.remove("active")}}const Cd=dr.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>H0(e,Cn),K("squadsBar").append(t),t});addEventListener("keydown",n=>{Ve||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),H0(Number(n.key)-1,n.ctrlKey))});K("group").onclick=()=>{nt=-1,tt=-1,Ht=!1,Ve||(Cn=!Cn,Nt=st=!1,Rt="Выберите отряды и номер · ↻ заменить",ft=Cn?P.time+4:0,K("group").classList.toggle("active",Cn))};K("stop").onclick=()=>{if(nn){nn=void 0;return}if(Ht||st||nt>=0||tt>=0||qt>=0){qt=-1,st=!1,nt=-1,tt=-1,Ht=!1;return}if(!Ve)for(let n of ue){Lt=void 0,P.squads[n].inside||Ls(P.squads[n],Xe),P.squads[n].retrieval&&ci(P.squads[n]),Yd(P.squads[n]),Ss(P,P.squads[n]),P.squads[n].atGun&&(P.squads[n].atGun.setup=0),P.squads[n].marchContact=void 0,pn(P.squads[n]),P.squads[n].boarding=void 0,P.squads[n].target=-1,st=Nt=!1;const e=P.squads[n].vehicle;e&&(xr(P.squads[n]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),O(P.squads[n]).forEach(t=>t.route=[])}};K("back").onclick=()=>{if(Ve)return;nt=-1,tt=-1,Ht=st=Nt=!1,nn=void 0,ft=0;const n=ue.map(t=>P.squads[t]),e=(P.player?-1:1)*(Be(Xe).base-5);if(P.tutorial<0&&n.length>1&&n.some(t=>t.vehicle)){Lt=F(0,e),Ep(n,Lt,Xe,P.squads,!0)&&(Rt="Часть техники ждёт свободного места",ft=P.time+2.5);return}for(const t of n)dt(t,F(t.id%2*4,e),Xe),t.forceMarch=!0};K("pause").onclick=()=>{Ve||ko()};function If(){Ve||(wf([],!0,[],[],P.time),Cf(),ko())}document.addEventListener("visibilitychange",()=>{document.hidden&&If()});document.addEventListener("freeze",If);window.addEventListener("pagehide",If);bt.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ml=!0,Ve||(Cf(),ko()),wf([],!0,[],[],P.time)});bt.domElement.addEventListener("webglcontextrestored",()=>{Ml=!1,No(),Gi.needsUpdate=!0,$r=-1,yl()});onresize=yl;yl();ko();pi||Ef();let tl=performance.now(),mo=0,Aa=0,Ra=tl,gc;function hi(n){const e=n?K(n):void 0;e!==gc&&(gc?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),gc=e,n?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function CS(){const n=K("lessonTarget");n.hidden=!0;const e=K("hint");if(e.classList.toggle("practice",P.tutorial>=0),K("hqLesson").hidden=!0,(Ve||!P.supplyCourse&&!P.transportCourse&&!P.recoveryCourse)&&hi(),Ve||P.tutorial<0)return;e.hidden=!1;const t=P.squads[ue[0]],i=P.player?-1:1,r=P.recoveryCourse;if(r){const l=r,c=P.squads[l.infantry],h=P.squads[l.armor],f=K("hq");if(l.step<9&&(!c.men.some(g=>g.hp>0)||!O(h).length)){hi(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const p=l.step<=3?c:h,d=ue.length===1&&t?.id===p.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(h.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(f.hidden=!0),l.step===0||l.step===4||l.step<9&&!d){f.hidden=!0,hi("s"+p.id),l.step>0&&l.step!==4&&(e.textContent=p===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(hi(l.step===3?f.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!f.hidden&&(K("hqLesson").hidden=!1,K("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&f.hidden){const g=za(P,l.step===1?"infantry":"armor"),_=cn(g,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="К складу",n.style.left=Math.max(70,Math.min(Nn-90,_.x))+"px",n.style.top=Math.max(119,Math.min(Fn-184,_.z))+"px",n.onclick=()=>{Ve||ue.length!==1||ue[0]!==p.id||(dt(p,g,Xe),Lt=g,Gt.set(g.x,0,g.z+4*i),_n())}}return}const s=P.transportCourse;if(s){const l=P.squads[s.infantry],c=P.squads[s.carrier];if(!l.men.some(p=>p.hp>0)||!O(c).length){hi(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const p=ue.length===1&&t?.id===c.id;hi(p?"bomb":"s"+c.id),e.textContent=p?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const h=s.step<=2?l:c,f=ue.length===1&&t?.id===h.id;if(hi(s.step===0||!f&&s.step<6?"s"+h.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!f){e.textContent=h===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&f){const p=rp(P),d=cn(p);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Позиция",n.style.left=Math.max(70,Math.min(Nn-90,d.x))+"px",n.style.top=Math.max(119,Math.min(Fn-184,d.z))+"px",n.onclick=()=>{Ve||ue.length!==1||ue[0]!==c.id||(dt(c,p,Xe),Lt=p,Gt.set(p.x,0,p.z+4*i),_n())}}return}const o=P.supplyCourse;if(o){const l=o,c=K("hq");if(l.step===0&&!c.hidden&&(l.step=1),hi(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const h=K("hqLesson");h.hidden=!1,h.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!O(P.squads[l.unit]).length){hi(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const h=P.squads[l.unit];if(!h||!O(h).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(ue.length!==1||t?.id!==l.unit)hi("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const f=P.supply.nodes[3],p=cn(f,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Мост",n.style.left=Math.max(70,Math.min(Nn-90,p.x))+"px",n.style.top=Math.max(119,Math.min(Fn-184,p.z))+"px",n.onclick=()=>{Ve||ue.length!==1||ue[0]!==l.unit||(dt(h,f,Xe),Lt=f,Gt.set(f.x,0,f.z+4*i),_n())}}}return}const a=P.armorCourse;if(a&&a.step<7){if(P.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||ue.length!==1||t?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&nt===a.unit?"hull":a.step===3&&Nt?"reverse":a.step===5&&st?"fire":void 0;if(c){const h=uo(P,c),f=cn(h);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",n.style.left=Math.max(70,Math.min(Nn-90,f.x))+"px",n.style.top=Math.max(119,Math.min(Fn-184,f.z))+"px",n.onclick=()=>{if(Ve||ue.length!==1||ue[0]!==a.unit)return;const p=cn(h);G0(p.x,p.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(P.tutorial===1&&t){if(t.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(ue.length!==1||O(t).length<2)e.textContent="Выберите один полный отряд";else{const l=F(-6*i,6*i);t.id!==P.trainee&&(P.trainee=t.id,P.lesson=0),P.lesson===0&&t.stance===1&&(P.lesson=1),P.lesson===2&&A(te(t),l)<2.7&&!t.bounding&&(P.lesson=3);const c=P.lesson===3?4:P.lesson===2?3:t.byRush?2:P.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],P.lesson===2&&!t.bounding&&A(te(t),l)>=2.7&&(P.lesson=1),c===2||c===4){const h=c===2?l:F(0,0),f=cn(h,.6);n.hidden=!1,n.classList.toggle("wallTarget",c===2),n.textContent=c===2?"Стена":"Мост",n.style.left=Math.max(50,Math.min(Nn-76,f.x+(c===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(Fn-184,f.z))+"px",n.onclick=()=>{Ve||(dt(t,h,Xe,c===2),Lt=h,c===2?P.lesson=2:P.tutorial=2,Gt.set(h.x,0,h.z+4*i),_n())}}}return}e.textContent=P.tutorial===0?"1 / 6　Выберите карточку стрелков":P.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const Dr=new URLSearchParams(location.search).has("profile"),Iu=[];Dr&&Object.assign(window,{frameCosts:Iu});let Pd=!0,Id=!1;function Lu(n){if(Ml||Ve&&!Ro&&!Id&&!l2()){requestAnimationFrame(Lu);return}const e=Dr?performance.now():0;for(Ro=!1,Ve||(mo+=Math.max(0,Math.min(.5,(n-tl)/1e3))),tl=n;mo>=.05;)P.step(),mo-=.05;!Ve&&P.time>=Qa&&(Qa=P.time+15,Cf()),P.winner>=0&&!Ve&&ko(),Lt&&!ue.some(p=>P.squads[p].vehicle?.aim||P.squads[p].mortar?.aim||P.squads[p].vehicle?.traffic||P.squads[p].marchContact||O(P.squads[p]).some(d=>d.route.length))&&(Lt=void 0);const t=Dr?performance.now():0;let i=-1;P.revision!==Co&&(No(Ru(Xe)),Co=P.revision,Dr&&(i=performance.now()-t),$r=-1),I2(P.craters),wS(),F2(P,ue,cn,Ve),CS();const r=Tg(!Ve&&ue.length===1&&(st||nt===ue[0])?P.squads[ue[0]]:void 0,st,el,Xe,cn,P),s=AS();K("hint").classList.toggle("direction",nt>=0||tt>=0||qt>=0||st||!!s),!Ve&&qt>=0?(K("hint").hidden=!1,K("hint").textContent=lr==="sandbags"?"Мешки: видимая точка до 6 м · 20 резервов · Стоп для отмены":"Коснитесь своей повреждённой машины · до 6 м · база или связанный сектор"):!Ve&&nt>=0?(K("hint").hidden=!1,K("hint").textContent=P.squads[nt].vehicle?"Укажите направление лобовой брони":P.squads[nt].atGun?`Сектор ПТ-пушки · 90° / ${Mr[_e(P.squads[nt])].range} м`:"Коснитесь карты для поворота · 90° / 23 м"):!Ve&&tt>=0?(K("hint").hidden=!1,K("hint").textContent=P.time<ft?Rt:`${Zu[_e(P.squads[tt])]} · выберите машину в пределах ${mp} м`):!Ve&&(Ht||st||P.time<ft)&&(K("hint").hidden=!1,K("hint").textContent=Ht?"Укажите видимую точку · Стоп для отмены":st?P.squads[ue[0]]?.mortar?`Видимая область · ${zt.minimum}–${zt.range} м · ${zt.ammo} боеп. за мину`:"Ведите прицел · 3–"+Qe(P.squads[ue[0]]?.army??P.armies[P.player],P.squads[ue[0]]?.vehicle?.kind).range+" м":Rt),r&&(K("hint").textContent=r),s&&(K("hint").hidden=!1,K("hint").textContent=s);const o=Dr?performance.now():0,a=P.side(P.player),l=P.squads.filter(p=>p.vehicle&&!O(p).length&&(p.team===P.player||Yn(p.men[0],a,Xe))),c=l.length?[...ii,...l]:ii;yS(c,ue),wf(P.shots.filter(p=>Yn(p.from,a,Xe)),pi||Ve,P.shells.filter(p=>p.kind==="barrage"||Yn(p.from,a,Xe)),c,P.time);const h=Dr?performance.now():0,f=c2();Id=f,Pd&&(Pd=!1,window.dispatchEvent(new Event("game-ready"))),Dr&&!Ve&&Iu.length<1e3&&Iu.push([t-e,o-t,h-o,performance.now()-h,i,P.time,n,Number(f),Number(vu)]),Aa++,n-Ra>=1500&&(K("fps").textContent=(Aa*1e3/(n-Ra)).toFixed(1)+" кадр/с",Aa=0,Ra=n),requestAnimationFrame(Lu)}requestAnimationFrame(Lu);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Автономная загрузка",n));
