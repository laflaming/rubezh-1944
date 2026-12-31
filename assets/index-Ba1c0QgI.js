(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const Gm=["Южный склад","Северный склад","Брод З","Мост","Брод В"],pp=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],jt={frontier:_h("frontier",256,152),district:_h("district",320,192),farmland:Mh("farmland",120,72),railway:Mh("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:Gm},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function _h(t,e,n){const i=t==="frontier",r=e-40,s=i?120:152,o=[[-36,34],[36,-34],[-n-24,38],[n+24,-38],[-n+24,-42],[n-24,42],[-56,r-12],[56,-r+12],[-112,s+34],[112,-s-34],[-38,s-34],[38,-s+34],[n+24,s],[-n-24,-s]];return i||o.push([-248,220],[248,-220],[-136,-230],[136,230]),{id:t,name:i?"Широкая долина":"Пограничный округ",extent:e,bound:e-1,fog:i?640:768,span:i?640:768,base:e-18,hub:r,river:i,maxZoom:i?180:220,crossings:[-n,0,n],bridges:i?[-n,n]:[],allies:2,roads:[[0,-e+12,0,e-12],[-n,-r,-n,r],[n,-r,n,r],[-e+18,s,e-18,s],[-e+18,-s,e-18,-s],[-n,0,n,0],[-84,-r,-84,r],[84,-r,84,r],[0,r,-n,s],[0,r,n,s],[0,-r,-n,-s],[0,-r,n,-s],[-n,s,-84,0],[n,-s,84,0]],villages:o,sites:["Южный штаб","Северный штаб","Западный плацдарм","Центральный узел","Восточный плацдарм","Южный арсенал · боеприпасы","Южный парк · топливо","Северный арсенал · боеприпасы","Северный парк · топливо"],sectors:[{x:0,z:r,resource:"manpower"},{x:0,z:-r,resource:"manpower"},{x:-n,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:n,z:0,resource:"victory"},{x:-84,z:s,resource:"ammo"},{x:84,z:s,resource:"fuel"},{x:84,z:-s,resource:"ammo"},{x:-84,z:-s,resource:"fuel"}],links:pp.map(([a,l])=>[a,l]),description:i?"Огромная карта 512 × 512 м: два моста, центральный брод, 14 поселений, поля и три направления наступления. Девять связанных секторов; дальние маршруты делают транспорт особенно полезным.":"Огромная карта 640 × 640 м: 18 поселений, лесополосы, диагональные дороги и широкие обходы без реки. Девять связанных секторов и три передовые позиции."}}function Mh(t,e,n){const i=e-24,r=e===120?52:68;return{id:t,name:t==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:t==="farmland",crossings:[-n,0,n],bridges:t==="farmland"?[-n,n]:[],allies:2,roads:[[0,-e+8,0,e-8],[-n,-i,-n,i],[n,-i,n,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-n,0,n,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-n-15,r],[n+15,-r],[-n+20,-r],[n-20,r],[-22,i-7],[22,-i+7],[-n-15,-22],[n+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-n,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:n,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:pp.map(([s,o])=>[s,o]),description:t==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const mp=new WeakMap,Oe=t=>mp.get(t)??jt.crossing;function ks(t,e){return mp.set(t,typeof e=="string"?jt[e]:e),t}const as=(t,e)=>ks(e,Oe(t)),Hm=t=>[{x:0,z:t.base},{x:0,z:-t.base}];class Vm{items=[];serial=0;get length(){return this.items.length}less(e,n){return e.value.f<n.value.f||e.value.f===n.value.f&&e.serial<n.serial}push(e){const n={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(n);r>0;){const s=r-1>>1;if(!this.less(n,i[s]))break;i[r]=i[s],r=s}i[r]=n}pop(){const e=this.items,n=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return n.value}}const k=(t,e)=>({x:t,z:e}),T=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z);function Ie(t,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(t*.19)*Math.sin(e*.22)+2*Math.exp(-((t+22)**2+(e-18)**2)/130))}function Xo(t,e,n=0,i=jt.crossing){return i.river&&Math.abs(e)<2.7+n&&!i.crossings.some(r=>Math.abs(t-r)<=(i.bridges.includes(r)?3.4:3)-n)}function Gc(t){let e=Ie(t.x,t.z);for(const n of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Ie(t.x+n*t.w/2,t.z+i*t.d/2));return e+.12}function gp(){let t=[];function e(n,i,r,s,o,a){t.push({kind:n,x:i,z:r,w:s,d:o,hp:a})}for(let n of[-1,1]){e("fence",14*n,20*n,8,.32,42),e("fence",-12*n,20*n,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*n,r*n,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*n,r*n,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*n,r*n,1,1,65)}return t}const mi=(t,e,n=0)=>Math.abs(t.x-e.x)<e.w/2+n&&Math.abs(t.z-e.z)<e.d/2+n;function ot(t,e,n){const i=t.port,r=e.port,s=e.x-t.x,o=e.z-t.z;for(const h of n){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||h.fieldType==="tankTrap"||i&&n[i.index]===h&&(e.z-t.z)*i.sign>0&&Math.abs(e.x-t.x)<3*Math.abs(e.z-t.z)||r&&n[r.index]===h&&(t.z-e.z)*r.sign>0&&Math.abs(t.x-e.x)<3*Math.abs(t.z-e.z))continue;const f=h.x-t.x,d=h.z-t.z,p=h.w/2,v=h.d/2;if(!s&&Math.abs(f)>=p||!o&&Math.abs(d)>=v)continue;const x=s?(f-Math.sign(s)*p)/s:0,g=s?(f+Math.sign(s)*p)/s:1,u=o?(d-Math.sign(o)*v)/o:0,m=o?(d+Math.sign(o)*v)/o:1;if(Math.max(0,x,u)<Math.min(1,g,m))return!1}if(Math.min(t.x,e.x)>-7||Math.max(t.z,e.z)<3)return!0;const a=Math.ceil(T(t,e)*2),l=Ie(t.x,t.z)+1.5,c=Ie(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(Ie(t.x+f*s,t.z+f*o)>l+(c-l)*f)return!1}return!0}const yh=new WeakMap,Wm=[];function wl(t,e,n){if(n>2||e.length<12)return e;let i=yh.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},yh.set(e,i)}return i.cells.get(Math.floor(t.x/6)+Math.floor(t.z/6)*256)??Wm}function gt(t,e,n=.32){return Math.max(Math.abs(t.x),Math.abs(t.z))<=Oe(e).bound&&!Xo(t.x,t.z,n,Oe(e))&&!wl(t,e,n).some(i=>i.hp>0&&!(i.fieldType==="tankTrap"&&n<1)&&mi(t,i,n))}function Tl(t,e){return e.some(n=>T(n,t)<(n.clearance??.95))}function er(t,e,n=[],i=.32,r){const s=Math.round(t.x),o=Math.round(t.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;const f=k(s+c,o+h);gt(f,e,i)&&!Tl(f,n)&&(!l||T(f,t)<T(l,t)||r&&T(f,t)===T(l,t)&&T(f,r)<T(l,r))&&(l=f)}if(l)return l}return t}function ei(t,e,n,i=.32,r=1/0){const s=p=>p.z*1024+p.x,o=er(t,n,[],i),a=r===1/0?0:T(t,o);if(a>r)return[];e=er(e,n,[],i);const l=new Vm,c=new Map,h=new Map([[s(o),a]]);let f=o;for(l.push({p:o,g:a,f:a});l.length;){const{p,g:v}=l.pop();if(!(v>h.get(s(p)))){if(T(p,e)<T(f,e)&&(f=p),T(f,e)<.72||i<1&&v>T(t,e)+22&&T(f,e)<6)break;for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++){const u=k(p.x+x,p.z+g),m=v+Math.hypot(x,g);r!==1/0&&m+T(u,e)>r||(h.get(s(u))??1/0)<=m||!gt(u,n,i)||x*g&&(!gt(k(p.x,u.z),n,i)||!gt(k(u.x,p.z),n,i))||(c.set(s(u),p),h.set(s(u),m),l.push({p:u,g:m,f:m+T(u,e)}))}}}let d=[];for(;c.has(s(f));)d.unshift(f),f=c.get(s(f));return T(t,o)>.42&&d.unshift(o),d}const Ki=9,Al=79,ti={min:.74,width:.55},Os=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],qm=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],Xm=t=>t===1?"heavy":"destroyer",Bs=(t,e)=>e==="carrier"||t===2&&e==="scout",Ym={armor:qm,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function st(t,e="armor"){return t===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:t===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:Ym[e][t]}const sf=t=>t==="scout"?40:30,Xe=t=>t==="heavy"?1.83:t==="destroyer"?1.59:t==="scout"?1.26:t==="light"?1.38:t==="carrier"?1.45:1.64,Wi={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4,mortar:4,atGun:5,engineer:4},of={atGun:{splash:1.4,damage:20,blast:32},mortar:{splash:3,damage:52,blast:48},heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},wi={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},En=wi.spread+of.barrage.splash,jm={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},$m=1.2;function $l(t,e,n,i){const r=e-t;if(Math.abs(r)<1e-12)return t>n&&t<i?[-1/0,1/0]:[1,0];const s=(n-t)/r,o=(i-t)/r;return[Math.min(s,o),Math.max(s,o)]}function vr(t,e,n,i,r=()=>!1){const s=Oe(n);if(Math.max(Math.abs(e.x),Math.abs(e.z))>s.bound)return!1;if(s.river){const[f,d]=$l(t.z,e.z,-2.7-i,2.7+i),p=Math.max(0,f),v=Math.min(1,d);if(v>p+1e-10){const x=t.x+(e.x-t.x)*p,g=t.x+(e.x-t.x)*v;if(!s.crossings.some(u=>{const m=(s.bridges.includes(u)?3.4:3)-i;return Math.abs(x-u)<=m&&Math.abs(g-u)<=m}))return!1}}const o=Math.min(t.x,e.x),a=Math.max(t.x,e.x),l=Math.min(t.z,e.z),c=Math.max(t.z,e.z),h=wl(k((t.x+e.x)/2,(t.z+e.z)/2),n,i+T(t,e)/2);for(const f of h){if(f.hp<=0||a<=f.x-f.w/2-i||o>=f.x+f.w/2+i||c<=f.z-f.d/2-i||l>=f.z+f.d/2+i)continue;const[d,p]=$l(t.x,e.x,f.x-f.w/2-i,f.x+f.w/2+i),[v,x]=$l(t.z,e.z,f.z-f.d/2-i,f.z+f.d/2+i);if(Math.min(1,p,x)>Math.max(0,d,v)+1e-10)return!1}return!r(t,e)}function Zm(t,e,n,i,r,s=()=>!1){for(;e.length&&T(t,e[0])<.19&&(!e[1]||vr(t,e[1],i,r));)e.shift();const o=Math.min(5,2.2+Math.abs(n)*.45);let a=0;for(let l=1;l<Math.min(e.length,7)&&!(T(t,e[l])>o);l++)a=l;for(let l=a;l>0;l--)if(vr(t,e[l],i,r,s)){e.splice(0,l);break}return e[0]}function Km(t,e,n,i,r=i){const s=Math.abs(n);return s>=1.4?0:Math.min(t*Math.cos(s)**2,Math.sqrt(8*Math.max(0,r-.02)),e*i/(2*Math.max(.05,Math.sin(s))))}function Jm(t,e){if(!e.length)return 0;let n=t,i=0;const r=e[0].x-t.x,s=e[0].z-t.z,o=Math.hypot(r,s);for(const a of e){const l=a.x-n.x,c=a.z-n.z,h=Math.hypot(l,c);if(i&&(l*r+c*s<=0||Math.abs(l*s-c*r)>.06*h*o))break;i+=h,n=a}return i}function Qm(t,e,n){const i=n.x-e.x,r=n.z-e.z,s=Math.max(0,Math.min(1,((t.x-e.x)*i+(t.z-e.z)*r)/(i*i+r*r||1)));return Math.hypot(t.x-e.x-i*s,t.z-e.z-r*s)}function vp(t="armor",e){const n=jm[t];return e.kind==="fence"&&n>=1||e.kind==="tree"&&n>=2&&Math.max(e.w,e.d)<=$m}const bh=new WeakMap;function Er(t,e="armor"){let n=bh.get(t);(!n||n.length!==t.length)&&(n={length:t.length,types:new Map},bh.set(t,n));let i=n.types.get(e);return i||(i=as(t,t.filter(r=>!vp(e,r))),n.types.set(e,i)),i}function Di(t,e,n,i,r,s=1/0){const o=Er(n,i),a=ei(t,e,o,r,s),l=er(t,o,[],r);if(T(t,l)>.19&&(!a.length||T(a[0],l)>.001)&&T(t,l)<=s&&a.unshift(l),a.length&&!vr(t,a[0],o,r-.12)){const c=a[0],f=[k(t.x,c.z),k(c.x,t.z)].find(d=>T(t,d)>.001&&vr(t,d,o,r-.12)&&vr(d,c,o,r-.12));f&&a.unshift(f)}if(s!==1/0){let c=t,h=0;for(const f of a)h+=T(c,f),c=f;if(h>s+1e-8)return[]}return a}function Da(t,e){if(!e)return t;const n=t.x-e.origin.x,i=t.z-e.origin.z;return k(n*e.forward.z-i*e.forward.x,n*e.forward.x+i*e.forward.z)}function eg(t,e){return k(e.origin.x+t.x*e.forward.z+t.z*e.forward.x,e.origin.z-t.x*e.forward.x+t.z*e.forward.z)}function Sh(t){const e=t.men[0],n=e.route.find(r=>T(e,r)>1)??e.route.at(-1);if(!n)return;const i=T(e,n);return i>.1?k((n.x-e.x)/i,(n.z-e.z)/i):void 0}function Zl(t,e,n){const i=t.men[0],r=Sh(t),s=t.vehicle;if(!r)return!1;const o=e.find(b=>{if(b===t||b.team!==t.team||!b.vehicle||b.vehicle.traffic||b.vehicle.repair||(b.vehicle.trafficDelay??0)>0||b.men[0].hp<=0)return!1;const w=b.men[0],C=Sh(b),S=T(i,w),E=Xe(s.kind)+Xe(b.vehicle.kind);return!!C&&S<E+3&&S>.1&&r.x*C.x+r.z*C.z<-.85&&((w.x-i.x)*r.x+(w.z-i.z)*r.z)/S>.85&&Math.abs((w.x-i.x)*r.z-(w.z-i.z)*r.x)<Math.min(Xe(s.kind),Xe(b.vehicle.kind))&&(t.goal.x-w.x)*r.x+(t.goal.z-w.z)*r.z>1});if(!o)return!1;const a=t.id>o.id?t:o,l=a===t?o:t,c=a.men[0],h=l.men[0],f=Xe(a.vehicle.kind),d=T(c,h),p={origin:k((c.x+h.x)/2,(c.z+h.z)/2),forward:k((c.x-h.x)/d,(c.z-h.z)/d)},v=e.filter(b=>b!==a&&b!==l&&b.team===t.team&&b.vehicle),x=as(n,[...n,...v.map(b=>({x:b.men[0].x,z:b.men[0].z,w:2*(Xe(b.vehicle.kind)+.24),d:2*(Xe(b.vehicle.kind)+.24),kind:"hull",hp:1}))]),g=Math.ceil(f+Xe(l.vehicle.kind)+.7);let u,m=[],_=1/0;const y=b=>gt(b,Er(n,a.vehicle.kind),f)&&!e.some(w=>w.team===t.team&&!w.vehicle&&w.carrier==null&&w.men.some(C=>C.hp>0&&T(C,b)<f+.5))&&!v.some(w=>T(b,w.men[0])<f+Xe(w.vehicle.kind)+.3||w.vehicle.traffic&&T(b,w.vehicle.traffic.bay)<f+Xe(w.vehicle.kind)+.3);for(const b of[-1,1])for(const w of[4,8,12,16,20]){const C=eg(k(b*g,w),p);if(!y(C))continue;const S=Di(c,C,x,a.vehicle.kind,f,28),E=S.at(-1);if(!E||!y(E)||T(E,C)>.5||S.some(I=>Da(I,p).z<-.1))continue;const L=S.length+T(c,C);L<_&&(u={...E},m=S,_=L)}if(!u)return a.vehicle.trafficDelay=1,!1;a.vehicle.traffic={other:l.id,lane:0,goal:{...a.goal},bay:u,sign:1,reverse:a.vehicle.reverse,phase:"back",elapsed:0,frame:p},c.route=m;const M=m[0]??u;return a.vehicle.reverse=(M.x-c.x)*Math.sin(c.angle)+(M.z-c.z)*Math.cos(c.angle)<0,t===l}function wr(t){const e=t.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function Eh(t,e,n){return as(e,[...e,...n.filter(i=>i!==t&&i.team===t.team&&i.vehicle).map(i=>{const r=i.men[0],s=Xe(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function wh(t,e,n){wr(t),t.vehicle.recovery={...t.goal},t.men[0].route=n??Di(t.men[0],t.goal,e,t.vehicle.kind,Xe(t.vehicle.kind))}function tg(t,e,n,i,r){const s=t.vehicle,o=t.men[0],a=Xe(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+Xe(e.vehicle.kind)+.7),h=r.filter(u=>u!==t&&u!==e&&u.team===t.team&&u.vehicle),f=as(n,[...n,...h.map(u=>({x:u.men[0].x,z:u.men[0].z,w:2*Xe(u.vehicle.kind),d:2*Xe(u.vehicle.kind),kind:"hull",hp:1}))]),d=u=>h.some(m=>{const _=a+Xe(m.vehicle.kind)+.3;return T(u,m.men[0])<_||m.vehicle.traffic&&T(u,m.vehicle.traffic.bay)<_});let p,v=[],x=1/0;for(const u of[-1,1])for(const m of[5,7,9,11]){const _=k(i+u*c,l*m);if(d(_)||!gt(_,Er(n,s.kind),a))continue;const y=Di(o,_,f,s.kind,a);if(T(y.at(-1)??o,_)>.5||y.some(b=>b.z*l<0))continue;const M=y.length+T(o,_);M<x&&(x=M,p=_,v=y)}if(!p)return!1;s.traffic={other:e.id,lane:i,goal:{...t.goal},bay:p,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=v;const g=v[0]??p;return s.reverse=(g.x-o.x)*Math.sin(o.angle)+(g.z-o.z)*Math.cos(o.angle)<0,!0}function ng(t,e,n,i){const r=t.vehicle,s=t.men[0],o=Xe(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(T(r.recovery,t.goal)>.1||T(s,t.goal)<.75?r.recovery=void 0:!s.route.length&&!t.marchContact&&!r.repair&&r.trafficDelay<=0&&(s.route=Di(s,t.goal,Eh(t,n,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const p=e.find(v=>v.id===a.other&&v.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,T(t.goal,a.goal)>.1||!p||p.men[0].hp<=0||r.repair||a.elapsed>28)return wh(t,n),r.trafficDelay=2,!1;if(a.phase==="back"&&T(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const v=Da(p.men[0],a.frame).z*a.sign>=Da(a.bay,a.frame).z*a.sign+Xe(p.vehicle.kind)-.1;if(a.retry<=0&&(v||!p.men[0].route.length)&&T(s,p.men[0])>o+Xe(p.vehicle.kind)+.3){a.retry=.35;const x=Di(s,t.goal,Eh(t,n,e),r.kind,o),g=x.find(u=>Math.abs(Da(u,a.frame).z)<3);if(g&&(a.frame||Math.abs(g.x-a.lane)<3)&&T(x.at(-1)??s,t.goal)<.75)return wh(t,n,x),!1}return!0}return!1}if(e.find(p=>p.men[0].hp>0&&p.vehicle?.traffic?.other===t.id&&p.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0)return!1;if(Math.abs(s.z)>7)return Zl(t,e,n);const c=Oe(n).crossings.find(p=>Math.abs(s.x-p)<2);if(c==null)return Zl(t,e,n);const h=e.find(p=>p!==t&&p.team===t.team&&p.vehicle&&!p.vehicle.traffic&&(p.vehicle.trafficDelay??0)<=0&&!p.vehicle.repair&&p.men[0].hp>0&&p.men[0].route.length&&Math.abs(p.men[0].x-c)<2&&p.men[0].z*s.z<0&&s.z*t.goal.z<0&&p.men[0].z*p.goal.z<0&&(t.goal.z-s.z)*(p.goal.z-p.men[0].z)<0&&T(s,p.men[0])<o+Xe(p.vehicle.kind)+3);if(!h)return Zl(t,e,n);const f=t.id>h.id?t:h,d=f===t?h:t;return tg(f,d,n,c,e)?t===d:(f.vehicle.trafficDelay=1,!1)}const Ka=["США","Германия","СССР"];function _e(t){return t.army??t.team}function Ua(t,e){return t===2||e===(t===1?"heavy":"destroyer")}const Rl={range:23,damage:15,mag:24,delay:1.75},Zr=1.6,Hc=3.7;function Tr(t){const e=t.men[t.gunner];return e?.hp>0?e:t.men.find(n=>n.hp>0)}function af(t){return t.setup>=Zr&&t.beltTime<=0&&t.men[t.gunner]?.hp>0}function gi(t){if(t.retrieval){const e=t.men[t.gunner];e&&(e.route=[]),t.retrieval=void 0}t.setup=0,t.burst=0}function ig(t,e){if(!t.mg||(t.beltTime=Math.max(0,t.beltTime-e),t.retrieval&&!t.retrieval.lifting))return;const n=t.men.filter(s=>s.hp>0),i=Tr(t),r=i?t.men.indexOf(i):-1;if(r!==t.gunner&&(gi(t),t.gunner=r),!i||n.length<2||t.carrier!=null||t.boarding!=null||t.bounding||n.some(s=>s.route.length||s.walk>.2)){gi(t);return}if(t.setup<Zr){const s=i,o=t.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,Zr-t.setup))}return t.setup=Math.min(Zr,t.setup+e),t.setup>=Zr&&(t.retrieval=void 0),af(t)?i:void 0}const xp=Math.PI/4;function Gs(t,e,n){const i=T(e,n);return i>0&&(n.x-e.x)*Math.sin(t)+(n.z-e.z)*Math.cos(t)>=i*Math.cos(xp)-1e-9}function Ja(t,e){const n=t.men.filter(a=>a.hp>0),i=Tr(t);if(!i||!t.mg||n.length<2||t.carrier!=null||t.boarding!=null||!t.inside&&t.house!=null||T(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(t.retrieval||Math.cos(o-t.axis)<.999999)&&gi(t),t.axis=o,!0}function rg(t,e,n,i=Rl.range){const r=[];for(let s=-32;s<=32;s++){const o=e+s*xp/32,a=Math.sin(o),l=Math.cos(o),c=f=>k(t.x+f*a,t.z+f*l);let h=i;if(!ot(t,c(h),n)){let f=0;for(let d=0;d<9;d++){const p=(f+h)/2;ot(t,c(p),n)?f=p:h=p}h=f}r.push(c(h))}return r}const sg=2.56,_p=new WeakMap;function Th(t,e,n){const i=Math.abs(n)<1e-5?0:e*Math.sign(n)/Math.max(.06,Math.abs(n));_p.set(t,Math.max(-.25,Math.min(.25,i)))}function og(t,e){const n=_p.get(t)??0;return Math.atan2(sg*n,1-e*n)}function ag(t,e,n,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(t.level!==2)return o.coverMove=void 0,!1;const l=n.filter(_=>_.vehicle&&st(_e(_),_.vehicle.kind).penetration>0),c=_=>l.some(y=>{const M=y.men[0],b=Xe(o.kind)+.4;return[_,k(_.x+b,_.z),k(_.x-b,_.z),k(_.x,_.z+b),k(_.x,_.z-b)].some(w=>ot(w,M,t.blocks))}),h=o.coverMove;if(h){if(!h.service&&h.until>t.time&&t.blocks[h.block]?.hp>0&&T(e.goal,h.point)<1.3&&s(h.point)&&!a.route.some(_=>t.shells.some(y=>y.kind==="barrage"&&y.age>0&&T(_,y.from)<En+1))&&!c(h.point)&&(a.route.length||T(a,h.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||t.time<(o.coverAfter??0))return!1;const f=st(_e(e),o.kind),d=f.penetration*(ti.min+ti.width*.5),p=l.filter(_=>{const y=_.men[0],M=st(_e(_),_.vehicle.kind);return y.hp>f.damage&&T(a,y)<M.range+2&&ot(a,y,t.blocks)&&M.armor[Zs(y,a)]>d}).sort((_,y)=>T(a,_.men[0])-T(a,y.men[0]))[0];if(!p)return!1;o.coverAfter=t.time+5;const v=t.blocks.map((_,y)=>({b:_,index:y})).filter(({b:_})=>_.kind==="house"&&_.hp>0&&T(a,_)<24).sort((_,y)=>T(a,_.b)-T(a,y.b)).slice(0,6),x=[];for(const{b:_,index:y}of v){const M=[];for(const w of[Xe(o.kind)+1.5,Xe(o.kind)+4])for(const C of[-1,0,1])for(const S of[-1,0,1])(C||S)&&M.push(k(_.x+C*(_.w/2+w),_.z+S*(_.d/2+w)));const b=T(_,p.men[0]);if(b>.1)for(const w of[1.5,4,7]){const C=Math.hypot(_.w,_.d)*.5+Xe(o.kind)+w;M.push(k(_.x+(_.x-p.men[0].x)*C/b,_.z+(_.z-p.men[0].z)*C/b))}for(const w of M){const C=k(Math.round(w.x),Math.round(w.z)),S=T(a,C);S<2||S>22||T(C,p.men[0])<8||c(C)||!s(C)||n.some(E=>!E.vehicle&&N(E).some(L=>T(C,L)<Ki+1.5))||x.push({point:C,block:y,cost:S+T(C,e.goal)*.15})}}x.sort((_,y)=>_.cost-y.cost);let g=0,u=!1;const m=x.slice(0,3).find(_=>{const y=Di(a,_.point,t.blocks,o.kind,Xe(o.kind),24);if(!y.length||T(y.at(-1),_.point)>.1)return!1;let M=0,b=0,w=0,C=a.angle,S=a;const E=Math.cos(Math.atan2(y[0].x-a.x,y[0].z-a.z)-a.angle)<-.5;for(const L of y){const I=Math.atan2(L.x-S.x,L.z-S.z)+(E?Math.PI:0),U=Math.abs(pn(I-C));if(C=I,w+=U/f.turn,U>.1&&b++,M+=T(S,L),S=L,T(L,p.men[0])<Math.min(T(a,p.men[0]),8)-.25||t.shells.some(B=>B.kind==="barrage"&&B.age>0&&T(L,B.from)<En+1))return!1}return g=Math.max(8,4+M/(f.speed*(E?.53:1))+w+b*.6),u=E,M<=24&&g<=22});return m?(ct(e,m.point,t.blocks),o.reverse=u,o.coverMove={point:{...e.goal},block:m.block,until:t.time+g},o.coverAfter=t.time+g+10,!0):!1}function Qa(t,e,n){const i=e.vehicle,r=N(e)[0];if(!t.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=st(_e(e),i.kind),a=Xe(i.kind),l=Er(t.blocks,i.kind),c=t.shells.filter(m=>m.kind==="barrage"&&m.age>0).map(m=>m.from),h=m=>gt(m,l,a)&&!c.some(_=>T(m,_)<En+1)&&!t.squads.some(_=>_!==e&&(_.vehicle?T(m,_.men[0])<a+Xe(_.vehicle.kind)+.3:N(_).some(y=>T(m,y)<a+.5))),f=m=>{if(!h(m))return!1;const _=Math.ceil(T(r,m)*2);for(let y=1;y<=_;y++){const M=k(r.x+(m.x-r.x)*y/_,r.z+(m.z-r.z)*y/_);if(!gt(M,l,a)||c.some(b=>T(M,b)<En+1))return!1}return!0};if(ag(t,e,n,f,!s,h))return!0;if(s)return!1;const d=n.filter(m=>{const _=N(m)[0];if(!m.vehicle||!_||!ot(r,_,t.blocks)||T(r,_)>o.range+3)return!1;const y=st(_e(m),m.vehicle.kind);return y.penetration>0&&y.armor[Zs(_,r)]<=o.penetration*(ti.min+ti.width)}).sort((m,_)=>T(r,m.men[0])-T(r,_.men[0]))[0];if(!d)return!1;const p=d.men[0],v=T(r,p),x=o.range-1;if(v<.1)return!1;let g,u=!1;if(v<x-2){const m=Math.min(6,x-v);g=k(r.x+(r.x-p.x)*m/v,r.z+(r.z-p.z)*m/v),u=!0}else v>o.range-.8&&(g=k(p.x+(r.x-p.x)*x/v,p.z+(r.z-p.z)*x/v));if(g&&f(g))(T(e.goal,g)>1.3||!r.route.length)&&ct(e,g,t.blocks),i.reverse=u;else{if(v>o.range)return!1;r.route=[],e.goal=k(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(p.x-r.x,p.z-r.z),e.target=d.id,!0}function lg(t,e,n,i){const r=t.route.length>0&&!t.covering;t.fatigue=Math.min(1,Math.max(0,t.fatigue+i*(t.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===t&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(e.engineer?.job&&!r)o=1;else if((e.mortar&&e.mortar.setup>0||e.atGun&&e.atGun.setup>0)&&!r)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||t.alert>0)&&(o=wl(t,n,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&mi(t,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(t.angle),h=Math.cos(t.angle);e.men.some(f=>f!==t&&f.hp>0&&Math.abs((f.x-t.x)*h-(f.z-t.z)*c)<.48&&Math.abs((f.x-t.x)*c+(f.z-t.z)*h)<1.85)&&(o=1);for(const f of[-1,-.5,.5])if(!gt(k(t.x+f*c,t.z+f*h),n,.22)){o=1;break}}t.alert=Math.max(0,t.alert-i);const a=i*(r?4:2.55+.28*Math.sin(t.phase));t.pose+=Math.max(-a,Math.min(a,o-t.pose))}function Mp(t){return(t.walk?.8:1)*(1-.085*Math.min(t.pose,1)-.165*Math.max(0,t.pose-1))}function cg(t){return 1.43-.37*Math.min(1,t)-.64*Math.max(0,t-1)}function bo(t){return cg(t.pose)+(t.port?t.port.floor-Ie(t.x,t.z):0)}function Vc(t){return t.port?{...k(t.x,t.z),port:t.port}:k(t.x,t.z)}function el(t,e,n){return n.find(i=>i.vehicle&&T(Y(i),e)<st(_e(i),i.vehicle.kind).range&&ot(Y(i),e,t.blocks))}function lf(t,e,n,i=[]){const r=[...i];for(const s of[-3,0,3])for(const o of[-3,0,3])r.push(k(e.x+s,e.z+o));return n.filter(s=>s.vehicle&&r.some(o=>T(Y(s),o)<st(_e(s),s.vehicle.kind).range&&ot(Y(s),o,t.blocks)))}function cf(t,e,n){const i=e.fordTask;if(!i||!t.supply)return;const r=i.index>=5?lf(t,t.supply.nodes[i.index],n,N(e))[0]:el(t,t.supply.nodes[i.index],n);if(r){const o=Y(r);i.last={...k(o.x,o.z),id:r.id,until:t.time+9};return}const s=i.last;s&&(s.until<=t.time||n.some(o=>o.id===s.id)||on(s,t.side(e.team),t.blocks))&&(i.last=void 0)}function Co(t){return t.xp>=12?2:t.xp>=5?1:0}function ug(t,e,n=!1){const i=t.men.filter(l=>l.hp>0).length,r=Math.max(0,t.strength-i);t.strength=i;const s=Co(t),o=t.stress<.18&&!t.men.some(l=>l.hp>0&&l.alert>0),a=n?.085:o?t.inside?.05:.03:t.stress>.62?-.062:0;t.morale=Math.min(1,Math.max(0,t.morale-r*(.175-.025*s)+e*a)),t.stress=Math.max(0,t.stress-e*(n?.42:.095)*(1+.12*s)*(.72+.28*t.morale))}function fg(t){return(1+.045*Co(t))*(.7+.3*t.morale)}function xn(t){t.byRush=!1,t.bounding=!1,t.leg=0;for(const e of t.men)e.covering=!1}function hg(t,e){const n=t.men.filter(r=>r.hp>0),i=n.filter(r=>r.route.length);if(!t.bounding||t.house!=null||t.boarding!=null||n.length<2||!i.length){xn(t);return}t.leg||(t.wave=0,n.forEach((r,s)=>r.fireteam=s%2)),(t.leg>=1.65||!i.some(r=>r.fireteam===t.wave))&&(t.wave=1-t.wave,t.leg=0),t.leg+=e;for(const r of n)r.covering=r.fireteam!==t.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&T(r,t.goal)>.1&&(r.angle=Math.atan2(t.goal.x-r.x,t.goal.z-r.z)))}function Po(t){return t.hp<=0?0:t.kind==="factory"?t.unfinished?1:2:t.kind==="house"&&t.hp<=130||t.kind==="wall"&&t.hp<=60?1:2}function yp(t,e,n=108){for(const i of t.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=Po(i);i.hp=Math.max(0,i.hp-n*(1-r/3.4)),s!==Po(i)&&t.revision++}!Xo(e.x,e.z,0,Oe(t.blocks))&&(!Oe(t.blocks).river||Math.abs(e.z)>3.6)&&!t.craters.some(i=>T(e,i)<1.45)&&(t.craters.push(k(e.x,e.z)),t.craters.length>96&&t.craters.shift())}function Cl(t,e,n){const i=Math.ceil(T(t,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=k(t.x+s*(e.x-t.x),t.z+s*(e.z-t.z));if(n.some(a=>a.hp>0&&a.kind!=="fence"&&mi(o,a,.06))||Ie(o.x,o.z)>Ie(t.x,t.z)*(1-s)+Ie(e.x,e.z)*s+1.4)return o}return k(e.x,e.z)}function bp(t,e,n){const i=t.vehicle,r=t.men[0];if(!i||Bs(_e(t),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>Oe(n).bound)return;const s=Cl(r,e,n),o=T(r,s);return{hit:s,distance:o,blocked:T(s,e)>.01,valid:o>=3&&o<=st(_e(t),i.kind).range}}function dg(t,e,n){const i=t.vehicle,r=t.men[0],s=bp(t,e,n);if(!i||!s?.valid)return!1;const{hit:o}=s;return t.marchContact=void 0,wr(t),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,t.target=-1,r.route=[],!0}function pg(t,e,n,i){const r=Y(e);let s,o=1/0;for(const a of t.blocks){if(a.kind!=="wall"||a.hp<=0||T(r,a)>8||T(a,i)>12)continue;const l=a.w>a.d?k(a.x,a.z+Math.sign(r.z-a.z)):k(a.x+Math.sign(r.x-a.x),a.z);if(!gt(l,t.blocks)||!ot(l,n,t.blocks)||T(l,n)>Os[_e(e)].range-1||Lo(l,n,t.blocks)<.35)continue;const c=T(r,l)+T(l,i)*.4;c<o&&(s=a,o=c)}return s}function Kl(t,e,n,i,r=!1){if(!t.level||!n.length||e.vehicle)return!1;const s=Y(e);let o,a=1/0;for(const h of n){const f=Y(h),d=T(s,f);if(d>(h.vehicle?8:15)||!N(e).some(v=>ot(v,f,t.blocks)))continue;const p=d+(h.vehicle?-5:N(h).length);p<a&&(a=p,o=h)}if(!o)return!1;const l=Y(o);if(!r&&t.time<e.holdUntil)return e.target=o.id,!0;if(!r&&(t.time<e.nextHold||T(s,i)<3.4))return!1;const c=o.vehicle?void 0:pg(t,e,l,i);if(c)ct(e,c,t.blocks);else{if(o.vehicle&&T(l,s)>7)return!1;for(const h of N(e))h.route=[];e.goal=s}return e.target=o.id,e.holdUntil=t.time+(c?6:3),e.nextHold=e.holdUntil+4,!0}function Sp(t,e,n){const i=Cl(e.men[0],n,t.blocks);return t.side(e.team).some(r=>r!==e&&!r.vehicle&&N(r).some(s=>T(s,i)<3.4))}function Wc(t,e,n,i){if(!t.level||e.vehicle||e.mg||e.house!=null)return!1;const r=Y(e),s=e.team?-1:1;if(T(r,i)>13||r.z*s<-2)return!1;const o=N(e),a=o[0],l=n.filter(x=>{if(!x.vehicle)return!1;const g=x.men[0],u=st(_e(x),x.vehicle.kind).range;return T(g,i)<u&&ot(g,i,t.blocks)||o.some(m=>T(m,g)<u&&ot(m,g,t.blocks))});if(!l.length)return!1;const c=l.filter(x=>st(_e(x),x.vehicle.kind).armor[Zs(x.men[0],a)]<Al*(ti.min+ti.width)),h=c.find(x=>T(a,x.men[0])<=Ki&&ot(a,x.men[0],t.blocks));if(h&&a.cool<=.5){xn(e);for(const x of o)x.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&T(a,c[0].men[0])<Ki+4&&T(i,c[0].men[0])<Ki-1)return!1;let f,d=-1/0;for(const x of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const g of[14,18,22]){const u=k(Math.sign(i.x)*x,s*g);if(!gt(u,t.blocks,1.5))continue;const _=Math.min(...l.map(y=>{const M=y.men[0],b=T(M,u);return b+(ot(M,u,t.blocks)?b>st(_e(y),y.vehicle.kind).range?12:0:30)}))-T(u,r)*1.1;_>d&&(f=u,d=_)}if(!f)return!1;ct(e,f,t.blocks),e.regroupUntil=t.time+5;const p=i.x<0?2:4,v=t.supply?.nodes[e.team];return v?.owner===e.team&&!v.contested&&t.supply?.nodes[p].owner!==e.team&&o.length>=3&&e.fordTask?.index!==p&&(e.fordTask={index:p,until:t.time+22}),cf(t,e,n),!0}function tl(t,e,n,i,r="armor",s=t){const o=Ri(t,n,i,e,!1,s);return o.men=[{...o.men[0],x:n,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function pn(t){return Math.atan2(Math.sin(t),Math.cos(t))}function za(t,e,n){return t+Math.max(-n,Math.min(n,e-t))}function mg(t,e){const n=t.vehicle,i=t.men[0];return!n||i.hp<=0||T(i,e)<.75?!1:(t.marchContact=void 0,wr(t),n.coverMove=void 0,i.route=[],t.goal=k(i.x,i.z),t.target=-1,n.aim=void 0,n.reverse=n.repair=!1,n.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function gg(t,e,n,i){const r=t.vehicle,s=t.men[0],o=st(_e(t),r.kind),a=s.angle,l=r.kind==="scout"&&_e(t)===2;r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i;const c=ng(t,n,e,i),h=Er(e,r.kind),f=Xe(r.kind);let d=Zm(s,s.route,r.speed,h,f-.12,(m,_)=>n.some(y=>y!==t&&y.vehicle&&Qm(y.men[0],m,_)<f+Xe(y.vehicle.kind)+.16)),p=0;if(!d&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=za(s.angle,s.angle+pn(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(pn(r.facing-s.angle))<1e-6&&(r.facing=void 0),d&&!c){const m=Math.atan2(d.x-s.x,d.z-s.z)+(r.reverse?Math.PI:0),_=pn(m-s.angle);s.angle=za(s.angle,s.angle+_,o.turn*i*(r.tracks?.42:1));const y=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);p=Km(y,o.turn*(r.tracks?.42:1),_,T(s,d),Jm(s,s.route))*(r.reverse?-1:1)}_e(t)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,pn(r.turret-s.angle)))),r.speed=za(r.speed,p,i*(Math.abs(p)>Math.abs(r.speed)?2.2:6));const v=Math.sign(r.speed)*Math.min(Math.abs(r.speed*i),d?T(s,d):1/0),x=k(s.x+Math.sin(s.angle)*v,s.z+Math.cos(s.angle)*v),g=n.find(m=>m!==t&&m.vehicle&&T(m.men[0],x)<f+Xe(m.vehicle.kind)+.12&&T(m.men[0],x)<T(m.men[0],s));if(s.walk=0,!vr(s,x,h,f-.12)||g){if(r.speed=0,l&&Th(r,0,0),++r.blocked>=6&&!t.marchContact){const m=g?as(e,[...e,{...k(g.men[0].x,g.men[0].z),w:2*(Xe(g.vehicle.kind)+.24),d:2*(Xe(g.vehicle.kind)+.24),kind:"hull",hp:1}]):e;g&&(r.recovery={...t.goal}),s.route=Di(s,r.traffic?.phase==="back"?r.traffic.bay:t.goal,m,r.kind,f),r.blocked=0}return[]}r.blocked=0;const u=[];if(Math.abs(v)>1e-4)for(const m of e)m.hp>0&&vp(r.kind,m)&&mi(x,m,f-.12)&&(m.hp=0,u.push(m));return Object.assign(s,x),s.walk=Math.abs(r.speed),s.phase+=v,l&&Th(r,s.angle-a,v),u}function Zs(t,e){const n=Math.cos(Math.atan2(e.x-t.x,e.z-t.z)-t.angle);return n>.64?0:n<-.64?2:1}function Ep(t,e,n,i,r){const s=t.men[0],o=t.vehicle,a=st(_e(t),o.kind).armor[Zs(s,e)];if(n*(ti.min+r()*ti.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const wp=t=>Math.max(.1,t/55);function Tp(t,e,n=!1){const i=e.walk*(n?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=wp(T(t,o));o=k(e.x+r*l,e.z+s*l)}return o}function vg(t,e,n){const i=e.vehicle,r=e.men[0],s=st(_e(e),i.kind);if(i.repair)return;const o=Bs(_e(e),i.kind),a=_e(e)===2&&i.kind==="destroyer";let l,c,h=1/0,f;for(const g of t.side(1-e.team))for(const u of N(g)){if(o&&g.vehicle)continue;const m=T(r,u),_=m-(g.vehicle?18:0)-(g.id===e.target?40:0);m<s.range&&_<h&&ot(r,u,t.blocks)&&(h=_,f=u,l=u,c=g)}if(i.aim?f=i.aim:l&&!o&&l.walk>.1&&(f=Tp(r,l,(c?.vehicle?.speed??0)<0)),!f)return;const d=Math.atan2(f.x-r.x,f.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=d),i.turret=r.angle+Math.max(-.14,Math.min(.14,pn(i.turret-r.angle))));const p=pn(d-i.turret);if(i.turret=za(i.turret,i.turret+p,s.slew*n*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,pn(i.turret-r.angle)))),Math.abs(a?pn(d-i.turret):p)>.07||r.cool>0)return;if(o&&c&&l){const g=Lo(l,r,t.blocks),u=t.random()<(r.walk>.2?.24:.51)*(1-g)*Mp(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-g)),u&&(l.hp-=s.damage,l.hit=.16),t.shots.push({from:k(r.x,r.z),to:k(l.x,l.z),muzzle:1.98,chest:bo(l)-.1,age:0,hit:u}),r.cool=s.delay*(i.gun?1.7:1);return}const v=(.012+r.walk*.012)*T(r,f);let x=k(f.x+v*(t.random()*2-1),f.z+v*(t.random()*2-1));if(!(!i.aim&&Sp(t,e,x))){if(i.aim){if(r.walk>.1)return;x=i.aim,i.aim=void 0}x=Cl(r,x,t.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),t.shells.push({from:k(r.x,r.z),to:x,age:0,kind:i.kind,duration:wp(T(r,x)),team:e.team,army:_e(e)}),t.shots.push({from:k(r.x,r.z),to:x,hit:!1,age:0,kind:"cannon"})}}function xg(t,e){const{from:n,to:i,team:r}=e,s=e.kind==="barrage"||e.kind==="mortar",o=of[e.kind??"armor"],a=e.kind==="atGun"?Ar[e.army??t.armies[r]]:st(e.army??t.armies[r],s?void 0:e.kind);let l=!1;for(let h of t.squads)for(let f of N(h)){const d=T(f,i);h.vehicle?s&&d<(e.kind==="mortar"?2:wi.armorRadius)?(f.hp=Math.max(0,f.hp-Math.round(e.kind==="mortar"?6*(1-d/2):wi.armorDamage*(1-d/wi.armorRadius))),f.hit=.45,h.vehicle.repair=!1,e.kind!=="mortar"&&d<wi.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!s&&d<Xe(h.vehicle.kind)+.04&&(l=!Ep(h,n,a.penetration,a.damage,t.random)):d<o.splash&&ot(i,f,t.blocks)&&(f.hp-=(1-d/o.splash)*o.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=t.revision;yp(t,i,o.blast),t.shots.push({breakage:t.revision!==c,from:i,to:n,kind:l?"bounce":"impact",age:0,hit:!l})}function _g(t,e){const n=e.vehicle,i=e.men[0],r=e.team?-1:1,s=t.side(1-e.team).filter(l=>t.seen(l,e.team)),o=t.level>0&&i.hp<35&&t.side(e.team).length>1;if(Qa(t,e,s))return;const a=o?k(0,r*(Oe(t.blocks).hub+3)):k(0,r*(t.side(e.team).length===1||t.time>42?1:7));if(o&&T(i,a)<3){i.route=[];return}T(e.goal,a)>1.2&&(ct(e,a,t.blocks),n.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}const Ar=[{name:"57-мм M1",range:31,penetration:106,damage:44,reload:4.6},{name:"PaK 40",range:32,penetration:124,damage:52,reload:5.2},{name:"ЗиС-3",range:31,penetration:112,damage:49,reload:5}],wt={setup:2.8,minimum:3,ammo:2,radius:1.05,speed:.52,turn:1.05};function Mg(t,e,n,i,r){const s=Ri(t,e,n,i,!1,r);return s.men=s.men.slice(0,3),s.men.forEach((o,a)=>Object.assign(o,k(e+(a?a===1?-.8:.8:0),n+(a?(t?-1:1)*1.2:0)))),s.strength=3,s.atGun={setup:0,cooldown:0},s}function yg(t,e,n){const i=ei(t,e,n,wt.radius,T(t,e)+80);if(!i.length||T(i.at(-1),e)>1)return[];const r=er(t,n,[],wt.radius);return i.length&&T(t,r)>.05&&T(i[0],r)>.01&&i.unshift(r),i}function uf(t,e){const n=N(t)[0];if(!t.atGun||!n||!Number.isFinite(e.x+e.z)||t.carrier!=null||t.boarding!=null||T(n,e)<.25)return!1;const i=Math.atan2(e.x-n.x,e.z-n.z);return(Math.abs(pn(i-t.axis))>.01||N(t).some(r=>r.route.length))&&(t.atGun.setup=0),t.axis=i,t.target=-1,t.marchContact=void 0,xn(t),N(t).forEach(r=>r.route=[]),t.goal=Y(t),!0}function bg(t,e,n){return t.winner>=0||!e.atGun||N(e).length<2?"Нужны два бойца":!n.vehicle||n.team===e.team||!t.seen(n,e.team)?"Нужна видимая вражеская машина":uf(e,n.men[0])?(e.target=n.id,""):"Приказ недоступен"}function Sg(t,e){const n=e.atGun;return N(e).some(i=>i.route.length||i.walk>.2)?"Перекатка":N(e).length<2?"Нужны два бойца":N(e).filter(i=>T(i,N(e)[0])<3.5).length<2?"Ожидание расчёта":e.stress>=.75?"Подавлен":T(N(e)[0],e.goal)>2?"Нет пути":n.setup<wt.setup?"Установка "+Math.ceil(wt.setup-n.setup)+" с":(t.supply?.teams[e.team].ammo??0)<wt.ammo?"Нет боеприпасов":n.cooldown>0?"Заряжание "+Math.ceil(n.cooldown)+" с":"Сектор готов"}function Eg(t,e,n){const i=e.atGun,r=N(e),s=r[0];i.cooldown=Math.max(0,i.cooldown-n);for(const v of r)v.hit=Math.max(0,v.hit-n),v.kick=Math.max(0,v.kick-n*5),v.reload=v===r[1]&&i.setup>=wt.setup?Math.min(2.6,i.cooldown):0;if(!s||r.length<2||r.filter(v=>T(v,s)<3.5).length<2||e.carrier!=null||e.boarding!=null||e.house!=null||e.stress>=.75||r.some(v=>v.route.length||v.walk>.2)){i.setup=0;return}const o=e.men.indexOf(s);if(e.gunner!==o&&(e.gunner=o,i.setup=0),i.setup<wt.setup){const v=pn(e.axis-s.angle);if(s.angle+=Math.max(-1.05*n,Math.min(wt.turn*n,v)),Math.abs(pn(e.axis-s.angle))>.08||(i.setup=Math.min(wt.setup,i.setup+n),i.setup<wt.setup))return}if(!t.supply||i.cooldown>0||t.supply.teams[e.team].ammo<wt.ammo)return;const a=Ar[_e(e)],c=t.side(1-e.team).filter(v=>v.vehicle&&T(s,v.men[0])>=wt.minimum&&T(s,v.men[0])<=a.range&&Gs(e.axis,s,v.men[0])&&ot(s,v.men[0],t.blocks)&&on(v.men[0],t.side(e.team),t.blocks)).sort((v,x)=>T(s,v.men[0])-(v.id===e.target?100:0)-(T(s,x.men[0])-(x.id===e.target?100:0)))[0];if(!c)return;const h=Tp(s,c.men[0],(c.vehicle.speed??0)<0);if(!Gs(e.axis,s,h)||T(s,h)>a.range||T(s,h)<wt.minimum)return;const f=pn(Math.atan2(h.x-s.x,h.z-s.z)-s.angle);if(s.angle+=Math.max(-1.05*n,Math.min(wt.turn*n,f)),Math.abs(f)>.08)return;const d=T(s,h)*.006,p=Cl(s,k(h.x+d*(t.random()*2-1),h.z+d*(t.random()*2-1)),t.blocks);t.side(e.team).some(v=>v!==e&&N(v).some(x=>{const g=p.x-s.x,u=p.z-s.z,m=g*g+u*u,_=Math.max(0,Math.min(1,((x.x-s.x)*g+(x.z-s.z)*u)/m));return T(x,k(s.x+g*_,s.z+u*_))<(v.vehicle?2:1.2)}))||(t.supply.teams[e.team].ammo-=wt.ammo,i.cooldown=a.reload*(1+e.stress),s.kick=1,t.shells.push({kind:"atGun",army:_e(e),team:e.team,from:k(s.x,s.z),to:p,age:0,duration:Math.max(.1,T(s,p)/55)}),t.shots.push({kind:"cannon",from:k(s.x,s.z),to:p,age:0,hit:!1}))}function ff(t,e,n=t.contacts(e.team)){const i=N(e)[0];if(!i)return;const r=e.team?-1:1;if(N(e).length<2||n.some(h=>!h.vehicle&&T(i,Y(h))<12)){const h=k(i.x,Math.max(-Oe(t.blocks).bound+2,Math.min(Oe(t.blocks).bound-2,i.z+r*12)));!i.route.length&&gt(h,t.blocks,wt.radius)&&ct(e,h,t.blocks);return}const s=Ar[_e(e)],o=n.filter(h=>h.vehicle&&T(i,h.men[0])<=s.range&&ot(i,h.men[0],t.blocks)).sort((h,f)=>T(i,h.men[0])-T(i,f.men[0]))[0];if(o){(i.route.length||!Gs(e.axis,i,o.men[0]))&&uf(e,o.men[0]),e.target=o.id;return}if(i.route.length)return;const a=t.side(e.team).filter(h=>h!==e&&!h.atGun&&!h.mortar&&h.carrier==null).sort((h,f)=>T(i,Y(h))-T(i,Y(f)))[0];if(!a)return;const l=Y(a),c=k(l.x,l.z+r*10);T(i,c)>7&&gt(c,t.blocks,wt.radius)&&!n.some(h=>T(c,Y(h))<14)&&ct(e,c,t.blocks)}function Ap(t,e){const n=Y(e);return t.blocks.filter(i=>i.kind==="house"&&i.hp>0&&T(n,i)<17).sort((i,r)=>T(n,i)-T(n,r))[0]}function Kr(t,e){return k(t.x+e*(t.w/2+1),t.z)}function hf(t,e,n){const i=t.blocks.indexOf(n);if(i<0||n.kind!=="house"||n.hp<=0||e.vehicle||e.mortar||e.atGun||e.carrier!=null||e.house!=null||!N(e).length)return"Вход недоступен";if(t.squads.some(l=>l.house===i&&N(l).length&&l.team===e.team))return"Дом занят";const r=Y(e),s=[1,-1].filter(l=>gt(Kr(n,l),t.blocks)).sort((l,c)=>T(r,Kr(n,l))-T(r,Kr(n,c)))[0];if(!s)return"Вход закрыт";const o=Kr(n,s),a=N(e).map(l=>ei(l,o,t.blocks));return a.some((l,c)=>T(l.at(-1)??N(e)[c],o)>1.3)?"Нет пути":(xn(e),e.engineer?.job&&(e.engineer.job.cancelled=!0),e.engineer?.work&&(e.engineer.work.cancelled=!0),e.engineer?.building!=null&&(e.engineer.building=void 0),e.mg&&gi(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=t.time+30,N(e).forEach((l,c)=>l.route=a[c]),"")}function Hs(t,e,n){if(t.house==null)return;t.mg&&gi(t);const i=e[t.house],r=t.inside;t.house=void 0,t.inside=!1;const s=[];if(i&&n&&r){const o=n.x>i.x?1:-1;gt(Kr(i,o),e)&&(t.entry=o)}for(const o of N(t))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,t.stress=1,o.cool=Math.max(2,o.cool);else{const a=er(Kr(i,t.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}t.goal=Y(t)}function Ah(t){for(const e of t.squads){if(e.house==null)continue;const n=t.blocks[e.house],i=N(e);if(!n||n.hp<=0||!i.length){Hs(e,t.blocks);continue}if(e.inside)continue;const r=i.every(s=>T(s,e.goal)<1.9);if(t.time>=e.deadline||r&&t.squads.some(s=>s.inside&&s.house===e.house&&N(s).length)){Hs(e,t.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Gc(n)},s.x=n.x+[0,-1,1,-1,1][o]*.32*n.w,s.z=n.z+a*(n.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=Y(e))}}function wg(t,e,n,i){if(t.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return t.blocks[e.house].hp>130&&t.time<e.holdUntil&&(!e.inside||n.some(o=>N(e).some(a=>N(o).some(l=>T(a,l)<17&&ot(a,l,t.blocks)))))?!0:(Hs(e,t.blocks),e.nextHold=t.time+5,!1);if(!n.length||t.time<e.nextHold||e.stress>.6||N(e).length<3)return!1;const r=Y(e);if(T(i,r)<4.4)return!1;for(const[s,o]of t.blocks.entries()){if(o.kind!=="house"||o.hp<=130||T(o,i)>13||T(r,o)>8||![1,-1].some(c=>T(r,Kr(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(n.some(c=>!c.vehicle&&N(c).some(h=>T(l,h)<15&&ot(l,h,t.blocks)))&&!hf(t,e,o))return e.holdUntil=t.time+9,e.nextHold=t.time+16,!0}return!1}function Ri(t,e,n,i,r=!1,s=t){return{salvaged:void 0,team:t,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,mortar:void 0,atGun:void 0,engineer:void 0,id:i,goal:k(e,n),target:-1,marchContact:void 0,nextMarchFire:0,nextAntiTank:void 0,forceMarch:!1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:t?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(t?-1:1)*(a%3-1)*1.35,z:n+(t?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:t?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:Os[s].mag,hit:0,reload:0,kick:0}))}}const N=t=>t.carrier!=null?[]:t.men.filter(e=>e.hp>0);function Y(t){let e=N(t);return e.length?e.reduce((n,i)=>k(n.x+i.x/e.length,n.z+i.z/e.length),k(0,0)):t.goal}function ct(t,e,n,i=!1,r=[]){if(t.carrier==null){if(t.engineer&&(t.engineer.building!=null&&(t.engineer.building=void 0),t.engineer.job&&(t.engineer.job.cancelled=!0),t.engineer.work&&(t.engineer.work.cancelled=!0),t.engineer.approach=void 0),t.mortar&&(t.mortar.aim=void 0,t.mortar.setup=0,i=!1),t.atGun){t.atGun.setup=0,i=!1;const s=N(t)[0];s&&T(s,e)>.25&&(t.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(t.marchContact=void 0,t.nextMarchFire=0,t.forceMarch=!1,e=k(e.x,e.z),t.mg){gi(t);const s=Y(t);T(s,e)>.25&&(t.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(Hs(t,n,e),xn(t),t.bounding=i&&!t.vehicle&&N(t).length>1,t.boarding=void 0,t.goal=e,t.target=-1,t.vehicle){wr(t),t.vehicle.coverMove=void 0,t.vehicle.aim=void 0,t.vehicle.facing=void 0,t.vehicle.reverse=t.vehicle.repair=!1,t.men[0].route=Di(t.men[0],e,n,t.vehicle.kind,Xe(t.vehicle.kind));return}if(t.atGun){const s=N(t),o=s[0];if(!o)return;o.route=yg(o,e,n);for(const[a,l]of s.entries()){if(!a)continue;const c=k(e.x+(a===1?-.8:.8),e.z+(t.team?-1:1)*1.2);l.route=o.route.length?ei(l,c,n):[]}return}for(const{m:s,dest:o}of df(t,e,n,r))s.route=ei(s,o,n)}}function df(t,e,n,i=[]){const r=n.find(o=>o.hp>0&&o.kind=="wall"&&T(e,o)<3.8),s=Y(t);return N(t).map((o,a)=>{let l=k(e.x+(t.team?-1:1)*(a%3-1)*1.3,e.z+(t.team?-1:1)*Math.floor(a/3)*(t.stance===2?2.45:1.45));if(r){const c=a-(t.mg?1:2),h=r.w>r.d,f=(h?s.z-r.z:s.x-r.x)>0?1:-1;l=h?k(r.x+c,r.z+f):k(r.x+f,r.z+c);for(let d=0;d<6&&Tl(l,i);d++)l=h?k(l.x,l.z+f):k(l.x+f,l.z)}return l=er(l,n,i),i.push(l),{m:o,dest:l}})}function Tg(t,e,n){const i=[];for(const o of t)o.vehicle&&N(o).length&&i.push(...gg(o,e,t,n));for(const o of t)o.bounding&&hg(o,n);const r=t.filter(o=>o.vehicle).map(o=>o.men[0]);let s=t.filter(o=>!o.vehicle).flatMap(N);for(let o of t)for(let a of N(o)){if(o.vehicle)continue;const l=!!o.atGun&&a===N(o)[0],c=l?wt.radius:.24;if(lg(a,o,e,n),o.inside||a.covering)continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const m of r)if(T(a,m)<1.72){let y=Math.atan2(a.x-m.x,a.z-m.z),M=k(a.x+Math.sin(y)*.24,a.z+Math.cos(y)*.24);gt(M,e,l?c:.22)&&(!l||vr(a,M,e,c))&&Object.assign(a,M)}for(;a.route.length&&T(a,a.route[0])<(l?.05:a.route.length>1?.34:.13);)a.route.shift();const h=a.route[0];if(h&&a.detour!==h&&r.some(m=>m.walk<.1&&T(m,h)<1.76+(l?wt.radius:0))){const m=r.filter(M=>M.walk<.1).map(M=>({x:M.x,z:M.z,kind:"hull",hp:1,w:2.96,d:2.96})),_=a.route.at(-1),y=ei(a,_,as(e,[...e,...m]),l?wt.radius:.32);y.length&&T(y.at(-1),_)<.01&&(a.route=y),a.detour=a.route[0]}const f=a.route[0];if(a.walk=0,!f)continue;const d=T(a,f);let p=(f.x-a.x)/d,v=(f.z-a.z)/d;for(let m of s)if(m!==a){let _=T(a,m);_<.82&&_>.001&&(p+=(a.x-m.x)*(.82-_)*1.7/_,v+=(a.z-m.z)*(.82-_)*1.7/_)}const x=(p*(f.x-a.x)+v*(f.z-a.z))/d;x<.48&&(p+=(.48-x)*(f.x-a.x)/d+(f.z-a.z)*.35/d,v+=(.48-x)*(f.z-a.z)/d-(f.x-a.x)*.35/d);let g=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.atGun?wt.speed*(N(o).length<2?.5:1):1)*(o.bounding?1.19:o.stance?.78:1),u=k(a.x+p*g*n,a.z+v*g*n);if((!gt(u,e,c)||T(u,f)>=d)&&(u=k(a.x+(f.x-a.x)/d*Math.min(g*n,d),a.z+(f.z-a.z)/d*Math.min(g*n,d))),l&&(!vr(a,u,e,c)||r.some(m=>T(u,m)<1.72+c))){a.walk=0;continue}if(!gt(u,e,l?c:.21)){a.route=ei(a,a.route.at(-1)??o.goal,e,l?c:.32);continue}a.walk=T(a,u)/n,a.phase+=a.walk*n*4.1,a.angle=Math.atan2(p,v),Object.assign(a,u)}return i}function nl(t,e){const n=t.player?-1:1;return e==="infantry"?k(-n,15*n):k(4*n,14*n)}function Ag(t){const e=t.squads[t.player*2],n=t.squads[4+t.player],i=t.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=Y(e),n.men[0].hp=60,n.vehicle.engine=!0,t.squads.push(vf(t.player,8*i,14*i,t.squads.length,t.armies[t.player])),t.recoveryCourse={step:0,infantry:e.id,armor:n.id,replacements:t.supply.teams[t.player].replaced,repairStarted:!1},t.tutorial=0,t.level=0}function sa(t,e,n){return Ut(t.supply,t.player,t.player)&&e.carrier==null&&e.house==null&&!N(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&T(Y(e),nl(t,n))<(n==="infantry"?1.8:.8)}function Rg(t){const e=t.recoveryCourse;if(!e||!t.supply||e.step===9)return;const n=t.squads[e.infantry],i=t.squads[e.armor],r=i.vehicle;if(!(!n.men.some(s=>s.hp>0)||!N(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&T(n.goal,nl(t,"infantry"))<1&&(e.step=2),e.step===2&&(sa(t,n,"infantry")?e.step=3:N(n).some(s=>s.route.length)||(e.step=1)),e.step===3&&(sa(t,n,"infantry")?N(n).length===n.men.length&&t.supply.teams[t.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&T(i.goal,nl(t,"armor"))<1&&(e.step=6),e.step===6&&(sa(t,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!sa(t,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,t.tutorial=2;return}e.step=r.repair?8:7}}const Rp=["81-мм M1","81-мм GrW 34","82-мм миномёт"],kt={minimum:10,range:44,setup:2.5,reload:5.5,ammo:3,spread:2.2,splash:of.mortar.splash};function Cg(t,e,n,i,r){const s=Ri(t,e,n,i,!1,r);return s.men=s.men.slice(0,3),s.strength=3,s.mortar={setup:0,cooldown:0},s}function Cp(t){t.mortar&&(t.mortar.setup=0,t.mortar.aim=void 0)}function Yo(t,e,n){if(!e.mortar||t.winner>=0||!t.supply)return"Миномёт недоступен";if(!Number.isFinite(n.x+n.z)||Math.max(Math.abs(n.x),Math.abs(n.z))>Oe(t.blocks).bound)return"За границей карты";if(e.carrier!=null||e.boarding!=null||e.house!=null)return"Сначала высадите расчёт";if(N(e).length<2)return"Нужны два бойца";const i=T(N(e)[0],n);return i<kt.minimum?"Слишком близко":i>kt.range?"Вне дальности":on(n,t.side(e.team),t.blocks)?e.stress>=.75?"Расчёт подавлен":t.supply.teams[e.team].ammo<kt.ammo?"Не хватает боеприпасов":"":"Нужна видимая область"}function qc(t,e,n){const i=Yo(t,e,n);if(i)return i;e.marchContact=void 0,xn(e),e.target=-1,e.goal=Y(e);for(const r of N(e))r.route=[];return e.mortar.aim=k(n.x,n.z),""}function Pg(t,e){const n=e.mortar;return N(e).length<2?"Нужны два бойца":e.boarding!=null?"Посадка":N(e).some(i=>i.route.length||i.walk>.2)?"Перенос":e.stress>=.75?"Подавлен":n.setup<kt.setup?"Установка "+Math.ceil(kt.setup-n.setup)+" с":n.aim?Yo(t,e,n.aim)||(n.cooldown>0?"Заряжание "+Math.ceil(n.cooldown)+" с":"Огонь"):"Готов"}function Ig(t,e,n){const i=e.mortar,r=N(e);i.cooldown=Math.max(0,i.cooldown-n);for(const f of r)f.hit=Math.max(0,f.hit-n),f.kick=Math.max(0,f.kick-n*5),f.reload=f===r[1]&&i.aim&&i.setup>=kt.setup?Math.min(2.6,i.cooldown):0;if(r.length<2||e.carrier!=null||e.boarding!=null||e.house!=null||r.some(f=>f.route.length||f.walk>.2)){i.setup=0;return}if(e.stress>=.75){i.setup=0;return}const s=e.men.indexOf(r[0]);if(e.gunner!==s&&(e.gunner=s,i.setup=0),i.setup=Math.min(kt.setup,i.setup+n),!i.aim||i.setup<kt.setup||i.cooldown>0||Yo(t,e,i.aim))return;const o=r[0],a=t.random()*Math.PI*2,l=Math.sqrt(t.random())*kt.spread,c=Oe(t.blocks).bound,h=k(Math.max(-c,Math.min(c,i.aim.x+Math.cos(a)*l)),Math.max(-c,Math.min(c,i.aim.z+Math.sin(a)*l)));t.supply.teams[e.team].ammo-=kt.ammo,i.cooldown=kt.reload*(1+e.stress),o.angle=Math.atan2(i.aim.x-o.x,i.aim.z-o.z),o.kick=1,t.shells.push({kind:"mortar",army:_e(e),team:e.team,from:k(o.x,o.z),to:h,age:0,duration:1.8+T(o,h)/35}),t.shots.push({from:k(o.x,o.z),to:k(o.x,o.z),kind:"cannon",age:0,hit:!1,muzzle:.8})}function pf(t,e,n=t.contacts(e.team)){const i=N(e)[0];if(!i||e.carrier!=null||e.boarding!=null)return;if(n.find(h=>T(i,Y(h))<14)||N(e).length<2){const h=e.team?-1:1,f=k(i.x,Math.min(Oe(t.blocks).bound-2,Math.max(-Oe(t.blocks).bound+2,i.z+h*12)));!i.route.length&&gt(f,t.blocks)&&ct(e,f,t.blocks),Cp(e);return}const s=n.filter(h=>!h.vehicle).flatMap(N).filter(h=>!Yo(t,e,h)&&!t.side(e.team).some(f=>N(f).some(d=>T(d,h)<kt.splash+kt.spread))).sort((h,f)=>T(i,h)-T(i,f))[0];if(s){(!e.mortar.aim||T(e.mortar.aim,s)>2)&&qc(t,e,s);return}if(e.mortar.aim=void 0,i.route.length)return;const o=t.side(e.team).filter(h=>h!==e&&!h.mortar&&!h.atGun&&!h.mg&&h.carrier==null).sort((h,f)=>T(i,Y(h))-T(i,Y(f)))[0];if(!o)return;const a=Y(o),l=k(a.x,a.z+(e.team?-18:18));if(T(i,l)<6||!gt(l,t.blocks)||Math.max(Math.abs(l.x),Math.abs(l.z))>Oe(t.blocks).bound||n.some(h=>T(l,Y(h))<18))return;const c=ei(i,l,t.blocks);c.length&&T(c.at(-1),l)<1&&ct(e,l,t.blocks)}function Lg(t){t.supplyCourse={step:0,firstNew:t.squads.length,unit:-1,enemyScore:t.score[1-t.player]},t.tutorial=0,t.level=0}function Dg(t){const e=t.supplyCourse,n=t.supply;if(!e||!n||e.step===7)return;const i=n.teams[t.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=t.squads.find(a=>a.id>=e.firstNew&&a.team===t.player&&!a.vehicle&&!a.mg&&N(a).length);o&&(e.unit=o.id,e.step=3)}const r=t.squads[e.unit],s=n.nodes[3];!r||!N(r).length||(e.step===4&&T(r.goal,s)<2&&(e.step=5),e.step===5&&Ut(n,t.player,3)&&N(r).some(o=>T(o,s)<=4.4)&&(e.enemyScore=t.score[1-t.player],e.step=6),e.step===6&&(Ut(n,t.player,3)?t.score[1-t.player]<e.enemyScore-1&&(e.step=7,t.tutorial=2):e.step=5))}const Rh=t=>jt[t?.worldId??"crossing"].sites,Ln=t=>Hm(jt[t?.worldId??"crossing"]),Pp=4.4,mf=30,bn={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},mortar:{men:140,ammo:0,fuel:0,time:14},atGun:{men:160,ammo:0,fuel:0,time:16},engineer:{men:110,ammo:0,fuel:0,time:12},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function cs(t,e,n=-1){return{x:t,z:e,owner:n,progress:n===-1?0:n===0?1:-1,contested:!1}}function Ch(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function Ug(t="crossing"){const e=jt[t];return{worldId:t,forward:[],nodes:e.sectors?.map((n,i)=>({...cs(n.x,n.z,i<2?i:-1),resource:n.resource}))??[cs(0,e.hub,0),cs(0,-e.hub,1),cs(e.crossings[0],0),cs(0,0),cs(e.crossings[2],0)],teams:[Ch(),Ch()]}}function Ut(t,e,n){const i=jt[t.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=t.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[h,f]of i){const d=h===l?f:f===l?h:-1;d>=0&&!o.has(d)&&a.push(d)}}}return o.has(n)}const r=t.nodes[e];if(r.owner!==e||r.contested)return!1;const s=t.nodes[n];return s.owner!==e||s.contested?!1:n===e||n>=2||t.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function li(t,e,n){return(t.forward??[]).some(i=>i.team===e&&T(n,i)<8)||T(n,Ln(t)[e])<=6||t.nodes.some((i,r)=>Ut(t,e,r)&&T(i,n)<=Pp+1)}function Na(t,e){return jt[t.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function il(t,e){let n=1,i=.1,r=.08,s=0;return t.nodes.forEach((o,a)=>{if(Ut(t,e,a))if(a<2)n+=1.1,i+=.22,r+=.2;else{const l=Na(t,a);(!jt[t.worldId??"crossing"].links||l==="victory")&&s++,n+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:n,ammo:i,fuel:r,flags:s}}function gf(t,e){const n=t.supply?.teams[e].queue;return t.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?Wi[r.vehicle.kind??"armor"]:r.engineer?Wi.engineer:r.atGun?Wi.atGun:r.mortar?Wi.mortar:r.mg?Wi.mg:Wi.infantry),0)+(n?Wi[n.unit]:0)+kp(t,e).reduce((i,r)=>i+Wi[r.unit],0)}function Pl(t,e,n,i){if(!t.supply||t.winner>=0)return"Бой завершён";const r=t.supply.teams[e],s=bn[n];if(n==="heavy"||n==="destroyer"||n==="carrier"||n==="armor"||n==="mg"||n==="mortar"||n==="atGun"||n==="engineer"||n==="infantry"||n==="scout"||n==="light"){if((n==="heavy"||n==="destroyer")&&!Ua(t.armies[e],n))return"Другая армия";const o=Bg(t,e,n);if(o)return o;if(!t.base&&r.queue)return"Штаб занят";if(gf(t,e)+Wi[n]>mf)return"Лимит армии";if(n!=="mg"&&n!=="mortar"&&n!=="atGun"&&n!=="engineer"&&n!=="infantry"&&t.side(e).filter(a=>a.vehicle).length+kp(t,e).filter(a=>!["infantry","mg","mortar","atGun","engineer"].includes(a.unit)).length>=2)return"Максимум две машины"}if(n==="replace"||n==="repair"){if(!i||i.team!==e||!N(i).length)return"Выберите подразделение";if(n==="replace"&&i.house!=null)return"Покиньте дом";if(n==="replace"&&(i.vehicle||N(i).length===i.men.length))return"Нужен неполный отряд";if(n==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(n==="repair"&&!_f(t,i))return"Нужны инженеры рядом: до 6 м";if(n!=="repair"&&!li(t.supply,e,Y(i)))return"Нужна база или связанный сектор"}return n==="barrage"&&(r.nextBarrage??0)>t.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-t.time)+" с":n==="rally"&&r.nextRally>t.time?"Связь восстанавливается":n==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function Jt(t,e,n,i,r){const s=Pl(t,e,n,i);if(s)return s;if(n==="repair"&&i?.vehicle){const l=_f(t,i);return i.marchContact=void 0,wr(i),i.vehicle.aim=void 0,i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.men[0].route=[],i.vehicle.speed=0,xf(t,l,i)}const o=t.supply.teams[e],a=bn[n];if(n==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>Oe(t.blocks).bound||!on(r,t.side(e),t.blocks))return"Нужна видимая цель";o.nextBarrage=t.time+wi.cooldown,o.fireSeed||(o.fireSeed=(t.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<wi.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*wi.spread;t.shells.push({kind:"barrage",team:e,from:k(r.x,r.z),to:k(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:wi.delay+c*wi.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,n==="heavy"||n==="destroyer"||n==="carrier"||n==="mg"||n==="mortar"||n==="atGun"||n==="engineer"||n==="infantry"||n==="armor"||n==="light"||n==="scout"){const l=Fp(t,e,n);l?l.queue={unit:n,due:t.time+a.time,men:a.men,ammo:a.ammo,fuel:a.fuel}:o.queue={unit:n,due:t.time+a.time}}if(n==="drill"&&(o.trained=!0),n==="rally"){o.nextRally=t.time+35,o.rallyUntil=t.time+9;for(const l of t.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(n==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=er(Y(i),t.blocks,t.squads.flatMap(N));i.mg&&i.men[i.gunner]?.hp<=0&&(gi(i),i.gunner=i.men.indexOf(Tr(i))),i.men[l]={...Ri(e,c.x,c.z,i.id,!1,t.armies[e]).men[l],...c,arrivedAt:t.time,cool:1.5},i.strength=N(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return""}function Ph(t,e,n){const i=t.supply.teams[e],r=n?n.queue:i.queue;if(!r||t.time<r.due)return;const s=e?-1:1,o=t.squads.length;for(const a of[0,-5,4,-10,12,-14,16]){const l=n?t.blocks[n.block]:Ln(t.supply)[e],c=k(l.x+a*s,l.z-(n?s*(t.blocks[n.block].d/2+2):0)),h=r.unit==="engineer"?vf(e,c.x,c.z,o,t.armies[e]):r.unit==="atGun"?Mg(e,c.x,c.z,o,t.armies[e]):r.unit==="mortar"?Cg(e,c.x,c.z,o,t.armies[e]):r.unit!=="infantry"&&r.unit!=="mg"?tl(e,o,c.x,c.z,r.unit,t.armies[e]):Ri(e,c.x,c.z,o,r.unit==="mg",t.armies[e]);if(h.men.every(f=>gt(f,t.blocks,h.vehicle?Xe(h.vehicle.kind):h.atGun&&f===h.men[0]?wt.radius:.32))&&!t.squads.some(f=>f.men.some(d=>(d.hp>0||f.vehicle)&&h.men.some(p=>T(p,d)<(h.vehicle?Xe(h.vehicle.kind)+.06:h.atGun&&p===h.men[0]?wt.radius:.45)+(f.vehicle?Xe(f.vehicle.kind)+.06:f.atGun&&d===N(f)[0]?wt.radius:.45))))){t.squads.push(h),n?n.queue=null:i.queue=null,i.produced++;return}}}function zg(t,e){yf(t);const n=t.supply,i=[0,1].map(o=>t.side(o).flatMap(N));for(const o of n.nodes){const[a,l]=i.map(h=>h.some(f=>T(o,f)<=Pp));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,n.teams[c].captured++)}const r=[il(n,0),il(n,1)];for(const o of[0,1]){const a=n.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel);const c=xv(t,o);a.ammo=Math.min(180,a.ammo+e*c.ammo),a.fuel=Math.min(150,a.fuel+e*c.fuel),Ph(t,o);for(const f of t.base?.facilities??[])f.team===o&&Xn(t,f)&&!t.blocks[f.block].unfinished&&Ph(t,o,f);for(const f of t.side(o))f.vehicle?.repair&&!t.side(o).some(d=>d.engineer?.job?.kind==="repair"&&d.engineer.job.target===f.id)&&(f.vehicle.repair=!1);const h=r[1-o].flags-l.flags;h>0&&(t.score[o]=Math.max(0,t.score[o]-e*h))}Dg(t),Rg(t),t.zone=n.nodes[3].progress;const s=[0,1].map(o=>t.score[o]<=0||!t.side(o).length&&(t.base?!t.base.facilities.some(a=>a.team===o&&Xn(t,a)):!n.teams[o].queue));(s[0]||s[1])&&(t.winner=s[0]&&s[1]?2:s[0]?1:0)}const Ip=["Тыловой эшелон","Пионеры","Сапёры"],zn={cost:20,seconds:8,reach:6,limit:6,hp:140,repairBonus:6};function vf(t,e,n,i,r){const s=Ri(t,e,n,i,!1,r);return s.men=s.men.slice(0,4),s.strength=4,s.engineer={},s}function ts(t,e,n=!1){xo(t,e);const i=e.engineer,r=i?.job;if(i?.building!=null&&(i.building=void 0),!(!i||!r)){if(r.kind==="repair"){const s=t.squads[r.target];s?.vehicle&&(s.vehicle.repair=!1)}r.kind==="sandbags"&&t.supply&&(t.supply.teams[e.team].men+=r.paid),i.job=void 0,i.approach=void 0,n&&(i.interruptedUntil=t.time+3)}}function jo(t,e){return!e.engineer||t.winner>=0?"Работа недоступна":e.carrier!=null||e.boarding!=null||e.house!=null?"Сначала выйдите из дома или БТР":N(e).length<2?"Нужны два бойца":t.shells.some(n=>n.kind==="barrage"&&n.age>0&&T(Y(e),n.from)<En)?"Площадка под обстрелом":e.stress>=.65||N(e).some(n=>n.hit>0)?"Расчёт под огнём":""}function Lp(t,e){const n=Y(t),i=Math.abs(e.x-n.x)>Math.abs(e.z-n.z);return{x:e.x,z:e.z,w:i?.65:4,d:i?4:.65,hp:zn.hp,kind:"wall",fieldwork:t.team}}function Dp(t,e,n){const i=Oe(t.blocks);return!Number.isFinite(n.x+n.z)||Math.abs(n.x)+n.w/2+.4>i.bound||Math.abs(n.z)+n.d/2+.4>i.bound?"За границей карты":i.river&&Math.abs(n.z)<4.2+n.d/2?"Нельзя строить на переправе":[-1,0,1].some(s=>[-1,0,1].some(o=>Xo(n.x+s*n.w/2,n.z+o*n.d/2,.3,i)))?"Нужна сухая земля":on(n,t.side(e.team),t.blocks)?t.blocks.some(s=>s.hp>0&&Math.abs(n.x-s.x)<(n.w+s.w)/2+.3&&Math.abs(n.z-s.z)<(n.d+s.d)/2+.3)?"Место занято":[...t.side(e.team),...t.contacts(e.team)].some(s=>N(s).some(o=>Math.hypot(Math.max(0,Math.abs(o.x-n.x)-n.w/2),Math.max(0,Math.abs(o.z-n.z)-n.d/2))<(s.vehicle?Xe(s.vehicle.kind)+.3:.45)))?"Отойдите от места постройки":t.squads.some(s=>s!==e&&s.team===e.team&&s.engineer?.job?.kind==="sandbags"&&!s.engineer.job.cancelled&&Math.abs(s.engineer.job.point.x-n.x)<4.5&&Math.abs(s.engineer.job.point.z-n.z)<4.5)?"Рядом уже идёт постройка":"":"Нужна видимая область"}function Ng(t,e,n){const i=jo(t,e);return i||(t.supply?e.engineer.job||e.engineer.work?"Сначала отмените текущую работу":Number.isFinite(n.x+n.z)?N(e).filter(s=>T(s,n)<=zn.reach).length<2?"Подведите двух бойцов ближе: 6 м":t.blocks.filter(s=>s.fieldwork===e.team).length+t.squads.filter(s=>s.team===e.team&&s.engineer?.job?.kind==="sandbags"&&!s.engineer.job.cancelled).length>=zn.limit?"Лимит укреплений: 6 за бой":t.supply.teams[e.team].men<zn.cost?"Не хватает резервов":Dp(t,e,Lp(e,n)):"За границей карты":"Нужно снабжение")}function Up(t){t.engineer?.building!=null&&(t.engineer.building=void 0),xn(t),t.target=-1,t.marchContact=void 0,N(t).forEach(e=>e.route=[]),t.goal=Y(t)}function zp(t,e,n){const i=Ng(t,e,n);if(i)return i;const r=Lp(e,n);return Up(e),t.supply.teams[e.team].men-=zn.cost,e.engineer.approach=void 0,e.engineer.interruptedUntil=void 0,e.engineer.job={kind:"sandbags",point:k(n.x,n.z),vertical:r.d>r.w,progress:0,paid:zn.cost},""}function Np(t,e,n){return!n.vehicle||n.team!==e.team||!N(n).length?"Нужна своя повреждённая машина":n.men[0].hp>=100?"Ремонт не требуется":n.men[0].hit>0?"Машина под огнём":n.men[0].route.length||Math.abs(n.vehicle.speed)>.1?"Сначала остановите машину":N(e).filter(i=>T(i,n.men[0])<=zn.reach).length<2?"Подведите двух бойцов ближе: 6 м":t.squads.some(i=>i!==e&&i.engineer?.job?.kind==="repair"&&i.engineer.job.target===n.id&&!i.engineer.job.cancelled)?"У машины уже есть расчёт":""}function xf(t,e,n){const i=jo(t,e)||(e.engineer.job||e.engineer.work||e.engineer.building!=null?"Сначала отмените текущую работу":"")||Np(t,e,n);if(i)return i;if(!n.vehicle.repair){if(t.supply){if(t.supply.teams[e.team].fuel<bn.repair.fuel)return"Не хватает топлива";t.supply.teams[e.team].fuel-=bn.repair.fuel}n.vehicle.repair=!0,n.men[0].route=[],n.marchContact=void 0}return Up(e),e.engineer.approach=void 0,e.engineer.interruptedUntil=void 0,e.engineer.job={kind:"repair",target:n.id},""}function Fg(t,e){pv(t,e),gv(t,e);const n=new Set;for(const i of t.squads){const r=i.engineer,s=r?.job;if(!(!r||!s)){if(s.cancelled||jo(t,i)||N(i).some(o=>o.route.length||o.walk>.2)){ts(t,i,!0);continue}for(const o of N(i))o.reload=(t.time*2+o.fireteam*.4)%2.6;if(s.kind==="sandbags"){const o={...s.point,w:s.vertical?.65:4,d:s.vertical?4:.65,hp:zn.hp,kind:"wall",fieldwork:i.team};if(N(i).filter(a=>T(a,s.point)<=zn.reach).length<2||Dp(t,i,o)){ts(t,i,!0);continue}s.progress+=e*N(i).length/4,s.progress>=zn.seconds&&(t.blocks.push(o),t.revision++,r.job=void 0)}else{const o=t.squads[s.target];if(!o||!o.vehicle?.repair||Np(t,i,o)||o.men[0].hit>0||n.has(o.id)){ts(t,i,o?.men[0].hp!==100);continue}n.add(o.id),o.men[0].hp=Math.min(100,o.men[0].hp+e*zn.repairBonus),o.men[0].hp>=100&&(o.vehicle.engine=o.vehicle.tracks=o.vehicle.gun=o.vehicle.repair=!1,r.job=void 0)}}}}function kg(t,e){const n=e.engineer,i=n.building==null?void 0:t.base?.facilities[n.building];return i&&t.blocks[i.block]?.hp>0?`Стройка ${Math.floor(i.progress/Ui[i.kind].time*100)}%`:n.work?uv(n.work.kind)+" "+Math.floor(Math.min(1,n.work.progress/n.work.seconds)*100)+"%":n.job?.kind==="sandbags"?`Мешки ${Math.floor(Math.min(1,n.job.progress/zn.seconds)*100)}%`:n.job?.kind==="repair"?"Ремонт техники":(n.interruptedUntil??0)>t.time?"Работа прервана":N(e).length<2?"Нужны два бойца":"Готов к работе"}function rl(t,e,n=t.contacts(e.team)){const i=e.engineer;if(i.job?.kind==="repair"&&!t.squads[i.job.target]?.vehicle?.repair&&ts(t,e),i.job||i.work||i.building!=null||_v(t,e,n))return!0;if(jo(t,e)||n.some(s=>T(Y(s),Y(e))<14))return i.approach=void 0,!1;const r=t.side(e.team).filter(s=>s.vehicle&&s.men[0].hp<95&&!s.men[0].route.length).sort((s,o)=>T(Y(e),s.men[0])-T(Y(e),o.men[0]))[0];if(r&&T(Y(e),r.men[0])<30){if(!xf(t,e,r))return!0;const s=k(r.men[0].x+4.5,r.men[0].z);if(T(Y(e),r.men[0])>zn.reach&&gt(s,t.blocks))return(!N(e).some(o=>o.route.length)||T(e.goal,s)>2)&&ct(e,s,t.blocks),i.approach=r.id,!0}if(i.approach=void 0,(i.nextWork??0)>t.time)return!1;if(i.nextWork=t.time+5,t.supply?.nodes.some(s=>s.owner===e.team&&!s.contested&&T(Y(e),s)<3.5)){const s=Y(e),o=k(s.x,s.z+(e.team?1:-1)*4.5);if(!zp(t,e,o))return!0}return!1}function _f(t,e){return t.side(e.team).filter(n=>n.engineer&&!n.engineer.job&&!n.engineer.work&&n.engineer.building==null&&!jo(t,n)&&N(n).filter(i=>T(i,e.men[0])<=zn.reach).length>=2).sort((n,i)=>T(Y(n),Y(e))-T(Y(i),Y(e)))[0]}const Ui={hq:{men:150,ammo:0,fuel:0,time:24,w:6,d:5,hp:700,requires:void 0},barracks:{men:100,ammo:0,fuel:0,time:20,w:6,d:5,hp:450,requires:void 0},support:{men:140,ammo:0,fuel:25,time:28,w:7,d:5,hp:500,requires:"barracks"},motor:{men:200,ammo:0,fuel:55,time:36,w:8,d:6,hp:650,requires:"support"}},Og=[{hq:"Командный пункт",barracks:"Казармы",support:"Центр поддержки",motor:"Танковый парк"},{hq:"Комендатура",barracks:"Пехотные казармы",support:"Оружейная рота",motor:"Бронетанковый цех"},{hq:"Полевой штаб",barracks:"Стрелковые казармы",support:"Батальон поддержки",motor:"Танковый завод"}],sl=(t,e,n)=>Og[t.armies[e]][n];function Io(t){if(t==="engineer")return"hq";if(t==="infantry"||t==="mg")return"barracks";if(t==="mortar"||t==="atGun")return"support";if(["scout","light","carrier","armor","destroyer","heavy"].includes(t))return"motor"}const Xn=(t,e)=>t.blocks[e.block]?.hp>0,is=(t,e)=>Xn(t,e)&&!t.blocks[e.block].unfinished;function Fp(t,e,n){return t.base?.facilities.find(i=>i.team===e&&i.kind===Io(n)&&is(t,i))}const kp=(t,e)=>t.base?.facilities.filter(n=>n.team===e&&n.queue).map(n=>n.queue)??[];function Bg(t,e,n){if(!t.base||!Io(n))return"";const i=Fp(t,e,n);return i?i.queue?sl(t,e,i.kind)+": очередь занята":"":"Нужно здание: "+sl(t,e,Io(n))}const Mf=(t,e,n,i=1)=>{const r=t.supply.teams[e];for(const s of["men","ammo","fuel"])r[s]+=n[s]*i};function Op(t,e,n){const i=t.base?.facilities[n];return!i||i.team!==e||!i.queue?"Очередь пуста":(Mf(t,e,i.queue),i.queue=null,"")}function yf(t){if(t.base){for(const e of t.base.facilities)if(!Xn(t,e)){e.queue&&Op(t,e.team,e.id);const n=e.builder==null?void 0:t.squads[e.builder];n?.engineer?.building===e.id&&(n.engineer.building=void 0),e.builder=void 0}}}function bf(t,e){return!t.base||!t.supply||t.winner>=0?"Строительство недоступно":!e?.engineer||!N(e).length?"Выберите инженеров":N(e).length<2?"Нужны два бойца":e.carrier!=null||e.boarding!=null||e.house!=null?"Сначала выйдите из дома или БТР":e.stress>=.65||N(e).some(n=>n.hit>0)?"Расчёт под огнём":e.engineer.job||e.engineer.work||e.engineer.building!=null?"Инженеры заняты":""}function Il(t,e,n){if(!t.base||!t.supply||t.winner>=0)return"Строительство недоступно";if(t.base.facilities.some(s=>s.team===e&&s.kind===n&&Xn(t,s)))return"Такое здание уже есть";if(t.base.facilities.filter(s=>s.team===e).length>=32)return"Лимит строительных площадок за бой";const i=Ui[n],r=t.supply.teams[e];return i.requires&&!t.base.facilities.some(s=>s.team===e&&s.kind===i.requires&&is(t,s))?"Сначала: "+sl(t,e,i.requires):r.men<i.men?"Не хватает резервов":r.fuel<i.fuel?"Не хватает топлива":""}function Sf(t,e,n,i,r=!0){const s=Ui[n];return{...k(i.x,i.z),kind:"factory",w:s.w,d:s.d,hp:r?s.hp*.2:s.hp,maxHp:s.hp,facility:n,owner:e,unfinished:r}}function Xc(t,e,n,i,r=!1){const s=Sf(t,e,n,i),o=Oe(t.blocks),a=Ln(t.supply)[e];return!Number.isFinite(i.x+i.z)||Math.abs(i.x)+s.w/2+1>o.bound||Math.abs(i.z)+s.d/2+1>o.bound?"За границей карты":T(i,a)>26?"Стройте у своей базы: до 26 м":Math.abs(i.x)<5+s.w/2?"Оставьте центральный выезд свободным":[-1,0,1].some(c=>[-1,0,1].some(h=>Xo(i.x+c*s.w/2,i.z+h*s.d/2,.5,o)))?"Нужна сухая земля":!r&&!on(i,t.side(e),t.blocks)?"Нужна видимая область":t.supply.nodes.some(c=>Math.hypot(Math.max(0,Math.abs(c.x-i.x)-s.w/2),Math.max(0,Math.abs(c.z-i.z)-s.d/2))<6)?"Не перекрывайте сектор":t.blocks.some(c=>c.hp>0&&Math.abs(c.x-i.x)<(c.w+s.w)/2+(c.kind==="factory"?3:.6)&&Math.abs(c.z-i.z)<(c.d+s.d)/2+(c.kind==="factory"?3:.6))?"Место занято":[...t.side(e),...t.contacts(e)].some(c=>N(c).some(h=>Math.hypot(Math.max(0,Math.abs(h.x-i.x)-s.w/2),Math.max(0,Math.abs(h.z-i.z)-s.d/2))<(c.vehicle?2.1:.7)))?"Отведите подразделение от площадки":""}function Ef(t,e,n,i=!1){const r=Ln(t.supply)[e],s=e?-1:1;for(const o of[-3,-13,1,-21])for(const a of[-13,13,-22,22]){const l=k(a*s,r.z+o*s);if(!Xc(t,e,n,l,i))return l}for(let o=-20;o<=2;o+=3)for(let a=-24;a<=24;a+=3){const l=k(a,r.z+o*s);if(!Xc(t,e,n,l,i))return l}}function Bp(t,e,n,i){return[k(n.x-n.w/2-2,n.z),k(n.x+n.w/2+2,n.z),k(n.x,n.z-n.d/2-2),k(n.x,n.z+n.d/2+2)].sort((s,o)=>T(Y(e),s)-T(Y(e),o)).find(s=>gt(s,i)&&T(ei(Y(e),s,i).at(-1)??Y(e),s)<1)}function wf(t,e,n){const i=t.base?.facilities[n];if(!i||i.team!==e.team||!Xn(t,i)||is(t,i))return"Нет незавершённой постройки";const r=bf(t,e);if(r)return r;if(i.builder!=null&&t.squads[i.builder]?.engineer?.building===n)return"На площадке уже есть инженеры";const s=Bp(t,e,t.blocks[i.block],t.blocks);return s?(ct(e,s,t.blocks),e.engineer.building=n,i.builder=e.id,""):"Нет пути к площадке"}function Gp(t,e,n,i){const r=bf(t,e)||Il(t,e.team,n)||Xc(t,e.team,n,i);if(r)return r;const s=Sf(t,e.team,n,i),o=as(t.blocks,[...t.blocks,s]);if(!Bp(t,e,s,o))return"Нет пути к площадке";const a=Ui[n],l={id:t.base.facilities.length,team:e.team,kind:n,block:t.blocks.length,progress:0,queue:null,paid:{men:a.men,ammo:0,fuel:a.fuel}};return Mf(t,e.team,l.paid,-1),t.blocks.push(s),t.base.facilities.push(l),t.revision++,wf(t,e,l.id)}function Gg(t,e,n){const i=t.base?.facilities[n];return!i||i.team!==e||!Xn(t,i)||is(t,i)?"Постройку нельзя отменить":(Mf(t,e,i.paid,Math.max(0,1-i.progress/Ui[i.kind].time)),i.cancelled=!0,t.blocks[i.block].hp=0,t.revision++,yf(t),"")}function Hg(t,e){if(!(!t.base||t.winner>=0)){yf(t);for(const n of t.base.facilities){const i=t.blocks[n.block];if(!Xn(t,n)||!i.unfinished||n.builder==null)continue;const r=t.squads[n.builder];if(!r?.engineer||r.engineer.building!==n.id||N(r).length<2||r.carrier!=null||r.boarding!=null||r.house!=null||r.engineer.job){r?.engineer?.building===n.id&&(r.engineer.building=void 0),n.builder=void 0;continue}if(r.stress>=.65||N(r).some(l=>l.hit>0))continue;const s=N(r).filter(l=>T(l,i)<9);if(s.length<2)continue;for(const l of s)l.route=[];const o=Ui[n.kind],a=n.progress;n.progress=Math.min(o.time,n.progress+e*s.length/4),i.hp=Math.min(o.hp,i.hp+(n.progress-a)/o.time*o.hp*.8),n.progress>=o.time&&(i.unfinished=!1,r.engineer.building=void 0,n.builder=void 0,t.revision++)}}}function Vg(t){if(!(!t.supply||t.tutorial>=0||t.base)){for(let e=t.blocks.length-1;e>=0;e--){const n=t.blocks[e];[0,1].some(i=>{const r=Ln(t.supply)[i],s=i?-1:1;return Math.abs(n.x)<27&&(n.z-r.z)*s>=-19&&(n.z-r.z)*s<=4})&&t.blocks.splice(e,1)}t.base={facilities:[]},t.score=[300,300];for(const e of[0,1]){const n=Ef(t,e,"hq",!0);if(!n)throw new Error("Нет места для штаба");const i=Sf(t,e,"hq",n,!1);t.base.facilities.push({id:t.base.facilities.length,team:e,kind:"hq",block:t.blocks.length,progress:Ui.hq.time,queue:null,paid:{men:0,ammo:0,fuel:0}}),t.blocks.push(i);const r=Ln(t.supply)[e],s=er(r,t.blocks,t.squads.flatMap(N),.8);t.squads.push(vf(e,s.x,s.z,t.squads.length,t.armies[e]))}t.revision++}}function Wg(t,e){if(!t.base)return;let n=t.side(e).find(a=>a.engineer&&!a.engineer.job&&!a.engineer.work&&a.engineer.building==null);if(!t.side(e).some(a=>a.engineer)){Jt(t,e,"engineer");return}if(!n||bf(t,n))return;const i=t.base.facilities.find(a=>a.team===e&&Xn(t,a)&&!is(t,a)&&a.builder==null);if(i){wf(t,n,i.id);return}const r=["hq","barracks","support","motor"].find(a=>!t.base.facilities.some(l=>l.team===e&&l.kind===a&&Xn(t,l)));if(!r||Il(t,e,r))return;const s=t.supply.teams[e];if(t.side(e).some(a=>a.vehicle&&a.men[0].hp<70)&&s.fuel<Ui[r].fuel+bn.repair.fuel)return;const o=Ef(t,e,r);o&&Gp(t,n,r,o)}function Hp(t){return _e(t)===2&&t.vehicle?.kind==="destroyer"}function qg(t,e,n){const i=N(e),r=e.mg&&i.length>=2?Tr(e):void 0;let s,o=1/0;for(const a of t.side(1-e.team))for(const l of N(a))for(const c of i){if(n&&c.cool>.2)continue;const h=c===r,f=e.vehicle?st(_e(e),e.vehicle.kind).range:h?Rl.range:Os[_e(e)].range,d=T(c,l);if(e.vehicle&&a.vehicle&&Bs(_e(e),e.vehicle.kind)||d>=f||a.vehicle&&!e.vehicle&&(e.mg||c!==i[0]||d>Ki||st(_e(a),a.vehicle.kind).armor[Zs(l,c)]>Al*(ti.min+ti.width)))continue;const p=d-(a.id===e.target?e.vehicle?40:35:0)-(e.vehicle&&a.vehicle?18:0);p>=o||!ot(c,l,t.blocks)||e.vehicle&&!Bs(_e(e),e.vehicle.kind)&&Sp(t,e,l)||(o=p,s={unit:a,point:l})}return s}function Xg(t,e){const n=t.vehicle,i=t.men[0],r=e.point,s=st(_e(t),n.kind);if(Hp(t))return!0;const o=Math.abs(pn(Math.atan2(r.x-i.x,r.z-i.z)-n.turret));if(o<.12)return!1;const a=o/(s.slew*(n.gun?.36:1)),l=e.unit.vehicle?.speed??r.walk,c=r.x+Math.sin(r.angle)*l*a-(i.x+Math.sin(i.angle)*n.speed*a),h=r.z+Math.cos(r.angle)*l*a-(i.z+Math.cos(i.angle)*n.speed*a);return Math.hypot(c,h)>s.range||Math.abs(pn(Math.atan2(c,h)-n.turret))>o*1.45+.03}function Jl(t,e,n){const i=e.marchContact;i&&(ct(e,i.goal,t.blocks,i.bounds),e.byRush=i.rush,e.vehicle&&(e.vehicle.reverse=i.reverse),e.target=i.target,e.nextMarchFire=t.time+n)}function Yg(t){if(!(t.tutorial>=0&&t.tutorial<3))for(const e of t.squads){if(e.engineer?.job){e.marchContact=void 0;continue}if(e.atGun){e.marchContact=void 0;continue}if(e.mortar){e.marchContact=void 0;continue}if(e.bounding)continue;let n=e.marchContact;const i=N(e),r=e.vehicle;if(!i.length){e.marchContact=void 0;continue}if(n&&T(e.goal,n.goal)>.1){e.marchContact=void 0;continue}if(e.forceMarch||e.carrier!=null||e.boarding!=null||e.house!=null||e.retrieval||r?.repair||r?.aim){e.marchContact=void 0;continue}if(t.shells.some(a=>a.kind==="barrage"&&a.age>0&&i.some(l=>T(l,a.from)<En+(r?.passenger!=null?6.5:0)))||t.time<e.regroupUntil||e.stress>.75||e.morale<.35||!!r?.coverMove||!!r&&i[0].hp<35){n&&Jl(t,e,.5);continue}if(r&&(r.traffic||t.squads.some(a=>a.vehicle?.traffic?.other===e.id))){e.marchContact=void 0,e.nextMarchFire=t.time+.5;continue}if(n)for(const a of i)a.route=[],a.walk=0;if(!n&&(!i.some(a=>a.route.length)||t.time<(e.nextMarchFire??0)))continue;if(n&&t.time>=n.until){Jl(t,e,.75);continue}if(n&&t.time<n.checkAfter)continue;const o=qg(t,e,!n);if(!o){n?(n.checkAfter=t.time+.2,t.time-n.lastSeen>=.35&&Jl(t,e,.15)):e.nextMarchFire=t.time+.2;continue}if(!n){if(r&&!Xg(e,o)){e.nextMarchFire=t.time+.2;continue}if(!i.some(l=>l.cool<=.2)){e.nextMarchFire=t.time+.2;continue}n={goal:{...e.goal},bounds:e.bounding,rush:e.byRush,reverse:r?.reverse??!1,target:e.target,until:t.time+8,lastSeen:t.time,checkAfter:t.time+.2},xn(e);for(const l of i)l.route=[],l.walk=0;e.marchContact=n}if(n.lastSeen=t.time,n.checkAfter=t.time+.2,e.target=o.unit.id,r&&Hp(e))r.facing=Math.atan2(o.point.x-i[0].x,o.point.z-i[0].z);else if(!r&&e.mg){const a=Tr(e);a&&!Gs(e.axis,a,o.point)&&Ja(e,o.point)}}}const Vp=7,Tf=20,jg=20,Yc=18,Wp=70,Af=["Липкая граната","Фаустпатрон","Граната РПГ-43"];function qp(t,e){return t.winner<0&&t.tutorial<0&&(t.mechanized||t.squads.some(n=>!!n.vehicle))&&!e.vehicle&&!e.mg&&!e.mortar&&!e.atGun&&!e.engineer?.job&&e.house==null&&e.carrier==null&&e.boarding==null&&N(e).length>0}function Ll(t,e){if(!qp(t,e))return"Приказ недоступен этому отряду";if(e.stress>=.75)return"Отряд подавлен";if((e.nextAntiTank??0)>t.time)return"ПТ-приказ восстанавливается";const n=t.supply?.teams[e.team];if(n&&n.ammo<Tf)return"Не хватает боеприпасов"}function Xp(t,e,n){const i=n.men[0];if(!n.vehicle||n.team===e.team||i.hp<=0)return;let r,s=Vp;for(const o of N(e)){const a=T(o,i);a>s||r&&a===s||!ot(o,i,t.blocks)||(r=o,s=a)}return r}function Yp(t,e,n){const i=Ll(t,e);if(i)return i;const r=n?.vehicle,s=n?.men[0];if(!n||!s||!r||n.team===e.team||s.hp<=0)return"Выберите вражескую машину";const o=Xp(t,e,n);if(!o)return"Машина вне дальности или за преградой";e.nextAntiTank=t.time+jg;const a=t.supply?.teams[e.team];a&&(a.ammo-=Tf),o.alert=3.5,o.kick=1,o.cool=Math.max(o.cool,.8),o.angle=Math.atan2(s.x-o.x,s.z-o.z),s.hp=Math.max(0,s.hp-Yc),s.hit=.45,r.repair=!1,s.hp>0&&s.hp<=Wp&&(r.engine=!0),s.hp===0&&(r.speed=0,s.route=[]);const l=Vc(o),c=k(s.x,s.z);_e(e)===1&&t.shots.push({from:l,to:c,kind:"rocket",muzzle:bo(o),age:0,hit:!0}),t.shots.push({from:c,to:c,kind:"impact",age:0,hit:!0}),e.xp+=2}function $g(t,e){if(!(e.team===t.player||t.level<2||Ll(t,e))){for(const n of t.side(1-e.team))if(n.vehicle&&!n.vehicle.engine&&n.men[0].hp<=Wp+Yc&&n.men[0].hp>Yc&&!Yp(t,e,n))return}}function jp(t){return k(0,t.player?-12:12)}function Zg(t){const e=tl(t.player,t.squads.length,0,t.player?-30:30,"carrier",t.armies[t.player]);t.squads.push(e),t.transportCourse={step:0,infantry:t.player*2,carrier:e.id},t.tutorial=0,t.level=0}function Kg(t){const e=t.transportCourse;if(!e||e.step===0||e.step===6)return;const n=t.squads[e.infantry],i=t.squads[e.carrier],r=i.vehicle;if(!N(i).length||!n.men.some(o=>o.hp>0))return;e.step===1&&n.boarding===i.id&&(e.step=2),e.step===2&&(n.carrier===i.id?e.step=3:n.boarding==null&&(e.step=1));const s=jp(t);if(e.step===3||e.step===4){if(r.passenger!==n.id){e.step=1;return}e.step===3&&T(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=T(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===n.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||T(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&n.carrier==null&&r.passenger==null&&T(Y(n),s)<8&&(e.step=6,t.tutorial=2)}function So(t,e){const n=t.player?-1:1,i=e==="hull"?k(-6,9):e==="reverse"?k(5,18):k(-2,11);return k(i.x*n,i.z*n)}function Jg(t){const e=t.squads.find(i=>i.team===t.player&&i.vehicle),n=e.men[0];n.x=0,n.z=t.player?-14:14,e.goal=k(n.x,n.z),t.armorCourse={step:0,unit:e.id},t.tutorial=0,t.level=0}function Ql(t,e,n,i){const r=t.armorCourse,s=n==="hull"?1:n==="reverse"?3:5;r?.unit===e&&r.step===s&&T(i,So(t,n))<2&&r.step++}function Qg(t){const e=t.armorCourse;if(!e||e.step===0||e.step===7)return;const n=t.squads[e.unit],i=n.vehicle,r=n.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=So(t,"hull");e.step=Math.abs(pn(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=T(r,So(t,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(t.shells.some(s=>s.team===t.player&&T(s.from,r)<1&&T(s.to,So(t,"fire"))<2)?(e.step=7,t.tutorial=2):e.step=5)}}const Ds=.62,Rf=1.06;function ev(t,e,n){if(!t.mg||t.retrieval||t.setup<=0||t.house!=null||t.boarding!=null||t.carrier!=null||t.bounding)return;const i=t.men[t.gunner];if(!i||i.hp>0||i.port)return;const r=t.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>T(i,o)-T(i,a))){const o=T(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const h=k(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!gt(h,e,.25)||n.some(f=>f.vehicle&&T(f.men[0],h)<1.85)){l=!1;break}}if(l){gi(t),t.gunner=t.men.indexOf(s),t.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[k(i.x,i.z)];return}}}function tv(t,e){const n=t.retrieval;if(!n)return;const i=t.men[t.gunner];if(n.lifting||(n.left-=e),!i||i.hp<=0||t.men.filter(r=>r.hp>0).length<2||t.house!=null||t.boarding!=null||n.left<=0){i&&(i.route=[]),gi(t);return}if(T(i,n)>.16){(!i.route.length||n.lifting)&&gi(t);return}i.route=[],i.walk=0,n.lifting||(i.angle=n.angle),n.lifting=!0}function $p(t,e,n){const i=Math.ceil(T(t,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!gt(k(t.x+(e.x-t.x)*s,t.z+(e.z-t.z)*s),n,.18))return!1}return!0}function Zp(t,e,n){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==n.team||!N(e).length||n.house!=null||n.vehicle||n.atGun||!N(n).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(t.squads.some(s=>s!==n&&s.boarding===e.id))return"Уже идёт посадка";if(n.stress>.75)return"Отряд подавлен";const r=e.men[0];return e.marchContact=void 0,r.route=[],e.goal=k(r.x,r.z),i.reverse=!1,ct(n,k(r.x,r.z),t.blocks),n.boarding=e.id,n.deadline=t.time+24,""}function Cf(t,e){const n=e.vehicle;if(n?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=t.squads[n.passenger];if(!r&&(Math.abs(n.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=t.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let h=0;h<20&&a.length<o.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,d=k(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!gt(d,t.blocks,.32)||!$p(i,d,t.blocks)||a.some(p=>T(p,d)<.96)||l.some(p=>p.vehicle?T(p.men[0],d)<Xe(p.vehicle.kind)+.45:N(p).some(v=>T(v,d)<.88))||a.push(d)}return!r&&a.length<o.length?"Нет места для высадки":(delete n.passenger,delete n.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=Y(s),"")}function Ih(t){for(const e of t.squads){if(e.boarding!=null){const r=t.squads[e.boarding],s=r?.vehicle;if(!s||!N(r).length||!N(e).length||s.passenger!=null||s.repair||t.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of N(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!N(e).every(a=>T(a,o)<4.3&&$p(a,o,t.blocks)))continue;s.riders=N(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const n=t.squads[e.carrier],i=n.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&Cf(t,n)}}function nv(t,e){const n=t.contacts(e),i=e?-1:1,r=Oe(t.blocks),s=t.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){if(l.engineer&&rl(t,l,n))continue;if(l.atGun){ff(t,l,n);continue}if(l.mortar){pf(t,l,n);continue}const c=Y(l),h=p=>T(Y(p),c)-(p.vehicle&&l.vehicle?18:0)+(p.vehicle&&!l.vehicle?6:0),f=n.slice().sort((p,v)=>h(p)-h(v))[0],d=r.id==="crossing"?[k(0,i*2),k(0,-i*19),k(20,-i*23),k(23,0),k(20,i*24),k(0,i*28),k(-24,i*23),k(-23,0),k(-23,-i*22),k(-3,-i*30)]:[k(0,i*2),k(0,-i*r.hub),k(r.crossings[2],-i*(r.hub+6)),k(r.crossings[2],0),k(r.crossings[2],i*r.hub),k(0,i*(r.base-2)),k(r.crossings[0],i*r.hub),k(r.crossings[0],0),k(r.crossings[0],-i*r.hub),k(0,-i*r.base)];if(!(l.vehicle?.coverMove&&Qa(t,l,n))){if(t.level>0&&st(t.armies[e]).penetration<st(t.armies[1-e]).penetration&&t.time<40&&l.vehicle&&c.z*i>-8&&(!f||T(c,Y(f))>st(_e(l),l.vehicle?.kind).range)){const p=k(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(T(l.goal,p)>1||!N(l)[0].route.length)&&ct(l,p,t.blocks);continue}if(f){if(Qa(t,l,n))continue;l.target=f.id;const p=Y(f),v=l.vehicle?st(_e(l),l.vehicle?.kind).range:f.vehicle?9:Os[_e(l)].range,x=T(c,p),u=(!l.vehicle&&f.vehicle?N(l).slice(0,1):N(l)).some(m=>N(f).some(_=>T(m,_)<v&&ot(m,_,t.blocks)));if(!l.vehicle&&t.level>0&&a===1&&x>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const m=k(c.x<0?r.crossings[0]:r.crossings[2],-i*12);T(l.goal,m)>2&&ct(l,m,t.blocks);continue}if(t.level>0&&!l.vehicle&&a===0&&o&&t.time<23&&x>19&&(T(c,Y(o))>6||n.some(m=>m.vehicle&&m.men[0].hp>45))){for(const m of N(l))m.route=[];l.goal=c;continue}if(u&&x<v+1){for(const m of N(l))m.route=[];l.goal=c}else{const m=l.vehicle&&t.level>0&&t.time<80?k(p.x+(c.x-p.x)*.46,p.z+(c.z-p.z)*.46):p;(T(m,l.goal)>3||!N(l).some(_=>_.route.length))&&ct(l,m,t.blocks),l.target=f.id}}else N(l).some(p=>p.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),ct(l,d[l.patrol%d.length],t.blocks),l.patrol++)}}}function iv(t,e,n){const i=e.vehicle,r=N(e)[0],s=i?.coverMove,o=t.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(t.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<bn.repair.fuel||li(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=Xe(i.kind),c=Er(t.blocks,i.kind),h=[...t.squads.filter(u=>u!==e&&u.team===e.team),...n],f=u=>{if(!gt(u,c,l)||t.shells.some(_=>_.kind==="barrage"&&_.age>0&&T(u,_.from)<En+1)||h.some(_=>_.vehicle&&T(u,_.men[0])<l+Xe(_.vehicle.kind)+.3))return!1;const m=[u,k(u.x+l+.4,u.z),k(u.x-l-.4,u.z),k(u.x,u.z+l+.4),k(u.x,u.z-l-.4)];return!n.some(_=>{const y=_.vehicle&&st(_e(_),_.vehicle.kind);return y&&y.penetration<=0?!1:N(_).some(M=>T(u,M)<(y?y.range+2:Ki+1.5)&&m.some(b=>ot(b,M,t.blocks)))})},d=u=>{let m=r,_=0;if(!f(m))return!1;for(const y of u){if(_+=T(m,y),_>40)return!1;const M=Math.ceil(T(m,y)*2);for(let b=1;b<=M;b++)if(!f(k(m.x+(y.x-m.x)*b/M,m.z+(y.z-m.z)*b/M)))return!1;m=y}return!0},p=u=>f(u)&&!h.some(m=>!m.vehicle&&N(m).some(_=>T(u,_)<l+.5));if(s.service)return s.until>t.time&&T(e.goal,s.point)<1.3&&li(o,e.team,s.point)&&p(s.point)&&d(r.route)&&(r.route.length||i.traffic||T(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=t.time||T(r,s.point)>1.5||T(e.goal,s.point)>1.3||(s.serviceAfter??0)>t.time)return!1;s.serviceAfter=t.time+5;const x=[Ln(o)[e.team],...o.nodes.filter((u,m)=>Ut(o,e.team,m))].flatMap(u=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([m,_])=>k(u.x+m,u.z+_))).filter(u=>T(r,u)<=40&&li(o,e.team,u)&&p(u)).sort((u,m)=>T(r,u)-T(r,m)),g=st(_e(e),i.kind);for(const u of x.slice(0,4)){const m=Di(r,u,t.blocks,i.kind,l,40);if(!m.length||T(m.at(-1),u)>.1||!d(m))continue;const _=Math.cos(Math.atan2(m[0].x-r.x,m[0].z-r.z)-r.angle)<-.5;let y=0,M=0,b=r.angle,w=r;for(const S of m){y+=T(w,S);const E=Math.atan2(S.x-w.x,S.z-w.z)+(_?Math.PI:0);M+=Math.abs(pn(E-b))/(g.turn*(i.tracks?.42:1)),b=E,w=S}const C=Math.max(8,6+y/(g.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(_?.53:1))+M);if(!(y>40||C>40))return ct(e,u,t.blocks),i.reverse=_,i.coverMove={...s,point:{...e.goal},until:t.time+C,service:!0},!0}return!1}function ec(t,e,n,i){const r=t.supply.nodes[e],s=t.supply.nodes[n],o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a);return l>.1?k(r.x+o*i/l,r.z+a*i/l):k(r.x,r.z)}function Kp(t,e,n,i){const r=t.supply,s=Oe(t.blocks),o=N(e),a=r?.nodes[i];if(t.level!==2||!r||!s.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||o.length<3||e.stress>.65||e.morale<.35||!Ut(r,e.team,e.team))return!1;const l=Y(e);if(T(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=lf(t,a,n,o);if(!c.length)return!1;const h=o[0],f=c.find(M=>T(h,M.men[0])<=Ki&&h.cool<=.5&&ot(h,M.men[0],t.blocks)&&st(_e(M),M.vehicle.kind).armor[Zs(M.men[0],h)]<Al*(ti.min+ti.width));if(f){xn(e);for(const M of o)M.route=[];return e.goal=l,e.target=f.id,!0}const d=[...t.squads.filter(M=>M!==e&&M.team===e.team),...n],p=ks([...t.blocks,...d.filter(M=>M.vehicle&&(M.team!==e.team||M.men[0].walk<.1)).map(M=>({x:M.men[0].x,z:M.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],s.id),v=t.shells.filter(M=>M.kind==="barrage"&&M.age>0).map(M=>M.from),x=M=>!v.some(b=>T(b,M)<En+1),g=M=>x(M)&&c.every(b=>T(M,b.men[0])>st(_e(b),b.vehicle.kind).range+1||!ot(M,b.men[0],t.blocks)),u=r.nodes[e.team],m=Math.atan2(u.x-l.x,u.z-l.z),_=[l];for(const M of[0,-.6,.6,-1.2,1.2])for(const b of[6,10,14,18])_.push(k(l.x+Math.sin(m+M)*b,l.z+Math.cos(m+M)*b));const y=_.filter(M=>gt(M,p,1.7)&&g(M)).sort((M,b)=>T(l,M)-T(l,b));for(const M of y.slice(0,2)){const b=d.filter(S=>!S.vehicle).flatMap(N).map(S=>({...k(S.x,S.z),clearance:.9})),w=df(e,M,t.blocks,b),C=[];for(const{m:S,dest:E}of w){if(!g(E)||!gt(E,p))break;const L=ei(S,E,p,.32,28),I=L.at(-1)??S;if(T(I,E)>.75||!g(I))break;let U=S,B=!0;for(const q of L){const W=Math.max(1,Math.ceil(T(U,q)*2));for(let Q=1;Q<=W;Q++){const j=k(U.x+(q.x-U.x)*Q/W,U.z+(q.z-U.z)*Q/W);if(!gt(j,p)||!x(j)||c.some(oe=>ot(j,oe.men[0],t.blocks)&&T(j,oe.men[0])<T(S,oe.men[0])-1.5)){B=!1;break}}if(!B)break;U=q}if(!B)break;C.push({m:S,route:L})}if(C.length===o.length){xn(e),e.goal=k(M.x,M.z),e.target=-1;for(const{m:S,route:E}of C)S.route=E;return e.regroupUntil=t.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:t.time+22}),cf(t,e,n),!0}}return!1}const Lh=new WeakMap;function rv(t,e){let n=Lh.get(t);return(!n||n.time!==t.time||n.used.has(e))&&(n={time:t.time,used:new Set,contacts:[0,1].map(i=>t.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==t.time).map(s=>({...s}))})).filter(r=>r.men.length))},Lh.set(t,n)),n.used.add(e),n.contacts[e]}function sv(t,e,n,i,r){const s=t.supply,o=e.team,a=o?-1:1;if(!t.level||!Ut(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=x=>x.fordTask&&x.fordTask.until>t.time&&x.house==null&&x.boarding==null&&N(x).length>=3&&s.nodes[x.fordTask.index].owner!==o,c=e.vehicle,h=c?n.filter(x=>l(x)&&!r.has(x.fordTask.index)).sort((x,g)=>T(Y(e),s.nodes[x.fordTask.index])-T(Y(e),s.nodes[g.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,d=s.nodes[f],p=f>=5?lf(t,d,i,N(h))[0]:el(t,d,i),v=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||T(Y(e),d)>25)return;if(r.add(f),p){const x=Y(p);return T(x,Y(e))<st(_e(e),c.kind).range-.4&&ot(x,Y(e),t.blocks)?(e.men[0].route=[],e.goal=Y(e),{index:f,target:p.id}):{index:f,point:f>=5?ec(t,f,o,6):k(d.x,a*6),target:p.id}}return{index:f,point:f>=5?ec(t,f,o,v?8:1.5):k(d.x,a*(v?8:1.5))}}if(p){if(f>=5){if(!Kp(t,e,i,f)&&T(e.goal,d)<5){for(const x of N(e))x.route=[];e.goal=Y(e)}return{index:f}}if(T(e.goal,d)<5&&!Wc(t,e,i,d)){for(const x of N(e))x.route=[];e.goal=Y(e)}return{index:f}}return v?{index:f}:e.stress>.55?{index:f}:{index:f,point:f>=5?ec(t,f,o,1.1):k(d.x,a*1.1)}}function Jp(t,e){if(!t.supply||!t.breakthrough||!t.level||t.time>=14)return"bridge";const n=t.supply.teams[e];if(!n.opening){const i=(Math.imul(t.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;n.opening=i<.34?"bridge":i<.67?"screen":"flank"}return n.opening}function ov(t,e){const n=e.team,i=t.supply;if(!i||e.id!==n*2||e.vehicle||e.house!=null||!Ut(i,n,n)||e.stress>.45)return;const r=Jp(t,n),s=n?-1:1;if(r==="screen"&&t.time<8){const o=Oe(t.blocks).id==="crossing"?t.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):t.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<Oe(t.blocks).hub).sort((a,l)=>T(a,k(0,s*10))-T(l,k(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=n?2:4,a=i.nodes[o];if(a.owner!==n&&!a.contested)return{point:a,index:o}}}function Qp(t,e,n,i){const r=n.length?n.reduce((s,o)=>T(s,t)<=T(o,t)?s:o):k(t.x,t.z+(e?5:-5));return Lo(t,r,i)}function $o(t,e){const n=[];for(const i of e)if(!(i.team!==t[0]?.team||t.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,Xe(i.vehicle.kind)+.5);n.push({...k(s.x,s.z),clearance:o}),s!==r&&n.push({...k(r.x,r.z),clearance:o})}else for(const r of N(i)){const s=r.route.at(-1)??r;n.push({...k(s.x,s.z),clearance:s===r?.82:.95})}return n}function e0(t,e,n,i,r=[]){const s=Array.isArray(t)?t:[t];if(!Pf(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>Oe(n).bound||n.some(a=>a.hp>0&&a.kind==="house"&&mi(e,a)))return;const o=$o(s,r);return s.flatMap((a,l)=>df(a,t0(a,e,l,n),n,o).map(({dest:c})=>({squad:a.id,dest:c,quality:Qp(c,a.team,i,n)})))}function Pf(t){return t.length>0&&t.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&N(e).length>0)}function t0(t,e,n,i){if(n===0||i.some(l=>l.kind==="wall"&&l.hp>0&&T(l,e)<3.8))return e;const r=Y(t).z-e.z,s=Math.abs(r)>1?Math.sign(r):t.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*n;return Math.abs(a)<=Oe(i).bound?k(e.x,a):k(e.x,e.z-s*o*n)}function Dh(t,e,n,i=[]){const r=$o(t,i);t.forEach((s,o)=>ct(s,t0(s,e,o,n),n,s.byRush,r))}function av(t){const e=new Map;for(const n of t.shells)n.kind==="barrage"&&n.age>0&&e.set(`${n.from.x}/${n.from.z}`,n.from);return[...e.values()]}function lv(t,e,n){const i=Y(e),r=En+(e.vehicle?.passenger!=null?6.5:0),s=n.reduce((p,v)=>!p||T(i,v)<T(i,p)?v:p,void 0);if(!t.level||!s||T(i,s)>=r)return!1;const o=p=>n.every(v=>T(p,v)>r),a=e.vehicle?Xe(e.vehicle.kind):.32,l=e.vehicle?Er(t.blocks,e.vehicle.kind):t.blocks;if(!e.vehicle?.repair&&N(e).every(p=>{const v=p.route.at(-1)??p;return o(v)&&gt(v,l,a)}))return!0;const c=$o([e],t.squads),h=c.map(p=>({...p,clearance:(p.clearance??.95)+(e.vehicle?a:0)})),f=Math.atan2(i.x-s.x,i.z-s.z),d=[];for(const p of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let v=0;v<16;v++){const x=f+v*Math.PI/8,g=k(Math.round(s.x+p*Math.sin(x)),Math.round(s.z+p*Math.cos(x)));o(g)&&gt(g,l,a)&&!Tl(g,h)&&d.push(g)}d.sort((p,v)=>T(i,p)-T(i,v));for(const p of d.slice(0,8)){const v=ei(i,p,l,a);if(!(!v.length||T(v.at(-1),p)>.01))return ct(e,p,t.blocks,!1,[...c,...n.map(x=>({...x,clearance:En+.25}))]),!0}return e.vehicle&&(ct(e,i,t.blocks),e.men[0].route=[]),!0}function oa(t){const e=t.vehicle;return t.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function n0(t,e,n,i){const r=t.nodes[i];return i>=2&&r.z*(n?-1:1)>0&&r.owner!==n&&!r.contested&&e.some(([s,o])=>s===i&&Ut(t,n,o)||o===i&&Ut(t,n,s))}function i0(t,e){return k(t.x,t.z+e*1.1)}function Uh(t,e,n){const i=t.supply,r=e.team,s=r?-1:1,{links:o}=Oe(t.blocks),a=Y(e);if(!o)return k(i.nodes[2].owner!==r?i.nodes[2].x:i.nodes[4].x,s*5);const l=i.nodes.filter((c,h)=>n0(i,o,r,h)).sort((c,h)=>T(a,c)-T(a,h));for(const c of l){const h=i0(c,s);if(n.some(d=>T(d,h)<.01))continue;const f=Di(a,h,t.blocks,"carrier",Xe("carrier"));if(f.length&&T(f.at(-1),h)<1.5)return h}}function cv(t,e){Wg(t,e);for(const u of t.side(e))u.engineer&&rl(t,u,t.contacts(e));const n=t.supply,i=n.teams[e],r=t.side(e),s=e?-1:1,o=rv(t,e);Jp(t,e);const a=r.filter(u=>u.vehicle),l=r.filter(u=>!u.vehicle&&!u.mortar&&!u.atGun),c=(r.some(u=>u.mortar)?kt.ammo*3:0)+(r.some(u=>u.atGun)?wt.ammo*3:0);if(t.level>0&&i.ammo>=bn.barrage.ammo+c&&(i.nextBarrage??0)<=t.time){const u=o.flatMap(N),m=r.flatMap(N),_=u.filter(y=>y.walk<.35&&!m.some(M=>T(y,M)<En+.2)).map(y=>({m:y,count:u.filter(M=>T(y,M)<4&&M.walk<.35).length})).sort((y,M)=>M.count-y.count)[0];_&&_.count>=4&&Jt(t,e,"barrage",void 0,_.m)}if(!i.queue&&t.level>0&&a.length===1&&l.length>=2&&i.produced===0){const u=(Math.imul(t.seed^e*9973,48271)>>>0)%3,m=o.some(y=>y.vehicle)?"light":["carrier","light","scout"][u],_=!Ut(n,e,e)||a[0].men[0].hp<70||oa(a[0])?bn.repair.fuel:0;i.fuel-bn[m].fuel>=_?Jt(t,e,m):i.fuel-bn.scout.fuel>=_&&Jt(t,e,"scout")}if(!i.queue&&t.level&&a.length===1&&l.length>=2&&l.some(u=>T(Y(u),Ln(n)[e])<11)&&i.produced>0&&Jt(t,e,"carrier"),i.queue||t.level>0&&t.time>30&&l.length>=2&&i.ammo>=wt.ammo*3&&o.some(u=>u.vehicle)&&!t.squads.some(u=>u.team===e&&u.atGun&&u.men.some(m=>m.hp>0))&&Jt(t,e,"atGun"),i.queue||t.level>0&&t.time>30&&l.length>=2&&!t.squads.some(u=>u.team===e&&u.engineer&&u.men.some(m=>m.hp>0))&&(a.some(u=>u.men[0].hp<90&&li(n,e,u.men[0]))||t.time>65)&&i.men>=bn.engineer.men+20&&Jt(t,e,"engineer"),!i.queue){const u=t.level>0&&!a.length&&l.length>=2,m=u&&i.fuel>48&&Ut(n,e,4)&&l.length>=3;if(!(u&&(t.breakthrough||o.some(y=>y.vehicle))&&!Jt(t,e,Xm(t.armies[e])))&&(!u||Jt(t,e,"armor")&&!m)){const y=t.level>0&&l.length>=2&&!t.squads.some(b=>b.team===e&&b.mg&&b.men.some(w=>w.hp>0))&&o.some(b=>!b.vehicle),M=t.level>0&&t.time>35&&i.ammo>=30&&l.some(b=>b.mg)&&o.some(b=>!b.vehicle)&&!r.some(b=>b.mortar);Jt(t,e,y?"mg":M?"mortar":"infantry")}}t.level&&r.some(u=>u.stress>.6||u.morale<.35)&&Jt(t,e,"rally"),t.level&&l.length>=3&&i.ammo>60&&Jt(t,e,"drill");const h=av(t),f=new Set(r.filter(u=>lv(t,u,h)).map(u=>u.id)),d=new Map;for(const u of r.filter(m=>m.atGun))f.has(u.id)||(N(u).length<u.men.length&&li(n,e,Y(u))&&Jt(t,e,"replace",u),ff(t,u,o));for(const u of r.filter(m=>m.mortar))f.has(u.id)||(N(u).length<u.men.length&&li(n,e,Y(u))&&Jt(t,e,"replace",u),pf(t,u,o));const{links:p}=Oe(t.blocks),v=a.filter(u=>u.vehicle?.kind==="carrier");for(const u of v){if(f.has(u.id))continue;const m=Y(u),_=p?v.filter(b=>b!==u&&!f.has(b.id)&&t.time<b.holdUntil&&(b.vehicle.passenger!=null||l.some(w=>w.boarding===b.id&&t.time<w.deadline))).map(b=>b.goal):[],y=u.vehicle.passenger;if(y!=null){const b=o.some(w=>T(m,Y(w))<13);if(p&&!b&&t.time<u.holdUntil){const w=n.nodes.findIndex((C,S)=>S>=2&&C.z*s>0&&T(u.goal,i0(C,s))<.01);if(w>=0&&!n0(n,p,e,w)){const C=Uh(t,u,_);if(C){ct(u,C,t.blocks);continue}u.holdUntil=t.time}}if(b||T(m,u.goal)<4||t.time>=u.holdUntil){if(u.men[0].route=[],!Cf(t,u)&&b){const w=t.squads[y],C=Y(w);h.every(S=>T(C,S)>En+8)&&Kl(t,w,o,C,!0)}}else u.men[0].route.length||ct(u,u.goal,t.blocks);continue}const M=l.find(b=>!f.has(b.id)&&T(Y(b),m)<11&&T(m,Ln(n)[e])<10&&b.boarding==null&&(!t.level||N(b).length>(b.mg?1:2)));if(M&&!l.some(b=>b.boarding===u.id)){const b=Uh(t,u,_);if(b&&!Zp(t,u,M)){u.goal=b;const w=st(_e(u),"carrier").speed;u.holdUntil=t.time+(p?Math.max(32,24+T(m,b)/w*1.8):32)}}}const x=new Set;for(const u of l){const m=u.fordTask;m&&cf(t,u,o),m&&(m.until<=t.time||n.nodes[m.index].owner===e||!Ut(n,e,e)||u.boarding!=null||u.house!=null||N(u).length<3)&&(m.until<=t.time&&(u.fordAvoid={index:m.index,until:t.time+10}),u.fordTask=void 0)}let g=!1;for(const u of[...l,...a]){let m=function(L){(u.vehicle?.traffic||u.marchContact)&&T(u.goal,L)<1.35||(T(u.goal,L)>1.35||!N(u).some(I=>I.route.length)&&T(_,L)>4.3)&&ct(u,L,t.blocks,t.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&N(u).length>=3&&T(_,L)>7&&o.length>0&&!t.shells.some(I=>I.kind==="barrage"&&I.age>0&&T(_,I.from)<En))};if(f.has(u.id)||u.boarding!=null||u.vehicle?.passenger!=null||l.some(L=>L.boarding===u.id)||(u.vehicle&&(u.vehicle.facing=void 0),u.engineer&&rl(t,u,o)))continue;const _=Y(u),y=o.slice().sort((L,I)=>T(_,Y(L))-T(_,Y(I)))[0];if(t.level&&u.vehicle&&(u.men[0].hp<64||oa(u))&&_f(t,u)&&!o.some(L=>T(Y(L),_)<14)&&Jt(t,e,"repair",u),t.level&&li(n,e,_)&&(!u.vehicle&&N(u).length<u.men.length&&Jt(t,e,"replace",u),u.vehicle&&(u.men[0].hp<64||oa(u))&&Jt(t,e,"repair",u)&&i.fuel>=bn.repair.fuel&&t.side(e).some(I=>I.engineer))){u.men[0].route=[],u.goal=Y(u),u.vehicle.speed=0,u.vehicle.coverMove=void 0;continue}const M=!u.vehicle&&N(u).length<=(u.mg?1:2);if(t.level&&r.length>1&&M&&u.house==null&&li(n,e,_)){xn(u);for(const L of N(u))L.route=[];u.goal=_;continue}if(u.vehicle?.repair||iv(t,u,o)||t.level&&u.stress>.65&&li(n,e,_)&&N(u).length<3)continue;if(t.level&&r.length>1&&(u.vehicle?(u.men[0].hp<32||oa(u)&&(!y||T(_,Y(y))>st(_e(u),u.vehicle.kind).range+2))&&i.fuel>=bn.repair.fuel:M)&&!li(n,e,_)){u.marchContact=void 0,m(n.nodes[e].owner===e&&!n.nodes[e].contested?n.nodes[e]:Ln(n)[e]),u.forceMarch=!0,u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&t.level&&u.boarding==null&&u.house==null&&N(u).length>=2){const L=Tr(u),I=o.find(U=>!U.vehicle&&N(U).some(B=>T(L,B)<22.5&&ot(L,B,t.blocks)));if(I){for(const B of N(u))B.route=[];xn(u),u.goal=_,u.target=I.id;const U=N(I).filter(B=>T(L,B)<22.5&&ot(L,B,t.blocks));U.some(B=>Gs(u.axis,L,B))||Ja(u,U[0]);continue}}if(Qa(t,u,o))continue;if(t.level&&u.vehicle?.kind==="heavy"){const L=o.filter(I=>I.vehicle?.kind==="destroyer"&&ot(_,Y(I),t.blocks)).sort((I,U)=>T(_,Y(I))-T(_,Y(U)))[0];if(L){const I=Y(L),U=T(_,I),B=st(_e(u),"heavy").range-5;U>B+.5?ct(u,k(I.x+(_.x-I.x)*B/U,I.z+(_.z-I.z)*B/U),t.blocks):(u.men[0].route=[],u.goal=_),u.vehicle.facing=Math.atan2(I.x-_.x,I.z-_.z),u.target=L.id;continue}}if(u.vehicle?.kind==="destroyer"){const L=o.filter(I=>I.vehicle&&ot(_,Y(I),t.blocks)).sort((I,U)=>T(_,Y(I))-T(_,Y(U)))[0];if(L){const I=Y(L),U=T(_,I);if(U>.1&&U<st(_e(u),"destroyer").range+2){const B=st(_e(u),"destroyer").range-.8;U<B-1.1?(m(k(_.x+(_.x-I.x)*(B-U)/U,_.z+(_.z-I.z)*(B-U)/U)),u.vehicle.reverse=!0):U<=B+.6?(u.men[0].route=[],u.goal=_):ct(u,k(I.x+(_.x-I.x)*B/U,I.z+(_.z-I.z)*B/U),t.blocks),u.target=L.id;continue}}}if(u.id===4+e&&u.vehicle&&(g||t.breakthrough&&t.level&&t.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&Ut(n,e,e)&&l.some(L=>L.house==null&&L.boarding==null&&!L.mg&&L.stress<=.45&&N(L).length>=3&&T(L.goal,n.nodes[3])<7))){m(k(-s*2,s*10));continue}if(t.time<u.regroupUntil&&Ut(n,e,e))continue;const b=sv(t,u,l,o,x);if(b){b.point&&m(b.point),b.target!=null&&(u.target=b.target),d.set(b.index,(d.get(b.index)??0)+1);continue}if(t.level&&!u.vehicle&&!u.mg&&u.house==null&&Ut(n,e,e)&&N(u).length>=3){const L=n.nodes.find((I,U)=>(U===2||U===4)&&I.owner===e&&T(I,_)<5.5&&el(t,I,o));if(L){const I=n.nodes.indexOf(L);d.set(I,(d.get(I)??0)+1);const U=el(t,L,o),B=N(u)[0];if(T(B,Y(U))<=Ki&&ot(B,Y(U),t.blocks)){xn(u);for(const q of N(u))q.route=[];u.goal=_,u.target=U.id}else m(k(L.x,s*2.7));continue}}const w=ov(t,u);if(w){if(w.index!==3&&Wc(t,u,o,w.point))continue;w.index===3&&(g=!0),d.set(w.index,(d.get(w.index)??0)+1),(w.index===3||T(_,w.point)<7||!Kl(t,u,o,w.point))&&m(w.point);continue}let C=-1/0,S=3;n.nodes.forEach((L,I)=>{let U=0;I===e?U=Ut(n,e,I)?-30:100:I===1-e?U=t.level===2&&n.nodes.slice(2).filter(q=>q.owner===e).length>=2&&L.owner!==e?35:-50:(U=L.owner===e?4:L.owner===-1?32:40,u.vehicle?.kind==="scout"&&I!==3&&(U+=10),I===3&&(U+=t.level?5:14),t.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&I===3&&L.owner===-1&&l.some(q=>T(q.goal,L)<7)&&(U+=12),Na(n,I)==="fuel"&&!a.length&&(U+=6),t.level===2&&I!==3&&Math.sign(L.x)===Math.sign(_.x)&&Math.abs(_.x)>3&&(U+=5),t.level===2&&Na(n,I)==="ammo"&&i.ammo<25&&(U+=5),t.level===2&&L.owner===e&&o.some(q=>T(Y(q),L)<10)&&(U+=21),u.vehicle&&l.some(q=>T(q.goal,L)<7)&&!a.some(q=>q!==u&&T(q.goal,L)<8)&&(U+=t.level?20:0));const B=Oe(t.blocks).links;if(B&&L.owner!==e&&I>=2){const q=B.some(([W,Q])=>W===I&&Ut(n,e,Q)||Q===I&&Ut(n,e,W));U+=q?22:-18,Na(n,I)==="victory"&&(U+=8)}L.contested&&(U+=13),u.fordAvoid?.index===I&&u.fordAvoid.until>t.time&&(U-=100),U-=T(L,_)*.51*Math.min(1,144/Oe(t.blocks).extent),U-=(d.get(I)??0)*(t.level?24:11),t.level===2&&(U-=o.filter(q=>T(Y(q),L)<8).length*3),T(u.goal,L)<4.5&&(U+=7),U>C&&(C=U,S=I)}),d.set(S,(d.get(S)??0)+1);const E=n.nodes[S];(S===2||S===4)&&Wc(t,u,o,E)||Kp(t,u,o,S)||wg(t,u,o,E)||Kl(t,u,o,E)||(u.vehicle&&S>=2&&l.some(L=>T(L.goal,E)<7)&&E.owner!==1-e?m(k(E.x,E.z+s*6)):m(k(E.x+s*(d.get(S)-1)*1.5,E.z+s*1.1)),y&&(u.target=o.find(L=>L.vehicle&&u.vehicle)?.id??y.id))}}function Lo(t,e,n){const i=t.port;if(i){const s=n[i.index];if(s?.hp>0&&(e.z-t.z)*i.sign>0)return s.hp>130?.76:.48}let r=T(t,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=k(t.x+s*(e.x-t.x)/r,t.z+s*(e.z-t.z)/r);for(let a of wl(o,n,.08))if(mi(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function on(t,e,n){return e.some(i=>N(i).some(r=>T(r,t)<sf(i.vehicle?.kind)&&!mv(r,t,n)&&ot(r,t,n)))}class If{constructor(e,n=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=Oe(e).id){this.blocks=e,this.player=n,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,ks(e,c);const h=Oe(e);for(const f of this.squads){const p=(f.team?-1:1)*(h.hub+(f.id%2?7:4)),v=p-f.men[0].z;for(const x of f.men)x.z+=v;f.goal.z=p,f.army=l[f.team];for(const x of f.men)x.ammo=Os[f.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=Ug(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(tl(0,4,4,h.hub+5,a?"destroyer":"armor",l[0]),tl(1,5,-4,-h.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[Ri(0,0,19,0),Ri(0,-5,22,1),Ri(1,0,-19,2),Ri(1,5,-22,3)];side(e){return this.squads.filter(n=>n.team==e&&N(n).length)}contacts(e){const n=this.side(e);return this.side(1-e).map(i=>({...i,men:N(i).filter(r=>on(r,n,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&on(i.retrieval,n,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,n){return N(e).some(i=>on(i,this.side(n),this.blocks))}think(e){if(this.annihilation)return nv(this,e);if(this.supply)return cv(this,e);let n=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.engineer&&rl(this,o,n))continue;if(o.atGun){ff(this,o,n);continue}if(o.mortar){pf(this,o,n);continue}if(o.vehicle){_g(this,o);continue}let a=Y(o),l=n.slice().sort((f,d)=>T(Y(f),a)-T(Y(d),a))[0],c=!1,h=k(0,r*1.6);this.level&&s>0&&(h=k(-6*r,6*r)),this.level&&s===0&&this.time<4&&(h=k(1*r,5*r)),s>0&&this.level&&l&&N(o).length<=2&&i.length>1&&this.time<36?(h=k(0,r*(Oe(this.blocks).hub+3)),c=!0):this.level==2&&l&&s>0&&this.time<30&&Lo(Y(l),a,this.blocks)>0?h=k(Oe(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(h=k(2*r,r*2)),c&&(o.marchContact=void 0),!(o.marchContact&&T(o.goal,h)<1.1)&&(T(o.goal,h)>1.1||!N(o).some(f=>f.route.length)&&T(a,h)>3)&&ct(o,h,this.blocks),c&&(o.forceMarch=!0),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),Yg(this);for(const s of Tg(this.squads,this.blocks,e))this.revision++,this.shots.push({from:k(s.x,s.z),to:k(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});Ah(this),Ih(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(xg(this,s),!1)),Ah(this);const n=Math.round(this.time*20)%2;for(let s of[...this.side(n),...this.side(1-n)]){if(s.vehicle){N(s).length&&vg(this,s,e);continue}if(ug(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.engineer?.job||s.engineer?.work)continue;if(s.atGun){Eg(this,s,e);continue}if(s.mortar){Ig(this,s,e);continue}$g(this,s),s.mg&&(ev(s,this.blocks,this.squads),tv(s,e));const o=ig(s,e),a=this.side(1-s.team).map(l=>({f:l,men:N(l)}));for(let l of N(s)){const c=l===o,h=c?Rl:Os[_e(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,d,p;for(let{f:m,men:_}of a)for(let y of _){if(y.hp<=0||c&&!Gs(s.axis,l,y))continue;let M=T(l,y),b=M-(s.target==m.id?35:0);m.vehicle&&(s.mg||l!==N(s)[0]||M>Ki)||M<h.range&&b<f&&ot(l,y,this.blocks)&&(f=b,d=y,p=m)}if(!d||!p){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let v=d;if(l.angle=Math.atan2(v.x-l.x,v.z-l.z),p.vehicle){const m=Ep(p,l,Al,29,this.random);this.shots.push({from:Vc(l),to:k(v.x,v.z),kind:"rocket",muzzle:bo(l),age:0,hit:m}),m&&(s.xp+=2),l.cool=6;continue}let x=Lo(v,l,this.blocks),g=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*T(l,v))*(1-.62*s.stress)*(1-x)*Mp(v)*(1-.12*l.fatigue)*fg(s)*(c?.69:1),u=this.random()<g;if(v.alert=3.5,p.stress=Math.min(1,p.stress+(c?.108:.062)*(1-x)),u&&(v.hp-=h.damage*(1-x*.52),v.hit=.18,s.xp++),this.shots.push({from:Vc(l),muzzle:bo(l),chest:bo(v)-.1,to:k(v.x+(u?0:this.random()*2-1),v.z),age:0,hit:u}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=Hc);continue}l.cool=(h.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if(Ih(this),Fg(this,e),Hg(this,e),Kg(this),Qg(this),this.supply)return zg(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>N(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(N).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}const zi={wire:{label:"Колючая проволока",men:0,ammo:0,seconds:7,w:5,d:.4,hp:65},tankTrap:{label:"Противотанковые ежи",men:0,ammo:0,seconds:9,w:3,d:1.2,hp:250},position:{label:"Огневая позиция",men:125,ammo:0,seconds:16,w:4,d:3,hp:400},bunker:{label:"Бункер",men:150,ammo:0,seconds:20,w:4,d:3,hp:500},cacheAmmo:{label:"Склад боеприпасов",men:200,ammo:0,seconds:20,w:2,d:2,hp:350},cacheFuel:{label:"Топливный склад",men:200,ammo:0,seconds:20,w:2,d:2,hp:350},mine:{label:"Противопехотная мина",men:0,ammo:30,seconds:8,w:1,d:1,hp:1},atMine:{label:"Противотанковая мина",men:0,ammo:50,seconds:8,w:1,d:1,hp:1},demo:{label:"Подрывной заряд",men:0,ammo:60,seconds:10,w:1,d:1,hp:1}},Vs=t=>t.fieldEngineering??={devices:[],smoke:[]},uv=t=>t in zi?zi[t].label:{cut:"Кусачки",disarm:"Разминирование",repairBuilding:"Ремонт здания",salvage:"Сбор обломков",recrew:"Занять орудие"}[t],jc=t=>t.maxHp??(t.facility?{hq:700,barracks:450,support:500,motor:650}[t.facility]:t.fieldwork!=null?140:t.kind==="house"?300:140);function Dl(t,e){return!e.engineer||N(e).length<2||t.winner>=0?"Нужны два инженера":e.house!=null||e.carrier!=null||e.boarding!=null?"Сначала выйдите из дома или БТР":e.stress>=.65||N(e).some(n=>n.hit>0)?"Расчёт под огнём":e.engineer.job||e.engineer.work||e.engineer.building!=null?"Инженеры заняты":""}function r0(t,e){return e==="position"||e==="tankTrap"?t.army===0:e==="bunker"?t.army===1:e==="demo"?t.army===2:!0}function s0(t,e,n,i){const r=zi[n],s=Oe(t.blocks);if(!Number.isFinite(i.x+i.z)||Math.max(Math.abs(i.x)+r.w/2,Math.abs(i.z)+r.d/2)>s.bound)return"За границей карты";if(s.river&&Math.abs(i.z)<4.5+r.d/2)return"Не перекрывайте переправу";if(!gt(i,t.blocks,Math.max(r.w,r.d)/2+.4)||Xo(i.x,i.z,1,s))return"Нужна свободная сухая земля";if(!on(i,t.side(e.team),t.blocks))return"Нужна видимая область";if(t.supply?.nodes.some(o=>T(o,i)<4)&&!n.startsWith("cache"))return"Не перекрывайте флаг";if(t.squads.some(o=>N(o).some(a=>T(a,i)<Math.max(r.w,r.d)/2+.6)))return"Отведите подразделение от площадки";if(t.squads.some(o=>o.engineer?.work&&T(o.engineer.work.point,i)<4))return"Рядом уже идут работы";if(n.startsWith("cache")){const o=t.supply?.nodes.findIndex(a=>T(a,i)<9&&a.owner===e.team&&!a.contested);if(o==null||o<0||!Ut(t.supply,e.team,o))return"Нужен свой связанный сектор: до 9 м";if(t.blocks.some(a=>a.hp>0&&a.fieldType?.startsWith("cache")&&T(a,t.supply.nodes[o])<10))return"У сектора уже есть склад"}return""}function o0(t,e,n,i=4){if(N(e).filter(o=>T(o,n)<6).length>=2){for(const o of N(e))o.route=[];return!0}const s=[k(n.x+i,n.z),k(n.x-i,n.z),k(n.x,n.z+i),k(n.x,n.z-i)].sort((o,a)=>T(Y(e),o)-T(Y(e),a)).find(o=>gt(o,t.blocks,.6)&&T(ei(Y(e),o,t.blocks).at(-1)??Y(e),o)<1.2);return s?(ct(e,s,t.blocks),!0):!1}function fv(t,e,n,i){const r=Dl(t,e);if(r)return r;if(!t.supply)return"Нужно снабжение";if(!r0(e,n))return"Другая специализация армии";if(t.blocks.filter(c=>c.fieldOwner===e.team).length+Vs(t).devices.filter(c=>c.team===e.team).length+t.squads.filter(c=>c.team===e.team&&c.engineer?.work&&c.engineer.work.kind in zi).length>=64)return"Лимит полевых работ: 64 за бой";const s=s0(t,e,n,i);if(s)return s;const o=zi[n],a=t.supply.teams[e.team],l=n==="atMine"&&e.army===0?10:o.ammo;return a.men<o.men||a.ammo<l?"Не хватает ресурсов":o0(t,e,i,Math.max(o.w,o.d)/2+1.5)?(a.men-=o.men,a.ammo-=l,e.engineer.work={kind:n,point:k(i.x,i.z),progress:0,men:o.men,ammo:l,seconds:o.seconds},""):"Нет пути к площадке"}function xo(t,e){const n=e.engineer?.work;n&&(t.supply&&(t.supply.teams[e.team].men+=n.men,t.supply.teams[e.team].ammo+=n.ammo),e.engineer.work=void 0)}function Eo(t,e,n,i){const r=Dl(t,e);if(r)return r;let s;if(n==="disarm"){const o=Vs(t).devices[i];if(!o?.active||o.team===e.team||!(o.revealed&1<<e.team))return"Нужна обнаруженная вражеская мина";if(e.engineer.equipment!=="sweeper")return"Нужен миноискатель";s=o}else if(n==="salvage"||n==="recrew"){const o=t.squads[i];if(!o||N(o).length)return"Нужен брошенный объект";if(n==="salvage"?!o.vehicle:!o.atGun&&!o.mortar&&!o.mg)return"Неподходящая цель";if(o.salvaged)return"Объект уже разобран";if(n==="recrew"&&gf(t,e.team)+4-(N(e).length===2?4:0)>mf)return"Лимит армии";s=o.men[0]}else{const o=t.blocks[i];if(!o||o.hp<=0||n!=="repairBuilding"&&!on(o,t.side(e.team),t.blocks))return"Нужен видимый объект";if(n==="cut"&&o.kind!=="fence")return"Укажите проволоку или ограду";if(n==="cut"&&e.engineer.equipment!=="sweeper")return"Нужен комплект разминирования";if(n==="repairBuilding"&&(o.fieldOwner??o.owner??o.fieldwork)!==e.team)return"Нужно своё здание или укрепление";if(n==="repairBuilding"&&o.unfinished)return"Сначала завершите строительство";if(n==="repairBuilding"&&o.hp>=jc(o))return"Ремонт не требуется";s=o}return n!=="repairBuilding"&&!on(s,t.side(e.team),t.blocks)?"Нужна видимая цель":t.squads.some(o=>o.engineer?.work?.kind===n&&o.engineer.work.target===i)?"У цели уже работают инженеры":o0(t,e,s)?(e.engineer.work={kind:n,target:i,point:k(s.x,s.z),progress:0,men:0,ammo:0,seconds:n==="cut"?4:n==="repairBuilding"?1:n==="recrew"?5:6},""):"Нет пути к объекту"}function a0(t,e){e.active=!1,yp(t,e,e.kind==="demo"?450:80);for(const n of t.squads)for(const i of N(n)){const r=e.kind==="demo"?5:3,s=T(i,e);if(s>=r)continue;const o=e.kind==="demo"?130:n.vehicle?e.kind==="atMine"?t.armies[e.team]===0?28:85:15:70;i.hp=Math.max(0,i.hp-o*(1-s/r)),i.hit=.5,n.stress=Math.min(1,n.stress+.6),n.vehicle&&e.kind==="atMine"&&(n.vehicle.tracks=!0)}t.shots.push({from:k(e.x,e.z),to:k(e.x+.1,e.z+.1),hit:!0,age:0,kind:"cannon"})}function hv(t,e){if(t.winner>=0)return"Бой завершён";const n=Vs(t).devices.filter(i=>i.team===e&&i.kind==="demo"&&i.active&&i.armedAt<=t.time);if(!n.length)return"Нет готовых зарядов";for(const i of n)a0(t,i);return""}function l0(t,e,n){const i=Dl(t,e);if(i)return i;if(!t.supply)return"Нужно снабжение";if(e.engineer.equipment)return"Комплект уже установлен";if(n==="flamer"&&e.army===0)return"Огнемёт доступен немецким и советским инженерам";const r=n==="sweeper"?30:60;return t.supply.teams[e.team].ammo<r?"Не хватает боеприпасов":(t.supply.teams[e.team].ammo-=r,e.engineer.equipment=n,"")}function dv(t,e,n,i,r){const s=Dl(t,e);if(s)return s;if(!t.supply||!Number.isFinite(i.x+i.z)||T(Y(e),i)>25||!on(i,t.side(e.team),t.blocks))return"Нужна видимая цель до 25 м";if((e.engineer.nextSpecial??0)>t.time)return"Способность восстанавливается";if(n==="aid"?e.army!==1||Co(e)<1:e.army!==0)return n==="aid"?"Нужны пионеры с первым рангом":"Способность тылового эшелона США";const o=r==null?void 0:t.squads[r];if(n!=="smoke"&&(!o||!N(o).length||o.vehicle||(n==="aid"?o.team!==e.team:o.team===e.team)))return"Выберите подходящий пехотный отряд";const a=n==="smoke"?15:n==="volley"?20:10;return t.supply.teams[e.team].ammo<a?"Не хватает боеприпасов":(t.supply.teams[e.team].ammo-=a,e.engineer.nextSpecial=t.time+30,n==="smoke"?(Vs(t).smoke.push({...k(i.x,i.z),radius:5,until:t.time+18}),t.revision++):(e.engineer.specialUntil=t.time+(n==="aid"?10:15),e.engineer.specialTarget=o.id,e.engineer.specialKind=n),"")}function pv(t,e){t.supply&&(t.supply.forward=t.blocks.filter(r=>r.hp>0&&r.upgrade==="reinforce").map(r=>({...k(r.x,r.z),team:r.fieldOwner})));for(const r of t.squads){const s=r.engineer?.work;if(!s)continue;if(s.cancelled||N(r).length<2||r.house!=null||r.carrier!=null||r.boarding!=null||r.stress>=.65||N(r).some(a=>a.hit>0)||r.engineer.job||r.engineer.building!=null){xo(t,r);continue}const o=N(r).filter(a=>T(a,s.point)<6);if(o.length<2){N(r).some(a=>a.route.length)||xo(t,r);continue}for(const a of o)a.route=[],a.reload=(t.time*2+a.fireteam*.4)%2.6;if(s.kind==="repairBuilding"){const a=t.blocks[s.target];if(!a||a.hp<=0||(a.fieldOwner??a.owner??a.fieldwork)!==r.team){xo(t,r);continue}const l=Po(a);a.hp=Math.min(jc(a),a.hp+e*o.length*8),Po(a)!==l&&t.revision++,a.hp>=jc(a)&&(r.engineer.work=void 0);continue}if(s.progress+=e*o.length/4,!(s.progress<s.seconds)){if(s.kind in zi){const a=s.kind,l=zi[a];if(a==="mine"||a==="atMine"||a==="demo"){const c=Vs(t).devices;c.push({...s.point,id:c.length,team:r.team,kind:a,active:!0,armedAt:t.time+2,revealed:1<<r.team})}else{const c=r.engineer.work;r.engineer.work=void 0;const h=s0(t,r,a,s.point);if(r.engineer.work=c,h){xo(t,r);continue}t.blocks.push({...s.point,w:l.w,d:l.d,hp:l.hp,maxHp:l.hp,kind:a==="wire"?"fence":a==="bunker"||a==="position"?"house":"wall",fieldOwner:r.team,fieldType:a}),t.revision++}}else if(s.kind==="disarm"){const a=Vs(t).devices[s.target];a?.active&&(a.active=!1)}else if(s.kind==="cut"){const a=t.blocks[s.target];a?.kind==="fence"&&(a.hp=0,t.revision++)}else if(s.kind==="salvage"){const a=t.squads[s.target];a?.vehicle&&!N(a).length&&!a.salvaged&&(a.salvaged=!0,t.supply&&(t.supply.teams[r.team].men+=30,t.supply.teams[r.team].fuel+=5))}else if(s.kind==="recrew"){const a=t.squads[s.target];if(a&&!N(a).length&&!a.salvaged&&N(r).length>=2){const l=N(r).slice(0,2);for(let c=0;c<2;c++){const h=l[c],f=a.men[c];Object.assign(f,h,{x:s.point.x+c*.4,z:s.point.z,route:[],port:void 0}),h.hp=0}a.team=r.team,a.army=r.army,a.strength=2,a.gunner=0,a.target=-1,a.house=void 0,a.inside=!1,a.setup=0,a.goal=Y(a),a.belt=0,a.retrieval=void 0,a.atGun&&(a.atGun.setup=0),a.mortar&&(a.mortar.setup=0,a.mortar.aim=void 0),r.strength=N(r).length}}r.engineer.work=void 0}}const n=t.fieldEngineering;if(!n)return;const i=n.smoke.length;n.smoke=n.smoke.filter(r=>r.until>t.time),n.smoke.length!==i&&t.revision++,u0(t.blocks,n.smoke);for(const r of n.devices){if(!r.active)continue;for(const o of[0,1])t.side(o).some(a=>a.engineer?.equipment==="sweeper"&&a.carrier==null&&a.house==null&&N(a).some(l=>T(l,r)<10)&&ot(Y(a),r,t.blocks))&&(r.revealed|=1<<o);if(r.kind==="demo"||r.armedAt>t.time)continue;!t.side(1-r.team).some(o=>o.engineer?.equipment==="sweeper"&&o.carrier==null&&o.house==null&&N(o).some(a=>T(a,r)<5))&&t.side(1-r.team).some(o=>(r.kind!=="atMine"||o.vehicle)&&o.carrier==null&&N(o).some(a=>T(a,r)<(o.vehicle?2:.9)))&&a0(t,r)}}const c0=new WeakMap;function u0(t,e){c0.set(t,e)}const f0=t=>c0.get(t)??[];function mv(t,e,n){return T(t,e)<2.5?!1:f0(n).some(i=>{const r=e.x-t.x,s=e.z-t.z,o=Math.max(0,Math.min(1,((i.x-t.x)*r+(i.z-t.z)*s)/(r*r+s*s)));return Math.hypot(t.x+o*r-i.x,t.z+o*s-i.z)<i.radius})}function gv(t,e){for(const n of t.side(0).concat(t.side(1))){const i=n.engineer;if(!i||n.carrier!=null||n.house!=null||i.job||i.work||i.building!=null)continue;if(i.specialTarget!=null&&(i.specialUntil??0)>t.time&&n.stress<.65){const s=t.squads[i.specialTarget];if(s&&N(s).length&&T(Y(n),Y(s))<25&&on(Y(s),t.side(n.team),t.blocks))if(i.specialKind==="aid")for(const o of N(s))o.hp=Math.min(100,o.hp+e*3);else ot(Y(n),Y(s),t.blocks)&&(s.stress=Math.min(1,s.stress+e*.16))}if(i.equipment!=="flamer"||(i.nextFlame??0)>t.time||n.stress>=.65||!t.supply||t.supply.teams[n.team].ammo<1)continue;const r=t.contacts(n.team).find(s=>!s.vehicle&&T(Y(s),Y(n))<9);if(r){i.nextFlame=t.time+1,t.supply.teams[n.team].ammo--;for(const s of t.side(1-n.team))for(const o of N(s))T(o,Y(r))<3&&T(o,Y(n))<10&&on(o,t.side(n.team),t.blocks)&&(o.hp=Math.max(0,o.hp-25),o.hit=.3,s.stress=Math.min(1,s.stress+.16));t.shots.push({from:k(Y(n).x,Y(n).z),to:Y(r),hit:!0,age:0,kind:"flame"})}}for(const n of t.blocks)if(n.hp>0&&n.fieldType&&n.upgrade){const i=n.fieldOwner,r=k(n.x,n.z+(i?1:-1)*(n.d/2+.25));if(n.upgrade==="medical"){for(const s of t.side(i))if(!s.vehicle&&T(Y(s),n)<8)for(const o of N(s))o.hp=Math.min(100,o.hp+e*2)}if(n.upgrade==="mg"&&(n.nextShot??0)<=t.time&&t.supply&&t.supply.teams[i].ammo>=1){const s=t.contacts(i).find(o=>!o.vehicle&&T(Y(o),n)<25&&ot(r,Y(o),t.blocks));if(s){n.nextShot=t.time+.4,t.supply.teams[i].ammo--;const o=N(t.squads[s.id])[0];o.hp=Math.max(0,o.hp-8),t.squads[s.id].stress=Math.min(1,t.squads[s.id].stress+.12),t.shots.push({from:r,to:k(o.x,o.z),hit:!0,age:0})}}}}function vv(t,e,n,i){const r=t.blocks[n];return!r||r.hp<=0||r.fieldOwner!==e||!["bunker","position"].includes(r.fieldType??"")?"Нужна своя огневая позиция или бункер":r.upgrade?"Улучшение уже установлено":r.fieldType==="position"&&i!=="mg"?"Это улучшение бункера":!t.supply||t.supply.teams[e].ammo<60?"Нужно 60 боеприпасов":(t.supply.teams[e].ammo-=60,r.upgrade=i,t.revision++,"")}function xv(t,e){let n=0,i=0;for(const r of t.blocks)if(r.hp>0&&r.fieldOwner===e&&r.fieldType?.startsWith("cache")){const s=t.supply.nodes.findIndex(o=>T(o,r)<10&&o.owner===e&&!o.contested);s>=0&&Ut(t.supply,e,s)&&(r.fieldType==="cacheAmmo"?n+=5/60:i+=3/60)}return{ammo:n,fuel:i}}function _v(t,e,n){if(!e.engineer||!t.supply||e.engineer?.job||e.engineer?.work||e.engineer?.building!=null)return!1;!e.engineer.equipment&&t.supply.teams[e.team].ammo>=90&&l0(t,e,"sweeper");const i=t.fieldEngineering?.devices.find(s=>s.active&&s.team!==e.team&&s.revealed&1<<e.team&&T(Y(e),s)<12);if(i&&!Eo(t,e,"disarm",i.id))return!0;const r=t.blocks.findIndex(s=>s.hp>0&&s.hp<(s.maxHp??0)&&(s.fieldOwner??s.owner??s.fieldwork)===e.team&&!s.unfinished&&T(Y(e),s)<12);return r>=0&&!n.length&&!Eo(t,e,"repairBuilding",r)}function Mv(t){document.getElementById("hud").insertAdjacentHTML("beforeend",'<section id="engineerPanel" hidden aria-label="Инженерные работы"><header><b>Инженерные работы</b><button id="closeEngineer">Закрыть</button></header><p>Выберите действие, затем место или цель на карте. Стоп прерывает работу.</p><div id="engineerChoices"></div></section>');const e=[...Object.entries(zi).map(([i,r])=>[i,`${r.label} · ${r.men?r.men+" Р":r.ammo?r.ammo+" Б":"бесплатно"}`]),["repairBuilding","Ремонт здания"],["sweeper","Миноискатель · 30 Б"],["disarm","Разминировать"],["cut","Кусачки"],["flamer","Огнемёт · 60 Б"],["detonate","Подорвать заряды"],["smoke","Дым · 15 Б"],["volley","Подавляющий огонь · 20 Б"],["aid","Первая помощь · 10 Б"],["salvage","Разобрать обломки"],["recrew","Занять брошенное орудие"],["upgrade:mg","Пулемёт позиции · 60 Б"],["upgrade:medical","Медпункт бункера · 60 Б"],["upgrade:reinforce","Пополнение у бункера · 60 Б"]],n=document.getElementById("engineerChoices");for(const[i,r]of e){const s=document.createElement("button");s.id="tool-"+i.replace(":","-"),s.dataset.tool=i,s.textContent=r,s.onclick=()=>t(i),n.append(s)}document.getElementById("closeEngineer").onclick=()=>document.getElementById("engineerPanel").hidden=!0}function yv(t,e,n){const i=document.getElementById("engineerPanel");if(n||!e?.engineer){i.hidden=!0;return}for(const r of i.querySelectorAll("[data-tool]")){const s=r.dataset.tool;r.hidden=s in zi?!r0(e,s):s==="flamer"?e.army===0:["smoke","volley"].includes(s)?e.army!==0:s==="aid"?e.army!==1:!1,s==="atMine"&&e.army===0&&(r.textContent="Лёгкая противотанковая мина · 10 Б")}}const Lf="180",bv=0,zh=1,Sv=2,Ev=0,Ul=1,wv=2,qi=3,br=0,Nn=1,Ti=2,xr=0,Us=1,Nh=2,Fh=3,kh=4,Tv=5,Hr=100,Av=101,Rv=102,Cv=103,Pv=104,Iv=200,Lv=201,Dv=202,Uv=203,$c=204,Zc=205,zv=206,Nv=207,Fv=208,kv=209,Ov=210,Bv=211,Gv=212,Hv=213,Vv=214,Kc=0,Jc=1,Qc=2,Ws=3,eu=4,tu=5,nu=6,iu=7,Df=0,Wv=1,qv=2,_r=0,Xv=1,Yv=2,jv=3,$v=4,Zv=5,Kv=6,Jv=7,h0=300,qs=301,Xs=302,ru=303,su=304,zl=306,ou=1e3,Jr=1001,au=1002,qn=1003,Qv=1004,aa=1005,di=1006,tc=1007,Qr=1008,Ni=1009,d0=1010,p0=1011,Do=1012,Uf=1013,rs=1014,Ci=1015,Zo=1016,zf=1017,Nf=1018,Uo=1020,m0=35902,g0=35899,v0=1021,x0=1022,pi=1023,zo=1026,No=1027,Nl=1028,Ff=1029,_0=1030,kf=1031,Of=1033,Fa=33776,ka=33777,Oa=33778,Ba=33779,lu=35840,cu=35841,uu=35842,fu=35843,hu=36196,du=37492,pu=37496,mu=37808,gu=37809,vu=37810,xu=37811,_u=37812,Mu=37813,yu=37814,bu=37815,Su=37816,Eu=37817,wu=37818,Tu=37819,Au=37820,Ru=37821,Cu=36492,Pu=36494,Iu=36495,Lu=36283,Du=36284,Uu=36285,zu=36286,e1=3200,t1=3201,Bf=0,n1=1,dr="",Un="srgb",Ys="srgb-linear",ol="linear",Rt="srgb",us=7680,Oh=519,i1=512,r1=513,s1=514,M0=515,o1=516,a1=517,l1=518,c1=519,Bh=35044,u1=35048,Gh="300 es",Pi=2e3,al=2001;class Ks{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hh=1234567;const wo=Math.PI/180,Fo=180/Math.PI;function Js(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[t&255]+Mn[t>>8&255]+Mn[t>>16&255]+Mn[t>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[n&63|128]+Mn[n>>8&255]+"-"+Mn[n>>16&255]+Mn[n>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ht(t,e,n){return Math.max(e,Math.min(n,t))}function Gf(t,e){return(t%e+e)%e}function f1(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function h1(t,e,n){return t!==e?(n-t)/(e-t):0}function To(t,e,n){return(1-n)*t+n*e}function d1(t,e,n,i){return To(t,e,1-Math.exp(-n*i))}function p1(t,e=1){return e-Math.abs(Gf(t,e*2)-e)}function m1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function g1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function v1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function x1(t,e){return t+Math.random()*(e-t)}function _1(t){return t*(.5-Math.random())}function M1(t){t!==void 0&&(Hh=t);let e=Hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y1(t){return t*wo}function b1(t){return t*Fo}function S1(t){return(t&t-1)===0&&t!==0}function E1(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function w1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function T1(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),v=o((i-e)/2);switch(r){case"XYX":t.set(a*h,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*h,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*h,a*c);break;case"XZX":t.set(a*h,l*v,l*p,a*c);break;case"YXY":t.set(l*p,a*h,l*v,a*c);break;case"ZYZ":t.set(l*v,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function As(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Rn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const A1={DEG2RAD:wo,RAD2DEG:Fo,generateUUID:Js,clamp:ht,euclideanModulo:Gf,mapLinear:f1,inverseLerp:h1,lerp:To,damp:d1,pingpong:p1,smoothstep:m1,smootherstep:g1,randInt:v1,randFloat:x1,randFloatSpread:_1,seededRandom:M1,degToRad:y1,radToDeg:b1,isPowerOfTwo:S1,ceilPowerOfTwo:E1,floorPowerOfTwo:w1,setQuaternionFromProperEuler:T1,normalize:Rn,denormalize:As};class at{constructor(e=0,n=0){at.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ht(this.x,e.x,n.x),this.y=ht(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ht(this.x,e,n),this.y=ht(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ko{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],v=s[o+2],x=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=v,e[n+3]=x;return}if(f!==x||l!==d||c!==p||h!==v){let g=1-a;const u=l*d+c*p+h*v+f*x,m=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){const M=Math.sqrt(_),b=Math.atan2(M,u*m);g=Math.sin(g*b)/M,a=Math.sin(a*b)/M}const y=a*m;if(l=l*g+d*y,c=c*g+p*y,h=h*g+v*y,f=f*g+x*y,g===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[n]=a*v+h*f+l*p-c*d,e[n+1]=l*v+h*d+c*f-a*p,e[n+2]=c*v+h*p+a*d-l*f,e[n+3]=h*v-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"YXZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"ZXY":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"ZYX":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"YZX":this._x=d*h*f+c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f-d*p*v;break;case"XZY":this._x=d*h*f-c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,n=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Vh.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ht(this.x,e.x,n.x),this.y=ht(this.y,e.y,n.y),this.z=ht(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ht(this.x,e,n),this.y=ht(this.y,e,n),this.z=ht(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nc=new G,Vh=new Ko;class Ke{constructor(e,n,i,r,s,o,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],v=i[8],x=r[0],g=r[3],u=r[6],m=r[1],_=r[4],y=r[7],M=r[2],b=r[5],w=r[8];return s[0]=o*x+a*m+l*M,s[3]=o*g+a*_+l*b,s[6]=o*u+a*y+l*w,s[1]=c*x+h*m+f*M,s[4]=c*g+h*_+f*b,s[7]=c*u+h*y+f*w,s[2]=d*x+p*m+v*M,s[5]=d*g+p*_+v*b,s[8]=d*u+p*y+v*w,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,p=c*s-o*l,v=n*f+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(h*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=p*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(ic.makeScale(e,n)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,n){return this.premultiply(ic.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ic=new Ke;function y0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ll(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function R1(){const t=ll("canvas");return t.style.display="block",t}const Wh={};function ko(t){t in Wh||(Wh[t]=!0,console.warn(t))}function C1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const qh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P1(){const t={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=zs(r.r),r.g=zs(r.g),r.b=zs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?ol:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ko("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ko("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ys]:{primaries:e,whitePoint:i,transfer:ol,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:qh,fromXYZ:Xh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),t}const _t=P1();function Ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function zs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let fs;class I1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fs===void 0&&(fs=ll("canvas")),fs.width=e.width,fs.height=e.height;const r=fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ll("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ji(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ji(n[i]/255)*255):n[i]=Ji(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let L1=0;class Hf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(rc(r[o].image)):s.push(rc(r[o]))}else s=rc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function rc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?I1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let D1=0;const sc=new G;class wn extends Ks{constructor(e=wn.DEFAULT_IMAGE,n=wn.DEFAULT_MAPPING,i=Jr,r=Jr,s=di,o=Qr,a=pi,l=Ni,c=wn.DEFAULT_ANISOTROPY,h=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Js(),this.name="",this.source=new Hf(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==h0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ou:e.x=e.x-Math.floor(e.x);break;case Jr:e.x=e.x<0?0:1;break;case au:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ou:e.y=e.y-Math.floor(e.y);break;case Jr:e.y=e.y<0?0:1;break;case au:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=h0;wn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,n=0,i=0,r=1){qt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],v=l[9],x=l[2],g=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,y=(p+1)/2,M=(u+1)/2,b=(h+d)/4,w=(f+x)/4,C=(v+g)/4;return _>y&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=b/i,s=w/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=b/r,s=C/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=C/s),this.set(i,r,s,n),this}let m=Math.sqrt((g-v)*(g-v)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(f-x)/m,this.z=(d-h)/m,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ht(this.x,e.x,n.x),this.y=ht(this.y,e.y,n.y),this.z=ht(this.z,e.z,n.z),this.w=ht(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ht(this.x,e,n),this.y=ht(this.y,e,n),this.z=ht(this.z,e,n),this.w=ht(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class U1 extends Ks{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);const r={width:e,height:n,depth:i.depth},s=new wn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Hf(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sr extends U1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class b0 extends wn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class z1 extends wn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mn{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ri.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ri.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ri.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),ca.subVectors(this.max,ro),hs.subVectors(e.a,ro),ds.subVectors(e.b,ro),ps.subVectors(e.c,ro),ir.subVectors(ds,hs),rr.subVectors(ps,ds),Pr.subVectors(hs,ps);let n=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Pr.z,Pr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Pr.z,0,-Pr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Pr.y,Pr.x,0];return!oc(n,hs,ds,ps,ca)||(n=[1,0,0,0,1,0,0,0,1],!oc(n,hs,ds,ps,ca))?!1:(ua.crossVectors(ir,rr),n=[ua.x,ua.y,ua.z],oc(n,hs,ds,ps,ca))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new G,new G,new G,new G,new G,new G,new G,new G],ri=new G,la=new mn,hs=new G,ds=new G,ps=new G,ir=new G,rr=new G,Pr=new G,ro=new G,ca=new G,ua=new G,Ir=new G;function oc(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Ir.fromArray(t,s);const a=r.x*Math.abs(Ir.x)+r.y*Math.abs(Ir.y)+r.z*Math.abs(Ir.z),l=e.dot(Ir),c=n.dot(Ir),h=i.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const N1=new mn,so=new G,ac=new G;class nr{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):N1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);const n=so.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(so,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(ac)),this.expandByPoint(so.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Bi=new G,lc=new G,fa=new G,sr=new G,cc=new G,ha=new G,uc=new G;class Vf{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Bi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,n),Bi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){lc.copy(e).add(n).multiplyScalar(.5),fa.copy(n).sub(e).normalize(),sr.copy(this.origin).sub(lc);const s=e.distanceTo(n)*.5,o=-this.direction.dot(fa),a=sr.dot(this.direction),l=-sr.dot(fa),c=sr.lengthSq(),h=Math.abs(1-o*o);let f,d,p,v;if(h>0)if(f=o*l-a,d=o*a-l,v=s*h,f>=0)if(d>=-v)if(d<=v){const x=1/h;f*=x,d*=x,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(lc).addScaledVector(fa,d),p}intersectSphere(e,n){Bi.subVectors(e.center,this.origin);const i=Bi.dot(this.direction),r=Bi.dot(Bi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,n,i,r,s){cc.subVectors(n,e),ha.subVectors(i,e),uc.crossVectors(cc,ha);let o=this.direction.dot(uc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;sr.subVectors(this.origin,e);const l=a*this.direction.dot(ha.crossVectors(sr,ha));if(l<0)return null;const c=a*this.direction.dot(cc.cross(sr));if(c<0||l+c>o)return null;const h=-a*sr.dot(uc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,n,i,r,s,o,a,l,c,h,f,d,p,v,x,g){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,h,f,d,p,v,x,g)}set(e,n,i,r,s,o,a,l,c,h,f,d,p,v,x,g){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=v,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/ms.setFromMatrixColumn(e,0).length(),s=1/ms.setFromMatrixColumn(e,1).length(),o=1/ms.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*h,p=o*f,v=a*h,x=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=p+v*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=v+p*c,n[10]=o*l}else if(e.order==="YXZ"){const d=l*h,p=l*f,v=c*h,x=c*f;n[0]=d+x*a,n[4]=v*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=p*a-v,n[6]=x+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*h,p=l*f,v=c*h,x=c*f;n[0]=d-x*a,n[4]=-o*f,n[8]=v+p*a,n[1]=p+v*a,n[5]=o*h,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*h,p=o*f,v=a*h,x=a*f;n[0]=l*h,n[4]=v*c-p,n[8]=d*c+x,n[1]=l*f,n[5]=x*c+d,n[9]=p*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,v=a*l,x=a*c;n[0]=l*h,n[4]=x-d*f,n[8]=v*f+p,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=p*f+v,n[10]=d-x*f}else if(e.order==="XZY"){const d=o*l,p=o*c,v=a*l,x=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=d*f+x,n[5]=o*h,n[9]=p*f-v,n[2]=v*f-p,n[6]=a*h,n[10]=x*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F1,e,k1)}lookAt(e,n,i){const r=this.elements;return On.subVectors(e,n),On.lengthSq()===0&&(On.z=1),On.normalize(),or.crossVectors(i,On),or.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),or.crossVectors(i,On)),or.normalize(),da.crossVectors(On,or),r[0]=or.x,r[4]=da.x,r[8]=On.x,r[1]=or.y,r[5]=da.y,r[9]=On.y,r[2]=or.z,r[6]=da.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],v=i[2],x=i[6],g=i[10],u=i[14],m=i[3],_=i[7],y=i[11],M=i[15],b=r[0],w=r[4],C=r[8],S=r[12],E=r[1],L=r[5],I=r[9],U=r[13],B=r[2],q=r[6],W=r[10],Q=r[14],j=r[3],oe=r[7],he=r[11],xe=r[15];return s[0]=o*b+a*E+l*B+c*j,s[4]=o*w+a*L+l*q+c*oe,s[8]=o*C+a*I+l*W+c*he,s[12]=o*S+a*U+l*Q+c*xe,s[1]=h*b+f*E+d*B+p*j,s[5]=h*w+f*L+d*q+p*oe,s[9]=h*C+f*I+d*W+p*he,s[13]=h*S+f*U+d*Q+p*xe,s[2]=v*b+x*E+g*B+u*j,s[6]=v*w+x*L+g*q+u*oe,s[10]=v*C+x*I+g*W+u*he,s[14]=v*S+x*U+g*Q+u*xe,s[3]=m*b+_*E+y*B+M*j,s[7]=m*w+_*L+y*q+M*oe,s[11]=m*C+_*I+y*W+M*he,s[15]=m*S+_*U+y*Q+M*xe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],v=e[3],x=e[7],g=e[11],u=e[15];return v*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+x*(+n*l*p-n*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+g*(+n*c*f-n*a*p-s*o*f+i*o*p+s*a*h-i*c*h)+u*(-r*a*h-n*l*f+n*a*d+r*o*f-i*o*d+i*l*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],v=e[12],x=e[13],g=e[14],u=e[15],m=f*g*c-x*d*c+x*l*p-a*g*p-f*l*u+a*d*u,_=v*d*c-h*g*c-v*l*p+o*g*p+h*l*u-o*d*u,y=h*x*c-v*f*c+v*a*p-o*x*p-h*a*u+o*f*u,M=v*f*l-h*x*l-v*a*d+o*x*d+h*a*g-o*f*g,b=n*m+i*_+r*y+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=m*w,e[1]=(x*d*s-f*g*s-x*r*p+i*g*p+f*r*u-i*d*u)*w,e[2]=(a*g*s-x*l*s+x*r*c-i*g*c-a*r*u+i*l*u)*w,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*w,e[4]=_*w,e[5]=(h*g*s-v*d*s+v*r*p-n*g*p-h*r*u+n*d*u)*w,e[6]=(v*l*s-o*g*s-v*r*c+n*g*c+o*r*u-n*l*u)*w,e[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*p+n*l*p)*w,e[8]=y*w,e[9]=(v*f*s-h*x*s-v*i*p+n*x*p+h*i*u-n*f*u)*w,e[10]=(o*x*s-v*a*s+v*i*c-n*x*c-o*i*u+n*a*u)*w,e[11]=(h*a*s-o*f*s-h*i*c+n*f*c+o*i*p-n*a*p)*w,e[12]=M*w,e[13]=(h*x*r-v*f*r+v*i*d-n*x*d-h*i*g+n*f*g)*w,e[14]=(v*a*r-o*x*r-v*i*l+n*x*l+o*i*g-n*a*g)*w,e[15]=(o*f*r-h*a*r+h*i*l-n*f*l-o*i*d+n*a*d)*w,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,f=a+a,d=s*c,p=s*h,v=s*f,x=o*h,g=o*f,u=a*f,m=l*c,_=l*h,y=l*f,M=i.x,b=i.y,w=i.z;return r[0]=(1-(x+u))*M,r[1]=(p+y)*M,r[2]=(v-_)*M,r[3]=0,r[4]=(p-y)*b,r[5]=(1-(d+u))*b,r[6]=(g+m)*b,r[7]=0,r[8]=(v+_)*w,r[9]=(g-m)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=ms.set(r[0],r[1],r[2]).length();const o=ms.set(r[4],r[5],r[6]).length(),a=ms.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],si.copy(this);const c=1/s,h=1/o,f=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,n.setFromRotationMatrix(si),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Pi,l=!1){const c=this.elements,h=2*s/(n-e),f=2*s/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r);let v,x;if(l)v=s/(o-s),x=o*s/(o-s);else if(a===Pi)v=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===al)v=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Pi,l=!1){const c=this.elements,h=2/(n-e),f=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r);let v,x;if(l)v=1/(o-s),x=o/(o-s);else if(a===Pi)v=-2/(o-s),x=-(o+s)/(o-s);else if(a===al)v=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const ms=new G,si=new Tt,F1=new G(0,0,0),k1=new G(1,1,1),or=new G,da=new G,On=new G,Yh=new Tt,jh=new Ko;class ni{constructor(e=0,n=0,i=0,r=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Wf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let O1=0;const $h=new G,gs=new Ko,Gi=new Tt,pa=new G,oo=new G,B1=new G,G1=new Ko,Zh=new G(1,0,0),Kh=new G(0,1,0),Jh=new G(0,0,1),Qh={type:"added"},H1={type:"removed"},vs={type:"childadded",child:null},fc={type:"childremoved",child:null};class Xt extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new G,n=new ni,i=new Ko,r=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ke}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return gs.setFromAxisAngle(e,n),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,n){return gs.setFromAxisAngle(e,n),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Kh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,n){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Kh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?pa.copy(e):pa.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(oo,pa,this.up):Gi.lookAt(pa,oo,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),gs.setFromRotationMatrix(Gi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qh),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(H1),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qh),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,B1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,G1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Xt.DEFAULT_UP=new G(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oi=new G,Hi=new G,hc=new G,Vi=new G,xs=new G,_s=new G,ed=new G,dc=new G,pc=new G,mc=new G,gc=new qt,vc=new qt,xc=new qt;class fi{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),oi.subVectors(e,n),r.cross(oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){oi.subVectors(r,n),Hi.subVectors(i,n),hc.subVectors(e,n);const o=oi.dot(oi),a=oi.dot(Hi),l=oi.dot(hc),c=Hi.dot(Hi),h=Hi.dot(hc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-a*h)*d,v=(o*h-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return gc.setScalar(0),vc.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(e,n),vc.fromBufferAttribute(e,i),xc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gc,s.x),o.addScaledVector(vc,s.y),o.addScaledVector(xc,s.z),o}static isFrontFacing(e,n,i,r){return oi.subVectors(i,n),Hi.subVectors(e,n),oi.cross(Hi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),oi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return fi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;xs.subVectors(r,i),_s.subVectors(s,i),dc.subVectors(e,i);const l=xs.dot(dc),c=_s.dot(dc);if(l<=0&&c<=0)return n.copy(i);pc.subVectors(e,r);const h=xs.dot(pc),f=_s.dot(pc);if(h>=0&&f<=h)return n.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(xs,o);mc.subVectors(e,s);const p=xs.dot(mc),v=_s.dot(mc);if(v>=0&&p<=v)return n.copy(s);const x=p*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(_s,a);const g=h*v-p*f;if(g<=0&&f-h>=0&&p-v>=0)return ed.subVectors(s,r),a=(f-h)/(f-h+(p-v)),n.copy(r).addScaledVector(ed,a);const u=1/(g+x+d);return o=x*u,a=d*u,n.copy(i).addScaledVector(xs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const S0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},ma={h:0,s:0,l:0};function _c(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class nt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=_t.workingColorSpace){return this.r=e,this.g=n,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=_t.workingColorSpace){if(e=Gf(e,1),n=ht(n,0,1),i=ht(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=_c(o,s,e+1/3),this.g=_c(o,s,e),this.b=_c(o,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,n=Un){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Un){const i=S0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return _t.workingToColorSpace(yn.copy(this),e),Math.round(ht(yn.r*255,0,255))*65536+Math.round(ht(yn.g*255,0,255))*256+Math.round(ht(yn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=_t.workingColorSpace){_t.workingToColorSpace(yn.copy(this),n);const i=yn.r,r=yn.g,s=yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=_t.workingColorSpace){return _t.workingToColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Un){_t.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,r=yn.b;return e!==Un?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+n,ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ar),e.getHSL(ma);const i=To(ar.h,ma.h,n),r=To(ar.s,ma.s,n),s=To(ar.l,ma.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new nt;nt.NAMES=S0;let V1=0;class Qs extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Us,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Zc,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==br&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$c&&(i.blendSrc=this.blendSrc),this.blendDst!==Zc&&(i.blendDst=this.blendDst),this.blendEquation!==Hr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Tn extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kt=new G,ga=new at;let W1=0;class Qn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Bh,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ga.fromBufferAttribute(this,n),ga.applyMatrix3(e),this.setXY(n,ga.x,ga.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix3(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix4(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyNormalMatrix(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.transformDirection(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=As(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Rn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=As(n,this.array)),n}setX(e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=As(n,this.array)),n}setY(e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=As(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=As(n,this.array)),n}setW(e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Rn(n,this.array),i=Rn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Rn(n,this.array),i=Rn(i,this.array),r=Rn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Rn(n,this.array),i=Rn(i,this.array),r=Rn(r,this.array),s=Rn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bh&&(e.usage=this.usage),e}}class E0 extends Qn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class w0 extends Qn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class zt extends Qn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let q1=0;const $n=new Tt,Mc=new Xt,Ms=new G,Bn=new mn,ao=new mn,un=new G;class _n extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y0(e)?w0:E0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,n,i){return $n.makeTranslation(e,n,i),this.applyMatrix4($n),this}scale(e,n,i){return $n.makeScale(e,n,i),this.applyMatrix4($n),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Bn.min,ao.min),Bn.expandByPoint(un),un.addVectors(Bn.max,ao.max),Bn.expandByPoint(un)):(Bn.expandByPoint(ao.min),Bn.expandByPoint(ao.max))}Bn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(e,c),un.add(Ms)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new G,l[C]=new G;const c=new G,h=new G,f=new G,d=new at,p=new at,v=new at,x=new G,g=new G;function u(C,S,E){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,E),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,S),v.fromBufferAttribute(s,E),h.sub(c),f.sub(c),p.sub(d),v.sub(d);const L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(L),a[C].add(x),a[S].add(x),a[E].add(x),l[C].add(g),l[S].add(g),l[E].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let C=0,S=m.length;C<S;++C){const E=m[C],L=E.start,I=E.count;for(let U=L,B=L+I;U<B;U+=3)u(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new G,y=new G,M=new G,b=new G;function w(C){M.fromBufferAttribute(r,C),b.copy(M);const S=a[C];_.copy(S),_.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(b,S);const L=y.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,S=m.length;C<S;++C){const E=m[C],L=E.start,I=E.count;for(let U=L,B=L+I;U<B;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){const v=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)un.fromBufferAttribute(e,n),un.normalize(),e.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let p=0,v=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)d[v++]=c[p++]}return new Qn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new _n,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const td=new Tt,Lr=new Vf,va=new nr,nd=new G,xa=new G,_a=new G,Ma=new G,yc=new G,ya=new G,id=new G,ba=new G;class en extends Xt{constructor(e=new _n,n=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ya.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(yc.fromBufferAttribute(f,e),o?ya.addScaledVector(yc,h):ya.addScaledVector(yc.sub(n),h))}n.add(ya)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),Lr.copy(e.ray).recast(e.near),!(va.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(va,nd)===null||Lr.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(td),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Lr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=d.length;v<x;v++){const g=d[v],u=o[g.materialIndex],m=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,M=_;y<M;y+=3){const b=a.getX(y),w=a.getX(y+1),C=a.getX(y+2);r=Sa(this,u,e,i,c,h,f,b,w,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=v,u=x;g<u;g+=3){const m=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);r=Sa(this,o,e,i,c,h,f,m,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=d.length;v<x;v++){const g=d[v],u=o[g.materialIndex],m=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,M=_;y<M;y+=3){const b=y,w=y+1,C=y+2;r=Sa(this,u,e,i,c,h,f,b,w,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=v,u=x;g<u;g+=3){const m=g,_=g+1,y=g+2;r=Sa(this,o,e,i,c,h,f,m,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function X1(t,e,n,i,r,s,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===br,a),l===null)return null;ba.copy(a),ba.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ba);return c<n.near||c>n.far?null:{distance:c,point:ba.clone(),object:t}}function Sa(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,xa),t.getVertexPosition(l,_a),t.getVertexPosition(c,Ma);const h=X1(t,e,n,i,xa,_a,Ma,id);if(h){const f=new G;fi.getBarycoord(id,xa,_a,Ma,f),r&&(h.uv=fi.getInterpolatedAttribute(r,a,l,c,f,new at)),s&&(h.uv1=fi.getInterpolatedAttribute(s,a,l,c,f,new at)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,l,c,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new G,materialIndex:0};fi.getNormal(xa,_a,Ma,d.normal),h.face=d,h.barycoord=f}return h}class Fi extends _n{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,p=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2));function v(x,g,u,m,_,y,M,b,w,C,S){const E=y/w,L=M/C,I=y/2,U=M/2,B=b/2,q=w+1,W=C+1;let Q=0,j=0;const oe=new G;for(let he=0;he<W;he++){const xe=he*L-U;for(let ze=0;ze<q;ze++){const dt=ze*E-I;oe[x]=dt*m,oe[g]=xe*_,oe[u]=B,c.push(oe.x,oe.y,oe.z),oe[x]=0,oe[g]=0,oe[u]=b>0?1:-1,h.push(oe.x,oe.y,oe.z),f.push(ze/w),f.push(1-he/C),Q+=1}}for(let he=0;he<C;he++)for(let xe=0;xe<w;xe++){const ze=d+xe+q*he,dt=d+xe+q*(he+1),Mt=d+(xe+1)+q*(he+1),ut=d+(xe+1)+q*he;l.push(ze,dt,ut),l.push(dt,Mt,ut),j+=6}a.addGroup(p,j,S),p+=j,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function js(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Cn(t){const e={};for(let n=0;n<t.length;n++){const i=js(t[n]);for(const r in i)e[r]=i[r]}return e}function Y1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function T0(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const j1={clone:js,merge:Cn};var $1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tr extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=Z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Y1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class A0 extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new G,rd=new at,sd=new at;class Kn extends A0{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Fo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,n){return this.getViewBounds(e,rd,sd),n.subVectors(sd,rd)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const ys=-90,bs=1;class K1 extends Xt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(ys,bs,e,n);r.layers=this.layers,this.add(r);const s=new Kn(ys,bs,e,n);s.layers=this.layers,this.add(s);const o=new Kn(ys,bs,e,n);o.layers=this.layers,this.add(o);const a=new Kn(ys,bs,e,n);a.layers=this.layers,this.add(a);const l=new Kn(ys,bs,e,n);l.layers=this.layers,this.add(l);const c=new Kn(ys,bs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===al)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class R0 extends wn{constructor(e=[],n=qs,i,r,s,o,a,l,c,h){super(e,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class J1 extends Sr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new R0(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fi(5,5,5),s=new tr({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:xr});s.uniforms.tEquirect.value=n;const o=new en(r,s),a=n.minFilter;return n.minFilter===Qr&&(n.minFilter=di),new K1(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}class Cs extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q1={type:"move"};class bc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=n.getJointPose(x,i),u=this._getHandJoint(c,x);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Cs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class qf{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=n}clone(){return new qf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xf extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class C0 extends wn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=qn,h=qn,f,d){super(null,o,a,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class od extends Qn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ss=new Tt,ad=new Tt,Ea=[],ld=new mn,ex=new Tt,lo=new en,co=new nr;class xi extends en{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new od(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ex)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ss),ld.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(ld)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new nr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ss),co.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(co)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),e.ray.intersectsSphere(co)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ss),ad.multiplyMatrices(i,Ss),lo.matrixWorld=ad,lo.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){const l=Ea[o];l.instanceId=s,l.object=this,n.push(l)}Ea.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new od(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new C0(new Float32Array(r*this.count),r,this.count,Nl,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sc=new G,tx=new G,nx=new Ke;class fr{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Sc.subVectors(i,n).cross(tx.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Sc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||nx.getNormalMatrix(e),r=this.coplanarPoint(Sc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dr=new nr,ix=new at(.5,.5),wa=new G;class Fl{constructor(e=new fr,n=new fr,i=new fr,r=new fr,s=new fr,o=new fr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Pi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],p=s[7],v=s[8],x=s[9],g=s[10],u=s[11],m=s[12],_=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-o,p-h,u-v,M-m).normalize(),r[1].setComponents(c+o,p+h,u+v,M+m).normalize(),r[2].setComponents(c+a,p+f,u+x,M+_).normalize(),r[3].setComponents(c-a,p-f,u-x,M-_).normalize(),i)r[4].setComponents(l,d,g,y).normalize(),r[5].setComponents(c-l,p-d,u-g,M-y).normalize();else if(r[4].setComponents(c-l,p-d,u-g,M-y).normalize(),n===Pi)r[5].setComponents(c+l,p+d,u+g,M+y).normalize();else if(n===al)r[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);const n=ix.distanceTo(e.center);return Dr.radius=.7071067811865476+n,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(wa.x=r.normal.x>0?e.max.x:e.min.x,wa.y=r.normal.y>0?e.max.y:e.min.y,wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kl extends wn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yf extends wn{constructor(e,n,i=rs,r,s,o,a=qn,l=qn,c,h=zo,f=1){if(h!==zo&&h!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:f};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class P0 extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Jo extends _n{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],d=[],p=[];let v=0;const x=[],g=i/2;let u=0;m(),o===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(p,2));function m(){const y=new G,M=new G;let b=0;const w=(n-e)/i;for(let C=0;C<=s;C++){const S=[],E=C/s,L=E*(n-e)+e;for(let I=0;I<=r;I++){const U=I/r,B=U*l+a,q=Math.sin(B),W=Math.cos(B);M.x=L*q,M.y=-E*i+g,M.z=L*W,f.push(M.x,M.y,M.z),y.set(q,w,W).normalize(),d.push(y.x,y.y,y.z),p.push(U,1-E),S.push(v++)}x.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){const E=x[S][C],L=x[S+1][C],I=x[S+1][C+1],U=x[S][C+1];(e>0||S!==0)&&(h.push(E,L,U),b+=3),(n>0||S!==s-1)&&(h.push(L,I,U),b+=3)}c.addGroup(u,b,0),u+=b}function _(y){const M=v,b=new at,w=new G;let C=0;const S=y===!0?e:n,E=y===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,g*E,0),d.push(0,E,0),p.push(.5,.5),v++;const L=v;for(let I=0;I<=r;I++){const B=I/r*l+a,q=Math.cos(B),W=Math.sin(B);w.x=S*W,w.y=g*E,w.z=S*q,f.push(w.x,w.y,w.z),d.push(0,E,0),b.x=q*.5+.5,b.y=W*.5*E+.5,p.push(b.x,b.y),v++}for(let I=0;I<r;I++){const U=M+I,B=L+I;y===!0?h.push(B,B+1,U):h.push(B+1,B,U),C+=3}c.addGroup(u,C,y===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qo extends _n{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new G,y=new G,M=new G;for(let b=0;b<n.length;b+=3)p(n[b+0],_),p(n[b+1],y),p(n[b+2],M),l(_,y,M,m)}function l(m,_,y,M){const b=M+1,w=[];for(let C=0;C<=b;C++){w[C]=[];const S=m.clone().lerp(y,C/b),E=_.clone().lerp(y,C/b),L=b-C;for(let I=0;I<=L;I++)I===0&&C===b?w[C][I]=S:w[C][I]=S.clone().lerp(E,I/L)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const E=Math.floor(S/2);S%2===0?(d(w[C][E+1]),d(w[C+1][E]),d(w[C][E])):(d(w[C][E+1]),d(w[C+1][E+1]),d(w[C+1][E]))}}function c(m){const _=new G;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(m),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){const m=new G;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];const y=g(m)/2/Math.PI+.5,M=u(m)/Math.PI+.5;o.push(y,1-M)}v(),f()}function f(){for(let m=0;m<o.length;m+=6){const _=o[m+0],y=o[m+2],M=o[m+4],b=Math.max(_,y,M),w=Math.min(_,y,M);b>.9&&w<.1&&(_<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),M<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function p(m,_){const y=m*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function v(){const m=new G,_=new G,y=new G,M=new G,b=new at,w=new at,C=new at;for(let S=0,E=0;S<s.length;S+=9,E+=6){m.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),b.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),M.copy(m).add(_).add(y).divideScalar(3);const L=g(M);x(b,E+0,m,L),x(w,E+2,_,L),x(C,E+4,y,L)}}function x(m,_,y,M){M<0&&m.x===1&&(o[_]=m.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.vertices,e.indices,e.radius,e.details)}}class jf extends Qo{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new jf(e.radius,e.detail)}}class Ol extends Qo{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Ol(e.radius,e.detail)}}class $f extends Qo{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new $f(e.radius,e.detail)}}class ii extends _n{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=n/l,p=[],v=[],x=[],g=[];for(let u=0;u<h;u++){const m=u*d-o;for(let _=0;_<c;_++){const y=_*f-s;v.push(y,-m,0),x.push(0,0,1),g.push(_/a),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<a;m++){const _=m+c*u,y=m+c*(u+1),M=m+1+c*(u+1),b=m+1+c*u;p.push(_,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class eo extends _n{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const d=(n-e)/r,p=new G,v=new at;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){const u=s+g/i*o;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/n+1)/2,v.y=(p.y/n+1)/2,h.push(v.x,v.y)}f+=d}for(let x=0;x<r;x++){const g=x*(i+1);for(let u=0;u<i;u++){const m=u+g,_=m,y=m+i+1,M=m+i+2,b=m+1;a.push(_,y,b),a.push(y,M,b)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Bl extends _n{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new G,d=new G,p=[],v=[],x=[],g=[];for(let u=0;u<=i;u++){const m=[],_=u/i;let y=0;u===0&&o===0?y=.5/n:u===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){const b=M/n;f.x=-e*Math.cos(r+b*s)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+_*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(b+y,1-_),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){const _=h[u][m+1],y=h[u][m],M=h[u+1][m],b=h[u+1][m+1];(u!==0||o>0)&&p.push(_,y,b),(u!==i-1||l<Math.PI)&&p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gl extends _n{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new G,f=new G,d=new G;for(let p=0;p<=i;p++)for(let v=0;v<=r;v++){const x=v/r*s,g=p/i*Math.PI*2;f.x=(e+n*Math.cos(g))*Math.cos(x),f.y=(e+n*Math.cos(g))*Math.sin(x),f.z=n*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=r;v++){const x=(r+1)*p+v-1,g=(r+1)*(p-1)+v-1,u=(r+1)*(p-1)+v,m=(r+1)*p+v;o.push(x,g,m),o.push(g,u,m)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class I0 extends Qs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zf extends Qs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rx extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sx extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class L0 extends Xt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class ox extends L0{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Ec=new Tt,cd=new G,ud=new G;class ax{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;cd.setFromMatrixPosition(e.matrixWorld),n.position.copy(cd),ud.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ud),n.updateMatrixWorld(),Ec.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class D0 extends A0{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class lx extends ax{constructor(){super(new D0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cx extends L0{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new lx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ux extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const fd=new Tt;class fx{constructor(e,n,i=0,r=1/0){this.ray=new Vf(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Wf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return fd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(e,n=!0,i=[]){return Nu(e,this,i,n),i.sort(hd),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Nu(e[r],this,i,n);return i.sort(hd),i}}function hd(t,e){return t.distance-e.distance}function Nu(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let o=0,a=s.length;o<a;o++)Nu(s[o],e,n,!0)}}function dd(t,e,n,i){const r=hx(i);switch(n){case v0:return t*e;case Nl:return t*e/r.components*r.byteLength;case Ff:return t*e/r.components*r.byteLength;case _0:return t*e*2/r.components*r.byteLength;case kf:return t*e*2/r.components*r.byteLength;case x0:return t*e*3/r.components*r.byteLength;case pi:return t*e*4/r.components*r.byteLength;case Of:return t*e*4/r.components*r.byteLength;case Fa:case ka:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case cu:case fu:return Math.max(t,16)*Math.max(e,8)/4;case lu:case uu:return Math.max(t,8)*Math.max(e,8)/2;case hu:case du:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case pu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case vu:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case xu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case _u:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Su:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case wu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Tu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Au:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Ru:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Cu:case Pu:case Iu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Lu:case Du:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Uu:case zu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function hx(t){switch(t){case Ni:case d0:return{byteLength:1,components:1};case Do:case p0:case Zo:return{byteLength:2,components:1};case zf:case Nf:return{byteLength:2,components:4};case rs:case Uf:case Ci:return{byteLength:4,components:1};case m0:case g0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lf);function U0(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function dx(t){const e=new WeakMap;function n(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,h);else{f.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<f.length;p++){const v=f[d],x=f[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){const x=f[p];t.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f_=`PhysicalMaterial material;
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
#endif`,h_=`struct PhysicalMaterial {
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
}`,d_=`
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S_=`#if defined( USE_POINTS_UV )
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
#endif`,E_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eM=`#ifdef USE_SKINNING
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
#endif`,tM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nM=`#ifdef USE_SKINNING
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
#endif`,iM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aM=`#ifdef USE_TRANSMISSION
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
#endif`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pM=`uniform sampler2D t2D;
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
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`#include <common>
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
}`,MM=`#if DEPTH_PACKING == 3200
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
}`,yM=`#define DISTANCE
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
}`,bM=`#define DISTANCE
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`uniform float scale;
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,RM=`uniform vec3 diffuse;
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
}`,CM=`#define LAMBERT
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
}`,PM=`#define LAMBERT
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
}`,IM=`#define MATCAP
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
}`,LM=`#define MATCAP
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
}`,DM=`#define NORMAL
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
}`,UM=`#define NORMAL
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
}`,zM=`#define PHONG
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
}`,NM=`#define PHONG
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
}`,FM=`#define STANDARD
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
}`,kM=`#define STANDARD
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
}`,OM=`#define TOON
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
}`,BM=`#define TOON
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
}`,GM=`uniform float size;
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
}`,HM=`uniform vec3 diffuse;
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
}`,VM=`#include <common>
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
}`,WM=`uniform vec3 color;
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
}`,qM=`uniform float rotation;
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
}`,XM=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:vx,alphatest_fragment:xx,alphatest_pars_fragment:_x,aomap_fragment:Mx,aomap_pars_fragment:yx,batching_pars_vertex:bx,batching_vertex:Sx,begin_vertex:Ex,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Ux,color_pars_vertex:zx,color_vertex:Nx,common:Fx,cube_uv_reflection_fragment:kx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:Gx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Vx,colorspace_fragment:Wx,colorspace_pars_fragment:qx,envmap_fragment:Xx,envmap_common_pars_fragment:Yx,envmap_pars_fragment:jx,envmap_pars_vertex:$x,envmap_physical_pars_fragment:o_,envmap_vertex:Zx,fog_vertex:Kx,fog_pars_vertex:Jx,fog_fragment:Qx,fog_pars_fragment:e_,gradientmap_pars_fragment:t_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:r_,lights_pars_begin:s_,lights_toon_fragment:a_,lights_toon_pars_fragment:l_,lights_phong_fragment:c_,lights_phong_pars_fragment:u_,lights_physical_fragment:f_,lights_physical_pars_fragment:h_,lights_fragment_begin:d_,lights_fragment_maps:p_,lights_fragment_end:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:v_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:__,map_fragment:M_,map_pars_fragment:y_,map_particle_fragment:b_,map_particle_pars_fragment:S_,metalnessmap_fragment:E_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:P_,normal_fragment_begin:I_,normal_fragment_maps:L_,normal_pars_fragment:D_,normal_pars_vertex:U_,normal_vertex:z_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:B_,opaque_fragment:G_,packing:H_,premultiplied_alpha_fragment:V_,project_vertex:W_,dithering_fragment:q_,dithering_pars_fragment:X_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:Z_,shadowmap_vertex:K_,shadowmask_pars_fragment:J_,skinbase_vertex:Q_,skinning_pars_vertex:eM,skinning_vertex:tM,skinnormal_vertex:nM,specularmap_fragment:iM,specularmap_pars_fragment:rM,tonemapping_fragment:sM,tonemapping_pars_fragment:oM,transmission_fragment:aM,transmission_pars_fragment:lM,uv_pars_fragment:cM,uv_pars_vertex:uM,uv_vertex:fM,worldpos_vertex:hM,background_vert:dM,background_frag:pM,backgroundCube_vert:mM,backgroundCube_frag:gM,cube_vert:vM,cube_frag:xM,depth_vert:_M,depth_frag:MM,distanceRGBA_vert:yM,distanceRGBA_frag:bM,equirect_vert:SM,equirect_frag:EM,linedashed_vert:wM,linedashed_frag:TM,meshbasic_vert:AM,meshbasic_frag:RM,meshlambert_vert:CM,meshlambert_frag:PM,meshmatcap_vert:IM,meshmatcap_frag:LM,meshnormal_vert:DM,meshnormal_frag:UM,meshphong_vert:zM,meshphong_frag:NM,meshphysical_vert:FM,meshphysical_frag:kM,meshtoon_vert:OM,meshtoon_frag:BM,points_vert:GM,points_frag:HM,shadow_vert:VM,shadow_frag:WM,sprite_vert:qM,sprite_frag:XM},pe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ei={basic:{uniforms:Cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new nt(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Cn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Cn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new nt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Cn([pe.points,pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Cn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Cn([pe.common,pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Cn([pe.sprite,pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Cn([pe.common,pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Cn([pe.lights,pe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ei.physical={uniforms:Cn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Ta={r:0,b:0,g:0},Ur=new ni,YM=new Tt;function jM(t,e,n,i,r,s,o){const a=new nt(0);let l=s===!0?0:1,c,h,f=null,d=0,p=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function x(_){let y=!1;const M=v(_);M===null?u(a,l):M&&M.isColor&&(u(M,1),y=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(_,y){const M=v(y);M&&(M.isCubeTexture||M.mapping===zl)?(h===void 0&&(h=new en(new Fi(1,1,1),new tr({name:"BackgroundCubeMaterial",uniforms:js(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ur.copy(y.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(YM.makeRotationFromEuler(Ur)),h.material.toneMapped=_t.getTransfer(M.colorSpace)!==Rt,(f!==M||d!==M.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,p=t.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new en(new ii(2,2),new tr({name:"BackgroundMaterial",uniforms:js(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_t.getTransfer(M.colorSpace)!==Rt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,p=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,y){_.getRGB(Ta,T0(t)),i.buffers.color.setClear(Ta.r,Ta.g,Ta.b,y,o)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(a,l)},render:x,addToRenderList:g,dispose:m}}function $M(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(E,L,I,U,B){let q=!1;const W=f(U,I,L);s!==W&&(s=W,c(s.object)),q=p(E,U,I,B),q&&v(E,U,I,B),B!==null&&e.update(B,t.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(E,L,I,U),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return t.createVertexArray()}function c(E){return t.bindVertexArray(E)}function h(E){return t.deleteVertexArray(E)}function f(E,L,I){const U=I.wireframe===!0;let B=i[E.id];B===void 0&&(B={},i[E.id]=B);let q=B[L.id];q===void 0&&(q={},B[L.id]=q);let W=q[U];return W===void 0&&(W=d(l()),q[U]=W),W}function d(E){const L=[],I=[],U=[];for(let B=0;B<n;B++)L[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:U,object:E,attributes:{},index:null}}function p(E,L,I,U){const B=s.attributes,q=L.attributes;let W=0;const Q=I.getAttributes();for(const j in Q)if(Q[j].location>=0){const he=B[j];let xe=q[j];if(xe===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(xe=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(xe=E.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function v(E,L,I,U){const B={},q=L.attributes;let W=0;const Q=I.getAttributes();for(const j in Q)if(Q[j].location>=0){let he=q[j];he===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(he=E.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),B[j]=xe,W++}s.attributes=B,s.attributesNum=W,s.index=U}function x(){const E=s.newAttributes;for(let L=0,I=E.length;L<I;L++)E[L]=0}function g(E){u(E,0)}function u(E,L){const I=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;I[E]=1,U[E]===0&&(t.enableVertexAttribArray(E),U[E]=1),B[E]!==L&&(t.vertexAttribDivisor(E,L),B[E]=L)}function m(){const E=s.newAttributes,L=s.enabledAttributes;for(let I=0,U=L.length;I<U;I++)L[I]!==E[I]&&(t.disableVertexAttribArray(I),L[I]=0)}function _(E,L,I,U,B,q,W){W===!0?t.vertexAttribIPointer(E,L,I,B,q):t.vertexAttribPointer(E,L,I,U,B,q)}function y(E,L,I,U){x();const B=U.attributes,q=I.getAttributes(),W=L.defaultAttributeValues;for(const Q in q){const j=q[Q];if(j.location>=0){let oe=B[Q];if(oe===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(oe=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(oe=E.instanceColor)),oe!==void 0){const he=oe.normalized,xe=oe.itemSize,ze=e.get(oe);if(ze===void 0)continue;const dt=ze.buffer,Mt=ze.type,ut=ze.bytesPerElement,te=Mt===t.INT||Mt===t.UNSIGNED_INT||oe.gpuType===Uf;if(oe.isInterleavedBufferAttribute){const ie=oe.data,ye=ie.stride,Ge=oe.offset;if(ie.isInstancedInterleavedBuffer){for(let Ce=0;Ce<j.locationSize;Ce++)u(j.location+Ce,ie.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<j.locationSize;Ce++)g(j.location+Ce);t.bindBuffer(t.ARRAY_BUFFER,dt);for(let Ce=0;Ce<j.locationSize;Ce++)_(j.location+Ce,xe/j.locationSize,Mt,he,ye*ut,(Ge+xe/j.locationSize*Ce)*ut,te)}else{if(oe.isInstancedBufferAttribute){for(let ie=0;ie<j.locationSize;ie++)u(j.location+ie,oe.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ie=0;ie<j.locationSize;ie++)g(j.location+ie);t.bindBuffer(t.ARRAY_BUFFER,dt);for(let ie=0;ie<j.locationSize;ie++)_(j.location+ie,xe/j.locationSize,Mt,he,xe*ut,xe/j.locationSize*ie*ut,te)}}else if(W!==void 0){const he=W[Q];if(he!==void 0)switch(he.length){case 2:t.vertexAttrib2fv(j.location,he);break;case 3:t.vertexAttrib3fv(j.location,he);break;case 4:t.vertexAttrib4fv(j.location,he);break;default:t.vertexAttrib1fv(j.location,he)}}}}m()}function M(){C();for(const E in i){const L=i[E];for(const I in L){const U=L[I];for(const B in U)h(U[B].object),delete U[B];delete L[I]}delete i[E]}}function b(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const I in L){const U=L[I];for(const B in U)h(U[B].object),delete U[B];delete L[I]}delete i[E.id]}function w(E){for(const L in i){const I=i[L];if(I[E.id]===void 0)continue;const U=I[E.id];for(const B in U)h(U[B].object),delete U[B];delete I[E.id]}}function C(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:m}}function ZM(t,e,n){let i;function r(c){i=c}function s(c,h){t.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,f){f!==0&&(t.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v];n.update(p,i,1)}function l(c,h,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let v=0;for(let x=0;x<f;x++)v+=h[x]*d[x];n.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function KM(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==pi&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===Zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ni&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ci&&!C)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function JM(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new fr,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,p){const v=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,u=t.get(f);if(!r||v===null||v.length===0||s&&!g)s?h(null):c();else{const m=s?0:i,_=m*4;let y=u.clippingState||null;l.value=y,y=h(v,d,_,p);for(let M=0;M!==_;++M)y[M]=n[M];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,v){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=l.value,v!==!0||g===null){const u=p+x*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(g===null||g.length<u)&&(g=new Float32Array(u));for(let _=0,y=p;_!==x;++_,y+=4)o.copy(f[_]).applyMatrix4(m,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function QM(t){let e=new WeakMap;function n(o,a){return a===ru?o.mapping=qs:a===su&&(o.mapping=Xs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ru||a===su)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new J1(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ps=4,pd=[.125,.215,.35,.446,.526,.582],Vr=20,wc=new D0,md=new nt;let Tc=null,Ac=0,Rc=0,Cc=!1;const Or=(1+Math.sqrt(5))/2,Es=1/Or,gd=[new G(-Or,Es,0),new G(Or,Es,0),new G(-Es,0,Or),new G(Es,0,Or),new G(0,Or,-Es),new G(0,Or,Es),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],e2=new G;class vd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=e2}=s;Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,Ac,Rc),this._renderer.xr.enabled=Cc,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===qs||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Zo,format:pi,colorSpace:Ys,depthBuffer:!1},r=xd(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t2(s)),this._blurMaterial=n2(s,e,n)}return r}_compileMaterial(e){const n=new en(this._lodPlanes[0],e);this._renderer.compile(n,wc)}_sceneToCubeUV(e,n,i,r,s){const l=new Kn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(md),f.toneMapping=_r,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const x=new Tn({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),g=new en(new Fi,x);let u=!1;const m=e.background;m?m.isColor&&(x.color.copy(m),e.background=null,u=!0):(x.color.copy(md),u=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));const M=this._cubeSize;Aa(r,y*M,_>2?M:0,M,M),f.setRenderTarget(r),u&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===qs||e.mapping===Xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new en(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Aa(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,wc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gd[(r-s-1)%gd.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new en(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Vr-1),x=s/v,g=isFinite(s)?1+Math.floor(h*x):Vr;g>Vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vr}`);const u=[];let m=0;for(let w=0;w<Vr;++w){const C=w/x,S=Math.exp(-C*C/2);u.push(S),w===0?m+=S:w<g&&(m+=2*S)}for(let w=0;w<u.length;w++)u[w]=u[w]/m;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=v,d.mipInt.value=_-i;const y=this._sizeLods[r],M=3*y*(r>_-Ps?r-_+Ps:0),b=4*(this._cubeSize-y);Aa(n,M,b,3*y,2*y),l.setRenderTarget(n),l.render(f,wc)}}function t2(t){const e=[],n=[],i=[];let r=t;const s=t-Ps+1+pd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Ps?l=pd[o-t+Ps-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,v=6,x=3,g=2,u=1,m=new Float32Array(x*v*p),_=new Float32Array(g*v*p),y=new Float32Array(u*v*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,C=b>2?0:-1,S=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];m.set(S,x*v*b),_.set(d,g*v*b);const E=[b,b,b,b,b,b];y.set(E,u*v*b)}const M=new _n;M.setAttribute("position",new Qn(m,x)),M.setAttribute("uv",new Qn(_,g)),M.setAttribute("faceIndex",new Qn(y,u)),e.push(M),r>Ps&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function xd(t,e,n){const i=new Sr(t,e,n);return i.texture.mapping=zl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Aa(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function n2(t,e,n){const i=new Float32Array(Vr),r=new G(0,1,0);return new tr({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kf(),fragmentShader:`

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
		`,blending:xr,depthTest:!1,depthWrite:!1})}function _d(){return new tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kf(),fragmentShader:`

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
		`,blending:xr,depthTest:!1,depthWrite:!1})}function Md(){return new tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xr,depthTest:!1,depthWrite:!1})}function Kf(){return`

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
	`}function i2(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ru||l===su,h=l===qs||l===Xs;if(c||h){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new vd(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(n===null&&(n=new vd(t)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function r2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ko("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function s2(t,e,n,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const p in d)e.update(d[p],t.ARRAY_BUFFER)}function c(f){const d=[],p=f.index,v=f.attributes.position;let x=0;if(p!==null){const m=p.array;x=p.version;for(let _=0,y=m.length;_<y;_+=3){const M=m[_+0],b=m[_+1],w=m[_+2];d.push(M,b,b,w,w,M)}}else if(v!==void 0){const m=v.array;x=v.version;for(let _=0,y=m.length/3-1;_<y;_+=3){const M=_+0,b=_+1,w=_+2;d.push(M,b,b,w,w,M)}}else return;const g=new(y0(d)?w0:E0)(d,1);g.version=x;const u=s.get(f);u&&e.remove(u),s.set(f,g)}function h(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function o2(t,e,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){t.drawElements(i,p,s,d*o),n.update(p,i,1)}function c(d,p,v){v!==0&&(t.drawElementsInstanced(i,p,s,d*o,v),n.update(p,i,v))}function h(d,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,v);let g=0;for(let u=0;u<v;u++)g+=p[u];n.update(g,i,1)}function f(d,p,v,x){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],x[u]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,x,0,v);let u=0;for(let m=0;m<v;m++)u+=p[m]*x[m];n.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function a2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function l2(t,e,n){const i=new WeakMap,r=new qt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var p=E;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*b*4*f),C=new b0(w,M,b,f);C.type=Ci,C.needsUpdate=!0;const S=y*4;for(let L=0;L<f;L++){const I=u[L],U=m[L],B=_[L],q=M*b*4*L;for(let W=0;W<I.count;W++){const Q=W*S;v===!0&&(r.fromBufferAttribute(I,W),w[q+Q+0]=r.x,w[q+Q+1]=r.y,w[q+Q+2]=r.z,w[q+Q+3]=0),x===!0&&(r.fromBufferAttribute(U,W),w[q+Q+4]=r.x,w[q+Q+5]=r.y,w[q+Q+6]=r.z,w[q+Q+7]=0),g===!0&&(r.fromBufferAttribute(B,W),w[q+Q+8]=r.x,w[q+Q+9]=r.y,w[q+Q+10]=r.z,w[q+Q+11]=B.itemSize===4?r.w:1)}}d={count:f,texture:C,size:new at(M,b)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const x=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function c2(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const z0=new wn,yd=new Yf(1,1),N0=new b0,F0=new z1,k0=new R0,bd=[],Sd=[],Ed=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function to(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=bd[r];if(s===void 0&&(s=new Float32Array(r),bd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function an(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function ln(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Hl(t,e){let n=Sd[e];n===void 0&&(n=new Int32Array(e),Sd[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function u2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function f2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2fv(this.addr,e),ln(n,e)}}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(an(n,e))return;t.uniform3fv(this.addr,e),ln(n,e)}}function d2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4fv(this.addr,e),ln(n,e)}}function p2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),ln(n,e)}else{if(an(n,i))return;Td.set(i),t.uniformMatrix2fv(this.addr,!1,Td),ln(n,i)}}function m2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),ln(n,e)}else{if(an(n,i))return;wd.set(i),t.uniformMatrix3fv(this.addr,!1,wd),ln(n,i)}}function g2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),ln(n,e)}else{if(an(n,i))return;Ed.set(i),t.uniformMatrix4fv(this.addr,!1,Ed),ln(n,i)}}function v2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function x2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2iv(this.addr,e),ln(n,e)}}function _2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(an(n,e))return;t.uniform3iv(this.addr,e),ln(n,e)}}function M2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4iv(this.addr,e),ln(n,e)}}function y2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function b2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2uiv(this.addr,e),ln(n,e)}}function S2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(an(n,e))return;t.uniform3uiv(this.addr,e),ln(n,e)}}function E2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4uiv(this.addr,e),ln(n,e)}}function w2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(yd.compareFunction=M0,s=yd):s=z0,n.setTexture2D(e||s,r)}function T2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||F0,r)}function A2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||k0,r)}function R2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||N0,r)}function C2(t){switch(t){case 5126:return u2;case 35664:return f2;case 35665:return h2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return v2;case 35667:case 35671:return x2;case 35668:case 35672:return _2;case 35669:case 35673:return M2;case 5125:return y2;case 36294:return b2;case 36295:return S2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return R2}}function P2(t,e){t.uniform1fv(this.addr,e)}function I2(t,e){const n=to(e,this.size,2);t.uniform2fv(this.addr,n)}function L2(t,e){const n=to(e,this.size,3);t.uniform3fv(this.addr,n)}function D2(t,e){const n=to(e,this.size,4);t.uniform4fv(this.addr,n)}function U2(t,e){const n=to(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function z2(t,e){const n=to(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function N2(t,e){const n=to(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function F2(t,e){t.uniform1iv(this.addr,e)}function k2(t,e){t.uniform2iv(this.addr,e)}function O2(t,e){t.uniform3iv(this.addr,e)}function B2(t,e){t.uniform4iv(this.addr,e)}function G2(t,e){t.uniform1uiv(this.addr,e)}function H2(t,e){t.uniform2uiv(this.addr,e)}function V2(t,e){t.uniform3uiv(this.addr,e)}function W2(t,e){t.uniform4uiv(this.addr,e)}function q2(t,e,n){const i=this.cache,r=e.length,s=Hl(n,r);an(i,s)||(t.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||z0,s[o])}function X2(t,e,n){const i=this.cache,r=e.length,s=Hl(n,r);an(i,s)||(t.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||F0,s[o])}function Y2(t,e,n){const i=this.cache,r=e.length,s=Hl(n,r);an(i,s)||(t.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||k0,s[o])}function j2(t,e,n){const i=this.cache,r=e.length,s=Hl(n,r);an(i,s)||(t.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||N0,s[o])}function $2(t){switch(t){case 5126:return P2;case 35664:return I2;case 35665:return L2;case 35666:return D2;case 35674:return U2;case 35675:return z2;case 35676:return N2;case 5124:case 35670:return F2;case 35667:case 35671:return k2;case 35668:case 35672:return O2;case 35669:case 35673:return B2;case 5125:return G2;case 36294:return H2;case 36295:return V2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return j2}}class Z2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=C2(n.type)}}class K2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=$2(n.type)}}class J2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Pc=/(\w+)(\])?(\[|\.)?/g;function Ad(t,e){t.seq.push(e),t.map[e.id]=e}function Q2(t,e,n){const i=t.name,r=i.length;for(Pc.lastIndex=0;;){const s=Pc.exec(i),o=Pc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ad(n,c===void 0?new Z2(a,t,e):new K2(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new J2(a),Ad(n,f)),n=f}}}class Ga{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);Q2(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Rd(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const ey=37297;let ty=0;function ny(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Cd=new Ke;function iy(t){_t._getMatrix(Cd,_t.workingColorSpace,t);const e=`mat3( ${Cd.elements.map(n=>n.toFixed(4))} )`;switch(_t.getTransfer(t)){case ol:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Pd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+ny(t.getShaderSource(e),a)}else return s}function ry(t,e){const n=iy(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function sy(t,e){let n;switch(e){case Xv:n="Linear";break;case Yv:n="Reinhard";break;case jv:n="Cineon";break;case $v:n="ACESFilmic";break;case Kv:n="AgX";break;case Jv:n="Neutral";break;case Zv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ra=new G;function oy(){_t.getLuminanceCoefficients(Ra);const t=Ra.x.toFixed(4),e=Ra.y.toFixed(4),n=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function ly(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function cy(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function _o(t){return t!==""}function Id(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ld(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(t){return t.replace(uy,hy)}const fy=new Map;function hy(t,e){let n=tt[e];if(n===void 0){const i=fy.get(e);if(i!==void 0)n=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fu(n)}const dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(t){return t.replace(dy,py)}function py(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ud(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function my(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Ul?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===wv?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function gy(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case qs:case Xs:e="ENVMAP_TYPE_CUBE";break;case zl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vy(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Xs&&(e="ENVMAP_MODE_REFRACTION"),e}function xy(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Df:e="ENVMAP_BLENDING_MULTIPLY";break;case Wv:e="ENVMAP_BLENDING_MIX";break;case qv:e="ENVMAP_BLENDING_ADD";break}return e}function _y(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function My(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=my(n),c=gy(n),h=vy(n),f=xy(n),d=_y(n),p=ay(n),v=ly(s),x=r.createProgram();let g,u,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(_o).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(_o).join(`
`),u.length>0&&(u+=`
`)):(g=[Ud(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),u=[Ud(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_r?"#define TONE_MAPPING":"",n.toneMapping!==_r?tt.tonemapping_pars_fragment:"",n.toneMapping!==_r?sy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,ry("linearToOutputTexel",n.outputColorSpace),oy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(_o).join(`
`)),o=Fu(o),o=Id(o,n),o=Ld(o,n),a=Fu(a),a=Id(a,n),a=Ld(a,n),o=Dd(o),a=Dd(a),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",n.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=m+g+o,y=m+u+a,M=Rd(r,r.VERTEX_SHADER,_),b=Rd(r,r.FRAGMENT_SHADER,y);r.attachShader(x,M),r.attachShader(x,b),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(L){if(t.debug.checkShaderErrors){const I=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(b)||"",q=I.trim(),W=U.trim(),Q=B.trim();let j=!0,oe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(j=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,M,b);else{const he=Pd(r,M,"vertex"),xe=Pd(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+he+`
`+xe)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||Q==="")&&(oe=!1);oe&&(L.diagnostics={runnable:j,programLog:q,vertexShader:{log:W,prefix:g},fragmentShader:{log:Q,prefix:u}})}r.deleteShader(M),r.deleteShader(b),C=new Ga(r,x),S=cy(r,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,ey)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}let yy=0;class by{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Sy(e),n.set(e,i)),i}}class Sy{constructor(e){this.id=yy++,this.code=e,this.usedTimes=0}}function Ey(t,e,n,i,r,s,o){const a=new Wf,l=new by,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,E,L,I,U){const B=I.fog,q=U.geometry,W=S.isMeshStandardMaterial?I.environment:null,Q=(S.isMeshStandardMaterial?n:e).get(S.envMap||W),j=Q&&Q.mapping===zl?Q.image.height:null,oe=v[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=he!==void 0?he.length:0;let ze=0;q.morphAttributes.position!==void 0&&(ze=1),q.morphAttributes.normal!==void 0&&(ze=2),q.morphAttributes.color!==void 0&&(ze=3);let dt,Mt,ut,te;if(oe){const bt=Ei[oe];dt=bt.vertexShader,Mt=bt.fragmentShader}else dt=S.vertexShader,Mt=S.fragmentShader,l.update(S),ut=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);const ie=t.getRenderTarget(),ye=t.state.buffers.depth.getReversed(),Ge=U.isInstancedMesh===!0,Ce=U.isBatchedMesh===!0,lt=!!S.map,nn=!!S.matcap,F=!!Q,Ct=!!S.aoMap,$e=!!S.lightMap,Ve=!!S.bumpMap,Ae=!!S.normalMap,Ot=!!S.displacementMap,Re=!!S.emissiveMap,et=!!S.metalnessMap,cn=!!S.roughnessMap,Yt=S.anisotropy>0,D=S.clearcoat>0,R=S.dispersion>0,X=S.iridescence>0,ee=S.sheen>0,re=S.transmission>0,J=Yt&&!!S.anisotropyMap,Ue=D&&!!S.clearcoatMap,fe=D&&!!S.clearcoatNormalMap,Pe=D&&!!S.clearcoatRoughnessMap,Le=X&&!!S.iridescenceMap,ce=X&&!!S.iridescenceThicknessMap,ve=ee&&!!S.sheenColorMap,He=ee&&!!S.sheenRoughnessMap,De=!!S.specularMap,me=!!S.specularColorMap,Ze=!!S.specularIntensityMap,O=re&&!!S.transmissionMap,ue=re&&!!S.thicknessMap,de=!!S.gradientMap,Se=!!S.alphaMap,ae=S.alphaTest>0,ne=!!S.alphaHash,Te=!!S.extensions;let Ye=_r;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ye=t.toneMapping);const Lt={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:dt,fragmentShader:Mt,defines:S.defines,customVertexShaderID:ut,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&U._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&U.instanceColor!==null,instancingMorph:Ge&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ys,alphaToCoverage:!!S.alphaToCoverage,map:lt,matcap:nn,envMap:F,envMapMode:F&&Q.mapping,envMapCubeUVHeight:j,aoMap:Ct,lightMap:$e,bumpMap:Ve,normalMap:Ae,displacementMap:d&&Ot,emissiveMap:Re,normalMapObjectSpace:Ae&&S.normalMapType===n1,normalMapTangentSpace:Ae&&S.normalMapType===Bf,metalnessMap:et,roughnessMap:cn,anisotropy:Yt,anisotropyMap:J,clearcoat:D,clearcoatMap:Ue,clearcoatNormalMap:fe,clearcoatRoughnessMap:Pe,dispersion:R,iridescence:X,iridescenceMap:Le,iridescenceThicknessMap:ce,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:He,specularMap:De,specularColorMap:me,specularIntensityMap:Ze,transmission:re,transmissionMap:O,thicknessMap:ue,gradientMap:de,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:Se,alphaTest:ae,alphaHash:ne,combine:S.combine,mapUv:lt&&x(S.map.channel),aoMapUv:Ct&&x(S.aoMap.channel),lightMapUv:$e&&x(S.lightMap.channel),bumpMapUv:Ve&&x(S.bumpMap.channel),normalMapUv:Ae&&x(S.normalMap.channel),displacementMapUv:Ot&&x(S.displacementMap.channel),emissiveMapUv:Re&&x(S.emissiveMap.channel),metalnessMapUv:et&&x(S.metalnessMap.channel),roughnessMapUv:cn&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:Ue&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(S.sheenRoughnessMap.channel),specularMapUv:De&&x(S.specularMap.channel),specularColorMapUv:me&&x(S.specularColorMap.channel),specularIntensityMapUv:Ze&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:ue&&x(S.thicknessMap.channel),alphaMapUv:Se&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ae||Yt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(lt||Se),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ze,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ye,decodeVideoTexture:lt&&S.map.isVideoTexture===!0&&_t.getTransfer(S.map.colorSpace)===Rt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&_t.getTransfer(S.emissiveMap.colorSpace)===Rt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ti,flipSided:S.side===Nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function u(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)E.push(L),E.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(m(E,S),_(E,S),E.push(t.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function m(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const E=v[S.type];let L;if(E){const I=Ei[E];L=j1.clone(I.uniforms)}else L=S.uniforms;return L}function M(S,E){let L;for(let I=0,U=h.length;I<U;I++){const B=h[I];if(B.cacheKey===E){L=B,++L.usedTimes;break}}return L===void 0&&(L=new My(t,E,S,s),h.push(L)),L}function b(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:C}}function wy(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Ty(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function zd(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Nd(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,d,p,v,x,g){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:x,group:g},t[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=x,u.group=g),e++,u}function a(f,d,p,v,x,g){const u=o(f,d,p,v,x,g);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):n.push(u)}function l(f,d,p,v,x,g){const u=o(f,d,p,v,x,g);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):n.unshift(u)}function c(f,d){n.length>1&&n.sort(f||Ty),i.length>1&&i.sort(d||zd),r.length>1&&r.sort(d||zd)}function h(){for(let f=e,d=t.length;f<d;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Ay(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Nd,t.set(i,[o])):r>=s.length?(o=new Nd,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Ry(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new nt};break;case"SpotLight":n={position:new G,direction:new G,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function Cy(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Py=0;function Iy(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ly(t){const e=new Ry,n=Cy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,s=new Tt,o=new Tt;function a(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,v=0,x=0,g=0,u=0,m=0,_=0,y=0,M=0,b=0,w=0;c.sort(Iy);for(let S=0,E=c.length;S<E;S++){const L=c[S],I=L.color,U=L.intensity,B=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=I.r*U,f+=I.g*U,d+=I.b*U;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],U);w++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,j=n.get(L);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=L.shadow.matrix,m++}i.directional[p]=W,p++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(I).multiplyScalar(U),W.distance=B,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[x]=W;const Q=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,Q.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[x]=Q.matrix,L.castShadow){const j=n.get(L);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=q,y++}x++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(I).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=W,g++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const Q=L.shadow,j=n.get(L);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[v]=j,i.pointShadowMap[v]=q,i.pointShadowMatrix[v]=L.shadow.matrix,_++}i.point[v]=W,v++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(U),W.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[u]=W,u++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==p||C.pointLength!==v||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==u||C.numDirectionalShadows!==m||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,C.directionalLength=p,C.pointLength=v,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=u,C.numDirectionalShadows=m,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=w,i.version=Py++)}function l(c,h){let f=0,d=0,p=0,v=0,x=0;const g=h.matrixWorldInverse;for(let u=0,m=c.length;u<m;u++){const _=c[u];if(_.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(_.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Fd(t){const e=new Ly(t),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){e.setup(n)}function l(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Dy(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Fd(t),e.set(r,[a])):s>=o.length?(a=new Fd(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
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
}`;function Ny(t,e,n){let i=new Fl;const r=new at,s=new at,o=new qt,a=new rx({depthPacking:t1}),l=new sx,c={},h=n.maxTextureSize,f={[br]:Nn,[Nn]:br,[Ti]:Ti},d=new tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Uy,fragmentShader:zy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new _n;v.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new en(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let u=this.type;this.render=function(b,w,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const S=t.getRenderTarget(),E=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),I=t.state;I.setBlending(xr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=u!==qi&&this.type===qi,B=u===qi&&this.type!==qi;for(let q=0,W=b.length;q<W;q++){const Q=b[q],j=Q.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const oe=j.getFrameExtents();if(r.multiply(oe),s.copy(j.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/oe.x),r.x=s.x*oe.x,j.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/oe.y),r.y=s.y*oe.y,j.mapSize.y=s.y)),j.map===null||U===!0||B===!0){const xe=this.type!==qi?{minFilter:qn,magFilter:qn}:{};j.map!==null&&j.map.dispose(),j.map=new Sr(r.x,r.y,xe),j.map.texture.name=Q.name+".shadowMap",j.camera.updateProjectionMatrix()}t.setRenderTarget(j.map),t.clear();const he=j.getViewportCount();for(let xe=0;xe<he;xe++){const ze=j.getViewport(xe);o.set(s.x*ze.x,s.y*ze.y,s.x*ze.z,s.y*ze.w),I.viewport(o),j.updateMatrices(Q,xe),i=j.getFrustum(),y(w,C,j.camera,Q,this.type)}j.isPointLightShadow!==!0&&this.type===qi&&m(j,C),j.needsUpdate=!1}u=this.type,g.needsUpdate=!1,t.setRenderTarget(S,E,L)};function m(b,w){const C=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Sr(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(w,null,C,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(w,null,C,p,x,null)}function _(b,w,C,S){let E=null;const L=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=C.isPointLight===!0?l:a,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=E.uuid,U=w.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let q=B[U];q===void 0&&(q=E.clone(),B[U]=q,w.addEventListener("dispose",M)),E=q}if(E.visible=w.visible,E.wireframe=w.wireframe,S===qi?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=t.properties.get(E);I.light=C}return E}function y(b,w,C,S,E){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===qi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const U=e.update(b),B=b.material;if(Array.isArray(B)){const q=U.groups;for(let W=0,Q=q.length;W<Q;W++){const j=q[W],oe=B[j.materialIndex];if(oe&&oe.visible){const he=_(b,oe,S,E);b.onBeforeShadow(t,b,w,C,U,he,j),t.renderBufferDirect(C,null,U,he,b,j),b.onAfterShadow(t,b,w,C,U,he,j)}}}else if(B.visible){const q=_(b,B,S,E);b.onBeforeShadow(t,b,w,C,U,q,null),t.renderBufferDirect(C,null,U,q,b,null),b.onAfterShadow(t,b,w,C,U,q,null)}}const I=b.children;for(let U=0,B=I.length;U<B;U++)y(I[U],w,C,S,E)}function M(b){b.target.removeEventListener("dispose",M);for(const C in c){const S=c[C],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const Fy={[Kc]:Jc,[Qc]:nu,[eu]:iu,[Ws]:tu,[Jc]:Kc,[nu]:Qc,[iu]:eu,[tu]:Ws};function ky(t,e){function n(){let O=!1;const ue=new qt;let de=null;const Se=new qt(0,0,0,0);return{setMask:function(ae){de!==ae&&!O&&(t.colorMask(ae,ae,ae,ae),de=ae)},setLocked:function(ae){O=ae},setClear:function(ae,ne,Te,Ye,Lt){Lt===!0&&(ae*=Ye,ne*=Ye,Te*=Ye),ue.set(ae,ne,Te,Ye),Se.equals(ue)===!1&&(t.clearColor(ae,ne,Te,Ye),Se.copy(ue))},reset:function(){O=!1,de=null,Se.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,de=null,Se=null,ae=null;return{setReversed:function(ne){if(ue!==ne){const Te=e.get("EXT_clip_control");ne?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ue=ne;const Ye=ae;ae=null,this.setClear(Ye)}},getReversed:function(){return ue},setTest:function(ne){ne?ie(t.DEPTH_TEST):ye(t.DEPTH_TEST)},setMask:function(ne){de!==ne&&!O&&(t.depthMask(ne),de=ne)},setFunc:function(ne){if(ue&&(ne=Fy[ne]),Se!==ne){switch(ne){case Kc:t.depthFunc(t.NEVER);break;case Jc:t.depthFunc(t.ALWAYS);break;case Qc:t.depthFunc(t.LESS);break;case Ws:t.depthFunc(t.LEQUAL);break;case eu:t.depthFunc(t.EQUAL);break;case tu:t.depthFunc(t.GEQUAL);break;case nu:t.depthFunc(t.GREATER);break;case iu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Se=ne}},setLocked:function(ne){O=ne},setClear:function(ne){ae!==ne&&(ue&&(ne=1-ne),t.clearDepth(ne),ae=ne)},reset:function(){O=!1,de=null,Se=null,ae=null,ue=!1}}}function r(){let O=!1,ue=null,de=null,Se=null,ae=null,ne=null,Te=null,Ye=null,Lt=null;return{setTest:function(bt){O||(bt?ie(t.STENCIL_TEST):ye(t.STENCIL_TEST))},setMask:function(bt){ue!==bt&&!O&&(t.stencilMask(bt),ue=bt)},setFunc:function(bt,ki,_i){(de!==bt||Se!==ki||ae!==_i)&&(t.stencilFunc(bt,ki,_i),de=bt,Se=ki,ae=_i)},setOp:function(bt,ki,_i){(ne!==bt||Te!==ki||Ye!==_i)&&(t.stencilOp(bt,ki,_i),ne=bt,Te=ki,Ye=_i)},setLocked:function(bt){O=bt},setClear:function(bt){Lt!==bt&&(t.clearStencil(bt),Lt=bt)},reset:function(){O=!1,ue=null,de=null,Se=null,ae=null,ne=null,Te=null,Ye=null,Lt=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,p=[],v=null,x=!1,g=null,u=null,m=null,_=null,y=null,M=null,b=null,w=new nt(0,0,0),C=0,S=!1,E=null,L=null,I=null,U=null,B=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Q=0;const j=t.getParameter(t.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=Q>=2);let oe=null,he={};const xe=t.getParameter(t.SCISSOR_BOX),ze=t.getParameter(t.VIEWPORT),dt=new qt().fromArray(xe),Mt=new qt().fromArray(ze);function ut(O,ue,de,Se){const ae=new Uint8Array(4),ne=t.createTexture();t.bindTexture(O,ne),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Te=0;Te<de;Te++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,Se,0,t.RGBA,t.UNSIGNED_BYTE,ae):t.texImage2D(ue+Te,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ae);return ne}const te={};te[t.TEXTURE_2D]=ut(t.TEXTURE_2D,t.TEXTURE_2D,1),te[t.TEXTURE_CUBE_MAP]=ut(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[t.TEXTURE_2D_ARRAY]=ut(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),te[t.TEXTURE_3D]=ut(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(t.DEPTH_TEST),o.setFunc(Ws),Ve(!1),Ae(zh),ie(t.CULL_FACE),Ct(xr);function ie(O){h[O]!==!0&&(t.enable(O),h[O]=!0)}function ye(O){h[O]!==!1&&(t.disable(O),h[O]=!1)}function Ge(O,ue){return f[O]!==ue?(t.bindFramebuffer(O,ue),f[O]=ue,O===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=ue),O===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ce(O,ue){let de=p,Se=!1;if(O){de=d.get(ue),de===void 0&&(de=[],d.set(ue,de));const ae=O.textures;if(de.length!==ae.length||de[0]!==t.COLOR_ATTACHMENT0){for(let ne=0,Te=ae.length;ne<Te;ne++)de[ne]=t.COLOR_ATTACHMENT0+ne;de.length=ae.length,Se=!0}}else de[0]!==t.BACK&&(de[0]=t.BACK,Se=!0);Se&&t.drawBuffers(de)}function lt(O){return v!==O?(t.useProgram(O),v=O,!0):!1}const nn={[Hr]:t.FUNC_ADD,[Av]:t.FUNC_SUBTRACT,[Rv]:t.FUNC_REVERSE_SUBTRACT};nn[Cv]=t.MIN,nn[Pv]=t.MAX;const F={[Iv]:t.ZERO,[Lv]:t.ONE,[Dv]:t.SRC_COLOR,[$c]:t.SRC_ALPHA,[Ov]:t.SRC_ALPHA_SATURATE,[Fv]:t.DST_COLOR,[zv]:t.DST_ALPHA,[Uv]:t.ONE_MINUS_SRC_COLOR,[Zc]:t.ONE_MINUS_SRC_ALPHA,[kv]:t.ONE_MINUS_DST_COLOR,[Nv]:t.ONE_MINUS_DST_ALPHA,[Bv]:t.CONSTANT_COLOR,[Gv]:t.ONE_MINUS_CONSTANT_COLOR,[Hv]:t.CONSTANT_ALPHA,[Vv]:t.ONE_MINUS_CONSTANT_ALPHA};function Ct(O,ue,de,Se,ae,ne,Te,Ye,Lt,bt){if(O===xr){x===!0&&(ye(t.BLEND),x=!1);return}if(x===!1&&(ie(t.BLEND),x=!0),O!==Tv){if(O!==g||bt!==S){if((u!==Hr||y!==Hr)&&(t.blendEquation(t.FUNC_ADD),u=Hr,y=Hr),bt)switch(O){case Us:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Nh:t.blendFunc(t.ONE,t.ONE);break;case Fh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case kh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Us:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Nh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}m=null,_=null,M=null,b=null,w.set(0,0,0),C=0,g=O,S=bt}return}ae=ae||ue,ne=ne||de,Te=Te||Se,(ue!==u||ae!==y)&&(t.blendEquationSeparate(nn[ue],nn[ae]),u=ue,y=ae),(de!==m||Se!==_||ne!==M||Te!==b)&&(t.blendFuncSeparate(F[de],F[Se],F[ne],F[Te]),m=de,_=Se,M=ne,b=Te),(Ye.equals(w)===!1||Lt!==C)&&(t.blendColor(Ye.r,Ye.g,Ye.b,Lt),w.copy(Ye),C=Lt),g=O,S=!1}function $e(O,ue){O.side===Ti?ye(t.CULL_FACE):ie(t.CULL_FACE);let de=O.side===Nn;ue&&(de=!de),Ve(de),O.blending===Us&&O.transparent===!1?Ct(xr):Ct(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Se=O.stencilWrite;a.setTest(Se),Se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):ye(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(O){E!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),E=O)}function Ae(O){O!==bv?(ie(t.CULL_FACE),O!==L&&(O===zh?t.cullFace(t.BACK):O===Sv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ye(t.CULL_FACE),L=O}function Ot(O){O!==I&&(W&&t.lineWidth(O),I=O)}function Re(O,ue,de){O?(ie(t.POLYGON_OFFSET_FILL),(U!==ue||B!==de)&&(t.polygonOffset(ue,de),U=ue,B=de)):ye(t.POLYGON_OFFSET_FILL)}function et(O){O?ie(t.SCISSOR_TEST):ye(t.SCISSOR_TEST)}function cn(O){O===void 0&&(O=t.TEXTURE0+q-1),oe!==O&&(t.activeTexture(O),oe=O)}function Yt(O,ue,de){de===void 0&&(oe===null?de=t.TEXTURE0+q-1:de=oe);let Se=he[de];Se===void 0&&(Se={type:void 0,texture:void 0},he[de]=Se),(Se.type!==O||Se.texture!==ue)&&(oe!==de&&(t.activeTexture(de),oe=de),t.bindTexture(O,ue||te[O]),Se.type=O,Se.texture=ue)}function D(){const O=he[oe];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function R(){try{t.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{t.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{t.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{t.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{t.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{t.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{t.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{t.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{t.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(O){dt.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),dt.copy(O))}function He(O){Mt.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),Mt.copy(O))}function De(O,ue){let de=c.get(ue);de===void 0&&(de=new WeakMap,c.set(ue,de));let Se=de.get(O);Se===void 0&&(Se=t.getUniformBlockIndex(ue,O.name),de.set(O,Se))}function me(O,ue){const Se=c.get(ue).get(O);l.get(ue)!==Se&&(t.uniformBlockBinding(ue,Se,O.__bindingPointIndex),l.set(ue,Se))}function Ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},oe=null,he={},f={},d=new WeakMap,p=[],v=null,x=!1,g=null,u=null,m=null,_=null,y=null,M=null,b=null,w=new nt(0,0,0),C=0,S=!1,E=null,L=null,I=null,U=null,B=null,dt.set(0,0,t.canvas.width,t.canvas.height),Mt.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:ye,bindFramebuffer:Ge,drawBuffers:Ce,useProgram:lt,setBlending:Ct,setMaterial:$e,setFlipSided:Ve,setCullFace:Ae,setLineWidth:Ot,setPolygonOffset:Re,setScissorTest:et,activeTexture:cn,bindTexture:Yt,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:X,texImage2D:Le,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Pe,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:J,compressedTexSubImage3D:Ue,scissor:ve,viewport:He,reset:Ze}}function Oy(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,R){return p?new OffscreenCanvas(D,R):ll("canvas")}function x(D,R,X){let ee=1;const re=Yt(D);if((re.width>X||re.height>X)&&(ee=X/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(ee*re.width),Ue=Math.floor(ee*re.height);f===void 0&&(f=v(J,Ue));const fe=R?v(J,Ue):f;return fe.width=J,fe.height=Ue,fe.getContext("2d").drawImage(D,0,0,J,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+J+"x"+Ue+")."),fe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function g(D){return D.generateMipmaps}function u(D){t.generateMipmap(D)}function m(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(D,R,X,ee,re=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=R;if(R===t.RED&&(X===t.FLOAT&&(J=t.R32F),X===t.HALF_FLOAT&&(J=t.R16F),X===t.UNSIGNED_BYTE&&(J=t.R8)),R===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.R8UI),X===t.UNSIGNED_SHORT&&(J=t.R16UI),X===t.UNSIGNED_INT&&(J=t.R32UI),X===t.BYTE&&(J=t.R8I),X===t.SHORT&&(J=t.R16I),X===t.INT&&(J=t.R32I)),R===t.RG&&(X===t.FLOAT&&(J=t.RG32F),X===t.HALF_FLOAT&&(J=t.RG16F),X===t.UNSIGNED_BYTE&&(J=t.RG8)),R===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RG8UI),X===t.UNSIGNED_SHORT&&(J=t.RG16UI),X===t.UNSIGNED_INT&&(J=t.RG32UI),X===t.BYTE&&(J=t.RG8I),X===t.SHORT&&(J=t.RG16I),X===t.INT&&(J=t.RG32I)),R===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RGB8UI),X===t.UNSIGNED_SHORT&&(J=t.RGB16UI),X===t.UNSIGNED_INT&&(J=t.RGB32UI),X===t.BYTE&&(J=t.RGB8I),X===t.SHORT&&(J=t.RGB16I),X===t.INT&&(J=t.RGB32I)),R===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),X===t.UNSIGNED_INT&&(J=t.RGBA32UI),X===t.BYTE&&(J=t.RGBA8I),X===t.SHORT&&(J=t.RGBA16I),X===t.INT&&(J=t.RGBA32I)),R===t.RGB&&(X===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),R===t.RGBA){const Ue=re?ol:_t.getTransfer(ee);X===t.FLOAT&&(J=t.RGBA32F),X===t.HALF_FLOAT&&(J=t.RGBA16F),X===t.UNSIGNED_BYTE&&(J=Ue===Rt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(D,R){let X;return D?R===null||R===rs||R===Uo?X=t.DEPTH24_STENCIL8:R===Ci?X=t.DEPTH32F_STENCIL8:R===Do&&(X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===rs||R===Uo?X=t.DEPTH_COMPONENT24:R===Ci?X=t.DEPTH_COMPONENT32F:R===Do&&(X=t.DEPTH_COMPONENT16),X}function M(D,R){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==qn&&D.minFilter!==di?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function b(D){const R=D.target;R.removeEventListener("dispose",b),C(R),R.isVideoTexture&&h.delete(R)}function w(D){const R=D.target;R.removeEventListener("dispose",w),E(R)}function C(D){const R=i.get(D);if(R.__webglInit===void 0)return;const X=D.source,ee=d.get(X);if(ee){const re=ee[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(D),Object.keys(ee).length===0&&d.delete(X)}i.remove(D)}function S(D){const R=i.get(D);t.deleteTexture(R.__webglTexture);const X=D.source,ee=d.get(X);delete ee[R.__cacheKey],o.memory.textures--}function E(D){const R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(R.__webglFramebuffer[ee]))for(let re=0;re<R.__webglFramebuffer[ee].length;re++)t.deleteFramebuffer(R.__webglFramebuffer[ee][re]);else t.deleteFramebuffer(R.__webglFramebuffer[ee]);R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer[ee])}else{if(Array.isArray(R.__webglFramebuffer))for(let ee=0;ee<R.__webglFramebuffer.length;ee++)t.deleteFramebuffer(R.__webglFramebuffer[ee]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&t.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ee=0;ee<R.__webglColorRenderbuffer.length;ee++)R.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(R.__webglColorRenderbuffer[ee]);R.__webglDepthRenderbuffer&&t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=D.textures;for(let ee=0,re=X.length;ee<re;ee++){const J=i.get(X[ee]);J.__webglTexture&&(t.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(X[ee])}i.remove(D)}let L=0;function I(){L=0}function U(){const D=L;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),L+=1,D}function B(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function q(D,R){const X=i.get(D);if(D.isVideoTexture&&et(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){const ee=D.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(X,D,R);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+R)}function W(D,R){const X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){te(X,D,R);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+R)}function Q(D,R){const X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){te(X,D,R);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+R)}function j(D,R){const X=i.get(D);if(D.version>0&&X.__version!==D.version){ie(X,D,R);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+R)}const oe={[ou]:t.REPEAT,[Jr]:t.CLAMP_TO_EDGE,[au]:t.MIRRORED_REPEAT},he={[qn]:t.NEAREST,[Qv]:t.NEAREST_MIPMAP_NEAREST,[aa]:t.NEAREST_MIPMAP_LINEAR,[di]:t.LINEAR,[tc]:t.LINEAR_MIPMAP_NEAREST,[Qr]:t.LINEAR_MIPMAP_LINEAR},xe={[i1]:t.NEVER,[c1]:t.ALWAYS,[r1]:t.LESS,[M0]:t.LEQUAL,[s1]:t.EQUAL,[l1]:t.GEQUAL,[o1]:t.GREATER,[a1]:t.NOTEQUAL};function ze(D,R){if(R.type===Ci&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===di||R.magFilter===tc||R.magFilter===aa||R.magFilter===Qr||R.minFilter===di||R.minFilter===tc||R.minFilter===aa||R.minFilter===Qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,oe[R.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,oe[R.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,oe[R.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,he[R.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,he[R.minFilter]),R.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,xe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===qn||R.minFilter!==aa&&R.minFilter!==Qr||R.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function dt(D,R){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",b));const ee=R.source;let re=d.get(ee);re===void 0&&(re={},d.set(ee,re));const J=B(R);if(J!==D.__cacheKey){re[J]===void 0&&(re[J]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[J].usedTimes++;const Ue=re[D.__cacheKey];Ue!==void 0&&(re[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(R)),D.__cacheKey=J,D.__webglTexture=re[J].texture}return X}function Mt(D,R,X){return Math.floor(Math.floor(D/X)/R)}function ut(D,R,X,ee){const J=D.updateRanges;if(J.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,R.width,R.height,X,ee,R.data);else{J.sort((ce,ve)=>ce.start-ve.start);let Ue=0;for(let ce=1;ce<J.length;ce++){const ve=J[Ue],He=J[ce],De=ve.start+ve.count,me=Mt(He.start,R.width,4),Ze=Mt(ve.start,R.width,4);He.start<=De+1&&me===Ze&&Mt(He.start+He.count-1,R.width,4)===me?ve.count=Math.max(ve.count,He.start+He.count-ve.start):(++Ue,J[Ue]=He)}J.length=Ue+1;const fe=t.getParameter(t.UNPACK_ROW_LENGTH),Pe=t.getParameter(t.UNPACK_SKIP_PIXELS),Le=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,R.width);for(let ce=0,ve=J.length;ce<ve;ce++){const He=J[ce],De=Math.floor(He.start/4),me=Math.ceil(He.count/4),Ze=De%R.width,O=Math.floor(De/R.width),ue=me,de=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(t.UNPACK_SKIP_ROWS,O),n.texSubImage2D(t.TEXTURE_2D,0,Ze,O,ue,de,X,ee,R.data)}D.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,fe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(t.UNPACK_SKIP_ROWS,Le)}}function te(D,R,X){let ee=t.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ee=t.TEXTURE_3D);const re=dt(D,R),J=R.source;n.bindTexture(ee,D.__webglTexture,t.TEXTURE0+X);const Ue=i.get(J);if(J.version!==Ue.__version||re===!0){n.activeTexture(t.TEXTURE0+X);const fe=_t.getPrimaries(_t.workingColorSpace),Pe=R.colorSpace===dr?null:_t.getPrimaries(R.colorSpace),Le=R.colorSpace===dr||fe===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ce=x(R.image,!1,r.maxTextureSize);ce=cn(R,ce);const ve=s.convert(R.format,R.colorSpace),He=s.convert(R.type);let De=_(R.internalFormat,ve,He,R.colorSpace,R.isVideoTexture);ze(ee,R);let me;const Ze=R.mipmaps,O=R.isVideoTexture!==!0,ue=Ue.__version===void 0||re===!0,de=J.dataReady,Se=M(R,ce);if(R.isDepthTexture)De=y(R.format===No,R.type),ue&&(O?n.texStorage2D(t.TEXTURE_2D,1,De,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,De,ce.width,ce.height,0,ve,He,null));else if(R.isDataTexture)if(Ze.length>0){O&&ue&&n.texStorage2D(t.TEXTURE_2D,Se,De,Ze[0].width,Ze[0].height);for(let ae=0,ne=Ze.length;ae<ne;ae++)me=Ze[ae],O?de&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,me.width,me.height,ve,He,me.data):n.texImage2D(t.TEXTURE_2D,ae,De,me.width,me.height,0,ve,He,me.data);R.generateMipmaps=!1}else O?(ue&&n.texStorage2D(t.TEXTURE_2D,Se,De,ce.width,ce.height),de&&ut(R,ce,ve,He)):n.texImage2D(t.TEXTURE_2D,0,De,ce.width,ce.height,0,ve,He,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){O&&ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,De,Ze[0].width,Ze[0].height,ce.depth);for(let ae=0,ne=Ze.length;ae<ne;ae++)if(me=Ze[ae],R.format!==pi)if(ve!==null)if(O){if(de)if(R.layerUpdates.size>0){const Te=dd(me.width,me.height,R.format,R.type);for(const Ye of R.layerUpdates){const Lt=me.data.subarray(Ye*Te/me.data.BYTES_PER_ELEMENT,(Ye+1)*Te/me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,Ye,me.width,me.height,1,ve,Lt)}R.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,ce.depth,ve,me.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,De,me.width,me.height,ce.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?de&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,ce.depth,ve,He,me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,De,me.width,me.height,ce.depth,0,ve,He,me.data)}else{O&&ue&&n.texStorage2D(t.TEXTURE_2D,Se,De,Ze[0].width,Ze[0].height);for(let ae=0,ne=Ze.length;ae<ne;ae++)me=Ze[ae],R.format!==pi?ve!==null?O?de&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,me.width,me.height,ve,me.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,De,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?de&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,me.width,me.height,ve,He,me.data):n.texImage2D(t.TEXTURE_2D,ae,De,me.width,me.height,0,ve,He,me.data)}else if(R.isDataArrayTexture)if(O){if(ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,De,ce.width,ce.height,ce.depth),de)if(R.layerUpdates.size>0){const ae=dd(ce.width,ce.height,R.format,R.type);for(const ne of R.layerUpdates){const Te=ce.data.subarray(ne*ae/ce.data.BYTES_PER_ELEMENT,(ne+1)*ae/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,ve,He,Te)}R.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ve,He,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,ve,He,ce.data);else if(R.isData3DTexture)O?(ue&&n.texStorage3D(t.TEXTURE_3D,Se,De,ce.width,ce.height,ce.depth),de&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ve,He,ce.data)):n.texImage3D(t.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,ve,He,ce.data);else if(R.isFramebufferTexture){if(ue)if(O)n.texStorage2D(t.TEXTURE_2D,Se,De,ce.width,ce.height);else{let ae=ce.width,ne=ce.height;for(let Te=0;Te<Se;Te++)n.texImage2D(t.TEXTURE_2D,Te,De,ae,ne,0,ve,He,null),ae>>=1,ne>>=1}}else if(Ze.length>0){if(O&&ue){const ae=Yt(Ze[0]);n.texStorage2D(t.TEXTURE_2D,Se,De,ae.width,ae.height)}for(let ae=0,ne=Ze.length;ae<ne;ae++)me=Ze[ae],O?de&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,ve,He,me):n.texImage2D(t.TEXTURE_2D,ae,De,ve,He,me);R.generateMipmaps=!1}else if(O){if(ue){const ae=Yt(ce);n.texStorage2D(t.TEXTURE_2D,Se,De,ae.width,ae.height)}de&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,He,ce)}else n.texImage2D(t.TEXTURE_2D,0,De,ve,He,ce);g(R)&&u(ee),Ue.__version=J.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ie(D,R,X){if(R.image.length!==6)return;const ee=dt(D,R),re=R.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+X);const J=i.get(re);if(re.version!==J.__version||ee===!0){n.activeTexture(t.TEXTURE0+X);const Ue=_t.getPrimaries(_t.workingColorSpace),fe=R.colorSpace===dr?null:_t.getPrimaries(R.colorSpace),Pe=R.colorSpace===dr||Ue===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Le=R.isCompressedTexture||R.image[0].isCompressedTexture,ce=R.image[0]&&R.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!Le&&!ce?ve[ne]=x(R.image[ne],!0,r.maxCubemapSize):ve[ne]=ce?R.image[ne].image:R.image[ne],ve[ne]=cn(R,ve[ne]);const He=ve[0],De=s.convert(R.format,R.colorSpace),me=s.convert(R.type),Ze=_(R.internalFormat,De,me,R.colorSpace),O=R.isVideoTexture!==!0,ue=J.__version===void 0||ee===!0,de=re.dataReady;let Se=M(R,He);ze(t.TEXTURE_CUBE_MAP,R);let ae;if(Le){O&&ue&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Ze,He.width,He.height);for(let ne=0;ne<6;ne++){ae=ve[ne].mipmaps;for(let Te=0;Te<ae.length;Te++){const Ye=ae[Te];R.format!==pi?De!==null?O?de&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,Ye.width,Ye.height,De,Ye.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,Ze,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,Ye.width,Ye.height,De,me,Ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,Ze,Ye.width,Ye.height,0,De,me,Ye.data)}}}else{if(ae=R.mipmaps,O&&ue){ae.length>0&&Se++;const ne=Yt(ve[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Ze,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,De,me,ve[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,ve[ne].width,ve[ne].height,0,De,me,ve[ne].data);for(let Te=0;Te<ae.length;Te++){const Lt=ae[Te].image[ne].image;O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,Lt.width,Lt.height,De,me,Lt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,Ze,Lt.width,Lt.height,0,De,me,Lt.data)}}else{O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,De,me,ve[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,De,me,ve[ne]);for(let Te=0;Te<ae.length;Te++){const Ye=ae[Te];O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,De,me,Ye.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,Ze,De,me,Ye.image[ne])}}}g(R)&&u(t.TEXTURE_CUBE_MAP),J.__version=re.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ye(D,R,X,ee,re,J){const Ue=s.convert(X.format,X.colorSpace),fe=s.convert(X.type),Pe=_(X.internalFormat,Ue,fe,X.colorSpace),Le=i.get(R),ce=i.get(X);if(ce.__renderTarget=R,!Le.__hasExternalTextures){const ve=Math.max(1,R.width>>J),He=Math.max(1,R.height>>J);re===t.TEXTURE_3D||re===t.TEXTURE_2D_ARRAY?n.texImage3D(re,J,Pe,ve,He,R.depth,0,Ue,fe,null):n.texImage2D(re,J,Pe,ve,He,0,Ue,fe,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Re(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,re,ce.__webglTexture,0,Ot(R)):(re===t.TEXTURE_2D||re>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,re,ce.__webglTexture,J),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ge(D,R,X){if(t.bindRenderbuffer(t.RENDERBUFFER,D),R.depthBuffer){const ee=R.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,J=y(R.stencilBuffer,re),Ue=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=Ot(R);Re(R)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,fe,J,R.width,R.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,fe,J,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,J,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ue,t.RENDERBUFFER,D)}else{const ee=R.textures;for(let re=0;re<ee.length;re++){const J=ee[re],Ue=s.convert(J.format,J.colorSpace),fe=s.convert(J.type),Pe=_(J.internalFormat,Ue,fe,J.colorSpace),Le=Ot(R);X&&Re(R)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,Pe,R.width,R.height):Re(R)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Le,Pe,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,Pe,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ce(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(R.depthTexture);ee.__renderTarget=R,(!ee.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),q(R.depthTexture,0);const re=ee.__webglTexture,J=Ot(R);if(R.depthTexture.format===zo)Re(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(R.depthTexture.format===No)Re(R)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function lt(D){const R=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const ee=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ee){const re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=ee}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const ee=D.texture.mipmaps;ee&&ee.length>0?Ce(R.__webglFramebuffer[0],D):Ce(R.__webglFramebuffer,D)}else if(X){R.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[ee]),R.__webglDepthbuffer[ee]===void 0)R.__webglDepthbuffer[ee]=t.createRenderbuffer(),Ge(R.__webglDepthbuffer[ee],D,!1);else{const re=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,J)}}else{const ee=D.texture.mipmaps;if(ee&&ee.length>0?n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),Ge(R.__webglDepthbuffer,D,!1);else{const re=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,J)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function nn(D,R,X){const ee=i.get(D);R!==void 0&&ye(ee.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&lt(D)}function F(D){const R=D.texture,X=i.get(D),ee=i.get(R);D.addEventListener("dispose",w);const re=D.textures,J=D.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=R.version,o.memory.textures++),J){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let Pe=0;Pe<R.mipmaps.length;Pe++)X.__webglFramebuffer[fe][Pe]=t.createFramebuffer()}else X.__webglFramebuffer[fe]=t.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<R.mipmaps.length;fe++)X.__webglFramebuffer[fe]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(Ue)for(let fe=0,Pe=re.length;fe<Pe;fe++){const Le=i.get(re[fe]);Le.__webglTexture===void 0&&(Le.__webglTexture=t.createTexture(),o.memory.textures++)}if(D.samples>0&&Re(D)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Pe=re[fe];X.__webglColorRenderbuffer[fe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);const Le=s.convert(Pe.format,Pe.colorSpace),ce=s.convert(Pe.type),ve=_(Pe.internalFormat,Le,ce,Pe.colorSpace,D.isXRRenderTarget===!0),He=Ot(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,He,ve,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),Ge(X.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(J){n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),ze(t.TEXTURE_CUBE_MAP,R);for(let fe=0;fe<6;fe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Pe=0;Pe<R.mipmaps.length;Pe++)ye(X.__webglFramebuffer[fe][Pe],D,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe);else ye(X.__webglFramebuffer[fe],D,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(R)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ue){for(let fe=0,Pe=re.length;fe<Pe;fe++){const Le=re[fe],ce=i.get(Le);let ve=t.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ve,ce.__webglTexture),ze(ve,Le),ye(X.__webglFramebuffer,D,Le,t.COLOR_ATTACHMENT0+fe,ve,0),g(Le)&&u(ve)}n.unbindTexture()}else{let fe=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(fe,ee.__webglTexture),ze(fe,R),R.mipmaps&&R.mipmaps.length>0)for(let Pe=0;Pe<R.mipmaps.length;Pe++)ye(X.__webglFramebuffer[Pe],D,R,t.COLOR_ATTACHMENT0,fe,Pe);else ye(X.__webglFramebuffer,D,R,t.COLOR_ATTACHMENT0,fe,0);g(R)&&u(fe),n.unbindTexture()}D.depthBuffer&&lt(D)}function Ct(D){const R=D.textures;for(let X=0,ee=R.length;X<ee;X++){const re=R[X];if(g(re)){const J=m(D),Ue=i.get(re).__webglTexture;n.bindTexture(J,Ue),u(J),n.unbindTexture()}}}const $e=[],Ve=[];function Ae(D){if(D.samples>0){if(Re(D)===!1){const R=D.textures,X=D.width,ee=D.height;let re=t.COLOR_BUFFER_BIT;const J=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ue=i.get(D),fe=R.length>1;if(fe)for(let Le=0;Le<R.length;Le++)n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Pe=D.texture.mipmaps;Pe&&Pe.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<R.length;Le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=t.STENCIL_BUFFER_BIT)),fe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ce=i.get(R[Le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ce,0)}t.blitFramebuffer(0,0,X,ee,0,0,X,ee,re,t.NEAREST),l===!0&&($e.length=0,Ve.length=0,$e.push(t.COLOR_ATTACHMENT0+Le),D.depthBuffer&&D.resolveDepthBuffer===!1&&($e.push(J),Ve.push(J),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ve)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,$e))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),fe)for(let Le=0;Le<R.length;Le++){n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ce=i.get(R[Le]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,ce,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const R=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function Ot(D){return Math.min(r.maxSamples,D.samples)}function Re(D){const R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function et(D){const R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function cn(D,R){const X=D.colorSpace,ee=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Ys&&X!==dr&&(_t.getTransfer(X)===Rt?(ee!==pi||re!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function Yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=nn,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Re}function By(t,e){function n(i,r=dr){let s;const o=_t.getTransfer(r);if(i===Ni)return t.UNSIGNED_BYTE;if(i===zf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Nf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===m0)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===g0)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===d0)return t.BYTE;if(i===p0)return t.SHORT;if(i===Do)return t.UNSIGNED_SHORT;if(i===Uf)return t.INT;if(i===rs)return t.UNSIGNED_INT;if(i===Ci)return t.FLOAT;if(i===Zo)return t.HALF_FLOAT;if(i===v0)return t.ALPHA;if(i===x0)return t.RGB;if(i===pi)return t.RGBA;if(i===zo)return t.DEPTH_COMPONENT;if(i===No)return t.DEPTH_STENCIL;if(i===Nl)return t.RED;if(i===Ff)return t.RED_INTEGER;if(i===_0)return t.RG;if(i===kf)return t.RG_INTEGER;if(i===Of)return t.RGBA_INTEGER;if(i===Fa||i===ka||i===Oa||i===Ba)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lu||i===cu||i===uu||i===fu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hu||i===du||i===pu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===hu||i===du)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mu||i===gu||i===vu||i===xu||i===_u||i===Mu||i===yu||i===bu||i===Su||i===Eu||i===wu||i===Tu||i===Au||i===Ru)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_u)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Su)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Au)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ru)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cu||i===Pu||i===Iu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Cu)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Iu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lu||i===Du||i===Uu||i===zu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Lu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Du)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`;class Vy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new P0(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new tr({vertexShader:Gy,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new en(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wy extends Ks{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,v=null;const x=typeof XRWebGLBinding<"u",g=new Vy,u={},m=n.getContextAttributes();let _=null,y=null;const M=[],b=[],w=new at;let C=null;const S=new Kn;S.viewport=new qt;const E=new Kn;E.viewport=new qt;const L=[S,E],I=new ux;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ie=M[te];return ie===void 0&&(ie=new bc,M[te]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(te){let ie=M[te];return ie===void 0&&(ie=new bc,M[te]=ie),ie.getGripSpace()},this.getHand=function(te){let ie=M[te];return ie===void 0&&(ie=new bc,M[te]=ie),ie.getHandSpace()};function q(te){const ie=b.indexOf(te.inputSource);if(ie===-1)return;const ye=M[ie];ye!==void 0&&(ye.update(te.inputSource,te.frame,c||o),ye.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",Q);for(let te=0;te<M.length;te++){const ie=b[te];ie!==null&&(b[te]=null,M[te].disconnect(ie))}U=null,B=null,g.reset();for(const te in u)delete u[te];e.setRenderTarget(_),p=null,d=null,f=null,r=null,y=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",W),r.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ge=null,Ce=null;m.depth&&(Ce=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=m.stencil?No:zo,Ge=m.stencil?Uo:rs);const lt={colorFormat:n.RGBA8,depthFormat:Ce,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(lt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sr(d.textureWidth,d.textureHeight,{format:pi,type:Ni,depthTexture:new Yf(d.textureWidth,d.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Sr(p.framebufferWidth,p.framebufferHeight,{format:pi,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ut.setContext(r),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(te){for(let ie=0;ie<te.removed.length;ie++){const ye=te.removed[ie],Ge=b.indexOf(ye);Ge>=0&&(b[Ge]=null,M[Ge].disconnect(ye))}for(let ie=0;ie<te.added.length;ie++){const ye=te.added[ie];let Ge=b.indexOf(ye);if(Ge===-1){for(let lt=0;lt<M.length;lt++)if(lt>=b.length){b.push(ye),Ge=lt;break}else if(b[lt]===null){b[lt]=ye,Ge=lt;break}if(Ge===-1)break}const Ce=M[Ge];Ce&&Ce.connect(ye)}}const j=new G,oe=new G;function he(te,ie,ye){j.setFromMatrixPosition(ie.matrixWorld),oe.setFromMatrixPosition(ye.matrixWorld);const Ge=j.distanceTo(oe),Ce=ie.projectionMatrix.elements,lt=ye.projectionMatrix.elements,nn=Ce[14]/(Ce[10]-1),F=Ce[14]/(Ce[10]+1),Ct=(Ce[9]+1)/Ce[5],$e=(Ce[9]-1)/Ce[5],Ve=(Ce[8]-1)/Ce[0],Ae=(lt[8]+1)/lt[0],Ot=nn*Ve,Re=nn*Ae,et=Ge/(-Ve+Ae),cn=et*-Ve;if(ie.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(cn),te.translateZ(et),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ce[10]===-1)te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Yt=nn+et,D=F+et,R=Ot-cn,X=Re+(Ge-cn),ee=Ct*F/D*Yt,re=$e*F/D*Yt;te.projectionMatrix.makePerspective(R,X,ee,re,Yt,D),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function xe(te,ie){ie===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ie.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let ie=te.near,ye=te.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),I.near=E.near=S.near=ie,I.far=E.far=S.far=ye,(U!==I.near||B!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=te.layers.mask|6,S.layers.mask=I.layers.mask&3,E.layers.mask=I.layers.mask&5;const Ge=te.parent,Ce=I.cameras;xe(I,Ge);for(let lt=0;lt<Ce.length;lt++)xe(Ce[lt],Ge);Ce.length===2?he(I,S,E):I.projectionMatrix.copy(S.projectionMatrix),ze(te,I,Ge)};function ze(te,ie,ye){ye===null?te.matrix.copy(ie.matrixWorld):(te.matrix.copy(ye.matrixWorld),te.matrix.invert(),te.matrix.multiply(ie.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Fo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(te){return u[te]};let dt=null;function Mt(te,ie){if(h=ie.getViewerPose(c||o),v=ie,h!==null){const ye=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ge=!1;ye.length!==I.cameras.length&&(I.cameras.length=0,Ge=!0);for(let F=0;F<ye.length;F++){const Ct=ye[F];let $e=null;if(p!==null)$e=p.getViewport(Ct);else{const Ae=f.getViewSubImage(d,Ct);$e=Ae.viewport,F===0&&(e.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(y))}let Ve=L[F];Ve===void 0&&(Ve=new Kn,Ve.layers.enable(F),Ve.viewport=new qt,L[F]=Ve),Ve.matrix.fromArray(Ct.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ct.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set($e.x,$e.y,$e.width,$e.height),F===0&&(I.matrix.copy(Ve.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ge===!0&&I.cameras.push(Ve)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const F=f.getDepthInformation(ye[0]);F&&F.isValid&&F.texture&&g.init(F,r.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let F=0;F<ye.length;F++){const Ct=ye[F].camera;if(Ct){let $e=u[Ct];$e||($e=new P0,u[Ct]=$e);const Ve=f.getCameraImage(Ct);$e.sourceTexture=Ve}}}}for(let ye=0;ye<M.length;ye++){const Ge=b[ye],Ce=M[ye];Ge!==null&&Ce!==void 0&&Ce.update(Ge,ie,c||o)}dt&&dt(te,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),v=null}const ut=new U0;ut.setAnimationLoop(Mt),this.setAnimationLoop=function(te){dt=te},this.dispose=function(){}}}const zr=new ni,qy=new Tt;function Xy(t,e){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,T0(t)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function r(g,u,m,_,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(g,u):u.isMeshToonMaterial?(s(g,u),f(g,u)):u.isMeshPhongMaterial?(s(g,u),h(g,u)):u.isMeshStandardMaterial?(s(g,u),d(g,u),u.isMeshPhysicalMaterial&&p(g,u,y)):u.isMeshMatcapMaterial?(s(g,u),v(g,u)):u.isMeshDepthMaterial?s(g,u):u.isMeshDistanceMaterial?(s(g,u),x(g,u)):u.isMeshNormalMaterial?s(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?l(g,u,m,_):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Nn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Nn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const m=e.get(u),_=m.envMap,y=m.envMapRotation;_&&(g.envMap.value=_,zr.copy(y),zr.x*=-1,zr.y*=-1,zr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),g.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(zr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,m,_){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*m,g.scale.value=_*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,m){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Nn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function x(g,u){const m=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Yy(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,_){const y=_.program;i.uniformBlockBinding(m,y)}function c(m,_){let y=r[m.id];y===void 0&&(v(m),y=h(m),r[m.id]=y,m.addEventListener("dispose",g));const M=_.program;i.updateUBOMapping(m,M);const b=e.render.frame;s[m.id]!==b&&(d(m),s[m.id]=b)}function h(m){const _=f();m.__bindingPointIndex=_;const y=t.createBuffer(),M=m.__size,b=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function f(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){const _=r[m.id],y=m.uniforms,M=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let b=0,w=y.length;b<w;b++){const C=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,E=C.length;S<E;S++){const L=C[S];if(p(L,b,S,M)===!0){const I=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let q=0;q<U.length;q++){const W=U[q],Q=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,I+B,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,I,L.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(m,_,y,M){const b=m.value,w=_+"_"+y;if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:M[w]=b.clone(),!0;{const C=M[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return M[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function v(m){const _=m.uniforms;let y=0;const M=16;for(let w=0,C=_.length;w<C;w++){const S=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,L=S.length;E<L;E++){const I=S[E],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,q=U.length;B<q;B++){const W=U[B],Q=x(W),j=y%M,oe=j%Q.boundary,he=j+oe;y+=oe,he!==0&&M-he<Q.storage&&(y+=M-he),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Q.storage}}}const b=y%M;return b>0&&(y+=M-b),m.__size=y,m.__cache={},this}function x(m){const _={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(_.boundary=4,_.storage=4):m.isVector2?(_.boundary=8,_.storage=8):m.isVector3||m.isColor?(_.boundary=16,_.storage=12):m.isVector4?(_.boundary=16,_.storage=16):m.isMatrix3?(_.boundary=48,_.storage=48):m.isMatrix4?(_.boundary=64,_.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),_}function g(m){const _=m.target;_.removeEventListener("dispose",g);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function u(){for(const m in r)t.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class jy{constructor(e={}){const{canvas:n=R1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const v=new Uint32Array(4),x=new Int32Array(4);let g=null,u=null;const m=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=Un;let b=0,w=0,C=null,S=-1,E=null;const L=new qt,I=new qt;let U=null;const B=new nt(0);let q=0,W=n.width,Q=n.height,j=1,oe=null,he=null;const xe=new qt(0,0,W,Q),ze=new qt(0,0,W,Q);let dt=!1;const Mt=new Fl;let ut=!1,te=!1;const ie=new Tt,ye=new G,Ge=new qt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function nn(){return C===null?j:1}let F=i;function Ct(P,H){return n.getContext(P,H)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Lf}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",Se,!1),n.addEventListener("webglcontextcreationerror",ae,!1),F===null){const H="webgl2";if(F=Ct(H,P),F===null)throw Ct(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let $e,Ve,Ae,Ot,Re,et,cn,Yt,D,R,X,ee,re,J,Ue,fe,Pe,Le,ce,ve,He,De,me,Ze;function O(){$e=new r2(F),$e.init(),De=new By(F,$e),Ve=new KM(F,$e,e,De),Ae=new ky(F,$e),Ve.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),Ot=new a2(F),Re=new wy,et=new Oy(F,$e,Ae,Re,Ve,De,Ot),cn=new QM(y),Yt=new i2(y),D=new dx(F),me=new $M(F,D),R=new s2(F,D,Ot,me),X=new c2(F,R,D,Ot),ce=new l2(F,Ve,et),fe=new JM(Re),ee=new Ey(y,cn,Yt,$e,Ve,me,fe),re=new Xy(y,Re),J=new Ay,Ue=new Dy($e),Le=new jM(y,cn,Yt,Ae,X,p,l),Pe=new Ny(y,X,Ve),Ze=new Yy(F,Ot,Ve,Ae),ve=new ZM(F,$e,Ot),He=new o2(F,$e,Ot),Ot.programs=ee.programs,y.capabilities=Ve,y.extensions=$e,y.properties=Re,y.renderLists=J,y.shadowMap=Pe,y.state=Ae,y.info=Ot}O();const ue=new Wy(y,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=$e.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=$e.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(W,Q,!1))},this.getSize=function(P){return P.set(W,Q)},this.setSize=function(P,H,$=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=P,Q=H,n.width=Math.floor(P*j),n.height=Math.floor(H*j),$===!0&&(n.style.width=P+"px",n.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(W*j,Q*j).floor()},this.setDrawingBufferSize=function(P,H,$){W=P,Q=H,j=$,n.width=Math.floor(P*$),n.height=Math.floor(H*$),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(xe)},this.setViewport=function(P,H,$,Z){P.isVector4?xe.set(P.x,P.y,P.z,P.w):xe.set(P,H,$,Z),Ae.viewport(L.copy(xe).multiplyScalar(j).round())},this.getScissor=function(P){return P.copy(ze)},this.setScissor=function(P,H,$,Z){P.isVector4?ze.set(P.x,P.y,P.z,P.w):ze.set(P,H,$,Z),Ae.scissor(I.copy(ze).multiplyScalar(j).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(P){Ae.setScissorTest(dt=P)},this.setOpaqueSort=function(P){oe=P},this.setTransparentSort=function(P){he=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,$=!0){let Z=0;if(P){let V=!1;if(C!==null){const le=C.texture.format;V=le===Of||le===kf||le===Ff}if(V){const le=C.texture.type,ge=le===Ni||le===rs||le===Do||le===Uo||le===zf||le===Nf,Ee=Le.getClearColor(),Me=Le.getClearAlpha(),Be=Ee.r,We=Ee.g,Ne=Ee.b;ge?(v[0]=Be,v[1]=We,v[2]=Ne,v[3]=Me,F.clearBufferuiv(F.COLOR,0,v)):(x[0]=Be,x[1]=We,x[2]=Ne,x[3]=Me,F.clearBufferiv(F.COLOR,0,x))}else Z|=F.COLOR_BUFFER_BIT}H&&(Z|=F.DEPTH_BUFFER_BIT),$&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Se,!1),n.removeEventListener("webglcontextcreationerror",ae,!1),Le.dispose(),J.dispose(),Ue.dispose(),Re.dispose(),cn.dispose(),Yt.dispose(),X.dispose(),me.dispose(),Ze.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",_i),ue.removeEventListener("sessionend",dh),Rr.stop()};function de(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=Ot.autoReset,H=Pe.enabled,$=Pe.autoUpdate,Z=Pe.needsUpdate,V=Pe.type;O(),Ot.autoReset=P,Pe.enabled=H,Pe.autoUpdate=$,Pe.needsUpdate=Z,Pe.type=V}function ae(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ne(P){const H=P.target;H.removeEventListener("dispose",ne),Te(H)}function Te(P){Ye(P),Re.remove(P)}function Ye(P){const H=Re.get(P).programs;H!==void 0&&(H.forEach(function($){ee.releaseProgram($)}),P.isShaderMaterial&&ee.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,$,Z,V,le){H===null&&(H=Ce);const ge=V.isMesh&&V.matrixWorld.determinant()<0,Ee=zm(P,H,$,Z,V);Ae.setMaterial(Z,ge);let Me=$.index,Be=1;if(Z.wireframe===!0){if(Me=R.getWireframeAttribute($),Me===void 0)return;Be=2}const We=$.drawRange,Ne=$.attributes.position;let ft=We.start*Be,At=(We.start+We.count)*Be;le!==null&&(ft=Math.max(ft,le.start*Be),At=Math.min(At,(le.start+le.count)*Be)),Me!==null?(ft=Math.max(ft,0),At=Math.min(At,Me.count)):Ne!=null&&(ft=Math.max(ft,0),At=Math.min(At,Ne.count));const Wt=At-ft;if(Wt<0||Wt===1/0)return;me.setup(V,Z,Ee,$,Me);let Ft,Pt=ve;if(Me!==null&&(Ft=D.get(Me),Pt=He,Pt.setIndex(Ft)),V.isMesh)Z.wireframe===!0?(Ae.setLineWidth(Z.wireframeLinewidth*nn()),Pt.setMode(F.LINES)):Pt.setMode(F.TRIANGLES);else if(V.isLine){let ke=Z.linewidth;ke===void 0&&(ke=1),Ae.setLineWidth(ke*nn()),V.isLineSegments?Pt.setMode(F.LINES):V.isLineLoop?Pt.setMode(F.LINE_LOOP):Pt.setMode(F.LINE_STRIP)}else V.isPoints?Pt.setMode(F.POINTS):V.isSprite&&Pt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))Pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const ke=V._multiDrawStarts,Ht=V._multiDrawCounts,vt=V._multiDrawCount,Fn=Me?D.get(Me).bytesPerElement:1,ls=Re.get(Z).currentProgram.getUniforms();for(let kn=0;kn<vt;kn++)ls.setValue(F,"_gl_DrawID",kn),Pt.render(ke[kn]/Fn,Ht[kn])}else if(V.isInstancedMesh)Pt.renderInstances(ft,Wt,V.count);else if($.isInstancedBufferGeometry){const ke=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ht=Math.min($.instanceCount,ke);Pt.renderInstances(ft,Wt,Ht)}else Pt.render(ft,Wt)};function Lt(P,H,$){P.transparent===!0&&P.side===Ti&&P.forceSinglePass===!1?(P.side=Nn,P.needsUpdate=!0,ra(P,H,$),P.side=br,P.needsUpdate=!0,ra(P,H,$),P.side=Ti):ra(P,H,$)}this.compile=function(P,H,$=null){$===null&&($=P),u=Ue.get($),u.init(H),_.push(u),$.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),P!==$&&P.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const Z=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const le=V.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){const Ee=le[ge];Lt(Ee,$,V),Z.add(Ee)}else Lt(le,$,V),Z.add(le)}),u=_.pop(),Z},this.compileAsync=function(P,H,$=null){const Z=this.compile(P,H,$);return new Promise(V=>{function le(){if(Z.forEach(function(ge){Re.get(ge).currentProgram.isReady()&&Z.delete(ge)}),Z.size===0){V(P);return}setTimeout(le,10)}$e.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let bt=null;function ki(P){bt&&bt(P)}function _i(){Rr.stop()}function dh(){Rr.start()}const Rr=new U0;Rr.setAnimationLoop(ki),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(P){bt=P,ue.setAnimationLoop(P),P===null?Rr.stop():Rr.start()},ue.addEventListener("sessionstart",_i),ue.addEventListener("sessionend",dh),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(H),H=ue.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,H,C),u=Ue.get(P,_.length),u.init(H),_.push(u),ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Mt.setFromProjectionMatrix(ie,Pi,H.reversedDepth),te=this.localClippingEnabled,ut=fe.init(this.clippingPlanes,te),g=J.get(P,m.length),g.init(),m.push(g),ue.enabled===!0&&ue.isPresenting===!0){const le=y.xr.getDepthSensingMesh();le!==null&&Yl(le,H,-1/0,y.sortObjects)}Yl(P,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(oe,he),lt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,lt&&Le.addToRenderList(g,P),this.info.render.frame++,ut===!0&&fe.beginShadows();const $=u.state.shadowsArray;Pe.render($,P,H),ut===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,V=g.transmissive;if(u.setupLights(),H.isArrayCamera){const le=H.cameras;if(V.length>0)for(let ge=0,Ee=le.length;ge<Ee;ge++){const Me=le[ge];mh(Z,V,P,Me)}lt&&Le.render(P);for(let ge=0,Ee=le.length;ge<Ee;ge++){const Me=le[ge];ph(g,P,Me,Me.viewport)}}else V.length>0&&mh(Z,V,P,H),lt&&Le.render(P),ph(g,P,H);C!==null&&w===0&&(et.updateMultisampleRenderTarget(C),et.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(y,P,H),me.resetDefaultState(),S=-1,E=null,_.pop(),_.length>0?(u=_[_.length-1],ut===!0&&fe.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Yl(P,H,$,Z){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)u.pushLight(P),P.castShadow&&u.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Mt.intersectsSprite(P)){Z&&Ge.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ie);const ge=X.update(P),Ee=P.material;Ee.visible&&g.push(P,ge,Ee,$,Ge.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Mt.intersectsObject(P))){const ge=X.update(P),Ee=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ge.copy(P.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ge.copy(ge.boundingSphere.center)),Ge.applyMatrix4(P.matrixWorld).applyMatrix4(ie)),Array.isArray(Ee)){const Me=ge.groups;for(let Be=0,We=Me.length;Be<We;Be++){const Ne=Me[Be],ft=Ee[Ne.materialIndex];ft&&ft.visible&&g.push(P,ge,ft,$,Ge.z,Ne)}}else Ee.visible&&g.push(P,ge,Ee,$,Ge.z,null)}}const le=P.children;for(let ge=0,Ee=le.length;ge<Ee;ge++)Yl(le[ge],H,$,Z)}function ph(P,H,$,Z){const V=P.opaque,le=P.transmissive,ge=P.transparent;u.setupLightsView($),ut===!0&&fe.setGlobalState(y.clippingPlanes,$),Z&&Ae.viewport(L.copy(Z)),V.length>0&&ia(V,H,$),le.length>0&&ia(le,H,$),ge.length>0&&ia(ge,H,$),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function mh(P,H,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Z.id]===void 0&&(u.state.transmissionRenderTarget[Z.id]=new Sr(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?Zo:Ni,minFilter:Qr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const le=u.state.transmissionRenderTarget[Z.id],ge=Z.viewport||L;le.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);const Ee=y.getRenderTarget(),Me=y.getActiveCubeFace(),Be=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(B),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),lt&&Le.render($);const We=y.toneMapping;y.toneMapping=_r;const Ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),u.setupLightsView(Z),ut===!0&&fe.setGlobalState(y.clippingPlanes,Z),ia(P,$,Z),et.updateMultisampleRenderTarget(le),et.updateRenderTargetMipmap(le),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let At=0,Wt=H.length;At<Wt;At++){const Ft=H[At],Pt=Ft.object,ke=Ft.geometry,Ht=Ft.material,vt=Ft.group;if(Ht.side===Ti&&Pt.layers.test(Z.layers)){const Fn=Ht.side;Ht.side=Nn,Ht.needsUpdate=!0,gh(Pt,$,Z,ke,Ht,vt),Ht.side=Fn,Ht.needsUpdate=!0,ft=!0}}ft===!0&&(et.updateMultisampleRenderTarget(le),et.updateRenderTargetMipmap(le))}y.setRenderTarget(Ee,Me,Be),y.setClearColor(B,q),Ne!==void 0&&(Z.viewport=Ne),y.toneMapping=We}function ia(P,H,$){const Z=H.isScene===!0?H.overrideMaterial:null;for(let V=0,le=P.length;V<le;V++){const ge=P[V],Ee=ge.object,Me=ge.geometry,Be=ge.group;let We=ge.material;We.allowOverride===!0&&Z!==null&&(We=Z),Ee.layers.test($.layers)&&gh(Ee,H,$,Me,We,Be)}}function gh(P,H,$,Z,V,le){P.onBeforeRender(y,H,$,Z,V,le),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(y,H,$,Z,P,le),V.transparent===!0&&V.side===Ti&&V.forceSinglePass===!1?(V.side=Nn,V.needsUpdate=!0,y.renderBufferDirect($,H,Z,V,P,le),V.side=br,V.needsUpdate=!0,y.renderBufferDirect($,H,Z,V,P,le),V.side=Ti):y.renderBufferDirect($,H,Z,V,P,le),P.onAfterRender(y,H,$,Z,V,le)}function ra(P,H,$){H.isScene!==!0&&(H=Ce);const Z=Re.get(P),V=u.state.lights,le=u.state.shadowsArray,ge=V.state.version,Ee=ee.getParameters(P,V.state,le,H,$),Me=ee.getProgramCacheKey(Ee);let Be=Z.programs;Z.environment=P.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(P.isMeshStandardMaterial?Yt:cn).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Be===void 0&&(P.addEventListener("dispose",ne),Be=new Map,Z.programs=Be);let We=Be.get(Me);if(We!==void 0){if(Z.currentProgram===We&&Z.lightsStateVersion===ge)return xh(P,Ee),We}else Ee.uniforms=ee.getUniforms(P),P.onBeforeCompile(Ee,y),We=ee.acquireProgram(Ee,Me),Be.set(Me,We),Z.uniforms=Ee.uniforms;const Ne=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ne.clippingPlanes=fe.uniform),xh(P,Ee),Z.needsLights=Fm(P),Z.lightsStateVersion=ge,Z.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.lightProbe.value=V.state.probe,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.directionalShadowMap.value=V.state.directionalShadowMap,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotShadowMap.value=V.state.spotShadowMap,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMap.value=V.state.pointShadowMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=We,Z.uniformsList=null,We}function vh(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=Ga.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function xh(P,H){const $=Re.get(P);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function zm(P,H,$,Z,V){H.isScene!==!0&&(H=Ce),et.resetTextureUnits();const le=H.fog,ge=Z.isMeshStandardMaterial?H.environment:null,Ee=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ys,Me=(Z.isMeshStandardMaterial?Yt:cn).get(Z.envMap||ge),Be=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,We=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!$.morphAttributes.position,ft=!!$.morphAttributes.normal,At=!!$.morphAttributes.color;let Wt=_r;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Wt=y.toneMapping);const Ft=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pt=Ft!==void 0?Ft.length:0,ke=Re.get(Z),Ht=u.state.lights;if(ut===!0&&(te===!0||P!==E)){const An=P===E&&Z.id===S;fe.setState(Z,P,An)}let vt=!1;Z.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ht.state.version||ke.outputColorSpace!==Ee||V.isBatchedMesh&&ke.batching===!1||!V.isBatchedMesh&&ke.batching===!0||V.isBatchedMesh&&ke.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ke.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ke.instancing===!1||!V.isInstancedMesh&&ke.instancing===!0||V.isSkinnedMesh&&ke.skinning===!1||!V.isSkinnedMesh&&ke.skinning===!0||V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null||ke.envMap!==Me||Z.fog===!0&&ke.fog!==le||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==fe.numPlanes||ke.numIntersection!==fe.numIntersection)||ke.vertexAlphas!==Be||ke.vertexTangents!==We||ke.morphTargets!==Ne||ke.morphNormals!==ft||ke.morphColors!==At||ke.toneMapping!==Wt||ke.morphTargetsCount!==Pt)&&(vt=!0):(vt=!0,ke.__version=Z.version);let Fn=ke.currentProgram;vt===!0&&(Fn=ra(Z,H,V));let ls=!1,kn=!1,io=!1;const Vt=Fn.getUniforms(),Yn=ke.uniforms;if(Ae.useProgram(Fn.program)&&(ls=!0,kn=!0,io=!0),Z.id!==S&&(S=Z.id,kn=!0),ls||E!==P){Ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Vt.setValue(F,"projectionMatrix",P.projectionMatrix),Vt.setValue(F,"viewMatrix",P.matrixWorldInverse);const Dn=Vt.map.cameraPosition;Dn!==void 0&&Dn.setValue(F,ye.setFromMatrixPosition(P.matrixWorld)),Ve.logarithmicDepthBuffer&&Vt.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Vt.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,kn=!0,io=!0)}if(V.isSkinnedMesh){Vt.setOptional(F,V,"bindMatrix"),Vt.setOptional(F,V,"bindMatrixInverse");const An=V.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Vt.setValue(F,"boneTexture",An.boneTexture,et))}V.isBatchedMesh&&(Vt.setOptional(F,V,"batchingTexture"),Vt.setValue(F,"batchingTexture",V._matricesTexture,et),Vt.setOptional(F,V,"batchingIdTexture"),Vt.setValue(F,"batchingIdTexture",V._indirectTexture,et),Vt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Vt.setValue(F,"batchingColorTexture",V._colorsTexture,et));const jn=$.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ce.update(V,$,Fn),(kn||ke.receiveShadow!==V.receiveShadow)&&(ke.receiveShadow=V.receiveShadow,Vt.setValue(F,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Yn.envMap.value=Me,Yn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(Yn.envMapIntensity.value=H.environmentIntensity),kn&&(Vt.setValue(F,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&Nm(Yn,io),le&&Z.fog===!0&&re.refreshFogUniforms(Yn,le),re.refreshMaterialUniforms(Yn,Z,j,Q,u.state.transmissionRenderTarget[P.id]),Ga.upload(F,vh(ke),Yn,et)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ga.upload(F,vh(ke),Yn,et),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Vt.setValue(F,"center",V.center),Vt.setValue(F,"modelViewMatrix",V.modelViewMatrix),Vt.setValue(F,"normalMatrix",V.normalMatrix),Vt.setValue(F,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const An=Z.uniformsGroups;for(let Dn=0,jl=An.length;Dn<jl;Dn++){const Cr=An[Dn];Ze.update(Cr,Fn),Ze.bind(Cr,Fn)}}return Fn}function Nm(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Fm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,H,$){const Z=Re.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Re.get(P.texture).__webglTexture=H,Re.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){const $=Re.get(P);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const km=F.createFramebuffer();this.setRenderTarget=function(P,H=0,$=0){C=P,b=H,w=$;let Z=!0,V=null,le=!1,ge=!1;if(P){const Me=Re.get(P);if(Me.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(Me.__webglFramebuffer===void 0)et.setupRenderTarget(P);else if(Me.__hasExternalTextures)et.rebindTextures(P,Re.get(P.texture).__webglTexture,Re.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ne=P.depthTexture;if(Me.__boundDepthTexture!==Ne){if(Ne!==null&&Re.has(Ne)&&(P.width!==Ne.image.width||P.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(P)}}const Be=P.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ge=!0);const We=Re.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(We[H])?V=We[H][$]:V=We[H],le=!0):P.samples>0&&et.useMultisampledRTT(P)===!1?V=Re.get(P).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[$]:V=We,L.copy(P.viewport),I.copy(P.scissor),U=P.scissorTest}else L.copy(xe).multiplyScalar(j).floor(),I.copy(ze).multiplyScalar(j).floor(),U=dt;if($!==0&&(V=km),Ae.bindFramebuffer(F.FRAMEBUFFER,V)&&Z&&Ae.drawBuffers(P,V),Ae.viewport(L),Ae.scissor(I),Ae.setScissorTest(U),le){const Me=Re.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,$)}else if(ge){const Me=H;for(let Be=0;Be<P.textures.length;Be++){const We=Re.get(P.textures[Be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Be,We.__webglTexture,$,Me)}}else if(P!==null&&$!==0){const Me=Re.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(P,H,$,Z,V,le,ge,Ee=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){Ae.bindFramebuffer(F.FRAMEBUFFER,Me);try{const Be=P.textures[Ee],We=Be.format,Ne=Be.type;if(!Ve.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-Z&&$>=0&&$<=P.height-V&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee),F.readPixels(H,$,Z,V,De.convert(We),De.convert(Ne),le))}finally{const Be=C!==null?Re.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(P,H,$,Z,V,le,ge,Ee=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me)if(H>=0&&H<=P.width-Z&&$>=0&&$<=P.height-V){Ae.bindFramebuffer(F.FRAMEBUFFER,Me);const Be=P.textures[Ee],We=Be.format,Ne=Be.type;if(!Ve.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.bufferData(F.PIXEL_PACK_BUFFER,le.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee),F.readPixels(H,$,Z,V,De.convert(We),De.convert(Ne),0);const At=C!==null?Re.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,At);const Wt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await C1(F,Wt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,le),F.deleteBuffer(ft),F.deleteSync(Wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,$=0){const Z=Math.pow(2,-$),V=Math.floor(P.image.width*Z),le=Math.floor(P.image.height*Z),ge=H!==null?H.x:0,Ee=H!==null?H.y:0;et.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,ge,Ee,V,le),Ae.unbindTexture()};const Om=F.createFramebuffer(),Bm=F.createFramebuffer();this.copyTextureToTexture=function(P,H,$=null,Z=null,V=0,le=null){le===null&&(V!==0?(ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=V,V=0):le=0);let ge,Ee,Me,Be,We,Ne,ft,At,Wt;const Ft=P.isCompressedTexture?P.mipmaps[le]:P.image;if($!==null)ge=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Me=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,We=$.min.y,Ne=$.isBox3?$.min.z:0;else{const jn=Math.pow(2,-V);ge=Math.floor(Ft.width*jn),Ee=Math.floor(Ft.height*jn),P.isDataArrayTexture?Me=Ft.depth:P.isData3DTexture?Me=Math.floor(Ft.depth*jn):Me=1,Be=0,We=0,Ne=0}Z!==null?(ft=Z.x,At=Z.y,Wt=Z.z):(ft=0,At=0,Wt=0);const Pt=De.convert(H.format),ke=De.convert(H.type);let Ht;H.isData3DTexture?(et.setTexture3D(H,0),Ht=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(et.setTexture2DArray(H,0),Ht=F.TEXTURE_2D_ARRAY):(et.setTexture2D(H,0),Ht=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);const vt=F.getParameter(F.UNPACK_ROW_LENGTH),Fn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ls=F.getParameter(F.UNPACK_SKIP_PIXELS),kn=F.getParameter(F.UNPACK_SKIP_ROWS),io=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ft.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),F.pixelStorei(F.UNPACK_SKIP_ROWS,We),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ne);const Vt=P.isDataArrayTexture||P.isData3DTexture,Yn=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){const jn=Re.get(P),An=Re.get(H),Dn=Re.get(jn.__renderTarget),jl=Re.get(An.__renderTarget);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,jl.__webglFramebuffer);for(let Cr=0;Cr<Me;Cr++)Vt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(P).__webglTexture,V,Ne+Cr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(H).__webglTexture,le,Wt+Cr)),F.blitFramebuffer(Be,We,ge,Ee,ft,At,ge,Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||Re.has(P)){const jn=Re.get(P),An=Re.get(H);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,Om),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bm);for(let Dn=0;Dn<Me;Dn++)Vt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jn.__webglTexture,V,Ne+Dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,jn.__webglTexture,V),Yn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,An.__webglTexture,le,Wt+Dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,An.__webglTexture,le),V!==0?F.blitFramebuffer(Be,We,ge,Ee,ft,At,ge,Ee,F.COLOR_BUFFER_BIT,F.NEAREST):Yn?F.copyTexSubImage3D(Ht,le,ft,At,Wt+Dn,Be,We,ge,Ee):F.copyTexSubImage2D(Ht,le,ft,At,Be,We,ge,Ee);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yn?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(Ht,le,ft,At,Wt,ge,Ee,Me,Pt,ke,Ft.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Ht,le,ft,At,Wt,ge,Ee,Me,Pt,Ft.data):F.texSubImage3D(Ht,le,ft,At,Wt,ge,Ee,Me,Pt,ke,Ft):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,le,ft,At,ge,Ee,Pt,ke,Ft.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,le,ft,At,Ft.width,Ft.height,Pt,Ft.data):F.texSubImage2D(F.TEXTURE_2D,le,ft,At,ge,Ee,Pt,ke,Ft);F.pixelStorei(F.UNPACK_ROW_LENGTH,vt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ls),F.pixelStorei(F.UNPACK_SKIP_ROWS,kn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,io),le===0&&H.generateMipmaps&&F.generateMipmap(Ht),Ae.unbindTexture()},this.initRenderTarget=function(P){Re.get(P).__webglFramebuffer===void 0&&et.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?et.setTextureCube(P,0):P.isData3DTexture?et.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?et.setTexture2DArray(P,0):et.setTexture2D(P,0),Ae.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,Ae.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),n.unpackColorSpace=_t._getUnpackColorSpace()}}function $y(t,e,n){const i=t.clone(),r=e.clone().multiplyScalar(-Math.max(0,t.max.y+4)/e.y);return i.union(t.clone().translate(r)).expandByScalar(n)}function kd(t,e,n,i){const r=t.min,s=t.max,o=new G;let a=n,l=i,c=0,h=0;for(const f of[r.x,s.x])for(const d of[r.y,s.y])for(const p of[r.z,s.z]){if(o.set(f,d,p).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const v=(o.x+1)*n/2,x=(o.y+1)*i/2;a=Math.min(a,Math.floor(v)-2),l=Math.min(l,Math.floor(x)-2),c=Math.max(c,Math.ceil(v)+2),h=Math.max(h,Math.ceil(x)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(n,c)-a),h:Math.max(0,Math.min(i,h)-l)}}let rt=96,Od=jt.crossing.id,Jn=new Uint8Array(rt*rt),O0=Float64Array.from({length:rt*rt},(t,e)=>Ie(e%rt-48,Math.floor(e/rt)-48));const Zy=Array.from({length:192},(t,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Ai=new Uint8Array(rt*rt),ku=new Uint8Array(Ai.length),$s=0,Ou,Bd;const Jf=new WeakMap;let Is;function Bu(t){t?Jn.set(t):Jn.fill(0),Is=void 0}function B0(t,e,n){const i=Jf.get(t);return i&&i.x===t.x&&i.z===t.z&&i.sign===n&&i.range===e&&i.generation===$s?i:void 0}let Ha=new Uint32Array(Ai.length),Va=new Uint8Array(Ai.length);function G0(t){Od===t.id&&rt===t.fog||(Od=t.id,rt=t.fog,Jn=new Uint8Array(rt*rt),O0=Float64Array.from({length:rt*rt},(e,n)=>Ie(n%rt-rt/2,Math.floor(n/rt)-rt/2)),Ai=new Uint8Array(rt*rt),ku=new Uint8Array(rt*rt),Ha=new Uint32Array(rt*rt),Va=new Uint8Array(rt*rt),Ou=void 0,Is=void 0,$s++)}function Ky(t,e,n){if(!(n!==void 0&&t===Ou&&n===Bd)){Ou=t,Bd=n,Ai.fill(0);for(const i of f0(t))for(let r=Math.max(-e,Math.floor(i.z-i.radius));r<Math.min(e,i.z+i.radius);r++)for(let s=Math.max(-e,Math.floor(i.x-i.radius));s<Math.min(e,i.x+i.radius);s++)Math.hypot(s-i.x,r-i.z)<i.radius&&(Ai[(r+e)*rt+s+e]=1);for(const i of t)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-e,Math.ceil(i.z-i.d/2));r<e&&r<i.z+i.d/2;r++)for(let s=Math.max(-e,Math.ceil(i.x-i.w/2));s<e&&s<i.x+i.w/2;s++)mi(k(s,r),i)&&(Ai[s+e+rt*(r+e)]=1);Ai.some((i,r)=>i!==ku[r])&&($s++,ku.set(Ai))}}function Jy(t,e,n){G0(Oe(e));const i=rt/2;Ky(e,i,n);const r=t.flatMap(s=>N(s).map(o=>({man:o,range:sf(s.vehicle?.kind),sign:o.port?.sign??0})));return Is?.generation===$s&&Is.observers.length===r.length&&r.every(({man:s,range:o,sign:a},l)=>B0(s,o,a)===Is?.observers[l])?!1:(Qy(t,i),Is={generation:$s,observers:r.map(({man:s})=>Jf.get(s))},!0)}function Qy(t,e){for(let n=0;n<Jn.length;n++)Jn[n]=Jn[n]>50?108:48;for(const n of t)for(let i of N(n)){const r=sf(n.vehicle?.kind),s=i.port?.sign??0,o=B0(i,r,s);if(o){for(let c=0;c<o.cells.length;c++)Jn[o.cells[c]]=255;continue}let a=0;const l=Ie(i.x,i.z);for(const[c,h]of Zy)if(!(i.port&&(h*i.port.sign<=0||Math.abs(c)>=3*Math.abs(h))))for(let f=0;f<r;f++){let d=Math.round(i.x+f*c),p=Math.round(i.z+f*h);if(d<-e||d>=e||p<-e||p>=e)break;let v=d+e+rt*(p+e);if(Va[v]||(Va[v]=1,Ha[a++]=v,Jn[v]=255),Ai[v]&&(!i.port||f>1)||O0[v]>l+1.55)break}for(let c=0;c<a;c++)Va[Ha[c]]=0;Jf.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:$s,cells:Ha.slice(0,a)})}}let Ii=jt.crossing;const Zt=new Xf,$t=new Kn(41,1,.3,230),Et=new jy({antialias:!1});document.body.append(Et.domElement);Zt.background=new nt(14145216);Zt.fog=new qf(14998212,.006);const gn=new cx(16772559,2.35);gn.position.set(-32,47,-18);gn.castShadow=!0;Object.assign(gn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});gn.shadow.mapSize.set(2048,2048);gn.shadow.normalBias=.045;Et.shadowMap.enabled=!0;Et.shadowMap.autoUpdate=!1;Et.shadowMap.needsUpdate=!0;Et.shadowMap.type=Ul;const H0=new ox(14872063,9606013,1.72),vi=new Xf;vi.background=Zt.background;vi.fog=Zt.fog;Zt.background=null;const V0=gn.clone();V0.castShadow=!1;Zt.add(V0,H0);vi.add(gn,H0.clone());const Gt=new G(0,0,5);let Qi=.27,tn=46;function vn(t=0,e=1){Qi+=t,tn=A1.clamp(tn*e,10,Ii.maxZoom??(Ii.id==="crossing"?80:120)),Gt.clampScalar(-Ii.bound,Ii.bound),$t.position.set(Math.sin(Qi)*.73,.69,Math.cos(Qi)*.73).multiplyScalar(tn).add(Gt),$t.lookAt(Gt),$t.updateMatrixWorld()}let W0=1;function q0(t=1,e=1){W0=e;const n=e<=1?Ev:Ul;if(Et.shadowMap.type!==n){Et.shadowMap.type=n;const r=new Set;vi.traverse(s=>{if(s instanceof en&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;ea()}const i=[512,1024,1536,2048][e];gn.shadow.mapSize.x!==i&&(gn.shadow.map?.dispose(),gn.shadow.map=null,gn.shadow.mapSize.set(i,i),Et.shadowMap.needsUpdate=!0,Ns=""),Et.setPixelRatio(t),Et.setSize(innerWidth,innerHeight),$t.aspect=innerWidth/innerHeight,$t.updateProjectionMatrix(),vn()}const uo=new fx,eb=new fr(new G(0,1,0),0);function fn(t,e){uo.setFromCamera(new at(t/innerWidth*2-1,1-e/innerHeight*2),$t);const n=uo.ray.intersectPlane(eb,new G);for(let i=0;i<5;i++)uo.ray.at((Ie(n.x,n.z)-uo.ray.origin.y)/uo.ray.direction.y,n);return n}const cl=new Sr(1,1);cl.depthTexture=new Yf(1,1);let Ns="",ul=0,Ao="";const fl=new Xf;fl.background=vi.background;fl.fog=vi.fog;const Zi=new C0(Jn,rt,rt,Nl);Zi.magFilter=Zi.minFilter=di;const X0=new Tt,ss=new en(new ii(2,2),new tr({uniforms:{vision:{value:Zi},fogSpan:{value:rt},playableBound:{value:35.5},inverseVP:{value:X0},img:{value:cl.texture},depth:{value:cl.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));ss.frustumCulled=!1;ss.renderOrder=-100;Zt.add(ss);let Wr,Y0=96;function tb(t){if(Ii.id===t.id&&Zi.image.width===t.fog)return;Ii=t,G0(t),Zi.dispose(),Zi.image={data:Jn,width:rt,height:rt},Zi.needsUpdate=!0,ss.material.uniforms.fogSpan.value=rt,ss.material.uniforms.playableBound.value=t.bound+.5;const e=t.id==="crossing"?48:t.extent*4/3;Y0=e*2,Object.assign(gn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:t.id==="crossing"?140:t.extent*5}),gn.position.set(-32,47,-18).multiplyScalar(e/48),gn.shadow.camera.updateProjectionMatrix(),$t.far=Math.max(230,t.extent*4),$t.updateProjectionMatrix(),vn(),ea()}function ea(t){if(t&&Ns&&!Et.shadowMap.needsUpdate){Wr=t,Et.shadowMap.needsUpdate=!0;return}Wr=void 0,Ns="",Et.shadowMap.needsUpdate=!0}const Qf=()=>[Gt.x,Gt.z,Qi,tn].join();function eh(){Ao=Qf(),ul=0}function nb(){return performance.now()<ul||Ao!==Qf()}let Gu=!1;function ib(){Gu=!1;let{width:t,height:e}=Et.domElement;const n=Qf(),i=performance.now();Ao&&n!==Ao&&(ul=i+220),Ao=n;const r=i<ul,s=[t,e,n].join();if(Ns!==s||Wr||!r&&Et.shadowMap.needsUpdate){Gu=!0;const a=cl,l=1;a.setSize(Math.round(t*l),Math.round(e*l));const c=vi.userData.cutaway?.();c&&(Et.shadowMap.needsUpdate=!0);const h=gn.shadow.map;if(Wr&&!r&&!c&&Ns===s&&h){const d=4*Y0/h.width,p=kd(Wr,gn.shadow.camera,h.width,h.height);p&&(h.scissor.set(p.x,p.y,p.w,p.h),h.scissorTest=!0);const v=kd($y(Wr,gn.position,d),$t,a.width,a.height);v&&(a.scissor.set(v.x,v.y,v.w,v.h),a.scissorTest=!0)}Wr=void 0;const f=Et.shadowMap.needsUpdate;r&&(Et.shadowMap.needsUpdate=!1),Et.setRenderTarget(a),Et.render(vi,$t),a.scissorTest=!1,h&&(h.scissorTest=!1),Et.setRenderTarget(null),r&&(Et.shadowMap.needsUpdate=f),ss.material.uniforms.img.value=a.texture,ss.material.uniforms.depth.value=a.depthTexture,X0.multiplyMatrices($t.matrixWorld,$t.projectionMatrixInverse),Ns=s}const o=Et.shadowMap.needsUpdate;return Et.shadowMap.needsUpdate=!1,Et.render(Zt,$t),Et.shadowMap.needsUpdate=o,r}const qr=new xi(new Ol(1,1),new Tn({color:12105906,transparent:!0,opacity:.32,depthWrite:!1}),96);qr.frustumCulled=!1;Zt.add(qr);const Ca=new Xt;let fo;function rb(t,e){qr.count=0;for(const n of t.fieldEngineering?.smoke??[])if(!(n.until<=t.time))for(let i=0;i<6&&qr.count<96;i++)Ca.position.set(n.x+Math.sin(i*2.4)*2,Ie(n.x,n.z)+1.4+i%2,n.z+Math.cos(i*2.4)*2),Ca.scale.set(3.2,1.8,3.2),Ca.updateMatrix(),qr.setMatrixAt(qr.count++,Ca.matrix);qr.instanceMatrix.needsUpdate=!0,fo??=Object.assign(document.createElement("div"),{id:"engineeringMarkers"}),fo.parentElement||document.getElementById("hud").append(fo),fo.replaceChildren();for(const n of t.fieldEngineering?.devices??[])if(n.active&&n.revealed&1<<t.player){const i=e(n,.15);if(i.x<0||i.z<0||i.x>innerWidth||i.z>innerHeight)continue;const r=document.createElement("span");r.textContent=n.kind==="demo"?"З":n.kind==="atMine"?"ТМ":"М",r.style.left=i.x+"px",r.style.top=i.z+"px",r.className=n.team===t.player?"own":"enemy",fo.append(r)}}const Gd=new WeakMap;function Pn(t,e){Gd.get(t)!==e&&(Gd.set(t,e),t.innerHTML=e)}let Gn="hq",Hu;const Zn=t=>document.getElementById(t);function j0(t,e){Gn=e,Hu=t,Zn("hq").hidden=!1}function th(t){return t.base?.facilities.find(e=>e.team===t.player&&e.kind===Gn&&Xn(t,e))}const sb=()=>Gn;function ob(t,e,n){Pn(Zn("factoryTabs"),["hq","barracks","support","motor"].map(i=>`<button id="facility-${i}" data-action="tab" data-kind="${i}"><b></b><small></small></button>`).join("")),Zn("basePanel").onclick=i=>{const r=i.target.closest("button");if(!r)return;const s=t(),o=r.dataset.action;if(o==="tab"){Gn=r.dataset.kind;return}if(o==="build"){const l=Il(s,s.player,Gn);l?Zn("why").textContent=l:n(Gn);return}const a=th(s);if(a){if(o==="cancel"&&(Zn("why").textContent=Gg(s,s.player,a.id)||"Площадка отменена. Неиспользованные ресурсы возвращены."),o==="queue"&&(Zn("why").textContent=Op(s,s.player,a.id)||"Заказ отменён. Ресурсы возвращены."),o==="resume"){const c=[...e().map(h=>s.squads[h]),...s.side(s.player)].find(h=>h?.team===s.player&&h.engineer&&!h.engineer.job&&!h.engineer.work&&h.engineer.building==null&&N(h).length>=2);Zn("why").textContent=c?wf(s,c,a.id)||"Инженеры идут продолжать стройку":"Нужны свободные инженеры"}if(o==="pause"&&a.builder!=null){const l=s.squads[a.builder];l.engineer&&(l.engineer.building=void 0);for(const c of N(l))c.route=[];a.builder=void 0,Zn("why").textContent="Стройка приостановлена. Можно продолжить другим расчётом."}}}}function ab(t){if(Zn("basePanel").hidden=!t.base,!t.base)return;Hu!==t&&(Gn="hq",Hu=t);for(const a of["hq","barracks","support","motor"]){const l=t.base.facilities.find(h=>h.team===t.player&&h.kind===a&&Xn(t,h)),c=Zn("facility-"+a);c.classList.toggle("active",a===Gn),c.setAttribute("aria-pressed",String(a===Gn)),c.querySelector("b").textContent=sl(t,t.player,a),c.querySelector("small").textContent=l?is(t,l)?l.queue?"Производство":"Готово":`Стройка ${Math.floor(l.progress/Ui[a].time*100)}%`:"Не построено"}const e=th(t),n=Ui[Gn],i=Il(t,t.player,Gn);let r="";e?is(t,e)?e.queue&&(r='<button id="cancel-production" data-action="queue">Отменить заказ · возврат</button>'):r=`<span id="constructionProgress"></span><button id="resume-building" data-action="${e.builder==null?"resume":"pause"}">${e.builder==null?"Продолжить":"Остановить"}</button><button id="cancel-building" data-action="cancel">Отменить площадку</button>`:r=`<button id="build-${Gn}" data-action="build" class="${i?"unavailable":""}" title="${i}">Строить · ${n.men} Р${n.fuel?` · ${n.fuel} Т`:""} · ${n.time} с</button>`;const s=e?` · Прочность ${Math.ceil(t.blocks[e.block].hp)} / ${n.hp}`:"";Pn(Zn("factoryActions"),r);const o=document.getElementById("constructionProgress");o&&e&&(o.textContent=`${Math.floor(e.progress/n.time*100)}% · ${e.builder==null?"Нужны инженеры":"Работы идут, под огнём пауза"}`),Zn("factoryDescription").textContent={hq:"Инженеры и общие приказы",barracks:"Стрелки и пулемётные расчёты",support:"Миномёты и противотанковые пушки",motor:"Бронеавтомобили, БТР и танки"}[Gn]+s}function $0(t,e,[n,i,r,s]){const o=r-n,a=s-i,l=Math.max(0,Math.min(1,((t-n)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(t-n-l*o,e-i-l*a)}function lb(t){if(t==="crossing")return[];const e=[];for(const n of jt[t].crossings)for(const i of[-1,1]){const r=t==="railway"&&n===0?20:0;e.push({x:n+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:n+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:n+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const cb=t=>JSON.stringify(t.map(({kind:e,x:n,z:i,w:r,d:s})=>[e,n,i,r,s]));function nh(t="crossing"){if(t==="crossing")return ks(gp(),t);const e=jt[t],n=ks([],t);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723,frontier:19440916,district:19441007}[t];const r=()=>(i=i*16807%2147483647)/2147483647,s=(f,d,p=4.5)=>e.roads.some(v=>$0(f,d,v)<p),o=(f,d)=>t==="railway"&&Math.abs(f)<25&&Math.abs(d)<94||!!e.sectors?.some(p=>Math.hypot(p.x-f,p.z-d)<9)||Math.abs(f)<12&&Math.abs(d)>e.hub-4&&Math.abs(d)<e.base+2||Math.hypot(f,d-e.hub)<8||Math.hypot(f,d+e.hub)<8||Math.hypot(f,d-e.base)<10||Math.hypot(f,d+e.base)<10||e.crossings.some(p=>Math.hypot(f-p,d)<7),a=(f,d,p,v,x,g)=>n.push({...k(d,p),kind:f,w:v,d:x,hp:g});for(const[f,d]of e.villages)for(const[p,v]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const x=f+p,g=d+v;s(x,g,7)||o(x,g)||Math.max(Math.abs(x),Math.abs(g))>e.bound-7||(a("house",x,g,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(x,g+6,3)||a("wall",x,g+6,6,.6,105),s(x-6,g,3)||a("fence",x-6,g,.32,7,42))}const l=lb(t),c=l.filter(f=>f.kind==="house");for(let f=n.length-1;f>=0;f--){const d=n[f];(d.kind==="wall"||d.kind==="fence")&&c.some(p=>Math.abs(p.x-d.x)<(p.w+d.w)/2+2&&Math.abs(p.z-d.z)<(p.d+d.d)/2+2)&&n.splice(f,1)}n.push(...l);const h={valley:190,forest:330,farmland:250,railway:420,frontier:760,district:1100}[t];for(let f=0,d=0;f<h&&d<8e3;d++){const p=Math.round((r()*2-1)*(e.bound-3)),v=Math.round((r()*2-1)*(e.bound-3));s(p,v)||o(p,v)||e.river&&Math.abs(v)<7||n.some(x=>mi(k(p,v),x,2.4))||(a("tree",p,v,1,1,65),f++)}return n}function ub(t,e,n=0){return e===4?"":t===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?t?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?t?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(n===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":t?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function fb(t){return t.breakthrough?5:t.tutorial>=0?4:t.annihilation?3:t.supply?2:t.mechanized?0:1}function hb(t){return t.recoveryCourse?"recovery":t.transportCourse?"transport":t.supplyCourse?"supply":t.armorCourse?"armor":"infantry"}function Z0(t,e,n,i,r,s={}){const o=i===4;o&&Oe(t).id!=="crossing"&&(t=nh("crossing"));const a=e===1?1:0,l=new If(t,a,n,Math.random,i!==1&&(!o||r!=="infantry"),i===2||o&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?Oe(t).allies:0,1]);return l.annihilation=i===3,l.tutorial=o?0:-1,o&&(l.level=0,r==="armor"&&Jg(l),r==="supply"&&Lg(l),r==="transport"&&Zg(l),r==="recovery"&&Ag(l)),s.baseBuilding&&!o&&Vg(l),l}const K0="rubezh.preferences.v1",J0=()=>localStorage;function db(t=J0){const e={quality:1,muted:!1};try{const n=JSON.parse(t().getItem(K0)??"null");n&&typeof n=="object"&&!Array.isArray(n)&&(Number.isInteger(n.quality)&&n.quality>=0&&n.quality<=4&&(e.quality=n.quality===4?1:n.quality),typeof n.muted=="boolean"&&(e.muted=n.muted))}catch{}return e}function Hd(t,e=J0){try{e().setItem(K0,JSON.stringify({quality:t.quality,muted:t.muted}))}catch{}}function pb(){const t=document.createElement("dialog");t.id="controlsGuide",t.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Пехота против техники","Выберите стрелков, нажмите «ПТ» и коснитесь видимой вражеской машины в пределах 7 м. Попадание может повредить двигатель уже подбитой машины. Приказ восстанавливается 20 секунд, в боях со снабжением он расходует 20 боеприпасов. «Стоп» отменяет выбор цели."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Миномётный расчёт","В новых боях снабжения закажите миномёт через здание поддержки; в старых сохранениях — через штаб. Три бойца переносят орудие, для огня нужны хотя бы двое и 2,5 с на установку после остановки. Выберите «Навесной огонь» и видимую своей стороной область в пределах 10–44 м: преграды между расчётом и целью не мешают навесному огню. Каждая мина расходует 3 боеприпаса. При потере видимости или боеприпасов огонь ждёт; новый приказ движения и «Стоп» прекращают обстрел. В домах миномёт не размещается. Посадить расчёт можно через выбранный БТР."],["Противотанковая пушка","В новых боях снабжения закажите ПТ-пушку через здание поддержки; в старых сохранениях — через штаб. Расчёт из трёх бойцов медленно перекатывает орудие; для огня нужны двое и 2,8 с после остановки. «Сектор» задаёт направление на 90°, касание видимой вражеской машины выбирает приоритетную цель. Пушка автоматически стреляет по видимой технике в секторе прямой наводкой, за 2 боеприпаса. Дома и рельеф блокируют выстрел; пехота может обойти позицию с фланга. Пушка не садится в БТР и не занимает дом. «Стоп» останавливает перекатку, после установки расчёт снова прикрывает сектор."],["Строительство базы","В новых боях «Снабжение» и «Прорыв» есть штаб и стартовые инженеры. Выберите инженеров и «База» либо откройте «Штаб». Вкладки зданий показывают доступные войска. Казармы выпускают стрелков и пулемёты, поддержка — миномёты и ПТ-пушки, танковый парк — машины. Для поддержки нужны казармы, для танкового парка — поддержка. Нажмите «Строить» и укажите свободную видимую площадку сбоку своей базы, до 26 м; центральный выезд нельзя перекрывать. Инженеры подойдут к площадке. Под огнём или без двух бойцов работы не идут. Стоп или движение приостанавливает стройку; «Продолжить» назначает свободный расчёт. Отмена площадки возвращает неиспользованную долю цены. Готовые здания можно выбрать касанием на карте или вкладкой штаба; у каждого своя очередь. Заказ отменяется с полным возвратом. Разрушение здания снимает его очередь с возвратом, но стоимость самой постройки не возвращается. Старые сохранения и обучение сохраняют прежний штаб без стройки."],["Инженеры и сапёры","Только инженеры чинят технику, включая танки: два бойца до 6 м, 12 топлива при начале; работать можно вне снабжения. Движение, потери, огонь и Стоп прекращают ремонт. Мешки — укрытие за 20 резервов. Работы — проволока, мины, склады, ремонт зданий, разминирование, оборудование, разбор обломков и занятие брошенных орудий. Миноискатель за 30 боеприпасов обнаруживает мины и даёт кусачки; огнемёт за 60 доступен Германии/СССР вместо миноискателя. США строят ежи и огневые позиции, применяют дым и подавляющий огонь; Германия строит бункеры и с первым рангом оказывает помощь; СССР ставит дистанционные заряды. Улучшение позиции/бункера стоит 60 боеприпасов. Занятие орудия переводит в него двух инженеров и учитывает лимит армии."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];t.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([n,i])=>"<dt>"+n+"</dt><dd>"+i+"</dd>").join("")+"</dl>",t.addEventListener("close",()=>t.remove(),{once:!0}),document.body.append(t),t.showModal()}const Vd=new WeakMap;function mb(t,e){const n=Vd.get(t),i=t.clientWidth,r=e.length!==n?.ids.length||e.some((v,x)=>v!==n?.ids[x]),s=r?(n?e.find(v=>!n.ids.includes(v)):void 0)??e[0]:n?Number(n.target.id.slice(1)):e[0],o=t.querySelector("#s"+s);if(!o)return;const a=o.offsetWidth,l=o.offsetLeft,c=document.activeElement,h=c instanceof HTMLElement&&t.contains(c),f=h&&!e.includes(Number(c.id.slice(1)));if(!r&&n?.width===i&&n.target===o&&n.targetWidth===a&&n.targetOffset===l&&!f)return;(r||f)&&h&&o.focus({preventScroll:!0}),Vd.set(t,{ids:[...e],width:i,target:o,targetWidth:a,targetOffset:l});const d=o.getBoundingClientRect(),p=t.getBoundingClientRect();d.left<p.left?t.scrollLeft+=d.left-p.left:d.right>p.right&&(t.scrollLeft+=d.right-p.right)}function gb(){const t={group:'<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>',back:'<path d="m11 5-7 7 7 7m9-14-7 7 7 7"/>',reverse:'<path d="M20 12H4m6-6-6 6 6 6"/>',repair:'<path d="m14 6 4 4m-9 5-5 5m5-5 6-6M14 3a6 6 0 0 0-5 8L3 17a3 3 0 0 0 4 4l6-6a6 6 0 0 0 8-5l-4 2-5-5 2-4Z"/>'};for(const[n,i]of Object.entries(t)){const r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`;document.getElementById(n).style.setProperty("--order-icon",`url("data:image/svg+xml,${encodeURIComponent(r)}")`)}const e=document.getElementById("hud");new ResizeObserver(([n])=>{e.style.setProperty("--command-height",`${n.borderBoxSize?.[0]?.blockSize??n.target.getBoundingClientRect().height}px`)}).observe(document.getElementById("actions"))}function Q0(t,e,n,i=[],r=!1){const s=$o(t,i),o=t.filter(d=>!d.vehicle),a=t.filter(d=>d.vehicle),l=[...o,...a],c=l.length?Y(l[0]).z-e.z:0,h=r?t[0]?.team?1:-1:Math.abs(c)>1?Math.sign(c):t[0]?.team?-1:1;let f=0;for(const[d,p]of l.entries()){if(!N(p).length)continue;const v=p.vehicle?(o.length?(o.length-1)*3+5:0)+(d-o.length)*4.5:d*3,x=e.z+h*v,g=k(e.x,Math.abs(x)<=Oe(n).bound?x:e.z-h*v);if(!p.vehicle){ct(p,g,n,!r&&p.byRush,s),r&&(p.forceMarch=!0);continue}const u=Xe(p.vehicle.kind),m=Er(n,p.vehicle.kind),_=Math.max(2,u+.5),y=s.map(b=>({...b,clearance:(b.clearance??.95)+u})),M=er(g,m,y,u,Y(p));if(gt(M,m,u)&&!Tl(M,y))ct(p,M,n),r&&(p.forceMarch=!0),s.push({...M,clearance:_});else{f++;const b=p.men[0];s.push({...k(b.x,b.z),clearance:_});const w=b.route.at(-1);w&&s.push({...w,clearance:_})}}return f}const em=9;function hl(t=[]){return new Map(t.map(e=>[e.id,{...e}]))}function vb(t,e,n,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=Y(a),c=a.men.reduce((h,f)=>T(h,l)<=T(f,l)?h:f);t.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of t)s.has(a)||(r<l.time||r-l.time>=em||on(l,n,i)?t.delete(a):o.push(l));return o}const pr=document.createElementNS("http://www.w3.org/2000/svg","svg");pr.id="sight";pr.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const ho=(t,e,n)=>k(t.x+e*Math.sin(n),t.z+e*Math.cos(n)),ai=t=>t.x.toFixed(1)+" "+t.z.toFixed(1);function Nr(t,e){const n=pr.children[t];n.getAttribute("d")!==e&&n.setAttribute("d",e)}function xb(t,e,n,i,r,s){if(!t?.vehicle&&!t?.mortar&&!t?.atGun||!N(t).length){pr.style.display="none";return}pr.parentNode||document.getElementById("hud").prepend(pr),pr.style.display="block";const o=t.mortar||t.atGun?N(t)[0]:t.men[0],a=t.vehicle,l=t.atGun?Ar[_e(t)].range:t.mortar?kt.range:st(_e(t),a?.kind).range,c=m=>r(m,.22),h=c(o),f=(m,_=0,y=Math.PI,M=96)=>{let b="",w=!1;for(let C=0;C<=M;C++){const S=ho(o,m,_+y*(2*C/M-1)),E=c(S);if(!Number.isFinite(E.x+E.z)||Math.abs(E.z)>innerHeight*4||Math.abs(E.x)>innerWidth*4||Math.max(Math.abs(S.x),Math.abs(S.z))>Oe(i).bound){w=!1;continue}b+=(w?"L":"M")+ai(E),w=!0}return b};Nr(0,e?f(l):""),Nr(1,e?f(t.mortar?kt.minimum:3,0,Math.PI,36):"");const d=ho(o,4,o.angle);Nr(2,t.mortar?"":f(3.35,o.angle,Math.acos(.64),24)+"M"+ai(c(ho(o,3.35,o.angle-.18)))+"L"+ai(c(d))+"L"+ai(c(ho(o,3.35,o.angle+.18)))),Nr(3,e&&a?"M"+ai(h)+"L"+ai(c(ho(o,6,a.turret))):"");const p=n&&e&&!t.mortar?bp(t,n,i):void 0,v=n&&t.mortar&&s?Yo(s,t,n):"",x=!!n&&(t.mortar?!!v:e?!p?.valid:T(o,n)<.75);pr.dataset.state=x?"invalid":p?.blocked?"blocked":"clear";const g=n&&c(p?.hit??n);return Nr(4,g?"M"+ai(h)+"L"+ai(g):""),Nr(5,p?.blocked&&g&&n?"M"+ai(g)+"L"+ai(c(n)):""),Nr(6,g?"M"+ai(g)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),n?t.mortar?v||`Навесной огонь · ${T(o,n).toFixed(1)} м · ${kt.ammo} боеп.`:e?p?(x?p.distance<3?"Слишком близко":"Вне дальности":p.blocked?"Преграда":"До цели")+" · "+p.distance.toFixed(1)+" м":"За границей карты":x?"Слишком близко":"Отпустите для разворота":void 0}function Vu(t){return Array.from({length:3},(e,n)=>Array.isArray(t?.[n])?[...t[n]]:[])}function tm(t,e){const n=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=t.squads[i];if(!r||r.team!==t.player||!r.men.some(o=>o.hp>0))continue;const s=t.squads[r.carrier??i];s?.team===t.player&&N(s).length&&n.add(s.id)}return[...n]}function _b(t){if(t.winner<0)return"";const e=t.supply?.teams[1-t.player].opening,n=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(t.supply?.teams[o].replaced??0)+t.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>t.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+Ka[t.armies[0]]+"</td><td>"+(t.armies[1]===1?"ГЕР":Ka[t.armies[1]])+"</td></tr></thead><tbody>"+(t.annihilation?"":i("Очки",t.score.map(Math.ceil)))+(t.supply?i("Захваты",t.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(t.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>t.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+n+"</small>":"")+"</section>"}function nm(t){if(t.carrier!=null||t.inside||t.boarding!=null||t.retrieval||!t.men.some(s=>s.hp>0))return;const e=t.marchContact?{goal:t.marchContact.goal,caption:"После боя"}:t.vehicle?.traffic?{goal:t.vehicle.traffic.goal,caption:"После разъезда"}:void 0,n=t.men.find(s=>s.hp>0&&s.route.length),i=e?.goal??n?.route.at(-1);if(!i)return;const r=n?n.route:[];return{goal:i,mover:n,path:r,pending:e}}function Mb(t,e,n,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][t],Math.sqrt([38e4,85e4,16e5,26e5][t]/(e*n)))}const Xi=document.createElementNS("http://www.w3.org/2000/svg","svg");Xi.id="fireArc";Xi.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let Wd="",qd=[],Xd;function yb(t,e,n,i,r){Xi.parentElement||document.getElementById("hud").prepend(Xi);const s=t?.mg||t?.atGun?N(t):[],o=t&&Tr(t);if(!t||!o||s.length<2||t.boarding!=null||s.some(I=>I.route.length||I.walk>.2)){Xi.style.display="none";return}Xi.style.display="block",Xi.classList.toggle("ready",t.atGun?t.atGun.setup>=wt.setup:af(t));const a=t.atGun?Ar[_e(t)].range:void 0,l=[t.id,o.x,o.z,t.axis,a,o.port?.sign,n].join();(Xd!==e||l!==Wd)&&(Xd=e,Wd=l,qd=rg(o,t.axis,e,a));const c=I=>I.x.toFixed(1)+" "+I.z.toFixed(1),h=I=>new G(I.x,Ie(I.x,I.z)+.18,I.z).applyMatrix4($t.matrixWorldInverse),f=I=>{const U=I.clone().applyMatrix4($t.projectionMatrix);return{x:(U.x+1)*i/2,z:(1-U.y)*r/2}},d=h(o),p=qd.map(h),v=-$t.near,x=(I,U)=>I.clone().lerp(U,(v-I.z)/(U.z-I.z)),g=[d,...p],u=[];let m=g[g.length-1];for(const I of g)I.z<=v!=m.z<=v&&u.push(x(m,I)),I.z<=v&&u.push(I),m=I;if(u.length<3){Xi.style.display="none";return}const _=(I,U)=>{const B=Xi.children[I];B.getAttribute("d")!==U&&B.setAttribute("d",U)};_(0,"M"+u.map(I=>c(f(I))).join("L")+"Z");const y=p[32];if(d.z>v&&y.z>v){_(1,""),_(2,"");return}const M=f(d.z>v?x(d,y):d),b=f(y.z>v?x(d,y):y),w=T(M,b);_(1,"M"+c(M)+"L"+c(b));const C=(b.x-M.x)/(w||1),S=(b.z-M.z)/(w||1),E=(I,U)=>c({x:M.x+C*I-S*U,z:M.z+S*I+C*U}),L=Math.min(w-3,58);_(2,w<22?"":"M"+E(L-11,6)+"L"+E(L,0)+"L"+E(L-11,-6))}function dl(t){return t instanceof Uint8Array?t.slice():Array.isArray(t)?t.map(dl):t&&typeof t=="object"?Object.fromEntries(Object.entries(t).map(([e,n])=>[e,dl(n)])):t}function bb(t,e){const{random:n,...i}=t;return dl({schema:t.armies.includes(2)||t.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function Sb(t){const e=jt[t.state?.worldId??"crossing"];if(!e||t.schema!==1&&t.schema!==2||!Array.isArray(t.state?.squads)||!t.state.blocks?.length||t.view.fog.length!==e.fog*e.fog||t.state.winner!==-1)throw new Error("Несовместимое сохранение");const n=dl(t.state),i=new If(n.blocks);Object.assign(i,n),ks(i.blocks,i.worldId),u0(i.blocks,i.fieldEngineering?.smoke??[]),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let Fr;function im(){if(Fr)return Fr;const t=new Promise((e,n)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,n(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{Fr===t&&(Fr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return Fr=t,t.catch(()=>{Fr===t&&(Fr=void 0)}),t}async function Eb(t,e){const n=await im();await new Promise((i,r)=>{const s=n.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,t)})}async function wb(t){const e=await im();return new Promise((n,i)=>{const r=e.transaction("matches").objectStore("matches").get(t);r.onsuccess=()=>n(r.result),r.onerror=()=>i(r.error)})}const Yd=t=>document.getElementById(t);let po=0;function rm(t,e,n,i,r){return Eb(n,bb(t,{x:Gt.x,z:Gt.z,yaw:Qi,zoom:tn,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Jn.slice()}))}function sm(t,e,n,i,r){const s=++po,o=Yd("save");o&&(o.onclick=async()=>{try{await rm(t,e,"manual",n,i),po===s&&(o.textContent="Сохранено",sm(t,e,n,i,r))}catch{po===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=Yd(a);wb(a).then(c=>{if(!c||po!==s)return;l.hidden=!1;const h=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":Ka[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",f=jt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",d=document.createElement("span"),p=document.createElement("span");d.className="saveSummary",d.textContent=h,p.className="saveWorld",p.textContent=f,l.replaceChildren(d,p),l.title=l.ariaLabel=h+" · "+f,l.onclick=()=>{try{r(Sb(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&po===s&&(o.textContent="Нет доступа")})}}let Oo=[];const ih=new Map,ta=new Map;let Bo=0,es=0,Wu=[];function Tb(t,e){if(Bo!==t||es!==e){Wu=[];const n=Math.max(70,(t-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=t-80;s+=n)Wu.push(k(s,r))}Bo=t,es=e,Oo=[],ih.clear(),ta.clear()}function Pa(t,e,n){Oo.push({...t,w:e,h:n})}function Ab(t,e){Oo.push({...t,w:e*1.35,h:e})}const rh=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],Rb=[...rh,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],Cb=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function pl(t,e,n,i=rh){if(!(t.x<0||t.x>Bo||t.z<0||t.z>es-45))for(const[r,s]of i){const o=t.x+r,a=t.z+s;if(!(a<n+54||a>es-74||o<e/2||o>Bo-e/2)&&!(o<Math.min(153,es*.22+18)+e/2&&a<es*.22+48)&&!Oo.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+n)/2+4))return Oo.push({x:o,z:a,w:e,h:n}),k(o,a)}}function Pb(t,e,n){const i=pl(k(e.x,e.z-13),n?107:50,23,ta.size?Rb:rh);return i&&ih.set(t,i),i}function Ib(t,e){return pl(t,Math.max(48,e.length*7+10),14)}function Lb(t,e){let n=pl(e,132,30,Cb);if(!n&&e.x>=0&&e.x<=Bo&&e.z>=0&&e.z<=es-45){const i=Wu.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);n=pl(e,132,30,i)}return n&&ta.set(t,n),n}const jd=.32;function om(t,e){return Math.abs(e)>(Math.abs(t)<3.8?3.85:3.15)}function Db(){let t=new Map,e=-1;return{reset(){t.clear(),e=-1},update(n,i,r){const s=new Map;(i<e||i-e>.5)&&t.clear(),e=i;for(const o of n){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const d of[-1,1]){const p=o.id*2+(d===1?1:0),v=a.x+Math.cos(a.angle)*h*d,x=a.z-Math.sin(a.angle)*h*d,g=t.get(p),u={x:v,z:x,remaining:jd};if(s.set(p,u),!g)continue;const m=v-g.x,_=x-g.z,y=Math.hypot(m,_);if(y>5)continue;let M=g.remaining;for(;M<=y;M+=jd){const b=g.x+m*M/y,w=g.z+_*M/y;om(b,w)&&r({x:b,z:w,width:f,tire:c,angle:Math.atan2(m,_)})}u.remaining=M-y}}t=s}}}function Ub(t){return{clouds:t?Math.min(10,Math.floor(80/t)):0,fragments:t?Math.min(9,Math.floor(96/t)):0}}function zb(t,e,n,i,r){const s=t.createBufferSource(),o=t.createGain(),a=t.createStereoPanner();let l=!1;function c(h){l||(l=!0,s.onended=null,h&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(n),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let Wn,Go;const mr={},$d=new WeakSet,Ic=new WeakMap,Zd=new WeakMap,yi=new Map,ml=new Set;let Lc=0,Kd=-1;function sh(){if(!Wn){let t;try{t=new AudioContext;const e=t.createGain();e.gain.value=0,e.connect(t.destination),Wn=t,Go=e,Wn.suspend().catch(console.warn)}catch(e){return t?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(n=>n.arrayBuffer()).then(n=>Wn.decodeAudioData(n)).then(n=>mr[e]=n).catch(console.warn)}return!0}function Nb(){sh()&&Wn.resume().catch(console.warn)}function Fb(){if(Wn){Go.gain.cancelScheduledValues(Wn.currentTime),Go.gain.value=0;for(const t of ml)t.dispose();for(const t of yi.values())t.dispose();yi.clear(),Wn.suspend().catch(console.warn)}}function qu(t,e){const n=zb(Wn,t,Go,e,()=>ml.delete(n));return e||ml.add(n),n}function am(t,e,n){const i=e.x-Gt.x,r=e.z-Gt.z,s=n/(1+Math.hypot(i,r,tn*.25)*.075);t.gain.gain.setTargetAtTime(s,Wn.currentTime,.012),t.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Qi)-r*Math.sin(Qi))/Math.max(8,tn*.43)))}function mo(t,e,n,i=10){if(!mr[t]||ml.size>=i)return;const r=qu(mr[t],!1);am(r,e,n)}function kb(t,e,n,i){if(!Wn)return;Go.gain.setTargetAtTime(i?0:1,Wn.currentTime,.016),n<Kd&&(Lc=0),Kd=n;const r=new Set;if(!i){mr.breeze&&(yi.has(-1)||yi.set(-1,qu(mr.breeze,!0)),yi.get(-1).gain.gain.setTargetAtTime(.33,Wn.currentTime,.4),r.add(-1)),n>=Lc&&mr.distant&&(mo("distant",{x:-20,z:0},.5,5),Lc=n+18+6*Math.sin(n));for(const s of t)if(!$d.has(s)){if($d.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";mo(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&mo("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&mr.motor){const o=s.men[0];yi.has(s.id)||yi.set(s.id,qu(mr.motor,!0));const a=yi.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,am(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&Ic.has(o)&&Ic.get(o)!==a&&mo("stride",o,.095,3),Ic.set(o,a),o.reload>0&&o.reload>(Zd.get(o)??0)&&mo("reload",o,.35,6),Zd.set(o,o.reload)}}}for(const[s,o]of yi)r.has(s)||(o.dispose(),yi.delete(s))}const hr=new xi(new Fi,new Tn({color:16768914}),64);hr.frustumCulled=!1;const Vl=new en(new eo(4.27,4.36,72),new Tn({color:16766856,transparent:!0,opacity:.76}));Vl.rotation.x=-Math.PI/2;Vl.position.y=.21;Zt.add(hr,Vl);function Ob(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");let n=e.createRadialGradient(32,32,1,32,32,31);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.48,"rgba(255,255,255,.62)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new kl(t)}const oh=Ob(),hi=new xi(new ii(2.4,2.4),new Tn({transparent:!0,map:oh,opacity:.87,depthWrite:!1}),100);hi.frustumCulled=!1;Zt.add(hi);const Bb=new nt;let Xu=100;function Rs(t,e,n,i,r){hi.count>=Xu||(yt.quaternion.copy($t.quaternion),yt.position.set(t,e,n),yt.scale.setScalar(i),yt.updateMatrix(),hi.setMatrixAt(hi.count,yt.matrix),hi.setColorAt(hi.count++,Bb.setHex(r)))}const Xr=new xi(new Fi,new Tn({color:5982517}),96);Xr.frustumCulled=!1;Zt.add(Xr);const Gb=[0,1].map(()=>{const t=new en(new eo(En-.17,En,48),new Tn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.renderOrder=8,Zt.add(t),t}),yt=new Xt;function ah(t,e,n,i,r){kb(t,i,r,e),Xr.count=0,hi.count=0;const s=Math.max(0,t.length-32);let o=0;for(let c=s;c<t.length;c++){const h=t[c].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:l}=Ub(o);Xu=100-o*a,Wb(i,r),Gb.forEach((c,h)=>{const f=n.find(d=>d.team===h&&d.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,Ie(f.from.x,f.from.z)+.1,f.from.z))});for(const c of n){if(c.kind==="barrage"){const p=c.duration-c.age;p<.55&&Rs(c.to.x,Ie(c.to.x,c.to.z)+p*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,d=c.from.z+(c.to.z-c.from.z)*h;Rs(f,Ie(f,d)+2-h+(c.kind==="mortar"?9:.7)*Math.sin(Math.PI*h),d,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const d=(r*.45+f/9)%1;Rs(h.x+1.6*d,Ie(h.x,h.z)+1.6+d*4,h.z+.28*Math.sin(f),.25+d*.55,h.hp<=0&&d<.18?16748327:3552305)}}hr.count=0;for(let c=s;c<t.length;c++){const h=t[c];let f=h.from,d=h.to;if(h.kind==="impact"||h.kind==="bounce"){Xu+=a;const x=h.age;for(let g=0;g<l;g++){const u=Math.floor(g*9/l),m=.18+(2+u*.47)*x-6*x*x;m<=0||(yt.position.set(f.x+Math.cos(u*2.4)*x*3,Ie(f.x,f.z)+m,f.z+Math.sin(u*2.4)*x*3),yt.rotation.set(u+x*8,u-x*4,x*9),yt.scale.set(.12,.1,.27),yt.updateMatrix(),Xr.count<96&&Xr.setMatrixAt(Xr.count++,yt.matrix))}for(let g=0;g<a;g++){const u=a===10?g:g*2*Math.PI/a;Rs(f.x+Math.cos(u)*Math.min(.25,x)*7+x,Ie(f.x,f.z)+.3+x*(u+2)*.28,f.z+Math.sin(u)*Math.min(.25,x)*7,(.55+Math.sqrt(x)*1.7)*(1-x/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const x=4/Math.max(1,Math.hypot(f.x-d.x,f.z-d.z));Rs(f.x+(d.x-f.x)*x,Ie(f.x,f.z)+2,f.z+(d.z-f.z)*x,.6-h.age*2,16760649);continue}let p=new G(f.x,Ie(f.x,f.z)+(h.muzzle??1.4),f.z),v=new G(d.x,Ie(d.x,d.z)+(h.chest??1),d.z);yt.position.copy(p).lerp(v,.17+h.age*4),yt.lookAt(v),yt.scale.set(.042,.042,p.distanceTo(v)*.23),yt.updateMatrix(),hr.setMatrixAt(hr.count++,yt.matrix),yt.position.copy(p).lerp(v,Math.min(1,1.3/Math.max(.01,p.distanceTo(v)))),yt.scale.setScalar(.17),yt.updateMatrix(),hr.setMatrixAt(hr.count++,yt.matrix)}Xr.instanceMatrix.needsUpdate=!0,hi.instanceMatrix.needsUpdate=!0,hi.instanceColor&&(hi.instanceColor.needsUpdate=!0),hr.instanceMatrix.needsUpdate=!0}const Yr=new xi(new ii(2.9,2.9),new Tn({map:oh,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);Yr.frustumCulled=!1;Zt.add(Yr);let Jd;function Hb(t){if(!(Yr.count===t.length&&Jd===t.at(-1))){Jd=t.at(-1),Yr.count=0;for(const{x:e,z:n}of t)yt.rotation.set(-Math.PI/2+Math.atan((Ie(e,n-1)-Ie(e,n+1))*.5),Math.atan((Ie(e-1,n)-Ie(e+1,n))*.5),0),yt.position.set(e,Ie(e,n)+.055,n),yt.scale.set(1.15,.92,1),yt.updateMatrix(),Yr.setMatrixAt(Yr.count++,yt.matrix);Yr.instanceMatrix.needsUpdate=!0}}const jr=new xi(new ii(1,1),new Tn({map:oh,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function lm(t,e){const n=document.createElement("canvas");n.width=64,n.height=48;const i=n.getContext("2d"),r=(l,c,h,f,d)=>{i.fillStyle="rgba(255,255,255,"+d+")",i.fillRect(l,c,h,f)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),t){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new xi(new ii(1,.34),new Tn({map:new kl(n),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=t?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,Zt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,hm(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const cm=lm(!1,640),um=lm(!0,240),fm=Db();jr.frustumCulled=!1;Zt.add(jr);let Wa=-1;function Vb(t,e){return Math.abs(t)<3.5&&Math.abs(e)<3.54?.17:Ie(t,e)+.055}function hm(t,e,n,i,r){const s=Math.atan((Ie(t,e-1)-Ie(t,e+1))*.5),o=Math.atan((Ie(t+1,e)-Ie(t-1,e))*.5);return yt.position.set(t,Vb(t,e),e),yt.rotation.set(s,0,o),yt.rotateY(n),yt.rotateX(-Math.PI/2),yt.scale.set(i,r,1),yt.updateMatrix(),yt.matrix}function Yu(){fm.reset(),cm.clear(),um.clear(),Wa=-1}function Wb(t,e){(e<Wa||Wa<0)&&Yu(),Wa=e,fm.update(t,e,n=>(n.tire?um:cm).stamp(n)),jr.count=0;for(const n of t)for(const i of n.men)if(!(i.hp<=0)){if(!n.vehicle){jr.count<160&&jr.setMatrixAt(jr.count++,hm(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(n.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(n.vehicle.speed);om(o,a)&&Rs(o,Ie(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}jr.instanceMatrix.needsUpdate=!0}const St=t=>document.getElementById(t);function gl(){const t=$i?.armies[$i.player]??0;return{heavy:"Тяжёлый "+st(t,"heavy").name,destroyer:"ПТ-САУ "+st(t,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",mortar:"Миномёт · "+Rp[t],atGun:"ПТ-пушка · "+Ar[t].name,engineer:Ip[t]+" · 4",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Назначить инженеров",rally:"Снять подавление"}}const ju=["infantry","mg","mortar","atGun","engineer","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function dm(t){const e=bn[t];return gl()[t]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const Qd=[7983871,16482405,16241034,10066312],ep=Array.from({length:11},(t,e)=>{const i=new eo(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new en(i,new Tn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Zt.add(r),r});let $i,qa=[],Dc;function qb(t,e){const n=t.supply,i=n.nodes[e];return i.contested||i.owner===-1?2:i.owner===t.player?Ut(n,t.player,e)?0:3:1}function Xb(t){Gt.set(t.x,0,t.z),vn(),St("hq").hidden=!0}function Yb(t,e=()=>{}){St("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<section id="basePanel" hidden><nav id="factoryTabs"></nav><p id="factoryDescription"></p><div id="factoryActions"></div></section>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps" aria-label="Переход к секторам"></nav>
</section>`),ob(()=>$i,()=>qa,e),St("openHQ").onclick=()=>{St("hq").hidden=!St("hq").hidden},St("closeHQ").onclick=()=>St("hq").hidden=!0;for(const n of ju){const i=document.createElement("button"),r=bn[n];i.id="buy-"+n,Pn(i,dm(n)),i.onclick=()=>{const s=qa.length===1?$i.squads[qa[0]]:void 0;if(n==="barrage"){const a=Pl($i,$i.player,n);if(a){St("why").textContent=a;return}St("hq").hidden=!0,t();return}const o=Jt($i,$i.player,n,s);St("why").textContent=o||(n==="engineer"?"Заказ принят. «Мешки» — укрепление за 20 резервов. «Ремонт техники» — к своей машине; только инженеры восстанавливают прочность. «Работы» — мины, укрепления, разминирование и оборудование.":n==="atGun"?`Заказ принят. «Сектор» задаёт направление огня. Два бойца, установка ${wt.setup} с; выстрел — ${wt.ammo} боеп. Перекатка медленная, посадка в БТР недоступна.`:n==="mortar"?`Заказ принят. Три бойца, установка ${kt.setup} с. «Навесной огонь» — по видимой области, ${kt.ammo} боеп. за мину.`:n==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":gl()[n]+(r.time?" — заказ принят":" — выполнено"))},St("orders").append(i)}}function jb(t,e,n,i){$i=t,qa=e;const r=t.supply;if(Vl.visible=!r&&!t.annihilation,St("hud").classList.toggle("supply",!!r),St("openHQ").hidden=St("sites").hidden=!r,(i||!r||Dc!==t)&&(St("hq").hidden=!0),Dc!==t){Dc=t,St("buy-heavy").hidden=!Ua(t.armies[t.player],"heavy"),St("buy-destroyer").hidden=!Ua(t.armies[t.player],"destroyer");for(const d of ju)Pn(St("buy-"+d),dm(d));if(St("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",St("jumps").replaceChildren(),r)for(const d of[r.nodes.length,...r.nodes.keys()]){const p=document.createElement("button");p.id="go-"+d,p.textContent=d===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][d]:Rh(r)[d],p.onclick=()=>Xb(d===r.nodes.length?Ln(r)[t.player]:r.nodes[d]),St("jumps").append(p)}ep.forEach((d,p)=>{if(d.visible=!!r&&p<r.nodes.length+2,!r||!d.visible)return;d.geometry.dispose();const v=p>=r.nodes.length?5.95:4.4;d.geometry=new eo(v-.15,v,64),d.geometry.rotateX(-Math.PI/2);const x=p>=r.nodes.length?Ln(r)[p-r.nodes.length]:r.nodes[p];d.position.set(x.x,0,x.z);const g=d.geometry.attributes.position;for(let u=0;u<g.count;u++)g.setY(u,Ie(x.x+g.getX(u),x.z+g.getZ(u))+(p===3?.21:.12));g.needsUpdate=!0})}if(!r)return;const s=t.player,o=r.teams[s],a=il(r,s),l=il(r,1-s),c=o.queue;Pn(St("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-t.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),Pn(St("score"),"<span>"+Math.ceil(t.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(t.score[1-s])+"</span>");let h="";for(const d of[0,1]){const p=t.shells.find(x=>x.kind==="barrage"&&x.team===d);if(!p)continue;const v=ta.get(d);v&&(h+='<b class="incoming" style="left:'+v.x+"px;top:"+v.z+'px">'+(d===s?"Залп":"Обстрел")+" · "+Math.ceil(p.duration-p.age)+" с</b>")}if(ep.forEach((d,p)=>{if(!d.visible)return;const v=p>=r.nodes.length?Ln(r)[p-r.nodes.length]:r.nodes[p],x=p>=r.nodes.length?p-r.nodes.length===s?0:1:qb(t,p);d.material.color.setHex(Qd[x]);const g=n({x:v.x,z:v.z+(t.player?3.1:-3.1)},.3),u=r.nodes[p],m=u?Math.floor(Math.abs(u.progress)*100):0;let _=p>=r.nodes.length?"База":Rh(r)[p];u?.contested?_+=" · бой":m>0&&m<100?_+=" "+m+"%":x===3&&(_+=" ×");const y=Ib(g,_);y&&(h+='<span style="left:'+y.x+"px;top:"+y.z+"px;color:#"+Qd[x].toString(16)+'">'+_+"</span>")}),Pn(St("sites"),h),St("hq").hidden)return;ab(t),St("limit").textContent="Армия "+gf(t,s)+" / "+mf,St("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),St("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива";const f=t.base?th(t)?.queue:c;St("queue").textContent=f?gl()[f.unit]+" · "+Math.max(0,Math.ceil(f.due-t.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const d of ju){const p=Pl(t,s,d,e.length===1?t.squads[e[0]]:void 0),v=St("buy-"+d);v.hidden=(d==="heavy"||d==="destroyer")&&!Ua(t.armies[t.player],d)||!!t.base&&!!Io(d)&&Io(d)!==sb(),v.classList.toggle("unavailable",!!p),v.title=p||gl()[d]}}const Mr=document.createElement("canvas");Mr.width=Mr.height=216;Mr.id="mini";const be=Mr.getContext("2d");function $b(){document.getElementById("hud").append(Mr),Mr.onpointerdown=t=>{let e=Mr.getBoundingClientRect();Gt.set(((t.clientX-e.left)/e.width-.5)*Ii.extent*2,0,((t.clientY-e.top)/e.height-.5)*Ii.extent*2),vn()}}const vl=document.createElement("canvas");vl.width=vl.height=Mr.width;const dn=vl.getContext("2d",{alpha:!1});let tp,np=-1,ip=-1;function Zb(t,e,n){if(t===tp&&e===np&&n===ip)return;const i=Oe(t),r=i.extent,s=108/r;if(dn.setTransform(s,0,0,s,108,108),dn.fillStyle="#4b503e",dn.fillRect(-r,-r,r*2,r*2),i.id!=="crossing"){dn.strokeStyle="#938468",dn.lineWidth=4;for(const[a,l,c,h]of i.roads)dn.beginPath(),dn.moveTo(a,l),dn.lineTo(c,h),dn.stroke()}dn.fillStyle="#365761",i.river&&dn.fillRect(-r,-3,r*2,6),dn.fillStyle="#938468";for(let a of i.crossings)dn.fillRect(a-3,-3,6,6);for(let a of t)dn.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",dn.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);const o=r/18;for(let a=0;a<36;a++)for(let l=0;l<36;l++){const c=-r+a*o,h=-r+l*o;let f=Jn[Math.floor(c+rt/2)+Math.floor(h+rt/2)*rt];f!=255&&(dn.fillStyle=f<60?"#111821bb":"#11182170",dn.fillRect(c,h,o,o))}tp=t,np=e,ip=n}function Kb(t,e,n,i,r,s,o,a,l,c){const h=Oe(t),f=h.extent,d=108/f,p=f/36;if(Zb(t,l,c),be.setTransform(1,0,0,1,0,0),be.drawImage(vl,0,0),be.setTransform(d,0,0,d,108,108),be.lineWidth=.64*p,i){for(let v of[0,1]){const x=i.nodes[v];be.strokeStyle=v===n?"#8dbddb98":"#e0937998",be.beginPath(),be.moveTo(Ln(i)[v].x,Ln(i)[v].z),be.lineTo(x.x,x.z);for(const g of Oe(t).links?[]:i.nodes.slice(2))be.moveTo(x.x,x.z),be.lineTo(g.x,g.z);be.stroke()}for(const[v,x]of Oe(t).links??[]){const g=i.nodes[v],u=i.nodes[x];be.strokeStyle=Ut(i,n,v)&&Ut(i,n,x)?"#77dcff":"#a79c7877",be.beginPath(),be.moveTo(g.x,g.z),be.lineTo(u.x,u.z),be.stroke()}i.nodes.forEach((v,x)=>{be.strokeStyle=v.owner===-1||v.contested?"#ffdf93":v.owner===n?Ut(i,n,x)?"#77dcff":"#888":"#ff7055",be.beginPath(),be.arc(v.x,v.z,4*p,0,7),be.stroke()})}else r||(be.strokeStyle="#ffdf93",be.beginPath(),be.arc(0,0,4*p,0,7),be.stroke());for(const v of o)be.strokeStyle="#ffd3a4",be.lineWidth=.85*p,be.beginPath(),v.vehicle?be.rect(v.x-2.4*p,v.z-2.4*p,4.8*p,4.8*p):be.arc(v.x,v.z,2.5*p,0,Math.PI*2),be.stroke();for(const v of e){if(v.team!==n||!a.includes(v.id))continue;const x=nm(v);if(!x)continue;if(x.mover){be.beginPath(),be.moveTo(x.mover.x,x.mover.z);for(const _ of x.path)be.lineTo(_.x,_.z);be.lineWidth=p,be.strokeStyle="#b7ebff",be.stroke()}const{x:g,z:u}=x.goal,m=2.8*p;be.beginPath(),be.moveTo(g,u-m),be.lineTo(g+m,u),be.lineTo(g,u+m),be.lineTo(g-m,u),be.closePath(),be.fillStyle=x.pending?"#ffd68a":"#b7ebff",be.fill(),be.lineWidth=.6*p,be.strokeStyle="#142326",be.stroke()}for(let v of e){const x=Y(v);be.fillStyle=v.team==n?"#77dcff":"#ff7055",be.beginPath(),be.arc(x.x,x.z,2*p,0,7),be.fill()}for(const v of[0,1]){const x=s.find(g=>g.kind==="barrage"&&g.team===v);x&&(be.beginPath(),be.arc(x.from.x,x.from.z,En,0,Math.PI*2),be.fillStyle=v===n?"#ffbb473f":"#ff462050",be.strokeStyle=v===n?"#ffda82":"#ff5636",be.lineWidth=1.1*p,be.fill(),be.stroke())}be.lineWidth=.64*p,be.strokeStyle="#ffffffa6",be.beginPath();for(let[v,x]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let g=fn(v,x);be.lineTo(g.x,g.z)}be.closePath(),be.stroke()}function Jb(t,e,n,i=16){const r=t.index,s=t.getAttribute("position");if(![e,n,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*n*6||s.count!==(e+1)*(n+1))throw new Error("Некорректная сетка земли");const o=[],a=new G;for(let l=0;l<n;l+=i)for(let c=0;c<e;c+=i){const h=new _n,f=[],d=new mn;for(const[p,v]of Object.entries(t.attributes))h.setAttribute(p,v);for(let p=l;p<Math.min(n,l+i);p++)for(let v=c;v<Math.min(e,c+i);v++)for(let x=0;x<6;x++){const g=r.getX((p*e+v)*6+x);f.push(g),d.expandByPoint(a.fromBufferAttribute(s,g))}h.setIndex(f),h.boundingBox=d,h.boundingSphere=d.getBoundingSphere(new nr),o.push(h)}return o}function Qb(t){const e=new Map,n=new mn;for(const[i,r]of t){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new mn;for(const o of r)s.union(n.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function eS(t,e,n=new nr){return n.center.copy(e),n.radius=Math.hypot(Math.max(Math.abs(t.min.x-e.x),Math.abs(t.max.x-e.x)),Math.max(Math.abs(t.min.y-e.y),Math.abs(t.max.y-e.y)),Math.max(Math.abs(t.min.z-e.z),Math.abs(t.max.z-e.z)))+1e-4,n}function tS(t,e=0){const n=new WeakMap,i=new Map;return r=>{const s=Po(r);let o=n.get(r);if(!o||o.level!==s||o.upgrade!==r.upgrade){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s,r.fieldwork,r.fieldType,r.upgrade,r.facility,r.owner,r.unfinished]);o=i.get(a),o?i.delete(a):o={level:s,data:t(r),upgrade:r.upgrade},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:t(r),upgrade:r.upgrade};n.set(r,o)}return o.data}}const nS=new Fi,iS=new Ol(.55),rS=new G(-32,47,-18).normalize(),sS=new Tn({vertexColors:!0}),$u=new en(new _n,sS);function oS(t){const e=[],n=[],i=[],r=new G,s=new G,o=new nt,a=new Tt,l=new ni;function c(f,d,p,v,x,g,u,m=0,_=nS){const y=e.length/3;a.makeRotationFromEuler(l.set(m,0,0)),o.setHex(u);const{position:M,normal:b}=_.attributes;for(let w=0;w<M.count;w++){r.fromBufferAttribute(M,w),r.set(r.x*v,r.y*x,r.z*g).applyMatrix4(a),e.push(r.x+f,r.y+d,r.z+p),s.fromBufferAttribute(b,w).applyMatrix4(a);const C=.64+.65*Math.max(0,s.dot(rS));n.push(o.r*C,o.g*C,o.b*C)}for(let w=0;w<(_.index?.count??M.count);w++)i.push(y+(_.index?.getX(w)??w))}for(const{x:f,z:d,w:p,d:v,kind:x,hp:g}of t){const u=Ie(f,d);if(g<=0){x!=="tree"&&c(f,u+.12,d,p,.36,v,7365201);continue}if(x==="house"){c(f,u+1.74,d,p,4.6,v,12298634);const m=(17123+(f+60)*541+(d+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const _ of[-1,1]){g>130&&c(f,u+4.96,d+_*1.57,p+.65,.22,4.05,m,_*.53);for(let y=-1;y<=1;y++)c(f+y*p*.32,u+2,d+_*v/2,1,2.7,.13,4801593)}}else if(x==="tree")c(f,u+2.6,d,.45,5.4,.45,5718832),c(f,u+6,d,5,7,5,5660724,0,iS);else if(x==="wall"){const m=g>60?.94:.4;c(f,u+m/2-.12,d,p,m,v,9865843)}else c(f,u+.62,d,v>p?.14:p,.64,v>p?v:.14,8941132)}for(const f of Oe(t).bridges){c(f,.035,0,6.9,.13,7,7953732);for(const d of[-1,1])c(f+d*3.46,.78,0,.14,.16,7,5326136)}const h=new _n;h.setAttribute("position",new zt(e,3)),h.setAttribute("color",new zt(n,3)),h.setIndex(i),$u.geometry.dispose(),$u.geometry=h}function aS(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=431;const i=()=>(n=n*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let d=i()*6.28,p=i()*23,v=Math.floor(h+i()*64-32);e.fillStyle="rgb("+v+","+v+","+v+")",e.beginPath(),e.ellipse(l+Math.cos(d)*p,c+Math.sin(d)*p,2+i()*4,1+i()*2,d,0,7),e.fill()}}const r=new kl(t);return r.colorSpace=Un,new Zf({map:r,alphaTest:.43,side:Ti})}const lh=6.9,pm=.13,mm=.465,xl=.48,Zu=7,gm=.035,vm=gm+pm/2,xm=Zu*xl+mm/2;function lS(t,e,n,i){return Math.abs(e)<=xm&&n.bridges.some(r=>Math.abs(t-r)<=lh/2)?Math.max(i,vm):i}let Ho=23;const pt=()=>(Ho=Ho*16807%2147483647)/2147483647,_l=new ii,cS=aS(),$r=new Fi,Xa=new jf(.55),Br=new Jo(.38,.55,1,7),_m=new I0({roughness:.94,flatShading:!0});function Wl(){return{parts:new Map,groups:new Map([$r,Br,_l,Xa].map(t=>[t,[]]))}}let Li=Wl();const go=new Xt,uS=tS(t=>{Li=Wl(),fS(t);const e=Qb(Li.parts),n=new mn;for(const i of e.values())n.union(i);return{...Li,bounds:n,byGeometry:e}},1024),Uc=new Map,Ku=new $f(.55);function bi(t,e,n,i,r,s,o,a,l=0,c=0,h=0){go.position.set(n,i,r),go.rotation.set(l,c,h),go.scale.set(s,o,a),go.updateMatrix(),Li.parts.has(t)||Li.parts.set(t,[]),Li.parts.get(t).push({matrix:go.matrix.clone(),color:new nt(e)})}const we=bi.bind(null,$r),Vo=new Cs;vi.add(Vo);function fS({x:t,z:e,w:n,d:i,kind:r,hp:s,fieldwork:o,facility:a,owner:l,unfinished:c,fieldType:h,upgrade:f}){const d=Li.parts,p=Li.groups,v=p.get($r);Ho=Math.abs(17123+(t+60)*541+(e+60)*173)||1;let x=Ie(t,e);if(s<=0){if(r==="tree"&&bi(Br,4863266,t,x+.27,e,.55,.85,.54),r==="house")for(let u=0;u<16;u++)we(7759443,t+(pt()-.5)*n,x+.15,e+(pt()-.5)*i,1.4,.58,.42,pt(),pt()*3);const g=r==="tree"||r==="fence";for(let u=0;u<(r==="house"?85:16);u++)bi(g?$r:Xa,g?7888963:7497814,t+(pt()-.5)*n,x+.15,e+(pt()-.5)*i,g?.3+pt()*1.1:.7,g?.1:.65*pt(),g?.14:.65,pt(),pt());return}if(h){if(s<=0){we(6643536,t,x+.15,e,n,.3,i);return}if(h==="wire"){for(let g=0;g<4;g++)we(7694675,t-n/2+g*n/3,x+.55,e,.12,1.1,.12);for(const g of[.3,.65,.95])we(8882039,t,x+g,e,n,.045,.045)}else if(h==="tankTrap")for(const g of[-.8,.8])we(5593426,t+g,x+.65,e,.14,1.8,.14,0,0,.8),we(5593426,t+g,x+.65,e,.14,1.8,.14,0,0,-.8);else if(h.startsWith("cache"))for(let g=0;g<4;g++)we(h==="cacheFuel"?6055249:9862224,t+(g%2-.5)*.8,x+.45,e+(Math.floor(g/2)-.5)*.8,.7,.9,.7);else we(7827546,t,x+.9,e,n,1.8,i),we(6120277,t,x+1.9,e,n+.2,.35,i+.2),we(2304807,t,x+1.05,e-i/2-.05,n*.6,.5,.1),f==="mg"&&we(3357234,t,x+1.05,e-i/2-.6,.15,.15,1.2),f==="medical"&&(we(13945778,t,x+2.2,e,1.1,.1,1.1),we(12215124,t,x+2.26,e,.7,.1,.2),we(12215124,t,x+2.27,e,.2,.1,.7));return}if(r==="factory"){const g=l===0?8109008:12350047;if(x=Gc({x:t,z:e,w:n,d:i})-.1,we(7564376,t,x-.25,e,n,.7,i),c){for(const m of[-1,1])for(const _ of[-1,1])we(10190933,t+m*(n/2-.2),x+1.25,e+_*(i/2-.2),.2,2.5,.2);for(const m of[-1,1])we(11705196,t,x+2.35,e+m*(i/2-.2),n,.16,.18);we(g,t,x+.5,e,n*.65,.16,.9);for(let m=0;m<4;m++)we(10259305,t-n/2+.5+m*.7,x+.25,e,.55,.5,1.2);return}const u=a==="motor"?3.3:a==="hq"?3:2.4;we(a==="support"?6647899:11576203,t,x+u/2,e,n,u,i),we(4543560,t,x+u+.13,e,n+.3,.3,i+.3),we(g,t,x+u*.65,e-i/2-.05,n*.7,.25,.12),we(2567467,t,x+1,e-i/2-.08,a==="motor"?n*.65:1.15,2,.15);for(const m of[-1,1])we(4546146,t+m*n*.32,x+1.55,e+i/2+.04,.95,.8,.12);if(a==="hq")we(5591622,t+n*.35,x+u+1.9,e,.1,3.8,.1),we(g,t+n*.35+.6,x+u+2.9,e,1.2,.7,.08);else if(a==="motor"){we(6971989,t-n*.35,x+u+1,e,.7,2,.7);for(const m of[-1,1])bi(Br,3685432,t+m*n*.3,x+.45,e+i/2+1,.75,.9,.75)}else if(a==="support")for(let m=0;m<3;m++)we(7955266,t-n*.3+m*1.1,x+.35,e-i/2-1,.8,.7,.7);return}if(r==="fence"){const g=i>n,u=Math.max(n,i);for(let m=0;m<=u;m+=1.5){const _=g?t:t-n/2+m,y=g?e-i/2+m:e;we(6377532,_,Ie(_,y)+.58,y,.13,1.25,.14)}for(let m of[.36,.91])we(8941132,t,x+m,e,g?.08:n,.15,g?i:.08)}else if(r=="house"){x=Gc({x:t,z:e,w:n,d:i})-.115,we(6116679,t,x-.49,e,n,1.17,i);for(let m=0;m<12;m++)we(m%3===0?8678736:9533785,t,x+.108,e-i/2+(m+.5)*i/12,n,.014,i/12-.025);for(const m of[-1,1]){for(const _ of[-.32,0,.32])we(12101513,t+_*n,x+.4,e+m*i/2,1.08,.13,.33);we(5588021,t+m*(n/2-.2),x+.135,e,.47,.04,1.18)}for(const m of[-1,1])we(9733224,t+m*n/2,x+.17,e,.18,.38,i),we(9733224,t,x+.17,e+m*i/2,n,.38,.18);const g={start:d.get($r).length,end:0,cut:!1,bounds:new mn(new G(t-n/2-1.6,x-.5,e-i/2-1.6),new G(t+n/2+1.6,x+(s<=130?4.1:6),e+i/2+1.6))};v.push(g);const u=pt()>.45?8669491:5001296;we(pt()>.4?12891285:10061938,t,x+1.74,e,n,4.6,i);for(let m of[-1,1]){if(s>130){we(u,t,x+4.96,e+m*1.57,n+.65,.22,4.05,m*.53);for(let y=0;y<10;y++)we(3747113,t,x+5.99-y*.203,e+m*(.07+y*.345),n+.72,.042,.065)}for(let y=-1;y<=1;y++)for(let M=0;M<2;M++){const b=t+y*n*.32,w=x+1.03+1.93*M,C=e+m*(i/2+.05);we(2631977,b,w,C,.88,1.28,.12),we(11708043,b,w-.67,C,1.19,.11,.36),we(8550241,b,w,C,.07,1.32,.17);for(let S of[-1,1])we(4543046,b+S*.68,w,C,.35,1.31,.1)}let _=t+m*(n/2+.035);we(5060652,_,x+1.01,e,.12,2.19,1.22),we(7561806,_+m*.23,x+.04,e,.64,.3,1.69),we(6178102,_+m*.16,x+2.22,e,.49,.14,1.65);for(let y of[-1,1])we(3223335,_,x+2.98,e+y*1.5,.11,1.15,.87),we(12297866,_+m*.04,x+2.98,e+y*1.5,.13,1.15,.07),we(12297866,_+m*.04,x+2.98,e+y*1.5,.13,.07,.87),we(9668471,_+m*.04,x+2.37,e+y*1.5,.27,.1,1.1);if(s>130)for(let y=0;y<7;y++)we(11903876,t+m*(n/2-.1),x+4+y*.29,e,.2,.32,6-y*.86)}if(s<=130){we(4142123,t,x+4.06,e,n,.1,i),g.end=d.get($r).length;return}we(8611410,t+1.9,x+5.8,e-.55,.74,2,.78),we(4799281,t+1.9,x+6.82,e-.55,.88,.21,.88),g.end=d.get($r).length}else if(r=="wall"){if(o!=null){const u=Math.ceil(Math.max(n,i)/.67);for(let m=0;m<(s<=60?1:3);m++)for(let _=0;_<u;_++){const y=(_+.5-u/2)*.66+(m%2?.12:0),M=t+(n>i?y:0),b=e+(i>n?y:0);we([10128225,9010516,10523246][(_+m)%3],M,Ie(M,b)+.12+m*.23,b,n>i?.64:.54,.24,i>n?.64:.54,0,(pt()-.5)*.08)}return}let g=Math.ceil(Math.max(n,i));for(let u=0;u<g;u++)for(let m=0;m<(s<=60?2:4);m++){let _=u+.5-g/2+m%2*.18,y=t+(n>i?_:0),M=e+(i>n?_:0);we([9865843,7958369,10853255][Math.floor(pt()*3)],y,Ie(y,M)+m*.28-.025,M,n>i?.99:.64,.29,i>n?.99:.64,0,pt()*.08)}}else{let g=5+pt()*3;const u=[_l,Xa,Br].map(m=>{const _={start:d.get(m)?.length??0,end:0,cut:!1,bounds:new mn(new G(t-4.1,x+.4,e-4.1),new G(t+4.1,x+g+3.5,e+4.1))};return p.get(m).push(_),()=>{_.end=d.get(m).length}});bi(Br,5718832,t,x+g*.4,e,.56,g*.95,.56,.08);for(let m=0;m<42;m++){let _=m*2.4,y=Math.sqrt(pt())*2.35,M=pt()*2.6-y*.76,b=t+y*Math.sin(_),w=e+y*Math.cos(_);m<12&&bi(Xa,3620900,b,x+g+M,w,1.8,1.7,1.8,_,M),m<8&&bi(Br,5522482,t+y*.4*Math.sin(_),x+g-1.9,e+y*.4*Math.cos(_),.18,2.7,.18,.65,_),bi(_l,[8622913,7701564,9738322,7702321,8753475][m%5],b,x+g+M,w,3.2+pt(),3.7+pt(),1,-.6+pt()*.9,_)}for(const m of u)m();bi(Br,5718832,t,x+.2,e,.55,.6,.55)}}function hS(t){if(t.id==="railway")for(const e of[-16,-8,8,16]){for(let n=-88;n<=88;n+=1.6)we(5325619,e,Ie(e,n)+.04,n,3.2,.09,.3);for(const n of[-.9,.9])for(let i=-88;i<88;i+=4)we(9800053,e+n,Ie(e+n,i)+.12,i+2,.12,.12,4)}for(const e of t.bridges){for(let n=-Zu;n<=Zu;n++)we(7953732,e,gm,n*xl,lh,pm,mm);for(let n of[-1,1]){we(5326136,e+3.46*n,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)we(6639932,e+n*3.46,.1,i,.24,1.85,.24)}}Ho=714;for(let e=0;e<(t.id==="crossing"?2400:4500);e++){let n=t.id==="crossing"?pt()*86-43:(pt()*2-1)*(t.extent+4),i=t.id==="crossing"?pt()*80-40:(pt()*2-1)*(t.extent+4);if(t.id==="crossing"?Math.abs(n)<3||Math.abs(i)<3:t.roads.some(s=>$0(n,i,s)<3)||t.river&&Math.abs(i)<3)continue;let r=pt()*.32;bi(Ku,e%2?8551485:6645550,n,Ie(n,i),i,.12+pt()*.33,r,.24)}}let ur=[],Ju=0;function Qu(t){const e=t.map(uS);if(e.length===ur.length&&e.every((f,d)=>f===ur[d]))return;const n=new mn;for(let f=0;f<Math.max(e.length,ur.length);f++)e[f]!==ur[f]&&(ur[f]&&n.union(ur[f].bounds),e[f]&&n.union(e[f].bounds));ur=e,oS(t);const i=new Map,r=new Map,s=new Map;for(let f=0;f<e.length;f++){const d=t[f],p=`${Math.floor(d.x/32)}/${Math.floor(d.z/32)}`;let v=i.get(p);v||(v=Wl(),i.set(p,v),r.set(p,new mn),s.set(p,new Map)),r.get(p).union(e[f].bounds);for(const[x,g]of e[f].parts){const u=s.get(p);u.has(x)||u.set(x,new mn),u.get(x).union(e[f].byGeometry.get(x)),v.parts.has(x)||v.parts.set(x,[]);const m=v.parts.get(x);for(const _ of e[f].groups.get(x))v.groups.get(x).push({..._,start:_.start+m.length,end:_.end+m.length});m.push(...g)}}for(const f of Uc.values())f.visible=!1;const o=new Vf,a=new G,l=new Tt().makeTranslation(0,-100,0),c=[];let h=!1;vi.userData.cutaway=()=>{const f=tn<26;if(!f&&!h)return!1;h=f,f&&(o.origin.copy(Gt),o.origin.y=Ie(Gt.x,Gt.z)+.9,o.direction.subVectors($t.position,o.origin).normalize());let d=!1;for(const p of c)p(f)&&(d=!0);return d};for(const[f,{parts:d,groups:p}]of i)for(const[v,x]of d){const g=v.uuid+"/"+f,u=Uc.get(g),m=u&&u.instanceMatrix.count>=x.length?u:new xi(v,v===_l?cS:_m,Math.ceil(x.length*1.2));m!==u&&(u&&(Vo.remove(u),u.dispose()),m.castShadow=!0,m.receiveShadow=!0,Uc.set(g,m),Vo.add(m)),m.visible=!0,m.count=x.length,x.forEach((y,M)=>{m.setMatrixAt(M,y.matrix),m.setColorAt(M,y.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.boundingSphere=r.get(f).getBoundingSphere(new nr),eS(s.get(f).get(v),m.boundingSphere.center,m.boundingSphere);const _=p.get(v);if(_?.length){const y=new mn;for(const b of _)y.union(b.bounds);let M=!1;c.push(b=>{const w=b&&(y.containsPoint(o.origin)||!!o.intersectBox(y,a));if(!w&&!M)return!1;M=!1;let C=!1;for(const S of _){const E=w&&(S.bounds.containsPoint(o.origin)||!!o.intersectBox(S.bounds,a)&&o.origin.distanceTo(a)<tn);if(M||=E,E!==S.cut){S.cut=E,C=!0;for(let L=S.start;L<S.end;L++)m.setMatrixAt(L,E?l:x[L].matrix)}}return C&&(m.instanceMatrix.needsUpdate=!0),C})}}return Ju++,n.isEmpty()?void 0:n}let rp,sp="",Ia;const Ls=new Cs;Ls.name="terrain-ground";vi.add(Ls);let ws;const zc=[];function Mm(t){const e=Oe(t),n=cb(t);if(rp===e.id&&sp===n)return Qu(t);if(rp=e.id,sp=n,Ia){for(const u of Ls.children)u.geometry.dispose();Ls.clear(),Ia.material.map?.dispose(),Ia.material.dispose()}ws&&(fl.remove(ws),ws.geometry.dispose(),ws.material.dispose());for(const u of zc)Vo.remove(u),u.dispose();zc.length=0,ur=[],Ho=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":e.id==="district"?"#73805d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let u=0;u<7e3;u++)r.fillStyle=u%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(pt()*e.span-o,pt()*e.span-o,pt()*2.3,0,7),r.fill();if(e.id==="frontier"){for(let u=-e.extent+32;u<e.extent-20;u+=48)for(let m=-e.extent+28;m<e.extent-20;m+=48)if(!(Math.abs(m)<14)){r.fillStyle=Math.round(u+m)%5?"#a29255":"#657844",r.fillRect(u-15,m-13,30,26),r.fillStyle="#534d2e40";for(let _=0;_<24;_++)r.fillRect(u-15+_*1.25,m-13,.2,26)}}if(e.id==="district")for(const[u,m]of e.villages)r.fillStyle="#a19a7655",r.fillRect(u-18,m-16,36,32),r.strokeStyle="#d2c49b77",r.lineWidth=2,r.strokeRect(u-16,m-14,32,28);if(e.id==="farmland")for(let u=-100;u<=100;u+=40)for(let m of[-82,-34,22,70]){r.fillStyle=(u+m)%3?"#a68b4c":"#737d45",r.fillRect(u-14,m-10,28,20),r.fillStyle="#55452c55";for(let _=0;_<32;_++)r.fillRect(u-14+_*.88,m-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const u of[-16,-8,8,16]){r.fillStyle="#5c5650",r.fillRect(u-2.3,-90,4.6,180),r.fillStyle="#40332b";for(let m=-88;m<=88;m+=1.6)r.fillRect(u-1.6,m,3.2,.3);r.fillStyle="#c8bfaa";for(const m of[-.9,.9])r.fillRect(u+m,-90,.16,180)}}if(e.id==="crossing"){for(let u of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*u,20*u,30*u,19*u);for(let m=0;m<52;m++)r.fillStyle="#71583066",r.fillRect(u*(12+m*.57),20*u,.18,19*u)}for(let u=-10;u<=10;u++){r.lineWidth=u==0?4.9:.22,r.strokeStyle=u==0?"#bc9f72":Math.abs(u)==5?"#77543799":"#b09770aa",r.beginPath();for(let m=-65;m<=65;m++)r.lineTo(u*.24+1.32*Math.sin(m*.18)+pt()*.19,m);r.stroke();for(let m of[-1,1]){r.beginPath();for(let _=-50;_<50;_++)r.lineTo(_,m*(4.6+Math.sin(_*.21))+u*.168+pt()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[u,m]of e.villages){r.fillStyle="#99844f",r.fillRect(u-11,m-8,22,16),r.fillStyle="#645a3566";for(let _=0;_<18;_++)r.fillRect(u-11+_*1.25,m-8,.18,16)}for(const[u,m,_,y]of e.roads){for(const[C,S]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=C,r.strokeStyle=S,r.beginPath(),r.moveTo(u,m),r.lineTo(_,y),r.stroke();const M=Math.hypot(_-u,y-m),b=(y-m)/M,w=(u-_)/M;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const C of[-1,1])r.beginPath(),r.moveTo(u+b*C,m+w*C),r.lineTo(_+b*C,y+w*C),r.stroke()}}for(let u of t){let m=r.createRadialGradient(u.x,u.z,0,u.x,u.z,Math.max(u.w,u.d)*.6+1.8);m.addColorStop(0,"#1f2317bb"),m.addColorStop(1,"#34362200"),r.fillStyle=m,r.fillRect(u.x-8,u.z-8,16,16)}for(let u=0;u<(e.river?95:0);u++)r.fillStyle=u%2?"#d3dec414":"#39565e25",r.fillRect(-o,pt()*5.7-2.85,e.span,.14);const a=new Float32Array(2048);for(let u=0;u<a.length;u++)a[u]=Math.sin(u/(s*5.7));let l=r.getImageData(0,0,2048,2048),c=l.data,h=0;for(let u=0;u<c.length;u+=4){const m=u>>>13;(u&8191)===0&&(h=Math.sin(m/(s*6.3)));let _=Math.abs(m/s-o),y=u%8192/4/s-o,M=(pt()-.5)*42;if(e.river&&_<2.72+pt()*.27&&!e.crossings.some(b=>!e.bridges.includes(b)&&Math.abs(y-b)<=3))c[u]=68+M*.36,c[u+1]=97+M*.36,c[u+2]=95+M*.36;else{const b=a[(u&8191)>>>2]*h;c[u]+=M+b*7,c[u+1]+=M+b*9,c[u+2]+=M+b*5}}r.putImageData(l,0,0);const f=new kl(i);f.colorSpace=Un,f.anisotropy=4;const d=new ii(e.span,e.span,160,160);d.rotateX(-Math.PI/2);let p=d.attributes.position;for(let u=0;u<p.count;u++)p.setY(u,Ie(p.getX(u),p.getZ(u)));d.computeVertexNormals();const v=new Zf({map:f});for(const u of Jb(d,160,160)){const m=new en(u,v);m.name="ground",m.receiveShadow=!0,Ls.add(m)}Ia=Ls.children[0];const x=new ii(e.span,e.span,48,48);x.rotateX(-Math.PI/2);const g=x.attributes.position;for(let u=0;u<g.count;u++)g.setY(u,Ie(g.getX(u),g.getZ(u)));ws=new en(x,new Tn({map:f,color:15392713})),fl.add($u,ws),Li=Wl(),hS(e);for(const[u,m]of Li.parts){const _=new Map;for(const y of m){const M=y.matrix.elements,b=`${Math.floor(M[12]/32)}/${Math.floor(M[14]/32)}`;_.has(b)||_.set(b,[]),_.get(b).push(y)}for(const y of _.values()){const M=new xi(u,_m,y.length);M.name=u===Ku?"grass":"bridge",M.castShadow=u!==Ku,M.receiveShadow=!0,y.forEach((b,w)=>{M.setMatrixAt(w,b.matrix),M.setColorAt(w,b.color)}),M.computeBoundingSphere(),Vo.add(M),zc.push(M)}}Qu(t)}const dS=2*Math.PI;function pS(t,e,n){const i=t/dS,r=Math.min(1,Math.max(0,e/.65)),s=Math.min(1,n),o=Math.max(0,n-1),a=.38-.12*s-.08*o,l=.19-.06*s-.08*o,c=(.5-.5*Math.cos(2*t))*r,h=.91-.37*s-.34*o+(.031-.022*o)*c,f=-.14*s-.08*o,d=r*(.07+.24*s)*(1-o);function p(v){const x=i+(v===1?0:.5),g=x-Math.floor(x),u=Math.max(0,2*g-1),m=g<.5?1-4*g:2*u*u*(3-2*u)-1,_=l*Math.sin(Math.PI*u)**2*r,y=v===1,M=(.485-(y?.035:.36)*s)*(1-o)+.124*o,b=(.065+(y?.24:-.08)*s)*(1-o)-.62*o,w=(y?.29:-.47)*s*(1-o)-1.04*o,C=(.49-.23*s)*(1-o)+.124*o,S=(.1+.04*s)*(1-o)-.62*o;return{kneeY:M+(C-M)*r+.66*_,kneeZ:b+(S-b+a*m*.6)*r+_*.46,footY:.095+_,footZ:w*(1-r)+(f-.82*o+a*m)*r,toe:.38*o+_*(.9-2*u)}}return{hip:h,back:f,lean:d,kneel:s,prone:o,leg:p}}const ch=.3,ym=.04,bm=.165,Nc=ch/2;function mS(t,e,n,i,r){const s=Math.sin(i),o=Math.cos(i);function a(l,c){const h=e+l*o+c*s,f=n-l*s+c*o;return lS(h,f,t,Ie(h,f))}return(l,c,h)=>{const f=c+ym,d=a(l,f-Nc),p=a(l,f+Nc),v=-Math.atan2(p-d,ch),x=Math.abs(Math.sin(h))*Nc+(Math.cos(h)-1)*(bm/2);return{lift:(d+p)/2-r-.045+x,pitch:h+v}}}const ci=6,ns=10,Ml=(ci+1)*(ns+1);function op(t){const e=new _n,n=[],i=[];for(let r=0;r<t;r++)for(let s=0;s<=ns;s++)for(let o=0;o<=ci;o++){const a=Math.min(o,ci-o),l=Math.min(s,ns-s),c=Math.min(1,a/1.5,l/1.7);if(n.push(.012,.009,.006,c*.59),o<ci&&s<ns){const h=r*Ml+s*(ci+1)+o;i.push(h,h+ci+1,h+1,h+1,h+ci+1,h+ci+2)}}return e.setAttribute("color",new zt(n,4)),e.setAttribute("position",new Qn(new Float32Array(Ml*t*3),3).setUsage(u1)),e.setIndex(i),e}function gS(t){let e=8,n=0;const i=new en(op(e),new Tn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",t.add(i),{begin(){n=0},add(r,s){if(n===e){const v=i.geometry;i.geometry=op(e*=2),i.geometry.attributes.position.array.set(v.attributes.position.array),v.dispose()}const o=r.men[0],a=r.vehicle.kind,l=Math.sin(o.angle),c=Math.cos(o.angle),h=a==="heavy"?2.42:a==="scout"||a==="carrier"||a==="light"?1.76:2.08,f=a==="heavy"?3.8:a==="scout"||a==="light"?2.8:3.37,d=i.geometry.attributes.position;let p=n++*Ml;for(let v=0;v<=ns;v++)for(let x=0;x<=ci;x++){const g=h*(2*x/ci-1),u=f*(2*v/ns-1),m=o.x+g*c+u*l,_=o.z-g*l+u*c;d.setXYZ(p++,m,s(m,_)+.034,_)}},finish(){if(i.visible=n>0,i.geometry.setDrawRange(0,n*ci*ns*6),!n)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,n*Ml*3),r.needsUpdate=!0}}}function Sm(t,e,n=jt.crossing){const i=Ie(t,e),r=xm-Math.abs(e);if(r<=-xl/2)return i;let s=-1/0;for(const o of n.bridges)s=Math.max(s,Math.min(lh/2-Math.abs(t-o),r));return i+Math.max(0,vm-i)*Math.min(1,Math.max(0,.5+s/xl))}function vS(t,e,n,i="armor",r=Sm){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,h=s?1.08:1,f=s?1.14:1,d=(o?1:l?1.04:a?1.06:1.19)*c,p=(o?1.4:a?1.6:l?1.9:2.16)*f,v=Math.sin(n),x=Math.cos(n),g=(I,U)=>r(t+I*x+U*v,e-I*v+U*x),u=[],m=[];let _=0,y=0,M=0;const b=p/3;for(let I=-3;I<=3;I++){const U=g(-d,I*b),B=g(d,I*b);u.push(U),m.push(B),_+=U+B,y+=B-U,M+=(U+B)*I}const w=_/14;y/=14*d,M/=56*b;const C=-Math.atan(M),S=Math.atan(y*Math.cos(C));for(const I of[-1,1]){const U=I<0?u:m;for(let B=0;B<7;B++){const q=U[B]-w-y*I*d-M*(B-3)*b;U[B]=Math.max(-.14,Math.min(.14,q/h))}}function E(I,U){const B=Math.max(0,Math.min(6,3+U*f/b)),q=Math.min(5,Math.floor(B)),W=I<0?u:m;return W[q]+(W[q+1]-W[q])*(B-q)}function L(I,U){const B=(1+Math.cos(U.angle))/2;if(B<1e-6)return;const q=(E(I,U.z+.1)-E(I,U.z-.1))/.2;U.y+=B*E(I,U.z),U.angle-=Math.atan(q)*B}return{y:w,pitch:C,roll:S,offset:E,flex:L}}function xS(t,e,n,i,r){return(t-n*1.19*i*e)/r}function Em(t,e,n,i){const r=2*t,s=Math.PI*e,o=2*(r+s);return{count:i,length:o,pitch:o/i,pose(a){let l=(a%o+o)%o;if(l<r)return{z:t-l,y:n-e,angle:0};if(l-=r,l<s){const h=l/e;return{z:-t-e*Math.sin(h),y:n-e*Math.cos(h),angle:h}}if(l-=s,l<r)return{z:l-t,y:n+e,angle:Math.PI};const c=(l-r)/e;return{z:t+e*Math.sin(c),y:n+e*Math.cos(c),angle:Math.PI+c}}}}const _S=Em(2.16,.47,.54,50),{count:MS,pitch:ap,pose:yS}=_S,La=Em(1.73,.42,.46,42),kr=t=>{const e=Math.max(0,Math.min(1,t));return e*e*(3-2*e)};function bS(t,e,n,i,r=t.reload*Hc/2.6,s=!1){const o=Math.min(1,t.walk/2.6),a=t.port?0:(1-kr(e/(Zr*.38)))*(1-kr(t.pose-1)),l=a*o*Math.sin(t.phase),c=s?0:a*.265+l*.045,h=s?1-kr((e-.4)/(Ds-.4))+kr((e-Ds)/(Rf-Ds)):1,f=.2+(n-.148*a+.014*l-.2)*h,d=(i-.055*a-.027*t.kick)*h,p=Math.sin(c),v=Math.cos(c),x=1-Math.max(0,Math.min(1,r/Hc)),g=(w,C)=>kr((x-w)/(C-w)),u=(g(0,.15)-g(.81,1))*(1-a),m=(g(.18,.43)-g(.49,.74))*(1-a),_=(g(.04,.18)-g(.74,.9))*(1-a),y={x:-.05-.29*m,distance:.54-.235*m,up:-.09-.093*m,fresh:x>=.46||r<=0,lid:_};function M(w,C=0){return{y:f-w*p+C*v,z:d+w*v+C*p}}function b(w){const C=w>0,S=C?M(.26,-.105):M(.575+u*(y.distance-.575),-.063+u*(y.up+.063)),E={x:C?.11:.04+u*(y.x-.135-.04),...S},L=E.x-w*.2,I=E.y-n,U=E.z-i,B=Math.hypot(L,I,U),q=L/B,W=I/B,Q=U/B,j=w*(.55+.5*kr(t.pose-1)),oe=-1+.55*kr(t.pose-1),he=q*j+W*oe,xe=j-he*q,ze=oe-he*W,dt=-he*Q,Mt=Math.sqrt(Math.max(0,.343**2-B**2/4))/Math.hypot(xe,ze,dt),ut={x:w*.2+L/2+xe*Mt,y:n+I/2+ze*Mt,z:i+U/2+dt*Mt};return{hand:E,elbow:ut}}return{y:f,z:d,lower:c,point:M,arm:b,box:y}}function SS(t,e,n,i,r,s=0){const o=Math.min(1,Math.max(0,(n/Zr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,f=Math.sin(t.angle),d=Math.cos(t.angle),p=Ie(t.x+c*d+h*f,t.z-c*f+h*d)-Ie(t.x,t.z)-.05,v=l+a*(p+.02-l);return{x:c,y:v,z:h,opened:a}}function no(t,e=!1){const n=[],i=[],r=t[0].points.length;for(const a of t)for(const[l,c]of a.points)n.push(l,a.y,c);for(let a=0;a<t.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,h=a*r+(l+1)%r;i.push(c,c+r,h,h,c+r,h+r)}for(const a of[!1,!0]){const l=t[a?t.length-1:0],c=a?(t.length-1)*r:0,h=n.length/3;n.push(l.points.reduce((f,d)=>f+d[0],0)/r,l.y,l.points.reduce((f,d)=>f+d[1],0)/r);for(let f=0;f<r;f++){const d=c+f,p=c+(f+1)%r;i.push(...a?[h,p,d]:[h,d,p])}}const s=new _n;s.setAttribute("position",new zt(n,3)),s.setIndex(i);const o=e?s:s.toNonIndexed();return e||s.dispose(),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function ES(){return no([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function wS(){return no([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function TS(){const t=(e,n,i,r)=>({y:e,points:Array.from({length:16},(s,o)=>{const a=-Math.PI/2+o*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[n*c,l*(l>0?i:r)-.08]})});return no([t(1.63,.87,.86,.95),t(1.89,1.12,1.09,1.19),t(2.28,1.01,.96,1.14),t(2.47,.77,.64,.94)],!0)}function AS(){return no([{y:.61,points:[[-.64,-1.78],[.64,-1.78],[.82,-1.33],[.83,1.43],[.5,1.99],[-.5,1.99],[-.83,1.43],[-.82,-1.33]]},{y:1.03,points:[[-.71,-1.62],[.71,-1.62],[.92,-1.18],[.91,1.37],[.49,1.88],[-.49,1.88],[-.91,1.37],[-.92,-1.18]]},{y:1.46,points:[[-.48,-1.22],[.48,-1.22],[.65,-.92],[.64,.85],[.4,1.06],[-.4,1.06],[-.64,.85],[-.65,-.92]]}])}function RS(){return no([{y:1.47,points:[[-.34,-.52],[.34,-.52],[.54,-.16],[.5,.36],[.28,.55],[-.28,.55],[-.5,.36],[-.54,-.16]]},{y:2.06,points:[[-.28,-.48],[.28,-.48],[.45,-.15],[.42,.33],[.24,.49],[-.24,.49],[-.42,.33],[-.45,-.15]]}])}function CS(){return no([{y:1.58,points:[[-.65,-.68],[.56,-.68],[.72,.13],[.43,.78],[-.43,.78],[-.69,.19]]},{y:2.18,points:[[-.47,-.55],[.43,-.55],[.56,.12],[.32,.61],[-.33,.61],[-.51,.15]]}])}const Fc=gS(Zt),Yi=[new Fi,new Bl(.5,9,7),new Jo(.46,.52,1,9),new Gl(.54,.023,5,26),ES(),wS(),TS(),AS(),RS(),CS()],PS=[Yi[0],new Bl(.5,6,4),new Jo(.46,.52,1,5),new Gl(.54,.023,3,16),Yi[4],Yi[5],Yi[6],Yi[7],Yi[8],Yi[9]],wm=new Fl,kc=new nr,IS=new Zf,Tm=new I0;let Qt=!1;function Ts(t,e,n){return kc.center.set(t,Ie(t,e)+1,e),kc.radius=n,wm.intersectsSphere(kc)}const yl=Yi.map((t,e)=>{let n=new xi(t,e===3?new Tn:Tm,2048);return n.castShadow=!1,n.frustumCulled=!1,Zt.add(n),n}),xt=new Xt,vo=new Xt,Am=new Tt,lp=new nt;function z(t,e,n,i,r,s,o,a,l=0,c=0,h=0){vo.position.set(n,i,r),vo.scale.set(s,o,a),vo.rotation.set(l,h,c,"YXZ"),vo.updateMatrix();let f=yl[t];if(f.count===f.instanceMatrix.count){const d=new xi(f.geometry,f.material,f.count*2);d.frustumCulled=!1,d.instanceMatrix.array.set(f.instanceMatrix.array),d.setColorAt(0,lp),d.instanceColor.array.set(f.instanceColor.array),d.count=f.count,Zt.remove(f),f.dispose(),Zt.add(d),f=yl[t]=d}f.setMatrixAt(f.count,Am.multiplyMatrices(xt.matrix,vo.matrix)),f.setColorAt(f.count++,lp.setHex(e))}function cr(t,e,n,i,r,s,o,a){const l=s-n,c=o-i,h=a-r;z(2,t,(n+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function LS(t,e){wm.setFromProjectionMatrix(Am.multiplyMatrices($t.projectionMatrix,$t.matrixWorldInverse)),Qt=tn>54||tn>30&&W0<=1;const n=Qt&&Et.domElement.height/(tn*.748)<16;yl.forEach((i,r)=>{i.count=0,i.geometry=(Qt?PS:Yi)[r],r!==3&&(i.material=Qt?IS:Tm)}),Fc.begin();for(const i of t)i.vehicle&&Ts(i.men[0].x,i.men[0].z,5)&&(Fc.add(i,Rm),DS(i,e.includes(i.id)));Fc.finish();for(const i of t){const r=i.engineer?.job;if(r?.kind!=="sandbags"||!e.includes(i.id)||!Ts(r.point.x,r.point.z,4))continue;const s=r.point;xt.position.set(s.x,Ie(s.x,s.z)+.04,s.z),xt.rotation.set(0,r.vertical?Math.PI/2:0,0),xt.updateMatrix();for(const o of[-1,1])z(0,13741666,o*2,.2,0,.07,.4,.07);for(let o=0;o<Math.ceil(Math.min(1,r.progress/8)*3);o++)for(let a=0;a<6;a++)z(0,9732954,(a-2.5)*.66+(o%2?.12:0),.12+o*.23,0,.64,.24,.54)}for(const i of t){if(!i.atGun)continue;const r=N(i)[0];if(!r||!Ts(r.x,r.z,4))continue;xt.position.set(r.x,Ie(r.x,r.z)+.06,r.z),xt.rotation.set(0,r.angle,0),xt.updateMatrix();const s=_e(i),o=s===1?6054742:s===2?5661500:6710084,a=s===1?2.45:s===2?2.1:1.8;e.includes(i.id)&&z(3,7988470,0,.03,0,2.2,2.2,2.2,Math.PI/2),z(0,o,0,.4,.1,1.5,.16,.38),z(0,o,0,.9,.35,1.45,.78,.1,-.12),z(0,o,0,.88,.2-r.kick*.13,.28,.25,.6),z(2,3291438,0,.94,.35+a/2-r.kick*.13,.13,a,.13,Math.PI/2),s===1&&z(0,3423025,0,.94,.38+a-r.kick*.13,.24,.19,.27);for(const l of[-1,1])z(2,2435879,l*.82,.43,.24,.76,.2,.76,0,Math.PI/2),z(2,o,l*.94,.43,.24,.5,.035,.5,0,Math.PI/2),z(0,3488816,l*.97,.43,.24,.04,.52,.06,r.phase*.4),cr(o,.075,l*.24,.32,0,l*.58,.11,-1.2),z(0,o,l*.58,.08,-1.2,.3,.12,.24)}for(const i of t){if(!i.mortar||i.carrier!=null)continue;const r=N(i)[0];if(!r||!Ts(r.x,r.z,3))continue;const s=i.mortar.setup>0,o=i.mortar.aim?Math.atan2(i.mortar.aim.x-r.x,i.mortar.aim.z-r.z):r.angle;xt.position.set(r.x,Ie(r.x,r.z)+.06,r.z),xt.rotation.set(0,o,0),xt.updateMatrix();const a=_e(i)===1?4870475:_e(i)===2?5660987:6447174;if(s){z(2,a,0,.04,.65,.7,.09,.7),z(2,2962481,0,.56-r.kick*.05,.85,.15,1.15,.15,Math.PI/5);for(const l of[-1,1])cr(a,.035,l*.42,.02,1.04,0,.65,.92);z(0,a,.64,.14,.5,.37,.28,.58)}else z(2,a,0,1.15,-.3,.16,1.12,.16,-.2),z(0,a,0,.95,-.44,.62,.09,.62,Math.PI/2)}for(const i of t){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=Ds||!Ts(r.x,r.z,1.65))){xt.position.set(r.x,Ie(r.x,r.z)+.25,r.z),xt.rotation.set(0,r.angle,0),xt.updateMatrix(),z(0,3684658,.083,0,.43,.081,.104,.87),z(0,2698797,.083,0,.45,.15,.17,.48),z(0,6579007,-.05,-.09,.54,.18,.21,.26),z(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])cr(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of t)for(let r of N(i)){if(i.vehicle||!Ts(r.x,r.z,1.65))continue;xt.rotation.set(0,0,0,"XYZ");const s=r.port?.floor??Ie(r.x,r.z);xt.position.set(r.x,s+.05,r.z),xt.rotation.x=r.hit>0?-.13:0,xt.rotation.y=r.angle,xt.updateMatrix();const o=_e(i)===1,a=_e(i)===2;let l=a?7566922:o?5527894:8418375,c=a?4673330:o?3949380:4868657,h=3024159;const{prone:f,hip:d,back:p,lean:v,leg:x}=pS(r.phase,r.walk,r.pose),g=!Qt&&!r.port&&r.hit<=0?mS(Ii,r.x,r.z,r.angle,s):void 0,u=i.retrieval&&r===i.men[i.gunner]&&i.setup<Ds,m=!u&&i.mg&&i.strength>=2&&r===i.men[i.gunner],_=m&&!r.port&&f>.85&&i.setup>0,y=Math.sin(Math.PI*r.reload/2.6),M=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-Ds)/.4):0,b=.14+f*1.14+v+M*(1-f)*1.14,w=d+.5*Math.cos(b),C=p+.5*Math.sin(b),S=m||u&&i.retrieval?.lifting&&i.setup>.4?bS(r,i.setup,w,C,i.beltTime,!!i.retrieval&&i.setup<Rf):void 0,E=S?.lower??(.5-.29*f)*y,L=S?0:.092*r.kick,I=S?.y??w,U=S?.z??C-L;e.includes(i.id)&&z(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const W of[-1,1]){const Q=W===1,{kneeY:j,kneeZ:oe,footY:he,footZ:xe,toe:ze}=x(W),dt=W*(.115+.09*f),Mt=g?.(dt,xe,ze),ut=Mt?.lift??0,te=j+ut*.38;cr(c,.2,W*.1,d,p,dt,te,oe),cr(c,.166,dt,te,oe,dt,he+ut,xe),z(0,h,dt,he+ut,xe+ym,.17,bm,ch,Mt?.pitch??ze);const ie=S?.arm(W),ye=Q?.28:.61,Ge=ie?.hand.x??.077,Ce=ie?.hand.z??C+ye*Math.cos(E)-L,lt=ie?.hand.y??w-ye*Math.sin(E)-.055,nn=ie?.elbow.x??W*.3,F=ie?.elbow.y??w-.245-E*.16+.065*f,Ct=ie?.elbow.z??C+(Q?.04:.31);cr(l,.174,W*.2,w,C,nn,F,Ct),cr(l,.142,nn,F,Ct,Ge,lt,Ce),!n&&(z(1,11765347,Ge,lt,Ce,.13,.14,.15),z(0,5919029,.17*W,d+.105,p+.165,.146,.18,.09,b))}z(2,l,0,(d+w)/2,(p+C)/2,.505,.62,.37,b),n||z(2,h,0,d+.058,p,.51,.09,.39,b),z(0,c,0,w-.15*Math.cos(b)+.214*Math.sin(b),C-.15*Math.sin(b)-.214*Math.cos(b),.385,.41,.225,b);const B=w+.197-.068*f,q=C+.062+.139*f;if(z(1,11897960,-.025,B,q,.275,.37,.29),z(1,c,-.025,B+.13,q-.025,.406,.279,.413),n||z(2,c,-.025,B+.083,q,.42,.05,.445),!(u&&i.retrieval?.lifting)){if(i.engineer){z(0,5133115,0,w-.1,C-.23,.34,.4,.16);const W=!!i.engineer.job||!!i.engineer.work||i.engineer.building!=null;if(z(2,7822649,W?.3:-.22,W?w-.14:w,W?C+.38:C-.33,.04,.65,.04,W?-.6:.2),z(0,4080704,W?.3:-.22,W?w-.4:w-.3,W?C+.55:C-.38,.18,.24,.045,W?-.6:.2),i.engineer.equipment==="flamer"&&z(2,6582603,.15,w-.15,C-.35,.15,.45,.15),i.engineer.equipment==="sweeper"&&i.men.indexOf(r)===0){z(2,6384992,.4,w-.55,C+.4,.04,.8,.04),z(0,6318683,.4,w-.95,C+.4,.45,.07,.35);continue}if(W)continue}if(!((i.mortar||i.atGun)&&r===N(i)[0])){if(z(0,m?3684658:5256479,.083,I-.43*Math.sin(E),U+.43*Math.cos(E),.081,.104,.87,E),S){if(!n){const j=S.point(.26,-.09);z(0,3156e3,.083,j.y,j.z,.072,.16,.065,E-.16);const{y:oe,z:he}=S.point(.8,-.025);z(0,2435362,.083,oe,he,.128,.095,.087,E);for(const xe of[-1,1]){const ze=SS(r,xe,_?i.setup:0,oe,he,E);cr(2501414,.035,.083+xe*.032,oe,he,ze.x,ze.y,ze.z),ze.opened>.5&&z(0,1514777,ze.x,ze.y,ze.z,.076,.034,.1)}z(0,1777180,.083,S.point(.99,.09).y,S.point(.99,.09).z,.034,.097,.041,E)}z(0,2698797,.083,S.point(.45).y,S.point(.45).z,.15,.17,.48,E);const W=S.box,Q=S.point(W.distance,W.up);if(z(0,W.fresh?6579007:4736817,W.x,Q.y,Q.z,.18,.21,.26,E),!n){const j=S.point(.66,.09),oe=E+W.lid*1.12;z(0,4475202,.083,j.y+.135*Math.sin(oe),j.z-.135*Math.cos(oe),.155,.034,.27,oe);const he=S.point(W.distance,W.up+.103);if(z(0,3685416,W.x,he.y,he.z,.19,.026,.27,E),W.fresh)for(let xe=0;xe<Math.min(4,i.belt);xe++){const ze=S.point(W.distance,W.up+.13+.013*xe);z(0,11766595,W.x-.055+.038*xe,ze.y,ze.z,.029,.03,.13,E)}}z(2,3684918,.083,S.point(.87,.022).y,S.point(.87,.022).z,.09,.54,.09,Math.PI/2+E)}z(2,2631202,.083,I+.022-.94*Math.sin(E),U+.94*Math.cos(E),.047,.48,.047,Math.PI/2+E)}}}for(let i of yl)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}const Rm=(t,e)=>Sm(t,e,Ii);function DS(t,e){const n=t.men[0],i=t.vehicle,r=n.hp<=0,s=_e(t)===1,o=_e(t)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,h=vS(n.x,n.z,n.angle,i.kind,Rm);xt.scale.setScalar(1),xt.position.set(n.x,h.y+(i.kind==="light"?.03:.008),n.z),xt.rotation.set(h.pitch,n.angle,h.roll,"YXZ"),xt.updateMatrix();function f(){xt.rotateY(i.turret-n.angle),r&&(xt.rotateX(.18),xt.rotateZ(.16)),xt.updateMatrix()}function d(u,m,_){const y=n.phase-u*n.angle;for(let M=0;M<_;M++){const b=m+M*.22+(-y%.22+.22)%.22;z(0,l,u,.1+h.offset(u,b),b,.48,.15,.13)}}if(e&&!r&&z(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const u=s?.33:0;z(0,l,0,.62,0,1.73,.54,4.76),z(0,a,0,.92,-.6,2.1,.38,3.8),z(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),z(0,l,0,1.02,2.53,1.55,.61,.09);for(let m=-4;m<=4;m++)z(0,a,m*.16,1.04,2.59,.07,.53,.06);z(0,a,0,1.51,.94,2,.75,.19,-.36),z(0,a,0,1.39,-2.46,2.02,.92,.16,.12),z(0,l,0,1.13,-.98,1.89,.1,2.75);for(const m of[-1,1]){const _=m*1.04;z(0,a,_,1.42,-.75,.14,.95,3.55,0,m*u),z(0,l,m*.47,1.65,.99,.59,.13,.09,-.36),z(0,a,_,1.04,1.68,.56,.11,1.32),z(1,13547653,m*.79,1.31,2.31,.24,.21,.23),z(0,5654328,m*.68,1.24,-1.07,.42,.18,2.48),z(0,a,_*1.08,.96,-.84,.5,.1,3.07);for(const y of[.075,.78])z(0,c,_,y,-.85,.44,.14,2.78);Qt||d(_,-2.18,13);for(const y of[-2,-1.41,-.82,-.23,.36,1.76]){const M=y>1?.97:.66,b=(y>1?.48:.42)+h.offset(m,y);z(2,c,_,b,y,M,.41,M,0,Math.PI/2),z(2,a,_+m*.22,b,y,M*.71,.05,M*.71,0,Math.PI/2),z(2,l,_+m*.26,b,y,.19,.07,.19,0,Math.PI/2),Qt||z(0,l,_+m*.25,b+.16*Math.cos((n.phase-_*n.angle)*2/M),y+.16*Math.sin((n.phase-_*n.angle)*2/M),.04,.07,.07)}}if(!Qt){for(const m of[-1,1]){z(0,l,1.14*m,1.55,.65,.045,.36,.15),z(0,a,1.06*m,1.89,-.75,.11,.08,3.55),z(0,l,m*.93,.93,-2.47,.15,.22,.12),z(0,8535085,m*.93,.99,-2.54,.12,.08,.05);for(let _=0;_<3;_++){const y=-1.98+_*.47;z(0,6709833,m*1.14,1.34,y,.21,.53,.42),z(0,l,m*1.26,1.33,y,.025,.54,.055),z(0,l,m*1.26,1.33,y,.025,.048,.42)}for(let _=0;_<8;_++)z(1,9932145,1.14*m,1.73,.79-_*.42,.044,.044,.044);z(0,l,m*.86,1.04,2.52,.11,.07,.29),z(2,l,m*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}z(2,l,-.94,2.69,-2.01,.028,1.93,.028),z(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const m of[-1,1])z(0,l,m*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let m=0;m<(i.riders??0);m++){const _=m%2?.63:-.63,y=-.31-.7*Math.floor(m/2);if(z(0,s?5527894:8418375,_,1.59,y,.43,.57,.45),z(1,11766377,_,1.9,y,.28,.31,.28),!Qt){const M=Math.sign(_),b=s?5527894:8418375;for(const w of[-1,1])z(2,b,_-M*.14,1.61,y+w*.22,.15,.43,.15,0,-M*.49),z(2,4537904,_-M*.28,1.46,y+w*.11,.17,.42,.17,0,Math.PI/2);z(0,5849902,_-M*.22,1.82,y+.16,.065,.83,.09,-.22),z(2,l,_-M*.22,2.31,y+.05,.041,.32,.041,-.22),z(2,s?4014654:5461559,_,1.96,y,.43,.04,.43)}z(1,s?4014654:5461559,_,2.01,y,.42,.27,.42)}z(0,l,0,1.92,0,.09,.83,.09),f(),z(0,l,0,2.28,.08,.21,.19,.68),z(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&z(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const u=i.kind==="scout",m=u?1.39:1.55;z(0,l,0,.68,0,1.52,.62,3.8),o&&u?(z(7,a,0,0,0,1,1,1),z(0,l,0,1.37,.97,.58,.11,.06,-.48),Qt||z(0,a,0,1.46,.93,.71,.045,.17)):o?(z(4,a,0,.17,0,.84,.88,.84),z(0,a,-.37,1.46,.93,.55,.1,.48,-.16),z(0,l,-.37,1.52,1.11,.24,.055,.08)):(z(0,a,0,m-.34,-.16,u?1.88:2.08,.67,3.58),z(0,a,0,m-.5,1.78,u?1.88:2.08,.86,.27,-.7),z(0,a,0,m-.37,-1.92,1.77,.62,.22,.38));for(const M of[-1,1]){const b=M*(u?1:1.06);if(o&&u)for(const C of[-1.28,1.28])z(0,a,b,.96,C,.48,.095,1.25);else z(0,a,b,1.01,0,.49,.11,4.14);if(!u)if(o&&!Qt&&tn<31){const C=n.phase-b*n.angle;for(let S=0;S<La.count;S++){const E=La.pose(S*La.pitch+C);h.flex(M,E),z(0,i.tracks&&M===1&&S%10===0?6766375:l,b,E.y,E.z,.46,.1,La.pitch*.88,E.angle)}}else{for(const C of[.04,.87])z(0,c,b,C,0,.46,.14,3.73);!o&&!Qt&&d(b,-1.85,17)}const w=u?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const C of w){const S=u?.94:s||o?.82:.68,E=(u?.47:S*.5+.075)+h.offset(M,C),L=o&&u&&C>0&&!Qt&&!r?og(i,b):0,I=Math.cos(L),U=Math.sin(L),B=(q,W,Q,j)=>z(2,q,b+W*I,E,C-W*U,Q,j,Q,0,Math.PI/2,L);if(B(c,0,S,.41),B(a,M*.217,S*.68,.055),B(l,M*.257,.22,.08),!Qt)for(let q=0;q<4;q++){const W=2*(n.phase-b*n.angle)/S+q*Math.PI/2,Q=M*.25,j=.21*Math.sin(W);z(0,l,b+Q*I+j*U,E+.21*Math.cos(W),C-Q*U+j*I,.04,.054,.054,0,0,L)}}z(1,14863509,M*.74,m-.14,1.64,.18,.18,.15),z(0,l,M*.47,m+.02,1.11,.44,.07,.29),z(0,a,M*.93,m-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)z(0,l,0,m+.015,-1.05-M*.13,1.15,.048,.077);f();const _=o&&!u?.16:0;o&&u?(z(8,a,0,0,0,1,1,1),z(0,l,0,2.065,-.035,.54,.025,.64),z(0,l,0,m+.43,.49,.2,.18,.37)):o?(z(9,a,_,0,0,1,1,1),z(0,a,_,2.2,-.18,.72,.065,.68),z(0,l,_,m+.43,.69,.45,.32,.26),Qt||z(2,l,_-.42,2.43,-.4,.027,.58,.027)):(z(2,l,0,m+.06,0,1.58,.14,1.58),z(u||!s?2:0,a,0,m+.43,0,1.47,.66,1.53),u?(z(2,c,0,m+.77,0,1.15,.045,1.18),z(1,a,.29,m+.84,-.15,.38,.32,.38),z(0,l,0,m+.94,.37,.11,.14,.95)):(z(2,l,.26,m+.79,-.26,.62,.11,.62),z(2,a,.26,m+.89,-.26,.58,.11,.58),z(0,a,0,m+.43,-.69,1.18,.54,.42)),z(2,l,-.56,m+1.24,-.39,.027,1.65,.027),z(0,l,0,m+.43,.75,.66,.42,.26));const y=o?u?.65:1.7:s?1.29:1.67;z(2,a,_,m+.43,.78+y/2-i.recoil,.13,y,.13,Math.PI/2),z(2,l,_,m+.43,.78+y-i.recoil,.15,.22,.15,Math.PI/2);return}const p=i.kind==="heavy",v=p&&!o,x=i.kind==="destroyer";p&&(xt.scale.set(1.16,1.08,1.14),xt.updateMatrix()),z(0,l,0,.78,0,2,.85,4.8),o?z(4,a,0,0,0,1,1,1):(z(0,a,0,1.23,-.12,2.56,.68,4.47),z(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let u of[-1,1]){let m=u*1.19;const _=xS(n.phase,n.angle,u,xt.scale.x,xt.scale.z),y=!Qt&&tn<31;if(z(0,c,m,.94,0,.54,.15,4.5),!y)z(0,c,m,.08,0,.54,.15,4.5);else for(let b=0;b<6;b++){const w=-2.16+.72*b,C=h.offset(u,w),S=h.offset(u,w+.72);z(0,c,m,.08+(C+S)/2,w+.36,.54,.12,Math.hypot(.72,S-C)+.008,-Math.atan2(S-C,.72))}let M=o?p?6:5:s?8:6;for(let b=0;b<M;b++){const w=-1.69+3.38*b/(M-1),C=o||v?.79:s?.48:.64;v&&(m=u*(b%2?1.25:1.13));const S=_*2/C,E=C*.5+.112+h.offset(u,w);if(z(2,c,m,E,w,C,.5,C,0,Math.PI/2),y)for(const L of[-1,1])z(0,l,m+u*.292,E+L*C*.26*Math.cos(S),w+L*C*.26*Math.sin(S),.04,.066,.066,S);z(2,a,m+u*.26,E,w,C*.76,.05,C*.76,0,Math.PI/2),z(2,l,m+u*.29,E,w,.19,.06,.19,0,Math.PI/2)}m=u*1.19;for(let b of[-1,1]){const w=.54+.5*h.offset(u,b*2.16);z(2,c,m,w,2.16*b,.97,.53,.97,0,Math.PI/2),z(2,a,m+.26*u,w,2.16*b,.74,.07,.74,0,Math.PI/2)}if(m=u*1.19,y)for(let b=0;b<MS;b++){const w=yS(b*ap+_);h.flex(u,w);const C=i.tracks&&u===1&&b%10===0;z(0,C?6766375:b%3===0?4933952:l,m,w.y,w.z,.606,.108,ap*.86,w.angle)}if(z(0,a,m,1.08,0,.66,.12,5.04),z(1,13942937,u*.93,1.43,2.18,.21,.21,.16),z(0,l,u*.97,1.64,-1.85,.42,.3,.59),v){z(2,l,.64*u,1.26,-2.46,.36,.95,.36),z(2,a,.64*u,1.76,-2.46,.41,.07,.41),z(0,a,u*1.49,1.06,0,.18,.32,4.52);for(let b=0;b<6;b++)z(0,l,u*1.59,1.06,-1.86+.74*b,.04,.25,.042)}else if(s)for(let b=0;b<4;b++)z(0,a,u*1.54,1,-1.58+b*1.03,.08,.95,1)}for(let u=0;u<8;u++)z(0,l,0,1.58,-1.19-u*.14,1.44,.045,.076);if(!Qt&&tn<31){const u=r?l:s?11903094:7502162;for(const m of[-1,1]){o||(z(2,l,m*.59,1.58,1.54,.64,.06,.65),z(2,a,m*.59,1.64,1.54,.59,.08,.61),z(0,u,m*.59,1.72,1.66,.25,.12,.15),z(0,c,m*.59,1.73,1.742,.18,.052,.025)),z(0,l,m*.93,1.55,2.18,.34,.043,.24),z(0,l,m*1.36,1.16,-.54,.25,.08,1.5);for(const _ of[-1.12,-.07])z(0,u,m*1.36,1.23,_,.29,.066,.087);if(v){z(2,l,m*.45,1.63,-1.7,.78,.1,.78),z(2,a,m*.45,1.69,-1.7,.32,.08,.32);for(let _=0;_<5;_++)z(0,u,m*.45,1.69,-1.94+_*.12,.58,.04,.039)}}if(!s){z(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const m of[-1,1])z(2,4209198,.45*m,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||n.hp<70)&&z(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){x||(z(0,l,-.48,1.37,1.84,.68,.065,.61,.59),z(0,a,-.48,1.41,1.81,.59,.055,.53,.59),z(0,l,-.48,1.6,1.61,.32,.1,.07,.59),z(1,l,.68,1.36,1.84,.23,.22,.24));for(const m of[-1,1]){z(2,a,m*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const _ of[-1.97,-.67])z(2,l,m*1.23,1.51,_,.43,.055,.43,Math.PI/2);if(!Qt)for(const _ of[-1.73,-.91])z(2,l,m*1.23,1.51,_,.45,.045,.45,Math.PI/2)}if(x)z(0,a,0,1.93,.22,2.08,.82,2.7),z(0,a,0,2.01,1.52,2.02,.77,.22,-.34),z(0,l,-.55,2.37,-.32,.62,.08,.6),z(2,a,.53,2.4,-.3,.52,.08,.52),f(),z(1,l,0,2.03,1.45,.86,.76,.43);else{if(f(),z(p?6:5,a,0,0,0,1,1,1),p)z(2,l,-.43,2.48,-.45,.58,.19,.58),z(2,a,-.43,2.61,-.45,.62,.075,.62),z(2,a,.43,2.47,-.12,.54,.06,.54),z(1,a,0,2.03,.98,1.05,.7,.69);else{for(const m of[-1,1])z(2,l,m*.36,2.305,-.16,.51,.04,.55),z(2,a,m*.36,2.34,-.16,.46,.04,.49);z(0,a,0,2.02,.91,.88,.48,.33)}if(!Qt){z(0,l,-.37,p?2.67:2.39,.17,.2,.12,.11),z(2,l,.47,p?2.48:2.3,-.56,.035,.47,.035);for(const m of[-1,1]){z(0,l,m*(p?1.01:.85),2.02,-.19,.04,.055,.63);for(const _ of[-.46,.08])z(0,a,m*(p?1.01:.85),1.96,_,.06,.15,.055)}}}const u=p?3.8:x?3.55:2.85;if(z(2,a,0,2.03,1.14+u/2-i.recoil,p?.24:.18,u,p?.24:.18,Math.PI/2),p){const m=1.14+u-i.recoil;z(0,l,0,2.03,m+.1,.39,.31,.5);for(const _ of[-1,1])for(const y of[-.04,.2])z(0,1316370,_*.198,2.03,m+y,.012,.17,.13)}else z(2,l,0,2.03,1.14+u-i.recoil,.23,.2,.23,Math.PI/2);z(2,1382163,0,2.03,1.14+u+(p?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),xt.scale.setScalar(1);return}if(f(),z(2,l,0,1.66,0,1.92,.23,1.92),x){z(2,c,0,1.79,0,1.84,.08,1.88),z(0,a,0,2.1,.88,1.9,.84,.22,-.26),z(0,l,0,2,1.08,.88,.71,.45,-.14);for(const u of[-1,1])z(0,a,u*.94,2.08,-.07,.16,.83,1.93,0,u*.27),z(0,a,u*.54,2.15,-1.08,.92,.69,.48),z(0,l,u*.55,2.5,-1.09,.8,.05,.39),r||(z(1,4474930,u*.48,2.11,-.18,.53,.6,.45),z(1,11305823,u*.48,2.43,-.15,.29,.33,.3),z(1,4343857,u*.48,2.57,-.15,.41,.28,.43));z(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),z(2,l,-.65,2.77,-1,.06,.61,.06),z(0,l,-.65,3.05,-.7,.12,.14,1.28),z(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(v){z(2,a,0,2.07,0,2.12,.95,2.19),z(0,a,0,2.05,-1.1,1.88,.72,.57),z(0,l,0,2.44,-1.1,1.9,.045,.55),z(2,l,.48,2.6,-.42,.77,.24,.77),z(2,a,.48,2.76,-.42,.81,.11,.81),z(2,a,-.42,2.58,.04,.59,.08,.59),z(0,a,0,2.04,.93,1.66,.81,.45);for(let u of[-1,1])for(let m=-1;m<=1;m++)z(0,l,u*1.04,2.13,m*.24,.14,.55,.18);z(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),z(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else z(s?0:2,a,0,2,-.02,1.92,.85,2.19),z(0,a,0,2.02,-1.04,1.5,.69,.55),z(2,l,.48,2.44,-.31,.76,.2,.76),z(2,a,.48,2.58,-.31,.8,.12,.8),z(2,l,-.45,2.44,-.15,.57,.08,.57),z(2,l,-.79,3.01,-.73,.026,1.8,.026),z(0,l,0,2.01,1.02,.97,.6,.32);if(!Qt&&tn<31){if(x)for(const u of[-1,1]){z(0,l,u*.79,2.29,-.47,.15,.19,.66);for(let m=0;m<4;m++)z(2,11571797,u*.79,2.4,-.68+m*.137,.085,.12,.085)}else{const u=v?2.82:2.64,m=v?-.42:-.31;z(0,l,.48,u,m,.24,.078,.073);for(let _=0;_<8;_++){const y=_*Math.PI/4;z(2,a,.48+.338*Math.cos(y),u-.146,m+.338*Math.sin(y),.092,.147,.092)}}z(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let g=v?3.72:x?3.68:s?3.24:2.76;z(2,a,0,2,1+g/2-i.recoil,.18,g,.18,Math.PI/2),z(2,l,0,2,1+g-i.recoil,.23,.24,.23,Math.PI/2),z(2,1447446,0,2,1.13+g-i.recoil,.14,.03,.14,Math.PI/2),xt.scale.setScalar(1)}function US(t,e,n,i){let r=new Map,s=!1,o=!1,a;const l=Et.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&n(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let h=r.get(c.pointerId);if(!h)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const f=[...r.values()].find(d=>d!==h);if(f){let d=f.clientX,p=f.clientY,v=g=>Math.atan2(g.clientY-p,g.clientX-d),x=g=>Math.max(10,Math.hypot(g.clientY-p,g.clientX-d));vn(v(c)-v(h),x(h)/x(c))}else{if(!s&&Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY)<7)return;s=!0,Gt.add(fn(h.clientX,h.clientY).sub(fn(c.clientX,c.clientY))),vn()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&t(c.clientX,c.clientY),o=!1,n(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,n(),r.delete(c.pointerId),s=!0},l.onwheel=c=>vn(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>q0(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&vn(c.key=="q"?-.15:.15)}}let Sn,In,Qe=-1,Je=-1,Bt=-1,gr="sandbags",Nt=!1,Wo=!0,ql=!1,qe=gp(),qo=0;Mm(qe);const Cm=db();let A=new If(qe,0,1,Math.random,!0),se=[0],yr=Vu(),Fs=hl(),Fe=!0,hn=!1,Si=Cm.muted,Mo=Cm.quality,ji=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions" role="group" aria-label="Приказы выбранному отряду"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button><button id="antiTank" hidden>ПТ</button><button id="baseBuild" hidden>База</button><button id="engineerTools" hidden>Работы</button><button id="bags" hidden>Мешки · 20 Р</button><button id="fieldRepair" hidden>Помочь ремонту</button></div><button id="reverse" hidden>Назад</button><button id="repair" hidden>Ремонт</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const K=t=>document.getElementById(t),Ya=K("menu");$b();Yb(OS,BS);gb();const yo=t=>t.vehicle?st(_e(t),t.vehicle.kind).name:t.atGun?"ПТ-пушка "+Ar[_e(t)].name:t.engineer?Ip[_e(t)]:t.mortar?"Миномёт "+Rp[_e(t)]:t.mg?"ПЛ"+(t.id-4):t.id<4?["А","Б"][t.id%2]:"П"+(t.id-4);function ef(){const t=Ju;tb(Oe(qe)),Mm(qe),Ju!==t&&ea()}let bl=15;function uh(){ji&&A.winner<0&&rm(A,se,"auto",yr,Fs).catch(()=>{mt="Автосохранение недоступно",je=A.time+3})}function na(){Fb(),sn=void 0,Sl=void 0,it=!1,Qe=-1,Je=-1,Nt=!1,Wo=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])K(s).textContent=o;Fe=!0,Ya.hidden=!1,Ya.setAttribute("aria-labelledby","menuTitle"),Ya.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${A.armies[A.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1 id="menuTitle">${A.winner<0?ji?"Пауза":"Переправа":A.winner===2?"Ничья":A.winner==A.player?"Победа":"Поражение"}</h1><p id="brief">${A.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(A.time)+" с боя · Выжило "+A.squads.filter(s=>s.team===A.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(A.supply?" бойцов · Захватов "+A.supply.teams[A.player].captured:" из 10")}</p><p id="mapBrief" hidden></p>${_b(A)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option><option value="frontier">Широкая долина · 512 м</option><option value="district">Пограничный округ · 640 м</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${Si?"Без звука":"Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${ji&&A.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${ji?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${ji&&A.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,K("help").onclick=pb,sm(A,se,yr,Fs,(s,o)=>{A=s,qe=A.blocks,qo=A.revision,ef(),Yu(),K("cards").replaceChildren(),Dt=void 0,Bu(o.fog),os=-1,Ro=0,se=o.selected,yr=Vu(o.groups),Fs=hl(o.reports),ji=!0,hn=It=it=!1,je=0,K("group").className="",Gt.set(o.x,0,o.z),vn(o.yaw-Qi,o.zoom/tn),eh(),bl=A.time+15,Oc()});for(let[s,o]of[["side",A.armies[A.player]],["mode",fb(A)],["level",A.level],["quality",Mo]])K(s).selectedIndex=o;const t=K("mapSelect");t.value=A.worldId;const e=K("mode"),n=K("lesson");n.value=hb(A);const i=K("brief").textContent;function r(){const s=e.selectedIndex===4;if(t.disabled=s,s&&(t.value="crossing"),zS(),n.hidden=!s,K("level").hidden=s,n.parentElement.hidden=!s,K("level").parentElement.hidden=s,A.winner>=0)return;K("theatre").textContent="РУБЕЖ 1944",ji||(K("menuTitle").textContent=jt[t.value].name);const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};K("brief").textContent=s?o[n.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+st(K("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=ub(K("side").selectedIndex,e.selectedIndex,jt[t.value].allies);a&&(K("brief").textContent+=" "+a);const l=K("mapBrief");if(l.hidden=t.value==="crossing",t.value!=="crossing"){t.value==="valley"&&(K("brief").textContent=K("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода."));const c=jt[t.value];l.textContent=c.description??(c.id==="valley"?"144 × 144 м · Два моста, центральный брод и шесть деревень.":"192 × 192 м · Три направления наступления и восемь деревень."),jt[t.value].links&&[2,5].includes(e.selectedIndex)&&(K("brief").textContent="Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника."),jt[t.value].river||(K("brief").textContent=K("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел"))}[2,5].includes(e.selectedIndex)&&(K("brief").textContent+=" Стройте базу инженерами: казармы → поддержка → танковый парк. У зданий отдельные очереди.")}K("side").onchange=K("level").onchange=r,e.onchange=n.onchange=t.onchange=r,r(),K("mute").onclick=()=>{Si=!Si,Si||sh(),Hd({quality:Mo,muted:Si}),K("mute").textContent=Si?"Без звука":"Звук вкл."},K("quality").onchange=()=>{Mo=K("quality").selectedIndex,Hd({quality:Mo,muted:Si}),Xl()},K("new").onclick=()=>{Yu(),qe=nh(e.selectedIndex===4?"crossing":t.value),je=0,ef(),qo=0,A=Z0(qe,K("side").selectedIndex,K("level").selectedIndex,e.selectedIndex,n.value,{baseBuilding:!0}),bl=15,K("cards").replaceChildren(),Dt=void 0,Bu(),os=-1,Ro=0,se=[A.player*2],yr=Vu(),Fs=hl(),ji=!0,hn=!1,je=0,It=it=!1,K("group").className="",Pm(A.player),Oc()},K("resume")&&(K("resume").onclick=Oc)}let Hn=innerWidth,Vn=innerHeight;function Xl(){Hn=innerWidth,Vn=innerHeight;const t=Mo;q0(Mb(t,innerWidth,innerHeight,devicePixelRatio),t),Wo=!0}function Pm(t){Gt.set(0,0,(t?-1:1)*(Oe(qe).hub-4)),vn(.27+Math.PI*t-Qi,46/tn),eh()}function zS(){ji||(qe=nh(K("mode").selectedIndex===4?"crossing":K("mapSelect").value),A=Z0(qe,K("side").selectedIndex,K("level").selectedIndex,K("mode").selectedIndex,K("lesson").value,{baseBuilding:!0}),qo=A.revision,ef(),se=[A.player*2],Fs=hl(),Bu(),os=-1,ja=0,K("cards").replaceChildren(),Pm(A.player),Wo=!0)}function Oc(){ql||($a=0,Za=performance.now(),El=performance.now(),Si||Nb(),Ya.hidden=!0,Fe=!1)}function Im(t){Qe=-1,Je=-1,Nt=!1,A.armorCourse?.step===0&&t.id===A.armorCourse.unit&&(A.armorCourse.step=1),A.supplyCourse?.step===3&&t.id===A.supplyCourse.unit&&(A.supplyCourse.step=4),A.recoveryCourse?.step===0&&t.id===A.recoveryCourse.infantry&&(A.recoveryCourse.step=1),A.recoveryCourse?.step===4&&t.id===A.recoveryCourse.armor&&(A.recoveryCourse.step=5),A.transportCourse?.step===0&&t.id===A.transportCourse.infantry&&(A.transportCourse.step=1),A.tutorial===0&&!A.armorCourse&&!A.supplyCourse&&!A.transportCourse&&!A.recoveryCourse&&(A.tutorial=1,A.trainee=t.id),It=it=!1,hn?se.includes(t.id)&&se.length>1?se=se.filter(e=>e!=t.id):se.includes(t.id)||se.push(t.id):se=[t.id]}const NS=new G;function rn(t,e=0){let n=NS.set(t.x,Ie(t.x,t.z)+e,t.z).project($t);return k((n.x+1)*Hn/2,(1-n.y)*Vn/2)}let ui=[],Dt,cp=0,os=-1,ja=0,up;function FS(){const t=A.side(A.player);A.time>=os&&(Jy(t,qe,A.revision)&&(cp++,Zi.needsUpdate=!0),os=A.time+.3);const e=A.contacts(A.player),n=vb(Fs,e,t,qe,A.time);ui=[...t,...e],se=[...new Set(se.map(M=>A.squads[M].carrier??M))].filter(M=>N(A.squads[M]).length),!se.length&&t.length&&(se=[t[0].id],It=it=!1);for(const[M,b]of fp.entries()){const w=tm(A,yr[M]);if(b.hidden=!hn&&!w.length,b.hidden)continue;const C=(hn?w.length?"↻ ":"+ ":"")+(M+1);b.textContent!==C&&(b.textContent=C),b.title=(hn?"Назначить группу ":"Выбрать группу ")+(M+1),b.classList.toggle("active",w.length===se.length&&w.every(S=>se.includes(S)))}(A.time>=ja||up!==qe||A.time<ja-.1)&&(Kb(qe,ui,A.player,A.supply,A.annihilation,A.shells,n,se,A.revision,cp),ja=A.time+.1,up=qe);const i=A.armies.map(M=>M===1?"ГЕР":Ka[M]);A.annihilation?Pn(K("score"),"<span>"+i[A.player]+"　"+t.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-A.player]+"　видно "+e.length+"</span>"):A.supply||Pn(K("score"),`<span>${i[A.player]}　${Math.ceil(A.score[A.player])}</span><small>${Oe(qe).river?"МОСТ":"УЗЕЛ"}　${A.zone==0?"◇":i[A.zone>0?0:1]+" "+Math.round(Math.abs(A.zone)*100)+"%"}</small><span>${Math.ceil(A.score[1-A.player])}　${i[1-A.player]}</span>`);const r=ui.filter(M=>M.team!==A.player).flatMap(N);for(let M of t){let b="s"+M.id;if(!K(b)){let I=document.createElement("button");I.id=b,K("cards").append(I),I.onclick=()=>{if(!Fe){if(se.includes(M.id)&&!hn){let U=Y(M);Gt.set(U.x,0,U.z),vn()}Im(M)}}}let w=K(b),C=M.vehicle?[]:N(M).map(I=>Qp(I,M.team,r,qe)),S=C.filter(Boolean).length,E=C.filter(I=>I>=.5).length;w.classList.toggle("active",se.includes(M.id));const L=String(se.includes(M.id));if(w.getAttribute("aria-pressed")!==L&&w.setAttribute("aria-pressed",L),M.vehicle){const I=M.vehicle,U=[I.tracks?"Ходовая":"",I.engine?"Мотор":"",I.gun?"Орудие":""].filter(Boolean);w.title=U.length?"Повреждения: "+U.join(", ")+". Требуется ремонт.":"",Pn(w,yo(M)+(I.passenger!=null?" + "+yo(A.squads[I.passenger]):"")+(M.marchContact?" · Бой":"")+" · "+Math.ceil(M.men[0].hp)+"%"+(I.repair?" · Ремонт":I.traffic?" · Уступает":"")+'<i style="background:linear-gradient(90deg,#91caa2 '+M.men[0].hp+'%,#454b47 0)"></i>'+(U.length?'<small class="spirit faults">'+U.join(" · ")+"</small>":""));continue}Pn(w,yo(M)+(M.marchContact?" · Бой":"")+"　"+N(M).length+"/"+M.men.length+"　"+(M.house!=null?M.inside?"В доме":"К дому":M.boarding!=null?"Посадка":M.atGun?Sg(A,M):M.engineer?kg(A,M):M.mortar?Pg(A,M):M.stress>.5?"Подавлен":M.mg?N(M).length<2?"Один":M.retrieval&&M.setup<Rf?"Подбор":M.beltTime>0?"Лента "+Math.ceil(M.beltTime):af(M)?"Готов":M.setup>0?"Установка":"Перенос":M.bounding?"Рывок":M.morale<.38?"Дух низок":S?E?"Тяж. "+E+(S>E?" + "+(S-E):""):"Лёгк. "+S:N(M).some(I=>I.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+N(M).reduce((I,U)=>I+U.hp,0)/M.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(M.morale*100)+"%　Опыт "+M.xp+(Co(M)?" · "+["","I","II"][Co(M)]:"")+"</small>")}for(let M of[...K("cards").children])t.some(b=>"s"+b.id==M.id)||M.remove();mb(K("cards"),se);const s=se.length===1?A.squads[se[0]]:void 0;(Fe||!s?.engineer||s.id!==Bt||hn||it||Nt||Qe>=0||Je>=0)&&(Bt=-1),In&&(Fe||In.game!==A||s?.id!==In.unit||hn||it||Nt||Qe>=0||Je>=0||Bt>=0)&&(In=void 0),K("baseBuild").hidden=!A.base||!s?.engineer,K("engineerTools").hidden=!s?.engineer,yv(A,s,Fe),Sn&&(Fe||Sn.game!==A||s?.id!==Sn.unit)&&(Sn=void 0),rb(A,rn),K("maneuvers").classList.toggle("engineer",!!s?.engineer),K("bags").hidden=!s?.engineer||s.boarding!=null||s.house!=null||s.engineer.job?.kind==="repair",K("fieldRepair").hidden=!s?.engineer||s.boarding!=null||s.house!=null||s.engineer.job?.kind==="sandbags",K("bags").textContent=s?.engineer?.job?.kind==="sandbags"?"Отменить мешки":Bt>=0&&gr==="sandbags"?"Отмена":"Мешки · 20 Р",K("fieldRepair").textContent=s?.engineer?.job?.kind==="repair"?"Прервать ремонт":Bt>=0&&gr==="repair"?"Отмена":"Ремонт техники",K("bags").title="Мешки с песком: 20 резервов, до 6 м, 6 укреплений за бой. При отмене резервы возвращаются.",K("fieldRepair").title="Только инженеры чинят технику: два бойца до 6 м, 12 топлива за начало. Вне снабжения тоже можно; Стоп прекращает ремонт.",K("bags").classList.toggle("active",s?.engineer?.job?.kind==="sandbags"||Bt>=0&&gr==="sandbags"),K("fieldRepair").classList.toggle("active",s?.engineer?.job?.kind==="repair"||Bt>=0&&gr==="repair");const o=K("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg&&!s?.atGun||N(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==Qe)&&(Qe=-1),o.hidden||(o.textContent=Qe>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",Qe>=0||s?.vehicle?.facing!=null),yb(o.hidden?void 0:s,qe,A.revision,Hn,Vn);const a=K("antiTank");if(a.hidden=!s||!qp(A,s),(a.hidden||s?.id!==Je)&&(Je=-1),!a.hidden&&s){const M=Af[_e(s)],b=Math.ceil((s.nextAntiTank??0)-A.time),w=Je>=0?"Отмена":b>0?`ПТ · ${b} с`:"ПТ";a.textContent!==w&&(a.textContent=w),a.title=M+(A.supply?` · ${Tf} боеп.`:""),a.setAttribute("aria-label",Je>=0?"Отменить противотанковый приказ":a.title)}a.classList.toggle("active",Je>=0);const l=K("stance"),c=K("house");c.hidden=!s||!!s.mortar||!!s.atGun||!!s.engineer?.job||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!Ap(A,s),!c.hidden&&s&&(c.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),l.hidden=s?.house!=null||!s||!!s.vehicle||!!s.mortar||!!s.atGun||!!s.engineer?.job||s.boarding!=null,!l.hidden&&s&&(l.textContent=["Поза · авто","С колена","Лёжа "+N(s).filter(M=>M.pose>1.8).length+"/"+N(s).length][s.stance],l.classList.toggle("active",s.stance>0));const h=K("bounds");h.hidden=l.hidden||!s||N(s).length<2,!h.hidden&&s&&(h.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",h.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.mortar&&!s.atGun&&!s.vehicle&&t.some(M=>M.vehicle?.kind==="carrier"&&M.vehicle.passenger==null);K("bomb").hidden=s?.house!=null||!s?.vehicle&&!s?.mortar&&!f||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&Bs(_e(s),s.vehicle.kind);const d=s?.mortar?"Навесной огонь":f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";K("bomb").textContent!==d&&(K("bomb").textContent=d),K("bomb").classList.toggle("ride",!!f&&!s?.vehicle),K("bomb").classList.toggle("active",it||!!s?.vehicle?.aim||!!s?.mortar?.aim),K("bomb").title=s?.mortar?`${kt.minimum}–${kt.range} м · ${kt.ammo} боеп. за мину · только видимая область`:"",K("repair").hidden=!0,K("reverse").hidden=!s?.vehicle;const p=K("repair"),v=!!s?.vehicle?.repair;if(p.classList.toggle("active",v),s?.vehicle){const M=A.supply&&!v?Pl(A,A.player,"repair",s):"",b=A.supply?bn.repair.fuel+" топлива":"Без затрат",w=v?"ремонт":M==="Нужна база или связанный сектор"?"К базе":M==="Ремонт не требуется"?"Не нужен":M==="Не хватает топлива"?"Нет топлива":M?"Недоступен":b,C=v?"Прервать ремонт"+(A.supply?". Топливо не возвращается":""):"Ремонт · "+b+". "+(M||"Машина остановится до завершения ремонта");Pn(p,(v?"Прервать":"Ремонт")+"<small>"+w+"</small>"),p.title=C,p.setAttribute("aria-label",C),p.dataset.unavailable=String(!!M)}if(K("reverse").classList.toggle("active",It&&!!s?.vehicle),K("hint").hidden=!!A.supply||Fe||A.time>5||Vn<450||!!s?.vehicle,K("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",Tb(Hn,Vn),A.tutorial>=0&&!Fe){Pa(k(Hn/2,80),Hn*.8,64);const M=K("lessonTarget");M.hidden||Pa(k(parseFloat(M.style.left),parseFloat(M.style.top)),155,60)}if(fp.some(M=>!M.hidden)){const M=K("squadsBar").getBoundingClientRect();Pa(k(M.x+M.width/2,M.y+M.height/2),M.width,M.height)}if(A.shells.some(M=>M.kind==="barrage"))for(const M of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const b=K(M).getBoundingClientRect();b.width&&b.height&&Pa(k(b.x+b.width/2,b.y+b.height/2),b.width,b.height)}for(const M of[0,1]){const b=A.shells.find(w=>w.kind==="barrage"&&w.team===M);if(b){const w=rn(b.from,.6);Lb(M,k(w.x,w.z-32))}}for(const M of ui)if(M.vehicle){const b=Y(M);Ab(rn(b,1.2),Math.min(160,Vn*3.1/tn))}const x=se.length===1?A.squads[se[0]]:void 0,g=x?.team===A.player?nm(x)?.pending:void 0,u=g&&rn(g.goal),m=u&&u.x>=65&&u.x<=Hn-65&&u.z>=65&&u.z<=Vn-80,_=Je>=0?A.squads[Je]:void 0,y=_&&!Ll(A,_);Pn(K("tags"),(ta.size?[...ui].sort((M,b)=>+!!b.vehicle-+!!M.vehicle):ui).map(M=>{const b=Pb(M.id,rn(Y(M),M.inside?6.5:M.vehicle?3.3:2.25),!!M.vehicle);if(!b)return"";const w=y&&M.vehicle&&Xp(A,_,M);return`<div class="tag ${M.team!=A.player?"enemy":se.includes(M.id)?"sel":""}${w?" antiTankTarget":""}" style="left:${b.x}px;top:${b.z+13}px">${yo(M)}　${M.vehicle?Math.ceil(M.men[0].hp)+"%":N(M).length}</div>`}).join("")+n.map(M=>{const b=rn(M,1.5);if(b.x<16||b.x>Hn-16||b.z<64||b.z>Vn-58)return"";const w=Math.min(1,(em-A.time+M.time)/3);return`<div class="memory ${M.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(b.x)}px;top:${Math.round(b.z)}px;opacity:${w.toFixed(1)}"><b>?</b></div>`}).join("")+(g&&m?`<div class="tag pendingOrder" style="left:${u.x}px;top:${u.z}px">${g.caption}</div>`:Dt&&!g?'<div class="tag" style="left:'+rn(Dt).x+"px;top:"+rn(Dt).z+'px">⌖</div>':""))}let Sl,sn;function fh(t){return se.length===t.length&&t.every((e,n)=>A.squads[se[n]]===e)}function kS(){const t=K("slotsPreview");if(!sn||Fe||!fh(sn.squads)||Nt||Qe>=0){sn=void 0,Pn(t,"");return}const e=ui.filter(s=>s.team!==A.player).flatMap(N);t.classList.toggle("multiple",sn.squads.length>1);const n=e0(sn.squads,sn.p,qe,e,A.squads);if(Pn(t,n?.map(({dest:s,quality:o,squad:a})=>{const l=rn(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!n)return"Здесь нельзя построиться";const i=n.filter(s=>s.quality>=.5).length,r=n.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(n.length-i-r)}let It=!1,it=!1,mt="",je=0;function Lm(t){Sn=void 0;const e=A.squads[se[0]];if(!(Fe||se.length!==1||!e?.engineer)){if(e.engineer.job){ts(A,e),Bt=-1;return}if(Bt===e.id&&gr===t){Bt=-1;return}Nt=it=It=!1,Qe=Je=-1,sn=void 0,gr=t,Bt=e.id,je=0}}K("bags").onclick=()=>Lm("sandbags");K("fieldRepair").onclick=()=>Lm("repair");K("turn").onclick=()=>{Fe||(Je=-1,Nt=it=It=!1,Qe=Qe<0?se[0]:-1,je=0)};function OS(){Qe=-1,Je=-1,Nt=!0,it=It=!1}K("antiTank").onclick=()=>{const t=se.length===1?A.squads[se[0]]:void 0;if(Fe||!t)return;if(Je===t.id){Je=-1;return}Qe=-1,Nt=it=It=!1,sn=void 0;const e=Ll(A,t);if(e){mt=e,je=A.time+2.5;return}Je=t.id,je=0};K("bomb").onclick=()=>{Qe=-1,Je=-1,Nt=!1;const t=A.squads[se[0]];if(!(!t||Fe)){if(t.mortar){it=!it,It=!1;return}if(!(t.vehicle?.kind==="scout"&&Bs(_e(t),"scout"))){if(!t.vehicle||t.vehicle.kind==="carrier"){it=It=!1;const e=A.side(A.player).sort((i,r)=>T(Y(i),Y(t))-T(Y(r),Y(t))),n=t.vehicle?t:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!n)return;if(t.boarding!=null){t.boarding=void 0;for(const i of N(t))i.route=[];mt="Посадка отменена"}else if(n.vehicle.passenger!=null){const i=n.vehicle.passenger;mt=Cf(A,n),mt||(se=[i],mt="Отряд высажен")}else{const i=t.vehicle?e.find(r=>!r.vehicle&&!r.atGun&&r.boarding==null&&r.house==null):t;mt=i?Zp(A,n,i)||"К машине · "+yo(i):"Нет свободного отряда"}je=A.time+2.5;return}it=!it,It=!1}}};K("repair").onclick=()=>{Qe=-1,Je=-1,Nt=!1;const t=A.squads[se[0]];if(!(Fe||!t?.vehicle)){if(it=!1,A.supply&&!t.vehicle.repair){const e=Jt(A,A.player,"repair",t);e&&(mt=e,je=A.time+2);return}t.marchContact=void 0,wr(t),t.vehicle.facing=void 0,t.vehicle.coverMove=void 0,t.vehicle.aim=void 0,t.vehicle.repair=!t.vehicle.repair,t.men[0].route=[],It=it=!1}};K("reverse").onclick=()=>{Qe=-1,Je=-1,Nt=!1,it=!1,It=!It};function tf(t,e,n=!1){const i=n?ui.filter(r=>r.team!==A.player&&r.vehicle):ui;return i.find(r=>{let s=ih.get(r.id);return s&&Math.abs(s.x-t)<(r.vehicle?43:25)&&Math.abs(s.z-e)<17})??i.find(r=>[rn(Y(r),r.vehicle?3.6:2.6),...N(r).map(s=>rn(s,1))].some(s=>T(k(t,e),s)<22))}function BS(t){Sn=void 0;const e=se.length===1?A.squads[se[0]]:void 0,n=e?.engineer&&!e.engineer.job&&!e.engineer.work&&e.engineer.building==null?e:A.side(A.player).find(r=>r.engineer&&!r.engineer.job&&!r.engineer.work&&r.engineer.building==null);if(!n){mt="Нужны свободные инженеры. Их можно заказать в штабе.",je=A.time+4,document.getElementById("why").textContent=mt;return}se=[n.id],In={kind:t,unit:n.id,game:A},Bt=-1,Qe=-1,Je=-1,Nt=it=It=hn=!1,K("hq").hidden=!0;const i=Ef(A,A.player,t)??Y(n);Gt.set(i.x,0,i.z),vn(0,38/tn),eh(),mt="Выберите свободную площадку сбоку у своей базы, до 26 м. Стоп — отмена размещения.",je=A.time+3600}K("baseBuild").onclick=()=>j0(A,"barracks");Mv(t=>{const e=se.length===1?A.squads[se[0]]:void 0;if(Fe||!e?.engineer)return;let n;t==="sweeper"||t==="flamer"?n=l0(A,e,t):t==="detonate"?n=hv(A,A.player):(Sn={game:A,unit:e.id,action:t},In=void 0,Bt=-1,Qe=Je=-1,Nt=it=It=hn=!1,mt="Укажите место или цель на карте. Стоп — отмена.",je=A.time+3600),n!=null&&(mt=n||"Выполнено",je=A.time+4),K("engineerPanel").hidden=!0});K("engineerTools").onclick=()=>{K("engineerPanel").hidden=!K("engineerPanel").hidden};function Dm(t,e){if(!Fe&&Sn){const o=A.squads[Sn.unit],a=Sn.action,l=fn(t,e);let c="";if(a in zi)c=fv(A,o,a,l);else if(["smoke","volley","aid"].includes(a)){const h=A.squads.filter(f=>N(f).length).sort((f,d)=>T(Y(f),l)-T(Y(d),l))[0];c=dv(A,o,a,l,h&&T(Y(h),l)<5?h.id:void 0)}else if(a==="disarm"){const h=A.fieldEngineering?.devices.filter(f=>f.active&&f.revealed&1<<A.player).sort((f,d)=>T(f,l)-T(d,l))[0];c=h&&T(h,l)<4?Eo(A,o,"disarm",h.id):"Укажите обнаруженную мину"}else if(a==="salvage"||a==="recrew"){const h=A.squads.filter(f=>!N(f).length).sort((f,d)=>T(f.men[0],l)-T(d.men[0],l))[0];c=h&&T(h.men[0],l)<6?Eo(A,o,a,h.id):"Укажите брошенный объект"}else{const h=qe.map((f,d)=>({b:f,i:d})).filter(f=>f.b.hp>0).sort((f,d)=>T(f.b,l)-T(d.b,l))[0];c=!h||T(h.b,l)>6?"Укажите здание или ограду":a.startsWith("upgrade:")?vv(A,A.player,h.i,a.slice(8)):Eo(A,o,a,h.i)}mt=c||"Инженеры выполняют приказ",je=A.time+5,c||(Sn=void 0);return}if(!Fe&&In){const o=fn(t,e),a=Gp(A,A.squads[In.unit],In.kind,o);mt=a||"Стройка началась. Стоп — приостановить; продолжение и отмена — в здании.",a||(In=void 0),je=A.time+(a?20:4);return}if(sn){const{squads:o,p:a}=sn;!Fe&&fh(o)&&e0(o,a,qe,[],A.squads)&&(Dh(o,a,qe,A.squads),Dt=a,je=0);return}if(Fe)return;if(Bt>=0){const o=A.squads[Bt];if(Bt=-1,gr==="sandbags")mt=zp(A,o,fn(t,e))||"Мешки: работа началась";else{const a=tf(t,e);mt=a?xf(A,o,A.squads[a.id]):"Выберите свою повреждённую машину"}je=A.time+3;return}if(Qe>=0){const o=A.squads[Qe];if(Qe=-1,Je=-1,o.vehicle){mg(o,fn(t,e))?(Ql(A,o.id,"hull",fn(t,e)),Dt=void 0,mt="Разворот корпуса"):mt="Укажите точку дальше от машины",je=A.time+1.5;return}if(o.atGun?uf(o,fn(t,e)):Ja(o,fn(t,e))){o.marchContact=void 0,xn(o);for(const a of N(o))a.route=[];o.goal=Y(o),o.target=-1,Dt=void 0}else mt=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",je=A.time+2;return}if(Nt){const o=fn(t,e);Qe=-1,Je=-1,Nt=!1,mt=Jt(A,A.player,"barrage",void 0,k(o.x,o.z))||"Батарея открывает огонь",je=A.time+2;return}if(it&&se.length===1&&(A.squads[se[0]].vehicle||A.squads[se[0]].mortar)){const o=A.squads[se[0]];if(it=!1,o.mortar){mt=qc(A,o,fn(t,e))||"Миномёт: огонь по области · Стоп для прекращения",Dt=o.mortar.aim,je=A.time+3;return}dg(o,fn(t,e),qe)?(Dt=o.vehicle.aim,Ql(A,o.id,"fire",fn(t,e))):(mt="Цель вне допустимой дальности",je=A.time+2);return}const n=tf(t,e,Je>=0);if(Je>=0){const o=A.squads[Je],a=n&&A.squads[n.id],l=Yp(A,o,a);l||(Je=-1),mt=l||`${Af[_e(o)]} · ${a?.vehicle?.engine?"двигатель повреждён":"машина поражена"}`,je=A.time+2.5;return}if(n?.team===A.player){Im(n);return}let i=fn(t,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>Oe(qe).bound)return;if(!n&&A.base&&!hn){const o=A.base.facilities.find(a=>a.team===A.player&&Xn(A,a)&&mi(i,qe[a.block],1.2));if(o){j0(A,o.kind);return}}if(!n&&se.length===1){const o=A.squads[se[0]],a=qe.find(l=>l.kind==="house"&&l.hp>0&&mi(i,l));if(a&&!o.vehicle&&o.house==null){mt=hf(A,o,a)||"К боковому входу",Dt=o.goal,je=A.time+2;return}}const r=se.map(o=>A.squads[o]);if(!n&&A.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Dt=k(i.x,i.z);const o=Q0(r,Dt,qe,A.squads);It=it=!1,o?(mt="Машинам тесно. Выберите другую точку",je=A.time+2.5):je=0;return}if(!n&&A.tutorial<0&&Pf(r)){Dt=k(i.x,i.z),Dh(r,Dt,qe,A.squads),It=it=!1,je=0;return}const s=A.tutorial<0?$o(r,A.squads):[];for(let[o,a]of se.entries()){let l=A.squads[a];if(n){if(l.atGun){mt=bg(A,l,A.squads[n.id])||"ПТ-пушка: приоритетная цель",je=A.time+2;continue}if(ts(A,l),l.mortar){mt=qc(A,l,Y(n))||"Миномёт: огонь по области",je=A.time+2;continue}if(l.marchContact=void 0,l.vehicle&&(wr(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),xn(l),l.target=n.id,l.mg&&!n.vehicle&&N(l).length>=2){const c=Tr(l),h=N(n).find(f=>T(c,f)<Rl.range&&ot(c,f,qe));if(h&&Ja(l,h)){N(l).forEach(f=>f.route=[]),l.goal=Y(l);continue}}T(Y(l),Y(n))<(l.vehicle?st(_e(l),l.vehicle.kind).range-.5:n.vehicle?8:16)?N(l).forEach(c=>c.route=[]):(ct(l,Y(n),qe,!1,s),l.target=n.id)}else{if(A.tutorial<=1&&A.tutorial>=0&&!A.armorCourse&&!A.supplyCourse&&!A.transportCourse&&!A.recoveryCourse){const c=A.player?-1:1;l.byRush&&T(i,k(-6*c,6*c))<3.8?(A.tutorial=1,A.lesson=2,A.trainee=l.id):A.tutorial=2}je=0,Dt=k(i.x,i.z),ct(l,k(i.x+3*o,i.z),qe,l.byRush,s),l.vehicle&&(l.vehicle.reverse=It,It&&Ql(A,l.id,"reverse",i))}}It=it=!1}US(Dm,(t,e)=>{if(sn){if(Fe||!fh(sn.squads)||Nt||Bt>=0||In||Sn||Je>=0||Qe>=0)return!1;const i=fn(t,e);return sn.p=k(i.x,i.z),!0}if(Fe||se.length!==1||!A.squads[se[0]]?.vehicle&&!A.squads[se[0]]?.mortar&&!A.squads[se[0]]?.atGun||!it&&Qe!==se[0])return!1;const n=fn(t,e);return Sl=k(n.x,n.z),!0},()=>{Sl=void 0,sn=void 0},(t,e)=>{const n=se.map(r=>A.squads[r]);if(Fe||A.tutorial>=0||Nt||Bt>=0||In||Sn||Je>=0||Qe>=0||!Pf(n)||tf(t,e))return!1;const i=fn(t,e);return qe.some(r=>r.hp>0&&r.kind==="house"&&mi(i,r))?!1:(sn={squads:n,p:k(i.x,i.z)},!0)});K("house").onclick=()=>{Bt=-1,Qe=-1,Je=-1;const t=A.squads[se[0]];if(Fe||!t||t.vehicle||se.length!==1)return;if(t.house!=null){Hs(t,qe);return}const e=Ap(A,t);e&&(mt=hf(A,t,e)||"К боковому входу",je=A.time+2,Dt=t.goal)};K("bounds").onclick=()=>{const t=A.squads[se[0]];if(!(Fe||!t||t.vehicle||se.length!==1)){if(Qe=-1,Je=-1,Nt=!1,t.bounding){xn(t);return}t.byRush=!t.byRush,t.marchContact&&(t.marchContact.rush=t.byRush,t.marchContact.bounds=t.byRush),t.byRush||(je=0),t.byRush&&A.tutorial<0&&(mt="Укажите цель перебежек",je=A.time+2)}};K("stance").onclick=()=>{Bt=-1,Qe=-1,Je=-1;const t=A.squads[se[0]];Fe||!t||t.vehicle||se.length!==1||(t.stance=(t.stance+1)%3)};function Um(t,e){if(Fe||A.winner>=0)return;const n=tm(A,e?se:yr[t]);if(n.length){if(e)yr[t]=n,mt="Группа "+(t+1)+" сохранена",je=A.time+2;else{if(n.length===se.length&&n.every(i=>se.includes(i))){const i=n.map(r=>Y(A.squads[r]));Gt.set(i.reduce((r,s)=>r+s.x,0)/n.length,0,i.reduce((r,s)=>r+s.z,0)/n.length),vn()}se=n,je=0}Qe=-1,Je=-1,Nt=It=it=hn=!1,K("group").classList.remove("active")}}const fp=yr.map((t,e)=>{const n=document.createElement("button");return n.id="squadKey"+(e+1),n.hidden=!0,n.onclick=()=>Um(e,hn),K("squadsBar").append(n),n});addEventListener("keydown",t=>{Fe||t.repeat||t.altKey||t.metaKey||t.shiftKey||!/^[123]$/.test(t.key)||(t.preventDefault(),Um(Number(t.key)-1,t.ctrlKey))});K("group").onclick=()=>{Qe=-1,Je=-1,Nt=!1,Fe||(hn=!hn,It=it=!1,mt="Выберите отряды и номер · ↻ заменить",je=hn?A.time+4:0,K("group").classList.toggle("active",hn))};K("stop").onclick=()=>{if(Sn){Sn=void 0,je=0;return}if(In){In=void 0,je=0;return}if(sn){sn=void 0;return}if(Nt||it||Qe>=0||Je>=0||Bt>=0){Bt=-1,it=!1,Qe=-1,Je=-1,Nt=!1;return}if(!Fe)for(let t of se){Dt=void 0,A.squads[t].inside||Hs(A.squads[t],qe),A.squads[t].retrieval&&gi(A.squads[t]),Cp(A.squads[t]),ts(A,A.squads[t]),A.squads[t].atGun&&(A.squads[t].atGun.setup=0),A.squads[t].marchContact=void 0,xn(A.squads[t]),A.squads[t].boarding=void 0,A.squads[t].target=-1,it=It=!1;const e=A.squads[t].vehicle;e&&(wr(A.squads[t]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),N(A.squads[t]).forEach(n=>n.route=[])}};K("back").onclick=()=>{if(Fe)return;Qe=-1,Je=-1,Nt=it=It=!1,sn=void 0,je=0;const t=se.map(n=>A.squads[n]),e=(A.player?-1:1)*(Oe(qe).base-5);if(A.tutorial<0&&t.length>1&&t.some(n=>n.vehicle)){Dt=k(0,e),Q0(t,Dt,qe,A.squads,!0)&&(mt="Часть техники ждёт свободного места",je=A.time+2.5);return}for(const n of t)ct(n,k(n.id%2*4,e),qe),n.forceMarch=!0};K("pause").onclick=()=>{Fe||na()};function hh(){Fe||(ah([],!0,[],[],A.time),uh(),na())}document.addEventListener("visibilitychange",()=>{document.hidden&&hh()});document.addEventListener("freeze",hh);window.addEventListener("pagehide",hh);Et.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),ql=!0,Fe||(uh(),na()),ah([],!0,[],[],A.time)});Et.domElement.addEventListener("webglcontextrestored",()=>{ql=!1,ea(),Zi.needsUpdate=!0,os=-1,Xl()});onresize=Xl;Xl();na();Si||sh();let El=performance.now(),Ro=0,$a=0,Za=El,Bc;function Mi(t){const e=t?K(t):void 0;e!==Bc&&(Bc?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),Bc=e,t?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function GS(){const t=K("lessonTarget");t.hidden=!0;const e=K("hint");if(e.classList.toggle("practice",A.tutorial>=0),K("hqLesson").hidden=!0,(Fe||!A.supplyCourse&&!A.transportCourse&&!A.recoveryCourse)&&Mi(),Fe||A.tutorial<0)return;e.hidden=!1;const n=A.squads[se[0]],i=A.player?-1:1,r=A.recoveryCourse;if(r){const l=r,c=A.squads[l.infantry],h=A.squads[l.armor],f=K("hq");if(l.step<9&&(!c.men.some(v=>v.hp>0)||!N(h).length)){Mi(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const d=l.step<=3?c:h,p=se.length===1&&n?.id===d.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Откройте штаб → «Назначить инженеров». Цена: 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(h.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(f.hidden=!0),l.step===0||l.step===4||l.step<9&&!p){f.hidden=!0,Mi("s"+d.id),l.step>0&&l.step!==4&&(e.textContent=d===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(Mi(l.step===3?f.hidden?"openHQ":"buy-replace":l.step===7?"buy-repair":void 0),l.step===3&&!f.hidden&&(K("hqLesson").hidden=!1,K("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&f.hidden){const v=nl(A,l.step===1?"infantry":"armor"),x=rn(v,.6);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="К складу",t.style.left=Math.max(70,Math.min(Hn-90,x.x))+"px",t.style.top=Math.max(119,Math.min(Vn-184,x.z))+"px",t.onclick=()=>{Fe||se.length!==1||se[0]!==d.id||(ct(d,v,qe),Dt=v,Gt.set(v.x,0,v.z+4*i),vn())}}return}const s=A.transportCourse;if(s){const l=A.squads[s.infantry],c=A.squads[s.carrier];if(!l.men.some(d=>d.hp>0)||!N(c).length){Mi(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const d=se.length===1&&n?.id===c.id;Mi(d?"bomb":"s"+c.id),e.textContent=d?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const h=s.step<=2?l:c,f=se.length===1&&n?.id===h.id;if(Mi(s.step===0||!f&&s.step<6?"s"+h.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!f){e.textContent=h===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&f){const d=jp(A),p=rn(d);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="Позиция",t.style.left=Math.max(70,Math.min(Hn-90,p.x))+"px",t.style.top=Math.max(119,Math.min(Vn-184,p.z))+"px",t.onclick=()=>{Fe||se.length!==1||se[0]!==c.id||(ct(c,d,qe),Dt=d,Gt.set(d.x,0,d.z+4*i),vn())}}return}const o=A.supplyCourse;if(o){const l=o,c=K("hq");if(l.step===0&&!c.hidden&&(l.step=1),Mi(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const h=K("hqLesson");h.hidden=!1,h.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!N(A.squads[l.unit]).length){Mi(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const h=A.squads[l.unit];if(!h||!N(h).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(se.length!==1||n?.id!==l.unit)Mi("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const f=A.supply.nodes[3],d=rn(f,.6);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="Мост",t.style.left=Math.max(70,Math.min(Hn-90,d.x))+"px",t.style.top=Math.max(119,Math.min(Vn-184,d.z))+"px",t.onclick=()=>{Fe||se.length!==1||se[0]!==l.unit||(ct(h,f,qe),Dt=f,Gt.set(f.x,0,f.z+4*i),vn())}}}return}const a=A.armorCourse;if(a&&a.step<7){if(A.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||se.length!==1||n?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&Qe===a.unit?"hull":a.step===3&&It?"reverse":a.step===5&&it?"fire":void 0;if(c){const h=So(A,c),f=rn(h);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",t.style.left=Math.max(70,Math.min(Hn-90,f.x))+"px",t.style.top=Math.max(119,Math.min(Vn-184,f.z))+"px",t.onclick=()=>{if(Fe||se.length!==1||se[0]!==a.unit)return;const d=rn(h);Dm(d.x,d.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(A.tutorial===1&&n){if(n.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(se.length!==1||N(n).length<2)e.textContent="Выберите один полный отряд";else{const l=k(-6*i,6*i);n.id!==A.trainee&&(A.trainee=n.id,A.lesson=0),A.lesson===0&&n.stance===1&&(A.lesson=1),A.lesson===2&&T(Y(n),l)<2.7&&!n.bounding&&(A.lesson=3);const c=A.lesson===3?4:A.lesson===2?3:n.byRush?2:A.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],A.lesson===2&&!n.bounding&&T(Y(n),l)>=2.7&&(A.lesson=1),c===2||c===4){const h=c===2?l:k(0,0),f=rn(h,.6);t.hidden=!1,t.classList.toggle("wallTarget",c===2),t.textContent=c===2?"Стена":"Мост",t.style.left=Math.max(50,Math.min(Hn-76,f.x+(c===2?84:0)))+"px",t.style.top=Math.max(119,Math.min(Vn-184,f.z))+"px",t.onclick=()=>{Fe||(ct(n,h,qe,c===2),Dt=h,c===2?A.lesson=2:A.tutorial=2,Gt.set(h.x,0,h.z+4*i),vn())}}}return}e.textContent=A.tutorial===0?"1 / 6　Выберите карточку стрелков":A.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const Gr=new URLSearchParams(location.search).has("profile"),nf=[];Gr&&Object.assign(window,{frameCosts:nf});let hp=!0,dp=!1;function rf(t){if(ql||Fe&&!Wo&&!dp&&!nb()){requestAnimationFrame(rf);return}const e=Gr?performance.now():0;for(Wo=!1,Fe||(Ro+=Math.max(0,Math.min(.5,(t-El)/1e3))),El=t;Ro>=.05;)A.step(),Ro-=.05;!Fe&&A.time>=bl&&(bl=A.time+15,uh()),A.winner>=0&&!Fe&&na(),Dt&&!se.some(d=>A.squads[d].vehicle?.aim||A.squads[d].mortar?.aim||A.squads[d].vehicle?.traffic||A.squads[d].marchContact||N(A.squads[d]).some(p=>p.route.length))&&(Dt=void 0);const n=Gr?performance.now():0;let i=-1;A.revision!==qo&&(ea(Qu(qe)),qo=A.revision,Gr&&(i=performance.now()-n),os=-1),Hb(A.craters),FS(),jb(A,se,rn,Fe),GS();const r=xb(!Fe&&se.length===1&&(it||Qe===se[0])?A.squads[se[0]]:void 0,it,Sl,qe,rn,A),s=kS();K("hint").classList.toggle("direction",Qe>=0||Je>=0||Bt>=0||!!In||!!Sn||it||!!s),!Fe&&Bt>=0?(K("hint").hidden=!1,K("hint").textContent=gr==="sandbags"?"Мешки: видимая точка до 6 м · 20 резервов · Стоп для отмены":"Коснитесь своей повреждённой машины · до 6 м · база или связанный сектор"):!Fe&&Qe>=0?(K("hint").hidden=!1,K("hint").textContent=A.squads[Qe].vehicle?"Укажите направление лобовой брони":A.squads[Qe].atGun?`Сектор ПТ-пушки · 90° / ${Ar[_e(A.squads[Qe])].range} м`:"Коснитесь карты для поворота · 90° / 23 м"):!Fe&&Je>=0?(K("hint").hidden=!1,K("hint").textContent=A.time<je?mt:`${Af[_e(A.squads[Je])]} · выберите машину в пределах ${Vp} м`):!Fe&&(Nt||it||A.time<je)&&(K("hint").hidden=!1,K("hint").textContent=Nt?"Укажите видимую точку · Стоп для отмены":it?A.squads[se[0]]?.mortar?`Видимая область · ${kt.minimum}–${kt.range} м · ${kt.ammo} боеп. за мину`:"Ведите прицел · 3–"+st(A.squads[se[0]]?.army??A.armies[A.player],A.squads[se[0]]?.vehicle?.kind).range+" м":mt),r&&(K("hint").textContent=r),s&&(K("hint").hidden=!1,K("hint").textContent=s);const o=Gr?performance.now():0,a=A.side(A.player),l=A.squads.filter(d=>d.vehicle&&!N(d).length&&(d.team===A.player||on(d.men[0],a,qe))),c=l.length?[...ui,...l]:ui;LS(c,se),ah(A.shots.filter(d=>on(d.from,a,qe)),Si||Fe,A.shells.filter(d=>d.kind==="barrage"||on(d.from,a,qe)),c,A.time);const h=Gr?performance.now():0,f=ib();dp=f,hp&&(hp=!1,window.dispatchEvent(new Event("game-ready"))),Gr&&!Fe&&nf.length<1e3&&nf.push([n-e,o-n,h-o,performance.now()-h,i,A.time,t,Number(f),Number(Gu)]),$a++,t-Za>=1500&&(K("fps").textContent=($a*1e3/(t-Za)).toFixed(1)+" кадр/с",$a=0,Za=t),requestAnimationFrame(rf)}requestAnimationFrame(rf);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("Автономная загрузка",t));
