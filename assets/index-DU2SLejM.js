(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const ka=["США","Германия","СССР"];function _e(t){return t.army??t.team}function Ma(t,e){return t===2||e===(t===1?"heavy":"destroyer")}const ym=["Южный склад","Северный склад","Брод З","Мост","Брод В"],Qd=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],Yt={frontier:rh("frontier",256,152),district:rh("district",320,192),farmland:sh("farmland",120,72),railway:sh("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:ym},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function rh(t,e,n){const i=t==="frontier",r=e-40,s=i?120:152,o=[[-36,34],[36,-34],[-n-24,38],[n+24,-38],[-n+24,-42],[n-24,42],[-56,r-12],[56,-r+12],[-112,s+34],[112,-s-34],[-38,s-34],[38,-s+34],[n+24,s],[-n-24,-s]];return i||o.push([-248,220],[248,-220],[-136,-230],[136,230]),{id:t,name:i?"Широкая долина":"Пограничный округ",extent:e,bound:e-1,fog:i?640:768,span:i?640:768,base:e-18,hub:r,river:i,maxZoom:i?180:220,crossings:[-n,0,n],bridges:i?[-n,n]:[],allies:2,roads:[[0,-e+12,0,e-12],[-n,-r,-n,r],[n,-r,n,r],[-e+18,s,e-18,s],[-e+18,-s,e-18,-s],[-n,0,n,0],[-84,-r,-84,r],[84,-r,84,r],[0,r,-n,s],[0,r,n,s],[0,-r,-n,-s],[0,-r,n,-s],[-n,s,-84,0],[n,-s,84,0]],villages:o,sites:["Южный штаб","Северный штаб","Западный плацдарм","Центральный узел","Восточный плацдарм","Южный арсенал · боеприпасы","Южный парк · топливо","Северный арсенал · боеприпасы","Северный парк · топливо"],sectors:[{x:0,z:r,resource:"manpower"},{x:0,z:-r,resource:"manpower"},{x:-n,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:n,z:0,resource:"victory"},{x:-84,z:s,resource:"ammo"},{x:84,z:s,resource:"fuel"},{x:84,z:-s,resource:"ammo"},{x:-84,z:-s,resource:"fuel"}],links:Qd.map(([a,l])=>[a,l]),description:i?"Огромная карта 512 × 512 м: два моста, центральный брод, 14 поселений, поля и три направления наступления. Девять связанных секторов; дальние маршруты делают транспорт особенно полезным.":"Огромная карта 640 × 640 м: 18 поселений, лесополосы, диагональные дороги и широкие обходы без реки. Девять связанных секторов и три передовые позиции."}}function sh(t,e,n){const i=e-24,r=e===120?52:68;return{id:t,name:t==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:t==="farmland",crossings:[-n,0,n],bridges:t==="farmland"?[-n,n]:[],allies:2,roads:[[0,-e+8,0,e-8],[-n,-i,-n,i],[n,-i,n,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-n,0,n,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-n-15,r],[n+15,-r],[-n+20,-r],[n-20,r],[-22,i-7],[22,-i+7],[-n-15,-22],[n+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-n,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:n,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:Qd.map(([s,o])=>[s,o]),description:t==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const ep=new WeakMap,Oe=t=>ep.get(t)??Yt.crossing;function zs(t,e){return ep.set(t,typeof e=="string"?Yt[e]:e),t}const is=(t,e)=>zs(e,Oe(t)),bm=t=>[{x:0,z:t.base},{x:0,z:-t.base}];class Sm{items=[];serial=0;get length(){return this.items.length}less(e,n){return e.value.f<n.value.f||e.value.f===n.value.f&&e.serial<n.serial}push(e){const n={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(n);r>0;){const s=r-1>>1;if(!this.less(n,i[s]))break;i[r]=i[s],r=s}i[r]=n}pop(){const e=this.items,n=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return n.value}}const F=(t,e)=>({x:t,z:e}),A=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z);function Le(t,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(t*.19)*Math.sin(e*.22)+2*Math.exp(-((t+22)**2+(e-18)**2)/130))}function hl(t,e,n=0,i=Yt.crossing){return i.river&&Math.abs(e)<2.7+n&&!i.crossings.some(r=>Math.abs(t-r)<=(i.bridges.includes(r)?3.4:3)-n)}function Cc(t){let e=Le(t.x,t.z);for(const n of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Le(t.x+n*t.w/2,t.z+i*t.d/2));return e+.12}function tp(){let t=[];function e(n,i,r,s,o,a){t.push({kind:n,x:i,z:r,w:s,d:o,hp:a})}for(let n of[-1,1]){e("fence",14*n,20*n,8,.32,42),e("fence",-12*n,20*n,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*n,r*n,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*n,r*n,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*n,r*n,1,1,65)}return t}const di=(t,e,n=0)=>Math.abs(t.x-e.x)<e.w/2+n&&Math.abs(t.z-e.z)<e.d/2+n;function pt(t,e,n){const i=t.port,r=e.port,s=e.x-t.x,o=e.z-t.z;for(const h of n){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||i&&n[i.index]===h&&(e.z-t.z)*i.sign>0&&Math.abs(e.x-t.x)<3*Math.abs(e.z-t.z)||r&&n[r.index]===h&&(t.z-e.z)*r.sign>0&&Math.abs(t.x-e.x)<3*Math.abs(t.z-e.z))continue;const f=h.x-t.x,p=h.z-t.z,d=h.w/2,v=h.d/2;if(!s&&Math.abs(f)>=d||!o&&Math.abs(p)>=v)continue;const _=s?(f-Math.sign(s)*d)/s:0,g=s?(f+Math.sign(s)*d)/s:1,u=o?(p-Math.sign(o)*v)/o:0,m=o?(p+Math.sign(o)*v)/o:1;if(Math.max(0,_,u)<Math.min(1,g,m))return!1}if(Math.min(t.x,e.x)>-7||Math.max(t.z,e.z)<3)return!0;const a=Math.ceil(A(t,e)*2),l=Le(t.x,t.z)+1.5,c=Le(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(Le(t.x+f*s,t.z+f*o)>l+(c-l)*f)return!1}return!0}const oh=new WeakMap,Em=[];function dl(t,e,n){if(n>2||e.length<12)return e;let i=oh.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},oh.set(e,i)}return i.cells.get(Math.floor(t.x/6)+Math.floor(t.z/6)*256)??Em}function mt(t,e,n=.32){return Math.max(Math.abs(t.x),Math.abs(t.z))<=Oe(e).bound&&!hl(t.x,t.z,n,Oe(e))&&!dl(t,e,n).some(i=>i.hp>0&&di(t,i,n))}function pl(t,e){return e.some(n=>A(n,t)<(n.clearance??.95))}function Ji(t,e,n=[],i=.32,r){const s=Math.round(t.x),o=Math.round(t.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;const f=F(s+c,o+h);mt(f,e,i)&&!pl(f,n)&&(!l||A(f,t)<A(l,t)||r&&A(f,t)===A(l,t)&&A(f,r)<A(l,r))&&(l=f)}if(l)return l}return t}function pi(t,e,n,i=.32,r=1/0){const s=d=>d.z*1024+d.x,o=Ji(t,n,[],i),a=r===1/0?0:A(t,o);if(a>r)return[];e=Ji(e,n,[],i);const l=new Sm,c=new Map,h=new Map([[s(o),a]]);let f=o;for(l.push({p:o,g:a,f:a});l.length;){const{p:d,g:v}=l.pop();if(!(v>h.get(s(d)))){if(A(d,e)<A(f,e)&&(f=d),A(f,e)<.72||i<1&&v>A(t,e)+22&&A(f,e)<6)break;for(let _=-1;_<=1;_++)for(let g=-1;g<=1;g++){const u=F(d.x+_,d.z+g),m=v+Math.hypot(_,g);r!==1/0&&m+A(u,e)>r||(h.get(s(u))??1/0)<=m||!mt(u,n,i)||_*g&&(!mt(F(d.x,u.z),n,i)||!mt(F(u.x,d.z),n,i))||(c.set(s(u),d),h.set(s(u),m),l.push({p:u,g:m,f:m+A(u,e)}))}}}let p=[];for(;c.has(s(f));)p.unshift(f),f=c.get(s(f));return A(t,o)>.42&&p.unshift(o),p}const $i=9,ml=79,ei={min:.74,width:.55},Ns=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],wm=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],Tm=t=>t===1?"heavy":"destroyer",Fs=(t,e)=>e==="carrier"||t===2&&e==="scout",Am={armor:wm,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function it(t,e="armor"){return t===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:t===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:Am[e][t]}const Xu=t=>t==="scout"?40:30,qe=t=>t==="heavy"?1.83:t==="destroyer"?1.59:t==="scout"?1.26:t==="light"?1.38:t==="carrier"?1.45:1.64,Gi={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4,mortar:4,atGun:5,engineer:4},Yu={atGun:{splash:1.4,damage:20,blast:32},mortar:{splash:3,damage:52,blast:48},heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},Si={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},An=Si.spread+Yu.barrage.splash,Rm={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},Cm=1.2;function Nl(t,e,n,i){const r=e-t;if(Math.abs(r)<1e-12)return t>n&&t<i?[-1/0,1/0]:[1,0];const s=(n-t)/r,o=(i-t)/r;return[Math.min(s,o),Math.max(s,o)]}function mr(t,e,n,i,r=()=>!1){const s=Oe(n);if(Math.max(Math.abs(e.x),Math.abs(e.z))>s.bound)return!1;if(s.river){const[f,p]=Nl(t.z,e.z,-2.7-i,2.7+i),d=Math.max(0,f),v=Math.min(1,p);if(v>d+1e-10){const _=t.x+(e.x-t.x)*d,g=t.x+(e.x-t.x)*v;if(!s.crossings.some(u=>{const m=(s.bridges.includes(u)?3.4:3)-i;return Math.abs(_-u)<=m&&Math.abs(g-u)<=m}))return!1}}const o=Math.min(t.x,e.x),a=Math.max(t.x,e.x),l=Math.min(t.z,e.z),c=Math.max(t.z,e.z),h=dl(F((t.x+e.x)/2,(t.z+e.z)/2),n,i+A(t,e)/2);for(const f of h){if(f.hp<=0||a<=f.x-f.w/2-i||o>=f.x+f.w/2+i||c<=f.z-f.d/2-i||l>=f.z+f.d/2+i)continue;const[p,d]=Nl(t.x,e.x,f.x-f.w/2-i,f.x+f.w/2+i),[v,_]=Nl(t.z,e.z,f.z-f.d/2-i,f.z+f.d/2+i);if(Math.min(1,d,_)>Math.max(0,p,v)+1e-10)return!1}return!r(t,e)}function Pm(t,e,n,i,r,s=()=>!1){for(;e.length&&A(t,e[0])<.19&&(!e[1]||mr(t,e[1],i,r));)e.shift();const o=Math.min(5,2.2+Math.abs(n)*.45);let a=0;for(let l=1;l<Math.min(e.length,7)&&!(A(t,e[l])>o);l++)a=l;for(let l=a;l>0;l--)if(mr(t,e[l],i,r,s)){e.splice(0,l);break}return e[0]}function Im(t,e,n,i,r=i){const s=Math.abs(n);return s>=1.4?0:Math.min(t*Math.cos(s)**2,Math.sqrt(8*Math.max(0,r-.02)),e*i/(2*Math.max(.05,Math.sin(s))))}function Lm(t,e){if(!e.length)return 0;let n=t,i=0;const r=e[0].x-t.x,s=e[0].z-t.z,o=Math.hypot(r,s);for(const a of e){const l=a.x-n.x,c=a.z-n.z,h=Math.hypot(l,c);if(i&&(l*r+c*s<=0||Math.abs(l*s-c*r)>.06*h*o))break;i+=h,n=a}return i}function Dm(t,e,n){const i=n.x-e.x,r=n.z-e.z,s=Math.max(0,Math.min(1,((t.x-e.x)*i+(t.z-e.z)*r)/(i*i+r*r||1)));return Math.hypot(t.x-e.x-i*s,t.z-e.z-r*s)}function np(t="armor",e){const n=Rm[t];return e.kind==="fence"&&n>=1||e.kind==="tree"&&n>=2&&Math.max(e.w,e.d)<=Cm}const ah=new WeakMap;function br(t,e="armor"){let n=ah.get(t);(!n||n.length!==t.length)&&(n={length:t.length,types:new Map},ah.set(t,n));let i=n.types.get(e);return i||(i=is(t,t.filter(r=>!np(e,r))),n.types.set(e,i)),i}function Pi(t,e,n,i,r,s=1/0){const o=br(n,i),a=pi(t,e,o,r,s),l=Ji(t,o,[],r);if(A(t,l)>.19&&(!a.length||A(a[0],l)>.001)&&A(t,l)<=s&&a.unshift(l),a.length&&!mr(t,a[0],o,r-.12)){const c=a[0],f=[F(t.x,c.z),F(c.x,t.z)].find(p=>A(t,p)>.001&&mr(t,p,o,r-.12)&&mr(p,c,o,r-.12));f&&a.unshift(f)}if(s!==1/0){let c=t,h=0;for(const f of a)h+=A(c,f),c=f;if(h>s+1e-8)return[]}return a}function ya(t,e){if(!e)return t;const n=t.x-e.origin.x,i=t.z-e.origin.z;return F(n*e.forward.z-i*e.forward.x,n*e.forward.x+i*e.forward.z)}function Um(t,e){return F(e.origin.x+t.x*e.forward.z+t.z*e.forward.x,e.origin.z-t.x*e.forward.x+t.z*e.forward.z)}function lh(t){const e=t.men[0],n=e.route.find(r=>A(e,r)>1)??e.route.at(-1);if(!n)return;const i=A(e,n);return i>.1?F((n.x-e.x)/i,(n.z-e.z)/i):void 0}function Fl(t,e,n){const i=t.men[0],r=lh(t),s=t.vehicle;if(!r)return!1;const o=e.find(b=>{if(b===t||b.team!==t.team||!b.vehicle||b.vehicle.traffic||b.vehicle.repair||(b.vehicle.trafficDelay??0)>0||b.men[0].hp<=0)return!1;const w=b.men[0],P=lh(b),S=A(i,w),E=qe(s.kind)+qe(b.vehicle.kind);return!!P&&S<E+3&&S>.1&&r.x*P.x+r.z*P.z<-.85&&((w.x-i.x)*r.x+(w.z-i.z)*r.z)/S>.85&&Math.abs((w.x-i.x)*r.z-(w.z-i.z)*r.x)<Math.min(qe(s.kind),qe(b.vehicle.kind))&&(t.goal.x-w.x)*r.x+(t.goal.z-w.z)*r.z>1});if(!o)return!1;const a=t.id>o.id?t:o,l=a===t?o:t,c=a.men[0],h=l.men[0],f=qe(a.vehicle.kind),p=A(c,h),d={origin:F((c.x+h.x)/2,(c.z+h.z)/2),forward:F((c.x-h.x)/p,(c.z-h.z)/p)},v=e.filter(b=>b!==a&&b!==l&&b.team===t.team&&b.vehicle),_=is(n,[...n,...v.map(b=>({x:b.men[0].x,z:b.men[0].z,w:2*(qe(b.vehicle.kind)+.24),d:2*(qe(b.vehicle.kind)+.24),kind:"hull",hp:1}))]),g=Math.ceil(f+qe(l.vehicle.kind)+.7);let u,m=[],x=1/0;const y=b=>mt(b,br(n,a.vehicle.kind),f)&&!e.some(w=>w.team===t.team&&!w.vehicle&&w.carrier==null&&w.men.some(P=>P.hp>0&&A(P,b)<f+.5))&&!v.some(w=>A(b,w.men[0])<f+qe(w.vehicle.kind)+.3||w.vehicle.traffic&&A(b,w.vehicle.traffic.bay)<f+qe(w.vehicle.kind)+.3);for(const b of[-1,1])for(const w of[4,8,12,16,20]){const P=Um(F(b*g,w),d);if(!y(P))continue;const S=Pi(c,P,_,a.vehicle.kind,f,28),E=S.at(-1);if(!E||!y(E)||A(E,P)>.5||S.some(I=>ya(I,d).z<-.1))continue;const L=S.length+A(c,P);L<x&&(u={...E},m=S,x=L)}if(!u)return a.vehicle.trafficDelay=1,!1;a.vehicle.traffic={other:l.id,lane:0,goal:{...a.goal},bay:u,sign:1,reverse:a.vehicle.reverse,phase:"back",elapsed:0,frame:d},c.route=m;const M=m[0]??u;return a.vehicle.reverse=(M.x-c.x)*Math.sin(c.angle)+(M.z-c.z)*Math.cos(c.angle)<0,t===l}function Sr(t){const e=t.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function ch(t,e,n){return is(e,[...e,...n.filter(i=>i!==t&&i.team===t.team&&i.vehicle).map(i=>{const r=i.men[0],s=qe(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function uh(t,e,n){Sr(t),t.vehicle.recovery={...t.goal},t.men[0].route=n??Pi(t.men[0],t.goal,e,t.vehicle.kind,qe(t.vehicle.kind))}function zm(t,e,n,i,r){const s=t.vehicle,o=t.men[0],a=qe(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+qe(e.vehicle.kind)+.7),h=r.filter(u=>u!==t&&u!==e&&u.team===t.team&&u.vehicle),f=is(n,[...n,...h.map(u=>({x:u.men[0].x,z:u.men[0].z,w:2*qe(u.vehicle.kind),d:2*qe(u.vehicle.kind),kind:"hull",hp:1}))]),p=u=>h.some(m=>{const x=a+qe(m.vehicle.kind)+.3;return A(u,m.men[0])<x||m.vehicle.traffic&&A(u,m.vehicle.traffic.bay)<x});let d,v=[],_=1/0;for(const u of[-1,1])for(const m of[5,7,9,11]){const x=F(i+u*c,l*m);if(p(x)||!mt(x,br(n,s.kind),a))continue;const y=Pi(o,x,f,s.kind,a);if(A(y.at(-1)??o,x)>.5||y.some(b=>b.z*l<0))continue;const M=y.length+A(o,x);M<_&&(_=M,d=x,v=y)}if(!d)return!1;s.traffic={other:e.id,lane:i,goal:{...t.goal},bay:d,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=v;const g=v[0]??d;return s.reverse=(g.x-o.x)*Math.sin(o.angle)+(g.z-o.z)*Math.cos(o.angle)<0,!0}function Nm(t,e,n,i){const r=t.vehicle,s=t.men[0],o=qe(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(A(r.recovery,t.goal)>.1||A(s,t.goal)<.75?r.recovery=void 0:!s.route.length&&!t.marchContact&&!r.repair&&r.trafficDelay<=0&&(s.route=Pi(s,t.goal,ch(t,n,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const d=e.find(v=>v.id===a.other&&v.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,A(t.goal,a.goal)>.1||!d||d.men[0].hp<=0||r.repair||a.elapsed>28)return uh(t,n),r.trafficDelay=2,!1;if(a.phase==="back"&&A(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const v=ya(d.men[0],a.frame).z*a.sign>=ya(a.bay,a.frame).z*a.sign+qe(d.vehicle.kind)-.1;if(a.retry<=0&&(v||!d.men[0].route.length)&&A(s,d.men[0])>o+qe(d.vehicle.kind)+.3){a.retry=.35;const _=Pi(s,t.goal,ch(t,n,e),r.kind,o),g=_.find(u=>Math.abs(ya(u,a.frame).z)<3);if(g&&(a.frame||Math.abs(g.x-a.lane)<3)&&A(_.at(-1)??s,t.goal)<.75)return uh(t,n,_),!1}return!0}return!1}if(e.find(d=>d.men[0].hp>0&&d.vehicle?.traffic?.other===t.id&&d.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0)return!1;if(Math.abs(s.z)>7)return Fl(t,e,n);const c=Oe(n).crossings.find(d=>Math.abs(s.x-d)<2);if(c==null)return Fl(t,e,n);const h=e.find(d=>d!==t&&d.team===t.team&&d.vehicle&&!d.vehicle.traffic&&(d.vehicle.trafficDelay??0)<=0&&!d.vehicle.repair&&d.men[0].hp>0&&d.men[0].route.length&&Math.abs(d.men[0].x-c)<2&&d.men[0].z*s.z<0&&s.z*t.goal.z<0&&d.men[0].z*d.goal.z<0&&(t.goal.z-s.z)*(d.goal.z-d.men[0].z)<0&&A(s,d.men[0])<o+qe(d.vehicle.kind)+3);if(!h)return Fl(t,e,n);const f=t.id>h.id?t:h,p=f===t?h:t;return zm(f,p,n,c,e)?t===p:(f.vehicle.trafficDelay=1,!1)}const gl={range:23,damage:15,mag:24,delay:1.75},Yr=1.6,Pc=3.7;function Er(t){const e=t.men[t.gunner];return e?.hp>0?e:t.men.find(n=>n.hp>0)}function ju(t){return t.setup>=Yr&&t.beltTime<=0&&t.men[t.gunner]?.hp>0}function mi(t){if(t.retrieval){const e=t.men[t.gunner];e&&(e.route=[]),t.retrieval=void 0}t.setup=0,t.burst=0}function Fm(t,e){if(!t.mg||(t.beltTime=Math.max(0,t.beltTime-e),t.retrieval&&!t.retrieval.lifting))return;const n=t.men.filter(s=>s.hp>0),i=Er(t),r=i?t.men.indexOf(i):-1;if(r!==t.gunner&&(mi(t),t.gunner=r),!i||n.length<2||t.carrier!=null||t.boarding!=null||t.bounding||n.some(s=>s.route.length||s.walk>.2)){mi(t);return}if(t.setup<Yr){const s=i,o=t.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,Yr-t.setup))}return t.setup=Math.min(Yr,t.setup+e),t.setup>=Yr&&(t.retrieval=void 0),ju(t)?i:void 0}const ip=Math.PI/4;function ks(t,e,n){const i=A(e,n);return i>0&&(n.x-e.x)*Math.sin(t)+(n.z-e.z)*Math.cos(t)>=i*Math.cos(ip)-1e-9}function Oa(t,e){const n=t.men.filter(a=>a.hp>0),i=Er(t);if(!i||!t.mg||n.length<2||t.carrier!=null||t.boarding!=null||!t.inside&&t.house!=null||A(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(t.retrieval||Math.cos(o-t.axis)<.999999)&&mi(t),t.axis=o,!0}function km(t,e,n,i=gl.range){const r=[];for(let s=-32;s<=32;s++){const o=e+s*ip/32,a=Math.sin(o),l=Math.cos(o),c=f=>F(t.x+f*a,t.z+f*l);let h=i;if(!pt(t,c(h),n)){let f=0;for(let p=0;p<9;p++){const d=(f+h)/2;pt(t,c(d),n)?f=d:h=d}h=f}r.push(c(h))}return r}const Om=2.56,rp=new WeakMap;function fh(t,e,n){const i=Math.abs(n)<1e-5?0:e*Math.sign(n)/Math.max(.06,Math.abs(n));rp.set(t,Math.max(-.25,Math.min(.25,i)))}function Bm(t,e){const n=rp.get(t)??0;return Math.atan2(Om*n,1-e*n)}function Gm(t,e,n,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(t.level!==2)return o.coverMove=void 0,!1;const l=n.filter(x=>x.vehicle&&it(_e(x),x.vehicle.kind).penetration>0),c=x=>l.some(y=>{const M=y.men[0],b=qe(o.kind)+.4;return[x,F(x.x+b,x.z),F(x.x-b,x.z),F(x.x,x.z+b),F(x.x,x.z-b)].some(w=>pt(w,M,t.blocks))}),h=o.coverMove;if(h){if(!h.service&&h.until>t.time&&t.blocks[h.block]?.hp>0&&A(e.goal,h.point)<1.3&&s(h.point)&&!a.route.some(x=>t.shells.some(y=>y.kind==="barrage"&&y.age>0&&A(x,y.from)<An+1))&&!c(h.point)&&(a.route.length||A(a,h.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||t.time<(o.coverAfter??0))return!1;const f=it(_e(e),o.kind),p=f.penetration*(ei.min+ei.width*.5),d=l.filter(x=>{const y=x.men[0],M=it(_e(x),x.vehicle.kind);return y.hp>f.damage&&A(a,y)<M.range+2&&pt(a,y,t.blocks)&&M.armor[Xs(y,a)]>p}).sort((x,y)=>A(a,x.men[0])-A(a,y.men[0]))[0];if(!d)return!1;o.coverAfter=t.time+5;const v=t.blocks.map((x,y)=>({b:x,index:y})).filter(({b:x})=>x.kind==="house"&&x.hp>0&&A(a,x)<24).sort((x,y)=>A(a,x.b)-A(a,y.b)).slice(0,6),_=[];for(const{b:x,index:y}of v){const M=[];for(const w of[qe(o.kind)+1.5,qe(o.kind)+4])for(const P of[-1,0,1])for(const S of[-1,0,1])(P||S)&&M.push(F(x.x+P*(x.w/2+w),x.z+S*(x.d/2+w)));const b=A(x,d.men[0]);if(b>.1)for(const w of[1.5,4,7]){const P=Math.hypot(x.w,x.d)*.5+qe(o.kind)+w;M.push(F(x.x+(x.x-d.men[0].x)*P/b,x.z+(x.z-d.men[0].z)*P/b))}for(const w of M){const P=F(Math.round(w.x),Math.round(w.z)),S=A(a,P);S<2||S>22||A(P,d.men[0])<8||c(P)||!s(P)||n.some(E=>!E.vehicle&&k(E).some(L=>A(P,L)<$i+1.5))||_.push({point:P,block:y,cost:S+A(P,e.goal)*.15})}}_.sort((x,y)=>x.cost-y.cost);let g=0,u=!1;const m=_.slice(0,3).find(x=>{const y=Pi(a,x.point,t.blocks,o.kind,qe(o.kind),24);if(!y.length||A(y.at(-1),x.point)>.1)return!1;let M=0,b=0,w=0,P=a.angle,S=a;const E=Math.cos(Math.atan2(y[0].x-a.x,y[0].z-a.z)-a.angle)<-.5;for(const L of y){const I=Math.atan2(L.x-S.x,L.z-S.z)+(E?Math.PI:0),U=Math.abs(dn(I-P));if(P=I,w+=U/f.turn,U>.1&&b++,M+=A(S,L),S=L,A(L,d.men[0])<Math.min(A(a,d.men[0]),8)-.25||t.shells.some(B=>B.kind==="barrage"&&B.age>0&&A(L,B.from)<An+1))return!1}return g=Math.max(8,4+M/(f.speed*(E?.53:1))+w+b*.6),u=E,M<=24&&g<=22});return m?(ft(e,m.point,t.blocks),o.reverse=u,o.coverMove={point:{...e.goal},block:m.block,until:t.time+g},o.coverAfter=t.time+g+10,!0):!1}function Ba(t,e,n){const i=e.vehicle,r=k(e)[0];if(!t.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=it(_e(e),i.kind),a=qe(i.kind),l=br(t.blocks,i.kind),c=t.shells.filter(m=>m.kind==="barrage"&&m.age>0).map(m=>m.from),h=m=>mt(m,l,a)&&!c.some(x=>A(m,x)<An+1)&&!t.squads.some(x=>x!==e&&(x.vehicle?A(m,x.men[0])<a+qe(x.vehicle.kind)+.3:k(x).some(y=>A(m,y)<a+.5))),f=m=>{if(!h(m))return!1;const x=Math.ceil(A(r,m)*2);for(let y=1;y<=x;y++){const M=F(r.x+(m.x-r.x)*y/x,r.z+(m.z-r.z)*y/x);if(!mt(M,l,a)||c.some(b=>A(M,b)<An+1))return!1}return!0};if(Gm(t,e,n,f,!s,h))return!0;if(s)return!1;const p=n.filter(m=>{const x=k(m)[0];if(!m.vehicle||!x||!pt(r,x,t.blocks)||A(r,x)>o.range+3)return!1;const y=it(_e(m),m.vehicle.kind);return y.penetration>0&&y.armor[Xs(x,r)]<=o.penetration*(ei.min+ei.width)}).sort((m,x)=>A(r,m.men[0])-A(r,x.men[0]))[0];if(!p)return!1;const d=p.men[0],v=A(r,d),_=o.range-1;if(v<.1)return!1;let g,u=!1;if(v<_-2){const m=Math.min(6,_-v);g=F(r.x+(r.x-d.x)*m/v,r.z+(r.z-d.z)*m/v),u=!0}else v>o.range-.8&&(g=F(d.x+(r.x-d.x)*_/v,d.z+(r.z-d.z)*_/v));if(g&&f(g))(A(e.goal,g)>1.3||!r.route.length)&&ft(e,g,t.blocks),i.reverse=u;else{if(v>o.range)return!1;r.route=[],e.goal=F(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(d.x-r.x,d.z-r.z),e.target=p.id,!0}function Hm(t,e,n,i){const r=t.route.length>0&&!t.covering;t.fatigue=Math.min(1,Math.max(0,t.fatigue+i*(t.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===t&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(e.engineer?.job&&!r)o=1;else if((e.mortar&&e.mortar.setup>0||e.atGun&&e.atGun.setup>0)&&!r)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||t.alert>0)&&(o=dl(t,n,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&di(t,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(t.angle),h=Math.cos(t.angle);e.men.some(f=>f!==t&&f.hp>0&&Math.abs((f.x-t.x)*h-(f.z-t.z)*c)<.48&&Math.abs((f.x-t.x)*c+(f.z-t.z)*h)<1.85)&&(o=1);for(const f of[-1,-.5,.5])if(!mt(F(t.x+f*c,t.z+f*h),n,.22)){o=1;break}}t.alert=Math.max(0,t.alert-i);const a=i*(r?4:2.55+.28*Math.sin(t.phase));t.pose+=Math.max(-a,Math.min(a,o-t.pose))}function sp(t){return(t.walk?.8:1)*(1-.085*Math.min(t.pose,1)-.165*Math.max(0,t.pose-1))}function Vm(t){return 1.43-.37*Math.min(1,t)-.64*Math.max(0,t-1)}function go(t){return Vm(t.pose)+(t.port?t.port.floor-Le(t.x,t.z):0)}function Ic(t){return t.port?{...F(t.x,t.z),port:t.port}:F(t.x,t.z)}function Ga(t,e,n){return n.find(i=>i.vehicle&&A(ee(i),e)<it(_e(i),i.vehicle.kind).range&&pt(ee(i),e,t.blocks))}function $u(t,e,n,i=[]){const r=[...i];for(const s of[-3,0,3])for(const o of[-3,0,3])r.push(F(e.x+s,e.z+o));return n.filter(s=>s.vehicle&&r.some(o=>A(ee(s),o)<it(_e(s),s.vehicle.kind).range&&pt(ee(s),o,t.blocks)))}function Zu(t,e,n){const i=e.fordTask;if(!i||!t.supply)return;const r=i.index>=5?$u(t,t.supply.nodes[i.index],n,k(e))[0]:Ga(t,t.supply.nodes[i.index],n);if(r){const o=ee(r);i.last={...F(o.x,o.z),id:r.id,until:t.time+9};return}const s=i.last;s&&(s.until<=t.time||n.some(o=>o.id===s.id)||Wn(s,t.side(e.team),t.blocks))&&(i.last=void 0)}function Ha(t){return t.xp>=12?2:t.xp>=5?1:0}function Wm(t,e,n=!1){const i=t.men.filter(l=>l.hp>0).length,r=Math.max(0,t.strength-i);t.strength=i;const s=Ha(t),o=t.stress<.18&&!t.men.some(l=>l.hp>0&&l.alert>0),a=n?.085:o?t.inside?.05:.03:t.stress>.62?-.062:0;t.morale=Math.min(1,Math.max(0,t.morale-r*(.175-.025*s)+e*a)),t.stress=Math.max(0,t.stress-e*(n?.42:.095)*(1+.12*s)*(.72+.28*t.morale))}function qm(t){return(1+.045*Ha(t))*(.7+.3*t.morale)}function vn(t){t.byRush=!1,t.bounding=!1,t.leg=0;for(const e of t.men)e.covering=!1}function Xm(t,e){const n=t.men.filter(r=>r.hp>0),i=n.filter(r=>r.route.length);if(!t.bounding||t.house!=null||t.boarding!=null||n.length<2||!i.length){vn(t);return}t.leg||(t.wave=0,n.forEach((r,s)=>r.fireteam=s%2)),(t.leg>=1.65||!i.some(r=>r.fireteam===t.wave))&&(t.wave=1-t.wave,t.leg=0),t.leg+=e;for(const r of n)r.covering=r.fireteam!==t.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&A(r,t.goal)>.1&&(r.angle=Math.atan2(t.goal.x-r.x,t.goal.z-r.z)))}function Lc(t){return t.hp<=0?0:t.kind==="factory"?t.unfinished?1:2:t.kind==="house"&&t.hp<=130||t.kind==="wall"&&t.hp<=60?1:2}function Ym(t,e,n=108){for(const i of t.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=Lc(i);i.hp=Math.max(0,i.hp-n*(1-r/3.4)),s!==Lc(i)&&t.revision++}!hl(e.x,e.z,0,Oe(t.blocks))&&(!Oe(t.blocks).river||Math.abs(e.z)>3.6)&&!t.craters.some(i=>A(e,i)<1.45)&&(t.craters.push(F(e.x,e.z)),t.craters.length>96&&t.craters.shift())}function vl(t,e,n){const i=Math.ceil(A(t,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=F(t.x+s*(e.x-t.x),t.z+s*(e.z-t.z));if(n.some(a=>a.hp>0&&a.kind!=="fence"&&di(o,a,.06))||Le(o.x,o.z)>Le(t.x,t.z)*(1-s)+Le(e.x,e.z)*s+1.4)return o}return F(e.x,e.z)}function op(t,e,n){const i=t.vehicle,r=t.men[0];if(!i||Fs(_e(t),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>Oe(n).bound)return;const s=vl(r,e,n),o=A(r,s);return{hit:s,distance:o,blocked:A(s,e)>.01,valid:o>=3&&o<=it(_e(t),i.kind).range}}function jm(t,e,n){const i=t.vehicle,r=t.men[0],s=op(t,e,n);if(!i||!s?.valid)return!1;const{hit:o}=s;return t.marchContact=void 0,Sr(t),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,t.target=-1,r.route=[],!0}function $m(t,e,n,i){const r=ee(e);let s,o=1/0;for(const a of t.blocks){if(a.kind!=="wall"||a.hp<=0||A(r,a)>8||A(a,i)>12)continue;const l=a.w>a.d?F(a.x,a.z+Math.sign(r.z-a.z)):F(a.x+Math.sign(r.x-a.x),a.z);if(!mt(l,t.blocks)||!pt(l,n,t.blocks)||A(l,n)>Ns[_e(e)].range-1||bo(l,n,t.blocks)<.35)continue;const c=A(r,l)+A(l,i)*.4;c<o&&(s=a,o=c)}return s}function kl(t,e,n,i,r=!1){if(!t.level||!n.length||e.vehicle)return!1;const s=ee(e);let o,a=1/0;for(const h of n){const f=ee(h),p=A(s,f);if(p>(h.vehicle?8:15)||!k(e).some(v=>pt(v,f,t.blocks)))continue;const d=p+(h.vehicle?-5:k(h).length);d<a&&(a=d,o=h)}if(!o)return!1;const l=ee(o);if(!r&&t.time<e.holdUntil)return e.target=o.id,!0;if(!r&&(t.time<e.nextHold||A(s,i)<3.4))return!1;const c=o.vehicle?void 0:$m(t,e,l,i);if(c)ft(e,c,t.blocks);else{if(o.vehicle&&A(l,s)>7)return!1;for(const h of k(e))h.route=[];e.goal=s}return e.target=o.id,e.holdUntil=t.time+(c?6:3),e.nextHold=e.holdUntil+4,!0}function ap(t,e,n){const i=vl(e.men[0],n,t.blocks);return t.side(e.team).some(r=>r!==e&&!r.vehicle&&k(r).some(s=>A(s,i)<3.4))}function Dc(t,e,n,i){if(!t.level||e.vehicle||e.mg||e.house!=null)return!1;const r=ee(e),s=e.team?-1:1;if(A(r,i)>13||r.z*s<-2)return!1;const o=k(e),a=o[0],l=n.filter(_=>{if(!_.vehicle)return!1;const g=_.men[0],u=it(_e(_),_.vehicle.kind).range;return A(g,i)<u&&pt(g,i,t.blocks)||o.some(m=>A(m,g)<u&&pt(m,g,t.blocks))});if(!l.length)return!1;const c=l.filter(_=>it(_e(_),_.vehicle.kind).armor[Xs(_.men[0],a)]<ml*(ei.min+ei.width)),h=c.find(_=>A(a,_.men[0])<=$i&&pt(a,_.men[0],t.blocks));if(h&&a.cool<=.5){vn(e);for(const _ of o)_.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&A(a,c[0].men[0])<$i+4&&A(i,c[0].men[0])<$i-1)return!1;let f,p=-1/0;for(const _ of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const g of[14,18,22]){const u=F(Math.sign(i.x)*_,s*g);if(!mt(u,t.blocks,1.5))continue;const x=Math.min(...l.map(y=>{const M=y.men[0],b=A(M,u);return b+(pt(M,u,t.blocks)?b>it(_e(y),y.vehicle.kind).range?12:0:30)}))-A(u,r)*1.1;x>p&&(f=u,p=x)}if(!f)return!1;ft(e,f,t.blocks),e.regroupUntil=t.time+5;const d=i.x<0?2:4,v=t.supply?.nodes[e.team];return v?.owner===e.team&&!v.contested&&t.supply?.nodes[d].owner!==e.team&&o.length>=3&&e.fordTask?.index!==d&&(e.fordTask={index:d,until:t.time+22}),Zu(t,e,n),!0}function Va(t,e,n,i,r="armor",s=t){const o=wi(t,n,i,e,!1,s);return o.men=[{...o.men[0],x:n,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function dn(t){return Math.atan2(Math.sin(t),Math.cos(t))}function ba(t,e,n){return t+Math.max(-n,Math.min(n,e-t))}function Zm(t,e){const n=t.vehicle,i=t.men[0];return!n||i.hp<=0||A(i,e)<.75?!1:(t.marchContact=void 0,Sr(t),n.coverMove=void 0,i.route=[],t.goal=F(i.x,i.z),t.target=-1,n.aim=void 0,n.reverse=n.repair=!1,n.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function Km(t,e,n,i){const r=t.vehicle,s=t.men[0],o=it(_e(t),r.kind),a=s.angle,l=r.kind==="scout"&&_e(t)===2;r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const c=Nm(t,n,e,i),h=br(e,r.kind),f=qe(r.kind);let p=Pm(s,s.route,r.speed,h,f-.12,(m,x)=>n.some(y=>y!==t&&y.vehicle&&Dm(y.men[0],m,x)<f+qe(y.vehicle.kind)+.16)),d=0;if(!p&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=ba(s.angle,s.angle+dn(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(dn(r.facing-s.angle))<1e-6&&(r.facing=void 0),p&&!c){const m=Math.atan2(p.x-s.x,p.z-s.z)+(r.reverse?Math.PI:0),x=dn(m-s.angle);s.angle=ba(s.angle,s.angle+x,o.turn*i*(r.tracks?.42:1));const y=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);d=Im(y,o.turn*(r.tracks?.42:1),x,A(s,p),Lm(s,s.route))*(r.reverse?-1:1)}_e(t)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,dn(r.turret-s.angle)))),r.speed=ba(r.speed,d,i*(Math.abs(d)>Math.abs(r.speed)?2.2:6));const v=Math.sign(r.speed)*Math.min(Math.abs(r.speed*i),p?A(s,p):1/0),_=F(s.x+Math.sin(s.angle)*v,s.z+Math.cos(s.angle)*v),g=n.find(m=>m!==t&&m.vehicle&&A(m.men[0],_)<f+qe(m.vehicle.kind)+.12&&A(m.men[0],_)<A(m.men[0],s));if(s.walk=0,!mr(s,_,h,f-.12)||g){if(r.speed=0,l&&fh(r,0,0),++r.blocked>=6&&!t.marchContact){const m=g?is(e,[...e,{...F(g.men[0].x,g.men[0].z),w:2*(qe(g.vehicle.kind)+.24),d:2*(qe(g.vehicle.kind)+.24),kind:"hull",hp:1}]):e;g&&(r.recovery={...t.goal}),s.route=Pi(s,r.traffic?.phase==="back"?r.traffic.bay:t.goal,m,r.kind,f),r.blocked=0}return[]}r.blocked=0;const u=[];if(Math.abs(v)>1e-4)for(const m of e)m.hp>0&&np(r.kind,m)&&di(_,m,f-.12)&&(m.hp=0,u.push(m));return Object.assign(s,_),s.walk=Math.abs(r.speed),s.phase+=v,l&&fh(r,s.angle-a,v),u}function Xs(t,e){const n=Math.cos(Math.atan2(e.x-t.x,e.z-t.z)-t.angle);return n>.64?0:n<-.64?2:1}function lp(t,e,n,i,r){const s=t.men[0],o=t.vehicle,a=it(_e(t),o.kind).armor[Xs(s,e)];if(n*(ei.min+r()*ei.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const cp=t=>Math.max(.1,t/55);function up(t,e,n=!1){const i=e.walk*(n?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=cp(A(t,o));o=F(e.x+r*l,e.z+s*l)}return o}function Jm(t,e,n){const i=e.vehicle,r=e.men[0],s=it(_e(e),i.kind);if(i.repair)return;const o=Fs(_e(e),i.kind),a=_e(e)===2&&i.kind==="destroyer";let l,c,h=1/0,f;for(const g of t.side(1-e.team))for(const u of k(g)){if(o&&g.vehicle)continue;const m=A(r,u),x=m-(g.vehicle?18:0)-(g.id===e.target?40:0);m<s.range&&x<h&&pt(r,u,t.blocks)&&(h=x,f=u,l=u,c=g)}if(i.aim?f=i.aim:l&&!o&&l.walk>.1&&(f=up(r,l,(c?.vehicle?.speed??0)<0)),!f)return;const p=Math.atan2(f.x-r.x,f.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=p),i.turret=r.angle+Math.max(-.14,Math.min(.14,dn(i.turret-r.angle))));const d=dn(p-i.turret);if(i.turret=ba(i.turret,i.turret+d,s.slew*n*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,dn(i.turret-r.angle)))),Math.abs(a?dn(p-i.turret):d)>.07||r.cool>0)return;if(o&&c&&l){const g=bo(l,r,t.blocks),u=t.random()<(r.walk>.2?.24:.51)*(1-g)*sp(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-g)),u&&(l.hp-=s.damage,l.hit=.16),t.shots.push({from:F(r.x,r.z),to:F(l.x,l.z),muzzle:1.98,chest:go(l)-.1,age:0,hit:u}),r.cool=s.delay*(i.gun?1.7:1);return}const v=(.012+r.walk*.012)*A(r,f);let _=F(f.x+v*(t.random()*2-1),f.z+v*(t.random()*2-1));if(!(!i.aim&&ap(t,e,_))){if(i.aim){if(r.walk>.1)return;_=i.aim,i.aim=void 0}_=vl(r,_,t.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),t.shells.push({from:F(r.x,r.z),to:_,age:0,kind:i.kind,duration:cp(A(r,_)),team:e.team,army:_e(e)}),t.shots.push({from:F(r.x,r.z),to:_,hit:!1,age:0,kind:"cannon"})}}function Qm(t,e){const{from:n,to:i,team:r}=e,s=e.kind==="barrage"||e.kind==="mortar",o=Yu[e.kind??"armor"],a=e.kind==="atGun"?wr[e.army??t.armies[r]]:it(e.army??t.armies[r],s?void 0:e.kind);let l=!1;for(let h of t.squads)for(let f of k(h)){const p=A(f,i);h.vehicle?s&&p<(e.kind==="mortar"?2:Si.armorRadius)?(f.hp=Math.max(0,f.hp-Math.round(e.kind==="mortar"?6*(1-p/2):Si.armorDamage*(1-p/Si.armorRadius))),f.hit=.45,h.vehicle.repair=!1,e.kind!=="mortar"&&p<Si.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!s&&p<qe(h.vehicle.kind)+.04&&(l=!lp(h,n,a.penetration,a.damage,t.random)):p<o.splash&&pt(i,f,t.blocks)&&(f.hp-=(1-p/o.splash)*o.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=t.revision;Ym(t,i,o.blast),t.shots.push({breakage:t.revision!==c,from:i,to:n,kind:l?"bounce":"impact",age:0,hit:!l})}function eg(t,e){const n=e.vehicle,i=e.men[0],r=e.team?-1:1,s=t.side(1-e.team).filter(l=>t.seen(l,e.team)),o=t.level>0&&i.hp<35&&t.side(e.team).length>1;if(Ba(t,e,s))return;const a=o?F(0,r*(Oe(t.blocks).hub+3)):F(0,r*(t.side(e.team).length===1||t.time>42?1:7));if(o&&A(i,a)<3){n.repair=!0,i.route=[];return}A(e.goal,a)>1.2&&(ft(e,a,t.blocks),n.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}const wr=[{name:"57-мм M1",range:31,penetration:106,damage:44,reload:4.6},{name:"PaK 40",range:32,penetration:124,damage:52,reload:5.2},{name:"ЗиС-3",range:31,penetration:112,damage:49,reload:5}],wt={setup:2.8,minimum:3,ammo:2,radius:1.05,speed:.52,turn:1.05};function tg(t,e,n,i,r){const s=wi(t,e,n,i,!1,r);return s.men=s.men.slice(0,3),s.men.forEach((o,a)=>Object.assign(o,F(e+(a?a===1?-.8:.8:0),n+(a?(t?-1:1)*1.2:0)))),s.strength=3,s.atGun={setup:0,cooldown:0},s}function ng(t,e,n){const i=pi(t,e,n,wt.radius,A(t,e)+80);if(!i.length||A(i.at(-1),e)>1)return[];const r=Ji(t,n,[],wt.radius);return i.length&&A(t,r)>.05&&A(i[0],r)>.01&&i.unshift(r),i}function Ku(t,e){const n=k(t)[0];if(!t.atGun||!n||!Number.isFinite(e.x+e.z)||t.carrier!=null||t.boarding!=null||A(n,e)<.25)return!1;const i=Math.atan2(e.x-n.x,e.z-n.z);return(Math.abs(dn(i-t.axis))>.01||k(t).some(r=>r.route.length))&&(t.atGun.setup=0),t.axis=i,t.target=-1,t.marchContact=void 0,vn(t),k(t).forEach(r=>r.route=[]),t.goal=ee(t),!0}function ig(t,e,n){return t.winner>=0||!e.atGun||k(e).length<2?"Нужны два бойца":!n.vehicle||n.team===e.team||!t.seen(n,e.team)?"Нужна видимая вражеская машина":Ku(e,n.men[0])?(e.target=n.id,""):"Приказ недоступен"}function rg(t,e){const n=e.atGun;return k(e).some(i=>i.route.length||i.walk>.2)?"Перекатка":k(e).length<2?"Нужны два бойца":k(e).filter(i=>A(i,k(e)[0])<3.5).length<2?"Ожидание расчёта":e.stress>=.75?"Подавлен":A(k(e)[0],e.goal)>2?"Нет пути":n.setup<wt.setup?"Установка "+Math.ceil(wt.setup-n.setup)+" с":(t.supply?.teams[e.team].ammo??0)<wt.ammo?"Нет боеприпасов":n.cooldown>0?"Заряжание "+Math.ceil(n.cooldown)+" с":"Сектор готов"}function sg(t,e,n){const i=e.atGun,r=k(e),s=r[0];i.cooldown=Math.max(0,i.cooldown-n);for(const v of r)v.hit=Math.max(0,v.hit-n),v.kick=Math.max(0,v.kick-n*5),v.reload=v===r[1]&&i.setup>=wt.setup?Math.min(2.6,i.cooldown):0;if(!s||r.length<2||r.filter(v=>A(v,s)<3.5).length<2||e.carrier!=null||e.boarding!=null||e.house!=null||e.stress>=.75||r.some(v=>v.route.length||v.walk>.2)){i.setup=0;return}const o=e.men.indexOf(s);if(e.gunner!==o&&(e.gunner=o,i.setup=0),i.setup<wt.setup){const v=dn(e.axis-s.angle);if(s.angle+=Math.max(-1.05*n,Math.min(wt.turn*n,v)),Math.abs(dn(e.axis-s.angle))>.08||(i.setup=Math.min(wt.setup,i.setup+n),i.setup<wt.setup))return}if(!t.supply||i.cooldown>0||t.supply.teams[e.team].ammo<wt.ammo)return;const a=wr[_e(e)],c=t.side(1-e.team).filter(v=>v.vehicle&&A(s,v.men[0])>=wt.minimum&&A(s,v.men[0])<=a.range&&ks(e.axis,s,v.men[0])&&pt(s,v.men[0],t.blocks)&&Wn(v.men[0],t.side(e.team),t.blocks)).sort((v,_)=>A(s,v.men[0])-(v.id===e.target?100:0)-(A(s,_.men[0])-(_.id===e.target?100:0)))[0];if(!c)return;const h=up(s,c.men[0],(c.vehicle.speed??0)<0);if(!ks(e.axis,s,h)||A(s,h)>a.range||A(s,h)<wt.minimum)return;const f=dn(Math.atan2(h.x-s.x,h.z-s.z)-s.angle);if(s.angle+=Math.max(-1.05*n,Math.min(wt.turn*n,f)),Math.abs(f)>.08)return;const p=A(s,h)*.006,d=vl(s,F(h.x+p*(t.random()*2-1),h.z+p*(t.random()*2-1)),t.blocks);t.side(e.team).some(v=>v!==e&&k(v).some(_=>{const g=d.x-s.x,u=d.z-s.z,m=g*g+u*u,x=Math.max(0,Math.min(1,((_.x-s.x)*g+(_.z-s.z)*u)/m));return A(_,F(s.x+g*x,s.z+u*x))<(v.vehicle?2:1.2)}))||(t.supply.teams[e.team].ammo-=wt.ammo,i.cooldown=a.reload*(1+e.stress),s.kick=1,t.shells.push({kind:"atGun",army:_e(e),team:e.team,from:F(s.x,s.z),to:d,age:0,duration:Math.max(.1,A(s,d)/55)}),t.shots.push({kind:"cannon",from:F(s.x,s.z),to:d,age:0,hit:!1}))}function Ju(t,e,n=t.contacts(e.team)){const i=k(e)[0];if(!i)return;const r=e.team?-1:1;if(k(e).length<2||n.some(h=>!h.vehicle&&A(i,ee(h))<12)){const h=F(i.x,Math.max(-Oe(t.blocks).bound+2,Math.min(Oe(t.blocks).bound-2,i.z+r*12)));!i.route.length&&mt(h,t.blocks,wt.radius)&&ft(e,h,t.blocks);return}const s=wr[_e(e)],o=n.filter(h=>h.vehicle&&A(i,h.men[0])<=s.range&&pt(i,h.men[0],t.blocks)).sort((h,f)=>A(i,h.men[0])-A(i,f.men[0]))[0];if(o){(i.route.length||!ks(e.axis,i,o.men[0]))&&Ku(e,o.men[0]),e.target=o.id;return}if(i.route.length)return;const a=t.side(e.team).filter(h=>h!==e&&!h.atGun&&!h.mortar&&h.carrier==null).sort((h,f)=>A(i,ee(h))-A(i,ee(f)))[0];if(!a)return;const l=ee(a),c=F(l.x,l.z+r*10);A(i,c)>7&&mt(c,t.blocks,wt.radius)&&!n.some(h=>A(c,ee(h))<14)&&ft(e,c,t.blocks)}function fp(t,e){const n=ee(e);return t.blocks.filter(i=>i.kind==="house"&&i.hp>0&&A(n,i)<17).sort((i,r)=>A(n,i)-A(n,r))[0]}function jr(t,e){return F(t.x+e*(t.w/2+1),t.z)}function Qu(t,e,n){const i=t.blocks.indexOf(n);if(i<0||n.kind!=="house"||n.hp<=0||e.vehicle||e.mortar||e.atGun||e.carrier!=null||e.house!=null||!k(e).length)return"Вход недоступен";if(t.squads.some(l=>l.house===i&&k(l).length&&l.team===e.team))return"Дом занят";const r=ee(e),s=[1,-1].filter(l=>mt(jr(n,l),t.blocks)).sort((l,c)=>A(r,jr(n,l))-A(r,jr(n,c)))[0];if(!s)return"Вход закрыт";const o=jr(n,s),a=k(e).map(l=>pi(l,o,t.blocks));return a.some((l,c)=>A(l.at(-1)??k(e)[c],o)>1.3)?"Нет пути":(vn(e),e.engineer?.job&&(e.engineer.job.cancelled=!0),e.engineer?.building!=null&&(e.engineer.building=void 0),e.mg&&mi(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=t.time+30,k(e).forEach((l,c)=>l.route=a[c]),"")}function Os(t,e,n){if(t.house==null)return;t.mg&&mi(t);const i=e[t.house],r=t.inside;t.house=void 0,t.inside=!1;const s=[];if(i&&n&&r){const o=n.x>i.x?1:-1;mt(jr(i,o),e)&&(t.entry=o)}for(const o of k(t))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,t.stress=1,o.cool=Math.max(2,o.cool);else{const a=Ji(jr(i,t.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}t.goal=ee(t)}function hh(t){for(const e of t.squads){if(e.house==null)continue;const n=t.blocks[e.house],i=k(e);if(!n||n.hp<=0||!i.length){Os(e,t.blocks);continue}if(e.inside)continue;const r=i.every(s=>A(s,e.goal)<1.9);if(t.time>=e.deadline||r&&t.squads.some(s=>s.inside&&s.house===e.house&&k(s).length)){Os(e,t.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Cc(n)},s.x=n.x+[0,-1,1,-1,1][o]*.32*n.w,s.z=n.z+a*(n.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=ee(e))}}function og(t,e,n,i){if(t.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return t.blocks[e.house].hp>130&&t.time<e.holdUntil&&(!e.inside||n.some(o=>k(e).some(a=>k(o).some(l=>A(a,l)<17&&pt(a,l,t.blocks)))))?!0:(Os(e,t.blocks),e.nextHold=t.time+5,!1);if(!n.length||t.time<e.nextHold||e.stress>.6||k(e).length<3)return!1;const r=ee(e);if(A(i,r)<4.4)return!1;for(const[s,o]of t.blocks.entries()){if(o.kind!=="house"||o.hp<=130||A(o,i)>13||A(r,o)>8||![1,-1].some(c=>A(r,jr(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(n.some(c=>!c.vehicle&&k(c).some(h=>A(l,h)<15&&pt(l,h,t.blocks)))&&!Qu(t,e,o))return e.holdUntil=t.time+9,e.nextHold=t.time+16,!0}return!1}function wi(t,e,n,i,r=!1,s=t){return{team:t,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,mortar:void 0,atGun:void 0,engineer:void 0,id:i,goal:F(e,n),target:-1,marchContact:void 0,nextMarchFire:0,nextAntiTank:void 0,forceMarch:!1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:t?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(t?-1:1)*(a%3-1)*1.35,z:n+(t?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:t?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:Ns[s].mag,hit:0,reload:0,kick:0}))}}const k=t=>t.carrier!=null?[]:t.men.filter(e=>e.hp>0);function ee(t){let e=k(t);return e.length?e.reduce((n,i)=>F(n.x+i.x/e.length,n.z+i.z/e.length),F(0,0)):t.goal}function ft(t,e,n,i=!1,r=[]){if(t.carrier==null){if(t.engineer&&(t.engineer.building!=null&&(t.engineer.building=void 0),t.engineer.job&&(t.engineer.job.cancelled=!0),t.engineer.approach=void 0),t.mortar&&(t.mortar.aim=void 0,t.mortar.setup=0,i=!1),t.atGun){t.atGun.setup=0,i=!1;const s=k(t)[0];s&&A(s,e)>.25&&(t.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(t.marchContact=void 0,t.nextMarchFire=0,t.forceMarch=!1,e=F(e.x,e.z),t.mg){mi(t);const s=ee(t);A(s,e)>.25&&(t.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(Os(t,n,e),vn(t),t.bounding=i&&!t.vehicle&&k(t).length>1,t.boarding=void 0,t.goal=e,t.target=-1,t.vehicle){Sr(t),t.vehicle.coverMove=void 0,t.vehicle.aim=void 0,t.vehicle.facing=void 0,t.vehicle.reverse=t.vehicle.repair=!1,t.men[0].route=Pi(t.men[0],e,n,t.vehicle.kind,qe(t.vehicle.kind));return}if(t.atGun){const s=k(t),o=s[0];if(!o)return;o.route=ng(o,e,n);for(const[a,l]of s.entries()){if(!a)continue;const c=F(e.x+(a===1?-.8:.8),e.z+(t.team?-1:1)*1.2);l.route=o.route.length?pi(l,c,n):[]}return}for(const{m:s,dest:o}of ef(t,e,n,r))s.route=pi(s,o,n)}}function ef(t,e,n,i=[]){const r=n.find(o=>o.hp>0&&o.kind=="wall"&&A(e,o)<3.8),s=ee(t);return k(t).map((o,a)=>{let l=F(e.x+(t.team?-1:1)*(a%3-1)*1.3,e.z+(t.team?-1:1)*Math.floor(a/3)*(t.stance===2?2.45:1.45));if(r){const c=a-(t.mg?1:2),h=r.w>r.d,f=(h?s.z-r.z:s.x-r.x)>0?1:-1;l=h?F(r.x+c,r.z+f):F(r.x+f,r.z+c);for(let p=0;p<6&&pl(l,i);p++)l=h?F(l.x,l.z+f):F(l.x+f,l.z)}return l=Ji(l,n,i),i.push(l),{m:o,dest:l}})}function ag(t,e,n){const i=[];for(const o of t)o.vehicle&&k(o).length&&i.push(...Km(o,e,t,n));for(const o of t)o.bounding&&Xm(o,n);const r=t.filter(o=>o.vehicle).map(o=>o.men[0]);let s=t.filter(o=>!o.vehicle).flatMap(k);for(let o of t)for(let a of k(o)){if(o.vehicle)continue;const l=!!o.atGun&&a===k(o)[0],c=l?wt.radius:.24;if(Hm(a,o,e,n),o.inside||a.covering)continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const m of r)if(A(a,m)<1.72){let y=Math.atan2(a.x-m.x,a.z-m.z),M=F(a.x+Math.sin(y)*.24,a.z+Math.cos(y)*.24);mt(M,e,l?c:.22)&&(!l||mr(a,M,e,c))&&Object.assign(a,M)}for(;a.route.length&&A(a,a.route[0])<(l?.05:a.route.length>1?.34:.13);)a.route.shift();const h=a.route[0];if(h&&a.detour!==h&&r.some(m=>m.walk<.1&&A(m,h)<1.76+(l?wt.radius:0))){const m=r.filter(M=>M.walk<.1).map(M=>({x:M.x,z:M.z,kind:"hull",hp:1,w:2.96,d:2.96})),x=a.route.at(-1),y=pi(a,x,is(e,[...e,...m]),l?wt.radius:.32);y.length&&A(y.at(-1),x)<.01&&(a.route=y),a.detour=a.route[0]}const f=a.route[0];if(a.walk=0,!f)continue;const p=A(a,f);let d=(f.x-a.x)/p,v=(f.z-a.z)/p;for(let m of s)if(m!==a){let x=A(a,m);x<.82&&x>.001&&(d+=(a.x-m.x)*(.82-x)*1.7/x,v+=(a.z-m.z)*(.82-x)*1.7/x)}const _=(d*(f.x-a.x)+v*(f.z-a.z))/p;_<.48&&(d+=(.48-_)*(f.x-a.x)/p+(f.z-a.z)*.35/p,v+=(.48-_)*(f.z-a.z)/p-(f.x-a.x)*.35/p);let g=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.atGun?wt.speed*(k(o).length<2?.5:1):1)*(o.bounding?1.19:o.stance?.78:1),u=F(a.x+d*g*n,a.z+v*g*n);if((!mt(u,e,c)||A(u,f)>=p)&&(u=F(a.x+(f.x-a.x)/p*Math.min(g*n,p),a.z+(f.z-a.z)/p*Math.min(g*n,p))),l&&(!mr(a,u,e,c)||r.some(m=>A(u,m)<1.72+c))){a.walk=0;continue}if(!mt(u,e,l?c:.21)){a.route=pi(a,a.route.at(-1)??o.goal,e,l?c:.32);continue}a.walk=A(a,u)/n,a.phase+=a.walk*n*4.1,a.angle=Math.atan2(d,v),Object.assign(a,u)}return i}function hp(t){return _e(t)===2&&t.vehicle?.kind==="destroyer"}function lg(t,e,n){const i=k(e),r=e.mg&&i.length>=2?Er(e):void 0;let s,o=1/0;for(const a of t.side(1-e.team))for(const l of k(a))for(const c of i){if(n&&c.cool>.2)continue;const h=c===r,f=e.vehicle?it(_e(e),e.vehicle.kind).range:h?gl.range:Ns[_e(e)].range,p=A(c,l);if(e.vehicle&&a.vehicle&&Fs(_e(e),e.vehicle.kind)||p>=f||a.vehicle&&!e.vehicle&&(e.mg||c!==i[0]||p>$i||it(_e(a),a.vehicle.kind).armor[Xs(l,c)]>ml*(ei.min+ei.width)))continue;const d=p-(a.id===e.target?e.vehicle?40:35:0)-(e.vehicle&&a.vehicle?18:0);d>=o||!pt(c,l,t.blocks)||e.vehicle&&!Fs(_e(e),e.vehicle.kind)&&ap(t,e,l)||(o=d,s={unit:a,point:l})}return s}function cg(t,e){const n=t.vehicle,i=t.men[0],r=e.point,s=it(_e(t),n.kind);if(hp(t))return!0;const o=Math.abs(dn(Math.atan2(r.x-i.x,r.z-i.z)-n.turret));if(o<.12)return!1;const a=o/(s.slew*(n.gun?.36:1)),l=e.unit.vehicle?.speed??r.walk,c=r.x+Math.sin(r.angle)*l*a-(i.x+Math.sin(i.angle)*n.speed*a),h=r.z+Math.cos(r.angle)*l*a-(i.z+Math.cos(i.angle)*n.speed*a);return Math.hypot(c,h)>s.range||Math.abs(dn(Math.atan2(c,h)-n.turret))>o*1.45+.03}function Ol(t,e,n){const i=e.marchContact;i&&(ft(e,i.goal,t.blocks,i.bounds),e.byRush=i.rush,e.vehicle&&(e.vehicle.reverse=i.reverse),e.target=i.target,e.nextMarchFire=t.time+n)}function ug(t){if(!(t.tutorial>=0&&t.tutorial<3))for(const e of t.squads){if(e.engineer?.job){e.marchContact=void 0;continue}if(e.atGun){e.marchContact=void 0;continue}if(e.mortar){e.marchContact=void 0;continue}if(e.bounding)continue;let n=e.marchContact;const i=k(e),r=e.vehicle;if(!i.length){e.marchContact=void 0;continue}if(n&&A(e.goal,n.goal)>.1){e.marchContact=void 0;continue}if(e.forceMarch||e.carrier!=null||e.boarding!=null||e.house!=null||e.retrieval||r?.repair||r?.aim){e.marchContact=void 0;continue}if(t.shells.some(a=>a.kind==="barrage"&&a.age>0&&i.some(l=>A(l,a.from)<An+(r?.passenger!=null?6.5:0)))||t.time<e.regroupUntil||e.stress>.75||e.morale<.35||!!r?.coverMove||!!r&&i[0].hp<35){n&&Ol(t,e,.5);continue}if(r&&(r.traffic||t.squads.some(a=>a.vehicle?.traffic?.other===e.id))){e.marchContact=void 0,e.nextMarchFire=t.time+.5;continue}if(n)for(const a of i)a.route=[],a.walk=0;if(!n&&(!i.some(a=>a.route.length)||t.time<(e.nextMarchFire??0)))continue;if(n&&t.time>=n.until){Ol(t,e,.75);continue}if(n&&t.time<n.checkAfter)continue;const o=lg(t,e,!n);if(!o){n?(n.checkAfter=t.time+.2,t.time-n.lastSeen>=.35&&Ol(t,e,.15)):e.nextMarchFire=t.time+.2;continue}if(!n){if(r&&!cg(e,o)){e.nextMarchFire=t.time+.2;continue}if(!i.some(l=>l.cool<=.2)){e.nextMarchFire=t.time+.2;continue}n={goal:{...e.goal},bounds:e.bounding,rush:e.byRush,reverse:r?.reverse??!1,target:e.target,until:t.time+8,lastSeen:t.time,checkAfter:t.time+.2},vn(e);for(const l of i)l.route=[],l.walk=0;e.marchContact=n}if(n.lastSeen=t.time,n.checkAfter=t.time+.2,e.target=o.unit.id,r&&hp(e))r.facing=Math.atan2(o.point.x-i[0].x,o.point.z-i[0].z);else if(!r&&e.mg){const a=Er(e);a&&!ks(e.axis,a,o.point)&&Oa(e,o.point)}}}const dp=["81-мм M1","81-мм GrW 34","82-мм миномёт"],Nt={minimum:10,range:44,setup:2.5,reload:5.5,ammo:3,spread:2.2,splash:Yu.mortar.splash};function fg(t,e,n,i,r){const s=wi(t,e,n,i,!1,r);return s.men=s.men.slice(0,3),s.strength=3,s.mortar={setup:0,cooldown:0},s}function pp(t){t.mortar&&(t.mortar.setup=0,t.mortar.aim=void 0)}function Fo(t,e,n){if(!e.mortar||t.winner>=0||!t.supply)return"Миномёт недоступен";if(!Number.isFinite(n.x+n.z)||Math.max(Math.abs(n.x),Math.abs(n.z))>Oe(t.blocks).bound)return"За границей карты";if(e.carrier!=null||e.boarding!=null||e.house!=null)return"Сначала высадите расчёт";if(k(e).length<2)return"Нужны два бойца";const i=A(k(e)[0],n);return i<Nt.minimum?"Слишком близко":i>Nt.range?"Вне дальности":Wn(n,t.side(e.team),t.blocks)?e.stress>=.75?"Расчёт подавлен":t.supply.teams[e.team].ammo<Nt.ammo?"Не хватает боеприпасов":"":"Нужна видимая область"}function Uc(t,e,n){const i=Fo(t,e,n);if(i)return i;e.marchContact=void 0,vn(e),e.target=-1,e.goal=ee(e);for(const r of k(e))r.route=[];return e.mortar.aim=F(n.x,n.z),""}function hg(t,e){const n=e.mortar;return k(e).length<2?"Нужны два бойца":e.boarding!=null?"Посадка":k(e).some(i=>i.route.length||i.walk>.2)?"Перенос":e.stress>=.75?"Подавлен":n.setup<Nt.setup?"Установка "+Math.ceil(Nt.setup-n.setup)+" с":n.aim?Fo(t,e,n.aim)||(n.cooldown>0?"Заряжание "+Math.ceil(n.cooldown)+" с":"Огонь"):"Готов"}function dg(t,e,n){const i=e.mortar,r=k(e);i.cooldown=Math.max(0,i.cooldown-n);for(const f of r)f.hit=Math.max(0,f.hit-n),f.kick=Math.max(0,f.kick-n*5),f.reload=f===r[1]&&i.aim&&i.setup>=Nt.setup?Math.min(2.6,i.cooldown):0;if(r.length<2||e.carrier!=null||e.boarding!=null||e.house!=null||r.some(f=>f.route.length||f.walk>.2)){i.setup=0;return}if(e.stress>=.75){i.setup=0;return}const s=e.men.indexOf(r[0]);if(e.gunner!==s&&(e.gunner=s,i.setup=0),i.setup=Math.min(Nt.setup,i.setup+n),!i.aim||i.setup<Nt.setup||i.cooldown>0||Fo(t,e,i.aim))return;const o=r[0],a=t.random()*Math.PI*2,l=Math.sqrt(t.random())*Nt.spread,c=Oe(t.blocks).bound,h=F(Math.max(-c,Math.min(c,i.aim.x+Math.cos(a)*l)),Math.max(-c,Math.min(c,i.aim.z+Math.sin(a)*l)));t.supply.teams[e.team].ammo-=Nt.ammo,i.cooldown=Nt.reload*(1+e.stress),o.angle=Math.atan2(i.aim.x-o.x,i.aim.z-o.z),o.kick=1,t.shells.push({kind:"mortar",army:_e(e),team:e.team,from:F(o.x,o.z),to:h,age:0,duration:1.8+A(o,h)/35}),t.shots.push({from:F(o.x,o.z),to:F(o.x,o.z),kind:"cannon",age:0,hit:!1,muzzle:.8})}function tf(t,e,n=t.contacts(e.team)){const i=k(e)[0];if(!i||e.carrier!=null||e.boarding!=null)return;if(n.find(h=>A(i,ee(h))<14)||k(e).length<2){const h=e.team?-1:1,f=F(i.x,Math.min(Oe(t.blocks).bound-2,Math.max(-Oe(t.blocks).bound+2,i.z+h*12)));!i.route.length&&mt(f,t.blocks)&&ft(e,f,t.blocks),pp(e);return}const s=n.filter(h=>!h.vehicle).flatMap(k).filter(h=>!Fo(t,e,h)&&!t.side(e.team).some(f=>k(f).some(p=>A(p,h)<Nt.splash+Nt.spread))).sort((h,f)=>A(i,h)-A(i,f))[0];if(s){(!e.mortar.aim||A(e.mortar.aim,s)>2)&&Uc(t,e,s);return}if(e.mortar.aim=void 0,i.route.length)return;const o=t.side(e.team).filter(h=>h!==e&&!h.mortar&&!h.atGun&&!h.mg&&h.carrier==null).sort((h,f)=>A(i,ee(h))-A(i,ee(f)))[0];if(!o)return;const a=ee(o),l=F(a.x,a.z+(e.team?-18:18));if(A(i,l)<6||!mt(l,t.blocks)||Math.max(Math.abs(l.x),Math.abs(l.z))>Oe(t.blocks).bound||n.some(h=>A(l,ee(h))<18))return;const c=pi(i,l,t.blocks);c.length&&A(c.at(-1),l)<1&&ft(e,l,t.blocks)}function Wa(t,e){const n=t.player?-1:1;return e==="infantry"?F(-n,15*n):F(4*n,14*n)}function pg(t){const e=t.squads[t.player*2],n=t.squads[4+t.player],i=t.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=ee(e),n.men[0].hp=60,n.vehicle.engine=!0,t.recoveryCourse={step:0,infantry:e.id,armor:n.id,replacements:t.supply.teams[t.player].replaced,repairStarted:!1},t.tutorial=0,t.level=0}function jo(t,e,n){return Ot(t.supply,t.player,t.player)&&e.carrier==null&&e.house==null&&!k(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&A(ee(e),Wa(t,n))<(n==="infantry"?1.8:.8)}function mg(t){const e=t.recoveryCourse;if(!e||!t.supply||e.step===9)return;const n=t.squads[e.infantry],i=t.squads[e.armor],r=i.vehicle;if(!(!n.men.some(s=>s.hp>0)||!k(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&A(n.goal,Wa(t,"infantry"))<1&&(e.step=2),e.step===2&&(jo(t,n,"infantry")?e.step=3:k(n).some(s=>s.route.length)||(e.step=1)),e.step===3&&(jo(t,n,"infantry")?k(n).length===n.men.length&&t.supply.teams[t.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&A(i.goal,Wa(t,"armor"))<1&&(e.step=6),e.step===6&&(jo(t,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!jo(t,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,t.tutorial=2;return}e.step=r.repair?8:7}}function gg(t){t.supplyCourse={step:0,firstNew:t.squads.length,unit:-1,enemyScore:t.score[1-t.player]},t.tutorial=0,t.level=0}function vg(t){const e=t.supplyCourse,n=t.supply;if(!e||!n||e.step===7)return;const i=n.teams[t.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=t.squads.find(a=>a.id>=e.firstNew&&a.team===t.player&&!a.vehicle&&!a.mg&&k(a).length);o&&(e.unit=o.id,e.step=3)}const r=t.squads[e.unit],s=n.nodes[3];!r||!k(r).length||(e.step===4&&A(r.goal,s)<2&&(e.step=5),e.step===5&&Ot(n,t.player,3)&&k(r).some(o=>A(o,s)<=4.4)&&(e.enemyScore=t.score[1-t.player],e.step=6),e.step===6&&(Ot(n,t.player,3)?t.score[1-t.player]<e.enemyScore-1&&(e.step=7,t.tutorial=2):e.step=5))}const dh=t=>Yt[t?.worldId??"crossing"].sites,Rn=t=>bm(Yt[t?.worldId??"crossing"]),mp=4.4,gp=30,On={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},mortar:{men:140,ammo:0,fuel:0,time:14},atGun:{men:160,ammo:0,fuel:0,time:16},engineer:{men:110,ammo:0,fuel:0,time:12},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function ss(t,e,n=-1){return{x:t,z:e,owner:n,progress:n===-1?0:n===0?1:-1,contested:!1}}function ph(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function xg(t="crossing"){const e=Yt[t];return{worldId:t,nodes:e.sectors?.map((n,i)=>({...ss(n.x,n.z,i<2?i:-1),resource:n.resource}))??[ss(0,e.hub,0),ss(0,-e.hub,1),ss(e.crossings[0],0),ss(0,0),ss(e.crossings[2],0)],teams:[ph(),ph()]}}function Ot(t,e,n){const i=Yt[t.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=t.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[h,f]of i){const p=h===l?f:f===l?h:-1;p>=0&&!o.has(p)&&a.push(p)}}}return o.has(n)}const r=t.nodes[e];if(r.owner!==e||r.contested)return!1;const s=t.nodes[n];return s.owner!==e||s.contested?!1:n===e||n>=2||t.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function wn(t,e,n){return A(n,Rn(t)[e])<=6||t.nodes.some((i,r)=>Ot(t,e,r)&&A(i,n)<=mp+1)}function Sa(t,e){return Yt[t.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function qa(t,e){let n=1,i=.1,r=.08,s=0;return t.nodes.forEach((o,a)=>{if(Ot(t,e,a))if(a<2)n+=1.1,i+=.22,r+=.2;else{const l=Sa(t,a);(!Yt[t.worldId??"crossing"].links||l==="victory")&&s++,n+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:n,ammo:i,fuel:r,flags:s}}function vp(t,e){const n=t.supply?.teams[e].queue;return t.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?Gi[r.vehicle.kind??"armor"]:r.engineer?Gi.engineer:r.atGun?Gi.atGun:r.mortar?Gi.mortar:r.mg?Gi.mg:Gi.infantry),0)+(n?Gi[n.unit]:0)+Hp(t,e).reduce((i,r)=>i+Gi[r.unit],0)}function xl(t,e,n,i){if(!t.supply||t.winner>=0)return"Бой завершён";const r=t.supply.teams[e],s=On[n];if(n==="heavy"||n==="destroyer"||n==="carrier"||n==="armor"||n==="mg"||n==="mortar"||n==="atGun"||n==="engineer"||n==="infantry"||n==="scout"||n==="light"){if((n==="heavy"||n==="destroyer")&&!Ma(t.armies[e],n))return"Другая армия";const o=Bg(t,e,n);if(o)return o;if(!t.base&&r.queue)return"Штаб занят";if(vp(t,e)+Gi[n]>gp)return"Лимит армии";if(n!=="mg"&&n!=="mortar"&&n!=="atGun"&&n!=="engineer"&&n!=="infantry"&&t.side(e).filter(a=>a.vehicle).length+Hp(t,e).filter(a=>!["infantry","mg","mortar","atGun","engineer"].includes(a.unit)).length>=2)return"Максимум две машины"}if(n==="replace"||n==="repair"){if(!i||i.team!==e||!k(i).length)return"Выберите подразделение";if(n==="replace"&&i.house!=null)return"Покиньте дом";if(n==="replace"&&(i.vehicle||k(i).length===i.men.length))return"Нужен неполный отряд";if(n==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!wn(t.supply,e,ee(i)))return"Нужна база или связанный сектор"}return n==="barrage"&&(r.nextBarrage??0)>t.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-t.time)+" с":n==="rally"&&r.nextRally>t.time?"Связь восстанавливается":n==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function Kt(t,e,n,i,r){const s=xl(t,e,n,i);if(s)return s;const o=t.supply.teams[e],a=On[n];if(n==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>Oe(t.blocks).bound||!Wn(r,t.side(e),t.blocks))return"Нужна видимая цель";o.nextBarrage=t.time+Si.cooldown,o.fireSeed||(o.fireSeed=(t.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<Si.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*Si.spread;t.shells.push({kind:"barrage",team:e,from:F(r.x,r.z),to:F(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:Si.delay+c*Si.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,n==="heavy"||n==="destroyer"||n==="carrier"||n==="mg"||n==="mortar"||n==="atGun"||n==="engineer"||n==="infantry"||n==="armor"||n==="light"||n==="scout"){const l=Gp(t,e,n);l?l.queue={unit:n,due:t.time+a.time,men:a.men,ammo:a.ammo,fuel:a.fuel}:o.queue={unit:n,due:t.time+a.time}}if(n==="drill"&&(o.trained=!0),n==="rally"){o.nextRally=t.time+35,o.rallyUntil=t.time+9;for(const l of t.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(n==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=Ji(ee(i),t.blocks,t.squads.flatMap(k));i.mg&&i.men[i.gunner]?.hp<=0&&(mi(i),i.gunner=i.men.indexOf(Er(i))),i.men[l]={...wi(e,c.x,c.z,i.id,!1,t.armies[e]).men[l],...c,arrivedAt:t.time,cool:1.5},i.strength=k(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return n==="repair"&&i?.vehicle&&(i.marchContact=void 0,Sr(i),i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function mh(t,e,n){const i=t.supply.teams[e],r=n?n.queue:i.queue;if(!r||t.time<r.due)return;const s=e?-1:1,o=t.squads.length;for(const a of[0,-5,4,-10,12,-14,16]){const l=n?t.blocks[n.block]:Rn(t.supply)[e],c=F(l.x+a*s,l.z-(n?s*(t.blocks[n.block].d/2+2):0)),h=r.unit==="engineer"?_p(e,c.x,c.z,o,t.armies[e]):r.unit==="atGun"?tg(e,c.x,c.z,o,t.armies[e]):r.unit==="mortar"?fg(e,c.x,c.z,o,t.armies[e]):r.unit!=="infantry"&&r.unit!=="mg"?Va(e,o,c.x,c.z,r.unit,t.armies[e]):wi(e,c.x,c.z,o,r.unit==="mg",t.armies[e]);if(h.men.every(f=>mt(f,t.blocks,h.vehicle?qe(h.vehicle.kind):h.atGun&&f===h.men[0]?wt.radius:.32))&&!t.squads.some(f=>f.men.some(p=>(p.hp>0||f.vehicle)&&h.men.some(d=>A(d,p)<(h.vehicle?qe(h.vehicle.kind)+.06:h.atGun&&d===h.men[0]?wt.radius:.45)+(f.vehicle?qe(f.vehicle.kind)+.06:f.atGun&&p===k(f)[0]?wt.radius:.45))))){t.squads.push(h),n?n.queue=null:i.queue=null,i.produced++;return}}}function _g(t,e){ff(t);const n=t.supply,i=[0,1].map(o=>t.side(o).flatMap(k));for(const o of n.nodes){const[a,l]=i.map(h=>h.some(f=>A(o,f)<=mp));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,n.teams[c].captured++)}const r=[qa(n,0),qa(n,1)];for(const o of[0,1]){const a=n.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),mh(t,o);for(const h of t.base?.facilities??[])h.team===o&&Xn(t,h)&&!t.blocks[h.block].unfinished&&mh(t,o,h);for(const h of t.side(o))h.vehicle?.repair&&!wn(n,o,ee(h))&&(h.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(t.score[o]=Math.max(0,t.score[o]-e*c))}vg(t),mg(t),t.zone=n.nodes[3].progress;const s=[0,1].map(o=>t.score[o]<=0||!t.side(o).length&&(t.base?!t.base.facilities.some(a=>a.team===o&&Xn(t,a)):!n.teams[o].queue));(s[0]||s[1])&&(t.winner=s[0]&&s[1]?2:s[0]?1:0)}const xp=["Тыловой эшелон","Пионеры","Сапёры"],Hn={cost:20,seconds:8,reach:6,limit:6,hp:140,repairBonus:2};function _p(t,e,n,i,r){const s=wi(t,e,n,i,!1,r);return s.men=s.men.slice(0,4),s.strength=4,s.engineer={},s}function Cs(t,e,n=!1){const i=e.engineer,r=i?.job;i?.building!=null&&(i.building=void 0),!(!i||!r)&&(r.kind==="sandbags"&&t.supply&&(t.supply.teams[e.team].men+=r.paid),i.job=void 0,i.approach=void 0,n&&(i.interruptedUntil=t.time+3))}function _l(t,e){return!e.engineer||!t.supply||t.winner>=0?"Работа недоступна":e.carrier!=null||e.boarding!=null||e.house!=null?"Сначала выйдите из дома или БТР":k(e).length<2?"Нужны два бойца":e.stress>=.65||k(e).some(n=>n.hit>0)?"Расчёт под огнём":""}function Mp(t,e){const n=ee(t),i=Math.abs(e.x-n.x)>Math.abs(e.z-n.z);return{x:e.x,z:e.z,w:i?.65:4,d:i?4:.65,hp:Hn.hp,kind:"wall",fieldwork:t.team}}function yp(t,e,n){const i=Oe(t.blocks);return!Number.isFinite(n.x+n.z)||Math.abs(n.x)+n.w/2+.4>i.bound||Math.abs(n.z)+n.d/2+.4>i.bound?"За границей карты":i.river&&Math.abs(n.z)<4.2+n.d/2?"Нельзя строить на переправе":[-1,0,1].some(s=>[-1,0,1].some(o=>hl(n.x+s*n.w/2,n.z+o*n.d/2,.3,i)))?"Нужна сухая земля":Wn(n,t.side(e.team),t.blocks)?t.blocks.some(s=>s.hp>0&&Math.abs(n.x-s.x)<(n.w+s.w)/2+.3&&Math.abs(n.z-s.z)<(n.d+s.d)/2+.3)?"Место занято":[...t.side(e.team),...t.contacts(e.team)].some(s=>k(s).some(o=>Math.hypot(Math.max(0,Math.abs(o.x-n.x)-n.w/2),Math.max(0,Math.abs(o.z-n.z)-n.d/2))<(s.vehicle?qe(s.vehicle.kind)+.3:.45)))?"Отойдите от места постройки":t.squads.some(s=>s!==e&&s.team===e.team&&s.engineer?.job?.kind==="sandbags"&&!s.engineer.job.cancelled&&Math.abs(s.engineer.job.point.x-n.x)<4.5&&Math.abs(s.engineer.job.point.z-n.z)<4.5)?"Рядом уже идёт постройка":"":"Нужна видимая область"}function Mg(t,e,n){const i=_l(t,e);return i||(e.engineer.job?"Сначала отмените текущую работу":Number.isFinite(n.x+n.z)?k(e).filter(s=>A(s,n)<=Hn.reach).length<2?"Подведите двух бойцов ближе: 6 м":t.blocks.filter(s=>s.fieldwork===e.team).length+t.squads.filter(s=>s.team===e.team&&s.engineer?.job?.kind==="sandbags"&&!s.engineer.job.cancelled).length>=Hn.limit?"Лимит укреплений: 6 за бой":t.supply.teams[e.team].men<Hn.cost?"Не хватает резервов":yp(t,e,Mp(e,n)):"За границей карты")}function bp(t){t.engineer?.building!=null&&(t.engineer.building=void 0),vn(t),t.target=-1,t.marchContact=void 0,k(t).forEach(e=>e.route=[]),t.goal=ee(t)}function Sp(t,e,n){const i=Mg(t,e,n);if(i)return i;const r=Mp(e,n);return bp(e),t.supply.teams[e.team].men-=Hn.cost,e.engineer.approach=void 0,e.engineer.interruptedUntil=void 0,e.engineer.job={kind:"sandbags",point:F(n.x,n.z),vertical:r.d>r.w,progress:0,paid:Hn.cost},""}function Ep(t,e,n){return!n.vehicle||n.team!==e.team||!k(n).length?"Нужна своя повреждённая машина":n.men[0].hp>=100?"Ремонт не требуется":n.men[0].route.length||Math.abs(n.vehicle.speed)>.1?"Сначала остановите машину":k(e).filter(i=>A(i,n.men[0])<=Hn.reach).length<2?"Подведите двух бойцов ближе: 6 м":!t.supply||!wn(t.supply,e.team,ee(e))||!wn(t.supply,e.team,n.men[0])?"Нужна база или связанный сектор":t.squads.some(i=>i!==e&&i.engineer?.job?.kind==="repair"&&i.engineer.job.target===n.id&&!i.engineer.job.cancelled)?"У машины уже есть расчёт":""}function wp(t,e,n){const i=_l(t,e)||(e.engineer.job?"Сначала отмените текущую работу":"")||Ep(t,e,n);if(i)return i;if(!n.vehicle.repair){const r=Kt(t,e.team,"repair",n);if(r)return r}return bp(e),e.engineer.approach=void 0,e.engineer.interruptedUntil=void 0,e.engineer.job={kind:"repair",target:n.id},""}function yg(t,e){const n=new Set;for(const i of t.squads){const r=i.engineer,s=r?.job;if(!(!r||!s)){if(s.cancelled||_l(t,i)||k(i).some(o=>o.route.length||o.walk>.2)){Cs(t,i,!0);continue}for(const o of k(i))o.reload=(t.time*2+o.fireteam*.4)%2.6;if(s.kind==="sandbags"){const o={...s.point,w:s.vertical?.65:4,d:s.vertical?4:.65,hp:Hn.hp,kind:"wall",fieldwork:i.team};if(k(i).filter(a=>A(a,s.point)<=Hn.reach).length<2||yp(t,i,o)){Cs(t,i,!0);continue}s.progress+=e*k(i).length/4,s.progress>=Hn.seconds&&(t.blocks.push(o),t.revision++,r.job=void 0)}else{const o=t.squads[s.target];if(!o||!o.vehicle?.repair||Ep(t,i,o)||o.men[0].hit>0||n.has(o.id)){Cs(t,i,o?.men[0].hp!==100);continue}n.add(o.id),o.men[0].hp=Math.min(100,o.men[0].hp+e*Hn.repairBonus),o.men[0].hp>=100&&(o.vehicle.engine=o.vehicle.tracks=o.vehicle.gun=o.vehicle.repair=!1,r.job=void 0)}}}}function bg(t,e){const n=e.engineer,i=n.building==null?void 0:t.base?.facilities[n.building];return i&&t.blocks[i.block]?.hp>0?`Стройка ${Math.floor(i.progress/Ii[i.kind].time*100)}%`:n.job?.kind==="sandbags"?`Мешки ${Math.floor(Math.min(1,n.job.progress/Hn.seconds)*100)}%`:n.job?.kind==="repair"?"Помощь в ремонте":(n.interruptedUntil??0)>t.time?"Работа прервана":k(e).length<2?"Нужны два бойца":"Готов к работе"}function nf(t,e,n=t.contacts(e.team)){const i=e.engineer;if(i.job||i.building!=null)return!0;if(_l(t,e)||n.some(s=>A(ee(s),ee(e))<14))return i.approach=void 0,!1;const r=t.side(e.team).filter(s=>s.vehicle&&s.men[0].hp<95&&wn(t.supply,e.team,s.men[0])&&!s.men[0].route.length).sort((s,o)=>A(ee(e),s.men[0])-A(ee(e),o.men[0]))[0];if(r&&A(ee(e),r.men[0])<30){if(!wp(t,e,r))return!0;const s=F(r.men[0].x+4.5,r.men[0].z);if(A(ee(e),r.men[0])>Hn.reach&&mt(s,t.blocks))return(!k(e).some(o=>o.route.length)||A(e.goal,s)>2)&&ft(e,s,t.blocks),i.approach=r.id,!0}if(i.approach=void 0,(i.nextWork??0)>t.time)return!1;if(i.nextWork=t.time+5,t.supply?.nodes.some(s=>s.owner===e.team&&!s.contested&&A(ee(e),s)<3.5)){const s=ee(e),o=F(s.x,s.z+(e.team?1:-1)*4.5);if(!Sp(t,e,o))return!0}return!1}const Tp=7,rf=20,Sg=20,zc=18,Ap=70,sf=["Липкая граната","Фаустпатрон","Граната РПГ-43"];function Rp(t,e){return t.winner<0&&t.tutorial<0&&(t.mechanized||t.squads.some(n=>!!n.vehicle))&&!e.vehicle&&!e.mg&&!e.mortar&&!e.atGun&&!e.engineer?.job&&e.house==null&&e.carrier==null&&e.boarding==null&&k(e).length>0}function Ml(t,e){if(!Rp(t,e))return"Приказ недоступен этому отряду";if(e.stress>=.75)return"Отряд подавлен";if((e.nextAntiTank??0)>t.time)return"ПТ-приказ восстанавливается";const n=t.supply?.teams[e.team];if(n&&n.ammo<rf)return"Не хватает боеприпасов"}function Cp(t,e,n){const i=n.men[0];if(!n.vehicle||n.team===e.team||i.hp<=0)return;let r,s=Tp;for(const o of k(e)){const a=A(o,i);a>s||r&&a===s||!pt(o,i,t.blocks)||(r=o,s=a)}return r}function Pp(t,e,n){const i=Ml(t,e);if(i)return i;const r=n?.vehicle,s=n?.men[0];if(!n||!s||!r||n.team===e.team||s.hp<=0)return"Выберите вражескую машину";const o=Cp(t,e,n);if(!o)return"Машина вне дальности или за преградой";e.nextAntiTank=t.time+Sg;const a=t.supply?.teams[e.team];a&&(a.ammo-=rf),o.alert=3.5,o.kick=1,o.cool=Math.max(o.cool,.8),o.angle=Math.atan2(s.x-o.x,s.z-o.z),s.hp=Math.max(0,s.hp-zc),s.hit=.45,r.repair=!1,s.hp>0&&s.hp<=Ap&&(r.engine=!0),s.hp===0&&(r.speed=0,s.route=[]);const l=Ic(o),c=F(s.x,s.z);_e(e)===1&&t.shots.push({from:l,to:c,kind:"rocket",muzzle:go(o),age:0,hit:!0}),t.shots.push({from:c,to:c,kind:"impact",age:0,hit:!0}),e.xp+=2}function Eg(t,e){if(!(e.team===t.player||t.level<2||Ml(t,e))){for(const n of t.side(1-e.team))if(n.vehicle&&!n.vehicle.engine&&n.men[0].hp<=Ap+zc&&n.men[0].hp>zc&&!Pp(t,e,n))return}}function Ip(t){return F(0,t.player?-12:12)}function wg(t){const e=Va(t.player,t.squads.length,0,t.player?-30:30,"carrier",t.armies[t.player]);t.squads.push(e),t.transportCourse={step:0,infantry:t.player*2,carrier:e.id},t.tutorial=0,t.level=0}function Tg(t){const e=t.transportCourse;if(!e||e.step===0||e.step===6)return;const n=t.squads[e.infantry],i=t.squads[e.carrier],r=i.vehicle;if(!k(i).length||!n.men.some(o=>o.hp>0))return;e.step===1&&n.boarding===i.id&&(e.step=2),e.step===2&&(n.carrier===i.id?e.step=3:n.boarding==null&&(e.step=1));const s=Ip(t);if(e.step===3||e.step===4){if(r.passenger!==n.id){e.step=1;return}e.step===3&&A(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=A(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===n.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||A(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&n.carrier==null&&r.passenger==null&&A(ee(n),s)<8&&(e.step=6,t.tutorial=2)}function vo(t,e){const n=t.player?-1:1,i=e==="hull"?F(-6,9):e==="reverse"?F(5,18):F(-2,11);return F(i.x*n,i.z*n)}function Ag(t){const e=t.squads.find(i=>i.team===t.player&&i.vehicle),n=e.men[0];n.x=0,n.z=t.player?-14:14,e.goal=F(n.x,n.z),t.armorCourse={step:0,unit:e.id},t.tutorial=0,t.level=0}function Bl(t,e,n,i){const r=t.armorCourse,s=n==="hull"?1:n==="reverse"?3:5;r?.unit===e&&r.step===s&&A(i,vo(t,n))<2&&r.step++}function Rg(t){const e=t.armorCourse;if(!e||e.step===0||e.step===7)return;const n=t.squads[e.unit],i=n.vehicle,r=n.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=vo(t,"hull");e.step=Math.abs(dn(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=A(r,vo(t,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(t.shells.some(s=>s.team===t.player&&A(s.from,r)<1&&A(s.to,vo(t,"fire"))<2)?(e.step=7,t.tutorial=2):e.step=5)}}const Ps=.62,of=1.06;function Cg(t,e,n){if(!t.mg||t.retrieval||t.setup<=0||t.house!=null||t.boarding!=null||t.carrier!=null||t.bounding)return;const i=t.men[t.gunner];if(!i||i.hp>0||i.port)return;const r=t.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>A(i,o)-A(i,a))){const o=A(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const h=F(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!mt(h,e,.25)||n.some(f=>f.vehicle&&A(f.men[0],h)<1.85)){l=!1;break}}if(l){mi(t),t.gunner=t.men.indexOf(s),t.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[F(i.x,i.z)];return}}}function Pg(t,e){const n=t.retrieval;if(!n)return;const i=t.men[t.gunner];if(n.lifting||(n.left-=e),!i||i.hp<=0||t.men.filter(r=>r.hp>0).length<2||t.house!=null||t.boarding!=null||n.left<=0){i&&(i.route=[]),mi(t);return}if(A(i,n)>.16){(!i.route.length||n.lifting)&&mi(t);return}i.route=[],i.walk=0,n.lifting||(i.angle=n.angle),n.lifting=!0}function Lp(t,e,n){const i=Math.ceil(A(t,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!mt(F(t.x+(e.x-t.x)*s,t.z+(e.z-t.z)*s),n,.18))return!1}return!0}function Dp(t,e,n){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==n.team||!k(e).length||n.house!=null||n.vehicle||n.atGun||!k(n).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(t.squads.some(s=>s!==n&&s.boarding===e.id))return"Уже идёт посадка";if(n.stress>.75)return"Отряд подавлен";const r=e.men[0];return e.marchContact=void 0,r.route=[],e.goal=F(r.x,r.z),i.reverse=!1,ft(n,F(r.x,r.z),t.blocks),n.boarding=e.id,n.deadline=t.time+24,""}function af(t,e){const n=e.vehicle;if(n?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=t.squads[n.passenger];if(!r&&(Math.abs(n.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=t.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let h=0;h<20&&a.length<o.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,p=F(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!mt(p,t.blocks,.32)||!Lp(i,p,t.blocks)||a.some(d=>A(d,p)<.96)||l.some(d=>d.vehicle?A(d.men[0],p)<qe(d.vehicle.kind)+.45:k(d).some(v=>A(v,p)<.88))||a.push(p)}return!r&&a.length<o.length?"Нет места для высадки":(delete n.passenger,delete n.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=ee(s),"")}function gh(t){for(const e of t.squads){if(e.boarding!=null){const r=t.squads[e.boarding],s=r?.vehicle;if(!s||!k(r).length||!k(e).length||s.passenger!=null||s.repair||t.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of k(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!k(e).every(a=>A(a,o)<4.3&&Lp(a,o,t.blocks)))continue;s.riders=k(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const n=t.squads[e.carrier],i=n.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&af(t,n)}}function Ig(t,e){const n=t.contacts(e),i=e?-1:1,r=Oe(t.blocks),s=t.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){if(l.engineer&&nf(t,l,n))continue;if(l.atGun){Ju(t,l,n);continue}if(l.mortar){tf(t,l,n);continue}const c=ee(l),h=d=>A(ee(d),c)-(d.vehicle&&l.vehicle?18:0)+(d.vehicle&&!l.vehicle?6:0),f=n.slice().sort((d,v)=>h(d)-h(v))[0],p=r.id==="crossing"?[F(0,i*2),F(0,-i*19),F(20,-i*23),F(23,0),F(20,i*24),F(0,i*28),F(-24,i*23),F(-23,0),F(-23,-i*22),F(-3,-i*30)]:[F(0,i*2),F(0,-i*r.hub),F(r.crossings[2],-i*(r.hub+6)),F(r.crossings[2],0),F(r.crossings[2],i*r.hub),F(0,i*(r.base-2)),F(r.crossings[0],i*r.hub),F(r.crossings[0],0),F(r.crossings[0],-i*r.hub),F(0,-i*r.base)];if(!(l.vehicle?.coverMove&&Ba(t,l,n))){if(t.level>0&&it(t.armies[e]).penetration<it(t.armies[1-e]).penetration&&t.time<40&&l.vehicle&&c.z*i>-8&&(!f||A(c,ee(f))>it(_e(l),l.vehicle?.kind).range)){const d=F(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(A(l.goal,d)>1||!k(l)[0].route.length)&&ft(l,d,t.blocks);continue}if(f){if(Ba(t,l,n))continue;l.target=f.id;const d=ee(f),v=l.vehicle?it(_e(l),l.vehicle?.kind).range:f.vehicle?9:Ns[_e(l)].range,_=A(c,d),u=(!l.vehicle&&f.vehicle?k(l).slice(0,1):k(l)).some(m=>k(f).some(x=>A(m,x)<v&&pt(m,x,t.blocks)));if(!l.vehicle&&t.level>0&&a===1&&_>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const m=F(c.x<0?r.crossings[0]:r.crossings[2],-i*12);A(l.goal,m)>2&&ft(l,m,t.blocks);continue}if(t.level>0&&!l.vehicle&&a===0&&o&&t.time<23&&_>19&&(A(c,ee(o))>6||n.some(m=>m.vehicle&&m.men[0].hp>45))){for(const m of k(l))m.route=[];l.goal=c;continue}if(u&&_<v+1){for(const m of k(l))m.route=[];l.goal=c}else{const m=l.vehicle&&t.level>0&&t.time<80?F(d.x+(c.x-d.x)*.46,d.z+(c.z-d.z)*.46):d;(A(m,l.goal)>3||!k(l).some(x=>x.route.length))&&ft(l,m,t.blocks),l.target=f.id}}else k(l).some(d=>d.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),ft(l,p[l.patrol%p.length],t.blocks),l.patrol++)}}}function Lg(t,e,n){const i=e.vehicle,r=k(e)[0],s=i?.coverMove,o=t.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(t.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<On.repair.fuel||wn(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=qe(i.kind),c=br(t.blocks,i.kind),h=[...t.squads.filter(u=>u!==e&&u.team===e.team),...n],f=u=>{if(!mt(u,c,l)||t.shells.some(x=>x.kind==="barrage"&&x.age>0&&A(u,x.from)<An+1)||h.some(x=>x.vehicle&&A(u,x.men[0])<l+qe(x.vehicle.kind)+.3))return!1;const m=[u,F(u.x+l+.4,u.z),F(u.x-l-.4,u.z),F(u.x,u.z+l+.4),F(u.x,u.z-l-.4)];return!n.some(x=>{const y=x.vehicle&&it(_e(x),x.vehicle.kind);return y&&y.penetration<=0?!1:k(x).some(M=>A(u,M)<(y?y.range+2:$i+1.5)&&m.some(b=>pt(b,M,t.blocks)))})},p=u=>{let m=r,x=0;if(!f(m))return!1;for(const y of u){if(x+=A(m,y),x>40)return!1;const M=Math.ceil(A(m,y)*2);for(let b=1;b<=M;b++)if(!f(F(m.x+(y.x-m.x)*b/M,m.z+(y.z-m.z)*b/M)))return!1;m=y}return!0},d=u=>f(u)&&!h.some(m=>!m.vehicle&&k(m).some(x=>A(u,x)<l+.5));if(s.service)return s.until>t.time&&A(e.goal,s.point)<1.3&&wn(o,e.team,s.point)&&d(s.point)&&p(r.route)&&(r.route.length||i.traffic||A(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=t.time||A(r,s.point)>1.5||A(e.goal,s.point)>1.3||(s.serviceAfter??0)>t.time)return!1;s.serviceAfter=t.time+5;const _=[Rn(o)[e.team],...o.nodes.filter((u,m)=>Ot(o,e.team,m))].flatMap(u=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([m,x])=>F(u.x+m,u.z+x))).filter(u=>A(r,u)<=40&&wn(o,e.team,u)&&d(u)).sort((u,m)=>A(r,u)-A(r,m)),g=it(_e(e),i.kind);for(const u of _.slice(0,4)){const m=Pi(r,u,t.blocks,i.kind,l,40);if(!m.length||A(m.at(-1),u)>.1||!p(m))continue;const x=Math.cos(Math.atan2(m[0].x-r.x,m[0].z-r.z)-r.angle)<-.5;let y=0,M=0,b=r.angle,w=r;for(const S of m){y+=A(w,S);const E=Math.atan2(S.x-w.x,S.z-w.z)+(x?Math.PI:0);M+=Math.abs(dn(E-b))/(g.turn*(i.tracks?.42:1)),b=E,w=S}const P=Math.max(8,6+y/(g.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(x?.53:1))+M);if(!(y>40||P>40))return ft(e,u,t.blocks),i.reverse=x,i.coverMove={...s,point:{...e.goal},until:t.time+P,service:!0},!0}return!1}function Gl(t,e,n,i){const r=t.supply.nodes[e],s=t.supply.nodes[n],o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a);return l>.1?F(r.x+o*i/l,r.z+a*i/l):F(r.x,r.z)}function Up(t,e,n,i){const r=t.supply,s=Oe(t.blocks),o=k(e),a=r?.nodes[i];if(t.level!==2||!r||!s.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||o.length<3||e.stress>.65||e.morale<.35||!Ot(r,e.team,e.team))return!1;const l=ee(e);if(A(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=$u(t,a,n,o);if(!c.length)return!1;const h=o[0],f=c.find(M=>A(h,M.men[0])<=$i&&h.cool<=.5&&pt(h,M.men[0],t.blocks)&&it(_e(M),M.vehicle.kind).armor[Xs(M.men[0],h)]<ml*(ei.min+ei.width));if(f){vn(e);for(const M of o)M.route=[];return e.goal=l,e.target=f.id,!0}const p=[...t.squads.filter(M=>M!==e&&M.team===e.team),...n],d=zs([...t.blocks,...p.filter(M=>M.vehicle&&(M.team!==e.team||M.men[0].walk<.1)).map(M=>({x:M.men[0].x,z:M.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],s.id),v=t.shells.filter(M=>M.kind==="barrage"&&M.age>0).map(M=>M.from),_=M=>!v.some(b=>A(b,M)<An+1),g=M=>_(M)&&c.every(b=>A(M,b.men[0])>it(_e(b),b.vehicle.kind).range+1||!pt(M,b.men[0],t.blocks)),u=r.nodes[e.team],m=Math.atan2(u.x-l.x,u.z-l.z),x=[l];for(const M of[0,-.6,.6,-1.2,1.2])for(const b of[6,10,14,18])x.push(F(l.x+Math.sin(m+M)*b,l.z+Math.cos(m+M)*b));const y=x.filter(M=>mt(M,d,1.7)&&g(M)).sort((M,b)=>A(l,M)-A(l,b));for(const M of y.slice(0,2)){const b=p.filter(S=>!S.vehicle).flatMap(k).map(S=>({...F(S.x,S.z),clearance:.9})),w=ef(e,M,t.blocks,b),P=[];for(const{m:S,dest:E}of w){if(!g(E)||!mt(E,d))break;const L=pi(S,E,d,.32,28),I=L.at(-1)??S;if(A(I,E)>.75||!g(I))break;let U=S,B=!0;for(const q of L){const W=Math.max(1,Math.ceil(A(U,q)*2));for(let J=1;J<=W;J++){const Y=F(U.x+(q.x-U.x)*J/W,U.z+(q.z-U.z)*J/W);if(!mt(Y,d)||!_(Y)||c.some(se=>pt(Y,se.men[0],t.blocks)&&A(Y,se.men[0])<A(S,se.men[0])-1.5)){B=!1;break}}if(!B)break;U=q}if(!B)break;P.push({m:S,route:L})}if(P.length===o.length){vn(e),e.goal=F(M.x,M.z),e.target=-1;for(const{m:S,route:E}of P)S.route=E;return e.regroupUntil=t.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:t.time+22}),Zu(t,e,n),!0}}return!1}const vh=new WeakMap;function Dg(t,e){let n=vh.get(t);return(!n||n.time!==t.time||n.used.has(e))&&(n={time:t.time,used:new Set,contacts:[0,1].map(i=>t.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==t.time).map(s=>({...s}))})).filter(r=>r.men.length))},vh.set(t,n)),n.used.add(e),n.contacts[e]}function Ug(t,e,n,i,r){const s=t.supply,o=e.team,a=o?-1:1;if(!t.level||!Ot(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=_=>_.fordTask&&_.fordTask.until>t.time&&_.house==null&&_.boarding==null&&k(_).length>=3&&s.nodes[_.fordTask.index].owner!==o,c=e.vehicle,h=c?n.filter(_=>l(_)&&!r.has(_.fordTask.index)).sort((_,g)=>A(ee(e),s.nodes[_.fordTask.index])-A(ee(e),s.nodes[g.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,p=s.nodes[f],d=f>=5?$u(t,p,i,k(h))[0]:Ga(t,p,i),v=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||A(ee(e),p)>25)return;if(r.add(f),d){const _=ee(d);return A(_,ee(e))<it(_e(e),c.kind).range-.4&&pt(_,ee(e),t.blocks)?(e.men[0].route=[],e.goal=ee(e),{index:f,target:d.id}):{index:f,point:f>=5?Gl(t,f,o,6):F(p.x,a*6),target:d.id}}return{index:f,point:f>=5?Gl(t,f,o,v?8:1.5):F(p.x,a*(v?8:1.5))}}if(d){if(f>=5){if(!Up(t,e,i,f)&&A(e.goal,p)<5){for(const _ of k(e))_.route=[];e.goal=ee(e)}return{index:f}}if(A(e.goal,p)<5&&!Dc(t,e,i,p)){for(const _ of k(e))_.route=[];e.goal=ee(e)}return{index:f}}return v?{index:f}:e.stress>.55?{index:f}:{index:f,point:f>=5?Gl(t,f,o,1.1):F(p.x,a*1.1)}}function zp(t,e){if(!t.supply||!t.breakthrough||!t.level||t.time>=14)return"bridge";const n=t.supply.teams[e];if(!n.opening){const i=(Math.imul(t.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;n.opening=i<.34?"bridge":i<.67?"screen":"flank"}return n.opening}function zg(t,e){const n=e.team,i=t.supply;if(!i||e.id!==n*2||e.vehicle||e.house!=null||!Ot(i,n,n)||e.stress>.45)return;const r=zp(t,n),s=n?-1:1;if(r==="screen"&&t.time<8){const o=Oe(t.blocks).id==="crossing"?t.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):t.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<Oe(t.blocks).hub).sort((a,l)=>A(a,F(0,s*10))-A(l,F(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=n?2:4,a=i.nodes[o];if(a.owner!==n&&!a.contested)return{point:a,index:o}}}function Np(t,e,n,i){const r=n.length?n.reduce((s,o)=>A(s,t)<=A(o,t)?s:o):F(t.x,t.z+(e?5:-5));return bo(t,r,i)}function ko(t,e){const n=[];for(const i of e)if(!(i.team!==t[0]?.team||t.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,qe(i.vehicle.kind)+.5);n.push({...F(s.x,s.z),clearance:o}),s!==r&&n.push({...F(r.x,r.z),clearance:o})}else for(const r of k(i)){const s=r.route.at(-1)??r;n.push({...F(s.x,s.z),clearance:s===r?.82:.95})}return n}function Fp(t,e,n,i,r=[]){const s=Array.isArray(t)?t:[t];if(!lf(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>Oe(n).bound||n.some(a=>a.hp>0&&a.kind==="house"&&di(e,a)))return;const o=ko(s,r);return s.flatMap((a,l)=>ef(a,kp(a,e,l,n),n,o).map(({dest:c})=>({squad:a.id,dest:c,quality:Np(c,a.team,i,n)})))}function lf(t){return t.length>0&&t.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&k(e).length>0)}function kp(t,e,n,i){if(n===0||i.some(l=>l.kind==="wall"&&l.hp>0&&A(l,e)<3.8))return e;const r=ee(t).z-e.z,s=Math.abs(r)>1?Math.sign(r):t.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*n;return Math.abs(a)<=Oe(i).bound?F(e.x,a):F(e.x,e.z-s*o*n)}function xh(t,e,n,i=[]){const r=ko(t,i);t.forEach((s,o)=>ft(s,kp(s,e,o,n),n,s.byRush,r))}function Ng(t){const e=new Map;for(const n of t.shells)n.kind==="barrage"&&n.age>0&&e.set(`${n.from.x}/${n.from.z}`,n.from);return[...e.values()]}function Fg(t,e,n){const i=ee(e),r=An+(e.vehicle?.passenger!=null?6.5:0),s=n.reduce((d,v)=>!d||A(i,v)<A(i,d)?v:d,void 0);if(!t.level||!s||A(i,s)>=r)return!1;const o=d=>n.every(v=>A(d,v)>r),a=e.vehicle?qe(e.vehicle.kind):.32,l=e.vehicle?br(t.blocks,e.vehicle.kind):t.blocks;if(!e.vehicle?.repair&&k(e).every(d=>{const v=d.route.at(-1)??d;return o(v)&&mt(v,l,a)}))return!0;const c=ko([e],t.squads),h=c.map(d=>({...d,clearance:(d.clearance??.95)+(e.vehicle?a:0)})),f=Math.atan2(i.x-s.x,i.z-s.z),p=[];for(const d of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let v=0;v<16;v++){const _=f+v*Math.PI/8,g=F(Math.round(s.x+d*Math.sin(_)),Math.round(s.z+d*Math.cos(_)));o(g)&&mt(g,l,a)&&!pl(g,h)&&p.push(g)}p.sort((d,v)=>A(i,d)-A(i,v));for(const d of p.slice(0,8)){const v=pi(i,d,l,a);if(!(!v.length||A(v.at(-1),d)>.01))return ft(e,d,t.blocks,!1,[...c,...n.map(_=>({..._,clearance:An+.25}))]),!0}return e.vehicle&&(ft(e,i,t.blocks),e.men[0].route=[]),!0}function Hl(t){const e=t.vehicle;return t.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function Op(t,e,n,i){const r=t.nodes[i];return i>=2&&r.z*(n?-1:1)>0&&r.owner!==n&&!r.contested&&e.some(([s,o])=>s===i&&Ot(t,n,o)||o===i&&Ot(t,n,s))}function Bp(t,e){return F(t.x,t.z+e*1.1)}function _h(t,e,n){const i=t.supply,r=e.team,s=r?-1:1,{links:o}=Oe(t.blocks),a=ee(e);if(!o)return F(i.nodes[2].owner!==r?i.nodes[2].x:i.nodes[4].x,s*5);const l=i.nodes.filter((c,h)=>Op(i,o,r,h)).sort((c,h)=>A(a,c)-A(a,h));for(const c of l){const h=Bp(c,s);if(n.some(p=>A(p,h)<.01))continue;const f=Pi(a,h,t.blocks,"carrier",qe("carrier"));if(f.length&&A(f.at(-1),h)<1.5)return h}}function kg(t,e){Wg(t,e);const n=t.supply,i=n.teams[e],r=t.side(e),s=e?-1:1,o=Dg(t,e);zp(t,e);const a=r.filter(u=>u.vehicle),l=r.filter(u=>!u.vehicle&&!u.mortar&&!u.atGun),c=(r.some(u=>u.mortar)?Nt.ammo*3:0)+(r.some(u=>u.atGun)?wt.ammo*3:0);if(t.level>0&&i.ammo>=On.barrage.ammo+c&&(i.nextBarrage??0)<=t.time){const u=o.flatMap(k),m=r.flatMap(k),x=u.filter(y=>y.walk<.35&&!m.some(M=>A(y,M)<An+.2)).map(y=>({m:y,count:u.filter(M=>A(y,M)<4&&M.walk<.35).length})).sort((y,M)=>M.count-y.count)[0];x&&x.count>=4&&Kt(t,e,"barrage",void 0,x.m)}if(!i.queue&&t.level>0&&a.length===1&&l.length>=2&&i.produced===0){const u=(Math.imul(t.seed^e*9973,48271)>>>0)%3,m=o.some(y=>y.vehicle)?"light":["carrier","light","scout"][u],x=!Ot(n,e,e)||a[0].men[0].hp<70||Hl(a[0])?On.repair.fuel:0;i.fuel-On[m].fuel>=x?Kt(t,e,m):i.fuel-On.scout.fuel>=x&&Kt(t,e,"scout")}if(!i.queue&&t.level&&a.length===1&&l.length>=2&&l.some(u=>A(ee(u),Rn(n)[e])<11)&&i.produced>0&&Kt(t,e,"carrier"),i.queue||t.level>0&&t.time>30&&l.length>=2&&i.ammo>=wt.ammo*3&&o.some(u=>u.vehicle)&&!t.squads.some(u=>u.team===e&&u.atGun&&u.men.some(m=>m.hp>0))&&Kt(t,e,"atGun"),i.queue||t.level>0&&t.time>30&&l.length>=2&&!t.squads.some(u=>u.team===e&&u.engineer&&u.men.some(m=>m.hp>0))&&(a.some(u=>u.men[0].hp<90&&wn(n,e,u.men[0]))||t.time>65)&&i.men>=On.engineer.men+20&&Kt(t,e,"engineer"),!i.queue){const u=t.level>0&&!a.length&&l.length>=2,m=u&&i.fuel>48&&Ot(n,e,4)&&l.length>=3;if(!(u&&(t.breakthrough||o.some(y=>y.vehicle))&&!Kt(t,e,Tm(t.armies[e])))&&(!u||Kt(t,e,"armor")&&!m)){const y=t.level>0&&l.length>=2&&!t.squads.some(b=>b.team===e&&b.mg&&b.men.some(w=>w.hp>0))&&o.some(b=>!b.vehicle),M=t.level>0&&t.time>35&&i.ammo>=30&&l.some(b=>b.mg)&&o.some(b=>!b.vehicle)&&!r.some(b=>b.mortar);Kt(t,e,y?"mg":M?"mortar":"infantry")}}t.level&&r.some(u=>u.stress>.6||u.morale<.35)&&Kt(t,e,"rally"),t.level&&l.length>=3&&i.ammo>60&&Kt(t,e,"drill");const h=Ng(t),f=new Set(r.filter(u=>Fg(t,u,h)).map(u=>u.id)),p=new Map;for(const u of r.filter(m=>m.atGun))f.has(u.id)||(k(u).length<u.men.length&&wn(n,e,ee(u))&&Kt(t,e,"replace",u),Ju(t,u,o));for(const u of r.filter(m=>m.mortar))f.has(u.id)||(k(u).length<u.men.length&&wn(n,e,ee(u))&&Kt(t,e,"replace",u),tf(t,u,o));const{links:d}=Oe(t.blocks),v=a.filter(u=>u.vehicle?.kind==="carrier");for(const u of v){if(f.has(u.id))continue;const m=ee(u),x=d?v.filter(b=>b!==u&&!f.has(b.id)&&t.time<b.holdUntil&&(b.vehicle.passenger!=null||l.some(w=>w.boarding===b.id&&t.time<w.deadline))).map(b=>b.goal):[],y=u.vehicle.passenger;if(y!=null){const b=o.some(w=>A(m,ee(w))<13);if(d&&!b&&t.time<u.holdUntil){const w=n.nodes.findIndex((P,S)=>S>=2&&P.z*s>0&&A(u.goal,Bp(P,s))<.01);if(w>=0&&!Op(n,d,e,w)){const P=_h(t,u,x);if(P){ft(u,P,t.blocks);continue}u.holdUntil=t.time}}if(b||A(m,u.goal)<4||t.time>=u.holdUntil){if(u.men[0].route=[],!af(t,u)&&b){const w=t.squads[y],P=ee(w);h.every(S=>A(P,S)>An+8)&&kl(t,w,o,P,!0)}}else u.men[0].route.length||ft(u,u.goal,t.blocks);continue}const M=l.find(b=>!f.has(b.id)&&A(ee(b),m)<11&&A(m,Rn(n)[e])<10&&b.boarding==null&&(!t.level||k(b).length>(b.mg?1:2)));if(M&&!l.some(b=>b.boarding===u.id)){const b=_h(t,u,x);if(b&&!Dp(t,u,M)){u.goal=b;const w=it(_e(u),"carrier").speed;u.holdUntil=t.time+(d?Math.max(32,24+A(m,b)/w*1.8):32)}}}const _=new Set;for(const u of l){const m=u.fordTask;m&&Zu(t,u,o),m&&(m.until<=t.time||n.nodes[m.index].owner===e||!Ot(n,e,e)||u.boarding!=null||u.house!=null||k(u).length<3)&&(m.until<=t.time&&(u.fordAvoid={index:m.index,until:t.time+10}),u.fordTask=void 0)}let g=!1;for(const u of[...l,...a]){let m=function(L){(u.vehicle?.traffic||u.marchContact)&&A(u.goal,L)<1.35||(A(u.goal,L)>1.35||!k(u).some(I=>I.route.length)&&A(x,L)>4.3)&&ft(u,L,t.blocks,t.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&k(u).length>=3&&A(x,L)>7&&o.length>0&&!t.shells.some(I=>I.kind==="barrage"&&I.age>0&&A(x,I.from)<An))};if(f.has(u.id)||u.boarding!=null||u.vehicle?.passenger!=null||l.some(L=>L.boarding===u.id)||(u.vehicle&&(u.vehicle.facing=void 0),u.engineer&&nf(t,u,o)))continue;const x=ee(u),y=o.slice().sort((L,I)=>A(x,ee(L))-A(x,ee(I)))[0];t.level&&wn(n,e,x)&&(!u.vehicle&&k(u).length<u.men.length&&Kt(t,e,"replace",u),u.vehicle&&(u.men[0].hp<64||Hl(u))&&Kt(t,e,"repair",u));const M=!u.vehicle&&k(u).length<=(u.mg?1:2);if(t.level&&r.length>1&&M&&u.house==null&&wn(n,e,x)){vn(u);for(const L of k(u))L.route=[];u.goal=x;continue}if(u.vehicle?.repair||Lg(t,u,o)||t.level&&u.stress>.65&&wn(n,e,x)&&k(u).length<3)continue;if(t.level&&r.length>1&&(u.vehicle?(u.men[0].hp<32||Hl(u)&&(!y||A(x,ee(y))>it(_e(u),u.vehicle.kind).range+2))&&i.fuel>=On.repair.fuel:M)&&!wn(n,e,x)){u.marchContact=void 0,m(n.nodes[e].owner===e&&!n.nodes[e].contested?n.nodes[e]:Rn(n)[e]),u.forceMarch=!0,u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&t.level&&u.boarding==null&&u.house==null&&k(u).length>=2){const L=Er(u),I=o.find(U=>!U.vehicle&&k(U).some(B=>A(L,B)<22.5&&pt(L,B,t.blocks)));if(I){for(const B of k(u))B.route=[];vn(u),u.goal=x,u.target=I.id;const U=k(I).filter(B=>A(L,B)<22.5&&pt(L,B,t.blocks));U.some(B=>ks(u.axis,L,B))||Oa(u,U[0]);continue}}if(Ba(t,u,o))continue;if(t.level&&u.vehicle?.kind==="heavy"){const L=o.filter(I=>I.vehicle?.kind==="destroyer"&&pt(x,ee(I),t.blocks)).sort((I,U)=>A(x,ee(I))-A(x,ee(U)))[0];if(L){const I=ee(L),U=A(x,I),B=it(_e(u),"heavy").range-5;U>B+.5?ft(u,F(I.x+(x.x-I.x)*B/U,I.z+(x.z-I.z)*B/U),t.blocks):(u.men[0].route=[],u.goal=x),u.vehicle.facing=Math.atan2(I.x-x.x,I.z-x.z),u.target=L.id;continue}}if(u.vehicle?.kind==="destroyer"){const L=o.filter(I=>I.vehicle&&pt(x,ee(I),t.blocks)).sort((I,U)=>A(x,ee(I))-A(x,ee(U)))[0];if(L){const I=ee(L),U=A(x,I);if(U>.1&&U<it(_e(u),"destroyer").range+2){const B=it(_e(u),"destroyer").range-.8;U<B-1.1?(m(F(x.x+(x.x-I.x)*(B-U)/U,x.z+(x.z-I.z)*(B-U)/U)),u.vehicle.reverse=!0):U<=B+.6?(u.men[0].route=[],u.goal=x):ft(u,F(I.x+(x.x-I.x)*B/U,I.z+(x.z-I.z)*B/U),t.blocks),u.target=L.id;continue}}}if(u.id===4+e&&u.vehicle&&(g||t.breakthrough&&t.level&&t.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&Ot(n,e,e)&&l.some(L=>L.house==null&&L.boarding==null&&!L.mg&&L.stress<=.45&&k(L).length>=3&&A(L.goal,n.nodes[3])<7))){m(F(-s*2,s*10));continue}if(t.time<u.regroupUntil&&Ot(n,e,e))continue;const b=Ug(t,u,l,o,_);if(b){b.point&&m(b.point),b.target!=null&&(u.target=b.target),p.set(b.index,(p.get(b.index)??0)+1);continue}if(t.level&&!u.vehicle&&!u.mg&&u.house==null&&Ot(n,e,e)&&k(u).length>=3){const L=n.nodes.find((I,U)=>(U===2||U===4)&&I.owner===e&&A(I,x)<5.5&&Ga(t,I,o));if(L){const I=n.nodes.indexOf(L);p.set(I,(p.get(I)??0)+1);const U=Ga(t,L,o),B=k(u)[0];if(A(B,ee(U))<=$i&&pt(B,ee(U),t.blocks)){vn(u);for(const q of k(u))q.route=[];u.goal=x,u.target=U.id}else m(F(L.x,s*2.7));continue}}const w=zg(t,u);if(w){if(w.index!==3&&Dc(t,u,o,w.point))continue;w.index===3&&(g=!0),p.set(w.index,(p.get(w.index)??0)+1),(w.index===3||A(x,w.point)<7||!kl(t,u,o,w.point))&&m(w.point);continue}let P=-1/0,S=3;n.nodes.forEach((L,I)=>{let U=0;I===e?U=Ot(n,e,I)?-30:100:I===1-e?U=t.level===2&&n.nodes.slice(2).filter(q=>q.owner===e).length>=2&&L.owner!==e?35:-50:(U=L.owner===e?4:L.owner===-1?32:40,u.vehicle?.kind==="scout"&&I!==3&&(U+=10),I===3&&(U+=t.level?5:14),t.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&I===3&&L.owner===-1&&l.some(q=>A(q.goal,L)<7)&&(U+=12),Sa(n,I)==="fuel"&&!a.length&&(U+=6),t.level===2&&I!==3&&Math.sign(L.x)===Math.sign(x.x)&&Math.abs(x.x)>3&&(U+=5),t.level===2&&Sa(n,I)==="ammo"&&i.ammo<25&&(U+=5),t.level===2&&L.owner===e&&o.some(q=>A(ee(q),L)<10)&&(U+=21),u.vehicle&&l.some(q=>A(q.goal,L)<7)&&!a.some(q=>q!==u&&A(q.goal,L)<8)&&(U+=t.level?20:0));const B=Oe(t.blocks).links;if(B&&L.owner!==e&&I>=2){const q=B.some(([W,J])=>W===I&&Ot(n,e,J)||J===I&&Ot(n,e,W));U+=q?22:-18,Sa(n,I)==="victory"&&(U+=8)}L.contested&&(U+=13),u.fordAvoid?.index===I&&u.fordAvoid.until>t.time&&(U-=100),U-=A(L,x)*.51*Math.min(1,144/Oe(t.blocks).extent),U-=(p.get(I)??0)*(t.level?24:11),t.level===2&&(U-=o.filter(q=>A(ee(q),L)<8).length*3),A(u.goal,L)<4.5&&(U+=7),U>P&&(P=U,S=I)}),p.set(S,(p.get(S)??0)+1);const E=n.nodes[S];(S===2||S===4)&&Dc(t,u,o,E)||Up(t,u,o,S)||og(t,u,o,E)||kl(t,u,o,E)||(u.vehicle&&S>=2&&l.some(L=>A(L.goal,E)<7)&&E.owner!==1-e?m(F(E.x,E.z+s*6)):m(F(E.x+s*(p.get(S)-1)*1.5,E.z+s*1.1)),y&&(u.target=o.find(L=>L.vehicle&&u.vehicle)?.id??y.id))}}function bo(t,e,n){const i=t.port;if(i){const s=n[i.index];if(s?.hp>0&&(e.z-t.z)*i.sign>0)return s.hp>130?.76:.48}let r=A(t,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=F(t.x+s*(e.x-t.x)/r,t.z+s*(e.z-t.z)/r);for(let a of dl(o,n,.08))if(di(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function Wn(t,e,n){return e.some(i=>k(i).some(r=>A(r,t)<Xu(i.vehicle?.kind)&&pt(r,t,n)))}class cf{constructor(e,n=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=Oe(e).id){this.blocks=e,this.player=n,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,zs(e,c);const h=Oe(e);for(const f of this.squads){const d=(f.team?-1:1)*(h.hub+(f.id%2?7:4)),v=d-f.men[0].z;for(const _ of f.men)_.z+=v;f.goal.z=d,f.army=l[f.team];for(const _ of f.men)_.ammo=Ns[f.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=xg(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(Va(0,4,4,h.hub+5,a?"destroyer":"armor",l[0]),Va(1,5,-4,-h.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[wi(0,0,19,0),wi(0,-5,22,1),wi(1,0,-19,2),wi(1,5,-22,3)];side(e){return this.squads.filter(n=>n.team==e&&k(n).length)}contacts(e){const n=this.side(e);return this.side(1-e).map(i=>({...i,men:k(i).filter(r=>Wn(r,n,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&Wn(i.retrieval,n,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,n){return k(e).some(i=>Wn(i,this.side(n),this.blocks))}think(e){if(this.annihilation)return Ig(this,e);if(this.supply)return kg(this,e);let n=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.engineer&&nf(this,o,n))continue;if(o.atGun){Ju(this,o,n);continue}if(o.mortar){tf(this,o,n);continue}if(o.vehicle){eg(this,o);continue}let a=ee(o),l=n.slice().sort((f,p)=>A(ee(f),a)-A(ee(p),a))[0],c=!1,h=F(0,r*1.6);this.level&&s>0&&(h=F(-6*r,6*r)),this.level&&s===0&&this.time<4&&(h=F(1*r,5*r)),s>0&&this.level&&l&&k(o).length<=2&&i.length>1&&this.time<36?(h=F(0,r*(Oe(this.blocks).hub+3)),c=!0):this.level==2&&l&&s>0&&this.time<30&&bo(ee(l),a,this.blocks)>0?h=F(Oe(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(h=F(2*r,r*2)),c&&(o.marchContact=void 0),!(o.marchContact&&A(o.goal,h)<1.1)&&(A(o.goal,h)>1.1||!k(o).some(f=>f.route.length)&&A(a,h)>3)&&ft(o,h,this.blocks),c&&(o.forceMarch=!0),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),ug(this);for(const s of ag(this.squads,this.blocks,e))this.revision++,this.shots.push({from:F(s.x,s.z),to:F(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});hh(this),gh(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(Qm(this,s),!1)),hh(this);const n=Math.round(this.time*20)%2;for(let s of[...this.side(n),...this.side(1-n)]){if(s.vehicle){k(s).length&&Jm(this,s,e);continue}if(Wm(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.engineer?.job)continue;if(s.atGun){sg(this,s,e);continue}if(s.mortar){dg(this,s,e);continue}Eg(this,s),s.mg&&(Cg(s,this.blocks,this.squads),Pg(s,e));const o=Fm(s,e),a=this.side(1-s.team).map(l=>({f:l,men:k(l)}));for(let l of k(s)){const c=l===o,h=c?gl:Ns[_e(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,p,d;for(let{f:m,men:x}of a)for(let y of x){if(y.hp<=0||c&&!ks(s.axis,l,y))continue;let M=A(l,y),b=M-(s.target==m.id?35:0);m.vehicle&&(s.mg||l!==k(s)[0]||M>$i)||M<h.range&&b<f&&pt(l,y,this.blocks)&&(f=b,p=y,d=m)}if(!p||!d){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let v=p;if(l.angle=Math.atan2(v.x-l.x,v.z-l.z),d.vehicle){const m=lp(d,l,ml,29,this.random);this.shots.push({from:Ic(l),to:F(v.x,v.z),kind:"rocket",muzzle:go(l),age:0,hit:m}),m&&(s.xp+=2),l.cool=6;continue}let _=bo(v,l,this.blocks),g=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*A(l,v))*(1-.62*s.stress)*(1-_)*sp(v)*(1-.12*l.fatigue)*qm(s)*(c?.69:1),u=this.random()<g;if(v.alert=3.5,d.stress=Math.min(1,d.stress+(c?.108:.062)*(1-_)),u&&(v.hp-=h.damage*(1-_*.52),v.hit=.18,s.xp++),this.shots.push({from:Ic(l),muzzle:go(l),chest:go(v)-.1,to:F(v.x+(u?0:this.random()*2-1),v.z),age:0,hit:u}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=Pc);continue}l.cool=(h.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if(gh(this),yg(this,e),Hg(this,e),Tg(this),Rg(this),this.supply)return _g(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>k(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(k).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}const Ii={hq:{men:150,ammo:0,fuel:0,time:24,w:6,d:5,hp:700,requires:void 0},barracks:{men:100,ammo:0,fuel:0,time:20,w:6,d:5,hp:450,requires:void 0},support:{men:140,ammo:0,fuel:25,time:28,w:7,d:5,hp:500,requires:"barracks"},motor:{men:200,ammo:0,fuel:55,time:36,w:8,d:6,hp:650,requires:"support"}},Og=[{hq:"Командный пункт",barracks:"Казармы",support:"Центр поддержки",motor:"Танковый парк"},{hq:"Комендатура",barracks:"Пехотные казармы",support:"Оружейная рота",motor:"Бронетанковый цех"},{hq:"Полевой штаб",barracks:"Стрелковые казармы",support:"Батальон поддержки",motor:"Танковый завод"}],Xa=(t,e,n)=>Og[t.armies[e]][n];function So(t){if(t==="engineer")return"hq";if(t==="infantry"||t==="mg")return"barracks";if(t==="mortar"||t==="atGun")return"support";if(["scout","light","carrier","armor","destroyer","heavy"].includes(t))return"motor"}const Xn=(t,e)=>t.blocks[e.block]?.hp>0,Qr=(t,e)=>Xn(t,e)&&!t.blocks[e.block].unfinished;function Gp(t,e,n){return t.base?.facilities.find(i=>i.team===e&&i.kind===So(n)&&Qr(t,i))}const Hp=(t,e)=>t.base?.facilities.filter(n=>n.team===e&&n.queue).map(n=>n.queue)??[];function Bg(t,e,n){if(!t.base||!So(n))return"";const i=Gp(t,e,n);return i?i.queue?Xa(t,e,i.kind)+": очередь занята":"":"Нужно здание: "+Xa(t,e,So(n))}const uf=(t,e,n,i=1)=>{const r=t.supply.teams[e];for(const s of["men","ammo","fuel"])r[s]+=n[s]*i};function Vp(t,e,n){const i=t.base?.facilities[n];return!i||i.team!==e||!i.queue?"Очередь пуста":(uf(t,e,i.queue),i.queue=null,"")}function ff(t){if(t.base){for(const e of t.base.facilities)if(!Xn(t,e)){e.queue&&Vp(t,e.team,e.id);const n=e.builder==null?void 0:t.squads[e.builder];n?.engineer?.building===e.id&&(n.engineer.building=void 0),e.builder=void 0}}}function hf(t,e){return!t.base||!t.supply||t.winner>=0?"Строительство недоступно":!e?.engineer||!k(e).length?"Выберите инженеров":k(e).length<2?"Нужны два бойца":e.carrier!=null||e.boarding!=null||e.house!=null?"Сначала выйдите из дома или БТР":e.stress>=.65||k(e).some(n=>n.hit>0)?"Расчёт под огнём":e.engineer.job||e.engineer.building!=null?"Инженеры заняты":""}function yl(t,e,n){if(!t.base||!t.supply||t.winner>=0)return"Строительство недоступно";if(t.base.facilities.some(s=>s.team===e&&s.kind===n&&Xn(t,s)))return"Такое здание уже есть";if(t.base.facilities.filter(s=>s.team===e).length>=32)return"Лимит строительных площадок за бой";const i=Ii[n],r=t.supply.teams[e];return i.requires&&!t.base.facilities.some(s=>s.team===e&&s.kind===i.requires&&Qr(t,s))?"Сначала: "+Xa(t,e,i.requires):r.men<i.men?"Не хватает резервов":r.fuel<i.fuel?"Не хватает топлива":""}function df(t,e,n,i,r=!0){const s=Ii[n];return{...F(i.x,i.z),kind:"factory",w:s.w,d:s.d,hp:r?s.hp*.2:s.hp,facility:n,owner:e,unfinished:r}}function Nc(t,e,n,i,r=!1){const s=df(t,e,n,i),o=Oe(t.blocks),a=Rn(t.supply)[e];return!Number.isFinite(i.x+i.z)||Math.abs(i.x)+s.w/2+1>o.bound||Math.abs(i.z)+s.d/2+1>o.bound?"За границей карты":A(i,a)>26?"Стройте у своей базы: до 26 м":Math.abs(i.x)<5+s.w/2?"Оставьте центральный выезд свободным":[-1,0,1].some(c=>[-1,0,1].some(h=>hl(i.x+c*s.w/2,i.z+h*s.d/2,.5,o)))?"Нужна сухая земля":!r&&!Wn(i,t.side(e),t.blocks)?"Нужна видимая область":t.supply.nodes.some(c=>Math.hypot(Math.max(0,Math.abs(c.x-i.x)-s.w/2),Math.max(0,Math.abs(c.z-i.z)-s.d/2))<6)?"Не перекрывайте сектор":t.blocks.some(c=>c.hp>0&&Math.abs(c.x-i.x)<(c.w+s.w)/2+(c.kind==="factory"?3:.6)&&Math.abs(c.z-i.z)<(c.d+s.d)/2+(c.kind==="factory"?3:.6))?"Место занято":[...t.side(e),...t.contacts(e)].some(c=>k(c).some(h=>Math.hypot(Math.max(0,Math.abs(h.x-i.x)-s.w/2),Math.max(0,Math.abs(h.z-i.z)-s.d/2))<(c.vehicle?2.1:.7)))?"Отведите подразделение от площадки":""}function pf(t,e,n,i=!1){const r=Rn(t.supply)[e],s=e?-1:1;for(const o of[-3,-13,1,-21])for(const a of[-13,13,-22,22]){const l=F(a*s,r.z+o*s);if(!Nc(t,e,n,l,i))return l}for(let o=-20;o<=2;o+=3)for(let a=-24;a<=24;a+=3){const l=F(a,r.z+o*s);if(!Nc(t,e,n,l,i))return l}}function Wp(t,e,n,i){return[F(n.x-n.w/2-2,n.z),F(n.x+n.w/2+2,n.z),F(n.x,n.z-n.d/2-2),F(n.x,n.z+n.d/2+2)].sort((s,o)=>A(ee(e),s)-A(ee(e),o)).find(s=>mt(s,i)&&A(pi(ee(e),s,i).at(-1)??ee(e),s)<1)}function mf(t,e,n){const i=t.base?.facilities[n];if(!i||i.team!==e.team||!Xn(t,i)||Qr(t,i))return"Нет незавершённой постройки";const r=hf(t,e);if(r)return r;if(i.builder!=null&&t.squads[i.builder]?.engineer?.building===n)return"На площадке уже есть инженеры";const s=Wp(t,e,t.blocks[i.block],t.blocks);return s?(ft(e,s,t.blocks),e.engineer.building=n,i.builder=e.id,""):"Нет пути к площадке"}function qp(t,e,n,i){const r=hf(t,e)||yl(t,e.team,n)||Nc(t,e.team,n,i);if(r)return r;const s=df(t,e.team,n,i),o=is(t.blocks,[...t.blocks,s]);if(!Wp(t,e,s,o))return"Нет пути к площадке";const a=Ii[n],l={id:t.base.facilities.length,team:e.team,kind:n,block:t.blocks.length,progress:0,queue:null,paid:{men:a.men,ammo:0,fuel:a.fuel}};return uf(t,e.team,l.paid,-1),t.blocks.push(s),t.base.facilities.push(l),t.revision++,mf(t,e,l.id)}function Gg(t,e,n){const i=t.base?.facilities[n];return!i||i.team!==e||!Xn(t,i)||Qr(t,i)?"Постройку нельзя отменить":(uf(t,e,i.paid,Math.max(0,1-i.progress/Ii[i.kind].time)),i.cancelled=!0,t.blocks[i.block].hp=0,t.revision++,ff(t),"")}function Hg(t,e){if(!(!t.base||t.winner>=0)){ff(t);for(const n of t.base.facilities){const i=t.blocks[n.block];if(!Xn(t,n)||!i.unfinished||n.builder==null)continue;const r=t.squads[n.builder];if(!r?.engineer||r.engineer.building!==n.id||k(r).length<2||r.carrier!=null||r.boarding!=null||r.house!=null||r.engineer.job){r?.engineer?.building===n.id&&(r.engineer.building=void 0),n.builder=void 0;continue}if(r.stress>=.65||k(r).some(l=>l.hit>0))continue;const s=k(r).filter(l=>A(l,i)<9);if(s.length<2)continue;for(const l of s)l.route=[];const o=Ii[n.kind],a=n.progress;n.progress=Math.min(o.time,n.progress+e*s.length/4),i.hp=Math.min(o.hp,i.hp+(n.progress-a)/o.time*o.hp*.8),n.progress>=o.time&&(i.unfinished=!1,r.engineer.building=void 0,n.builder=void 0,t.revision++)}}}function Vg(t){if(!(!t.supply||t.tutorial>=0||t.base)){for(let e=t.blocks.length-1;e>=0;e--){const n=t.blocks[e];[0,1].some(i=>{const r=Rn(t.supply)[i],s=i?-1:1;return Math.abs(n.x)<27&&(n.z-r.z)*s>=-19&&(n.z-r.z)*s<=4})&&t.blocks.splice(e,1)}t.base={facilities:[]},t.score=[300,300];for(const e of[0,1]){const n=pf(t,e,"hq",!0);if(!n)throw new Error("Нет места для штаба");const i=df(t,e,"hq",n,!1);t.base.facilities.push({id:t.base.facilities.length,team:e,kind:"hq",block:t.blocks.length,progress:Ii.hq.time,queue:null,paid:{men:0,ammo:0,fuel:0}}),t.blocks.push(i);const r=Rn(t.supply)[e],s=Ji(r,t.blocks,t.squads.flatMap(k),.8);t.squads.push(_p(e,s.x,s.z,t.squads.length,t.armies[e]))}t.revision++}}function Wg(t,e){if(!t.base)return;let n=t.side(e).find(a=>a.engineer&&!a.engineer.job&&a.engineer.building==null);if(!t.side(e).some(a=>a.engineer)){Kt(t,e,"engineer");return}if(!n||hf(t,n))return;const i=t.base.facilities.find(a=>a.team===e&&Xn(t,a)&&!Qr(t,a)&&a.builder==null);if(i){mf(t,n,i.id);return}const r=["hq","barracks","support","motor"].find(a=>!t.base.facilities.some(l=>l.team===e&&l.kind===a&&Xn(t,l)));if(!r||yl(t,e,r))return;const s=t.supply.teams[e];if(t.side(e).some(a=>a.vehicle&&a.men[0].hp<70)&&s.fuel<Ii[r].fuel+On.repair.fuel)return;const o=pf(t,e,r);o&&qp(t,n,r,o)}const Mh=new WeakMap;function Tn(t,e){Mh.get(t)!==e&&(Mh.set(t,e),t.innerHTML=e)}let kn="hq",Fc;const Zn=t=>document.getElementById(t);function Xp(t,e){kn=e,Fc=t,Zn("hq").hidden=!1}function gf(t){return t.base?.facilities.find(e=>e.team===t.player&&e.kind===kn&&Xn(t,e))}const qg=()=>kn;function Xg(t,e,n){Tn(Zn("factoryTabs"),["hq","barracks","support","motor"].map(i=>`<button id="facility-${i}" data-action="tab" data-kind="${i}"><b></b><small></small></button>`).join("")),Zn("basePanel").onclick=i=>{const r=i.target.closest("button");if(!r)return;const s=t(),o=r.dataset.action;if(o==="tab"){kn=r.dataset.kind;return}if(o==="build"){const l=yl(s,s.player,kn);l?Zn("why").textContent=l:n(kn);return}const a=gf(s);if(a){if(o==="cancel"&&(Zn("why").textContent=Gg(s,s.player,a.id)||"Площадка отменена. Неиспользованные ресурсы возвращены."),o==="queue"&&(Zn("why").textContent=Vp(s,s.player,a.id)||"Заказ отменён. Ресурсы возвращены."),o==="resume"){const c=[...e().map(h=>s.squads[h]),...s.side(s.player)].find(h=>h?.team===s.player&&h.engineer&&!h.engineer.job&&h.engineer.building==null&&k(h).length>=2);Zn("why").textContent=c?mf(s,c,a.id)||"Инженеры идут продолжать стройку":"Нужны свободные инженеры"}if(o==="pause"&&a.builder!=null){const l=s.squads[a.builder];l.engineer&&(l.engineer.building=void 0);for(const c of k(l))c.route=[];a.builder=void 0,Zn("why").textContent="Стройка приостановлена. Можно продолжить другим расчётом."}}}}function Yg(t){if(Zn("basePanel").hidden=!t.base,!t.base)return;Fc!==t&&(kn="hq",Fc=t);for(const a of["hq","barracks","support","motor"]){const l=t.base.facilities.find(h=>h.team===t.player&&h.kind===a&&Xn(t,h)),c=Zn("facility-"+a);c.classList.toggle("active",a===kn),c.setAttribute("aria-pressed",String(a===kn)),c.querySelector("b").textContent=Xa(t,t.player,a),c.querySelector("small").textContent=l?Qr(t,l)?l.queue?"Производство":"Готово":`Стройка ${Math.floor(l.progress/Ii[a].time*100)}%`:"Не построено"}const e=gf(t),n=Ii[kn],i=yl(t,t.player,kn);let r="";e?Qr(t,e)?e.queue&&(r='<button id="cancel-production" data-action="queue">Отменить заказ · возврат</button>'):r=`<span id="constructionProgress"></span><button id="resume-building" data-action="${e.builder==null?"resume":"pause"}">${e.builder==null?"Продолжить":"Остановить"}</button><button id="cancel-building" data-action="cancel">Отменить площадку</button>`:r=`<button id="build-${kn}" data-action="build" class="${i?"unavailable":""}" title="${i}">Строить · ${n.men} Р${n.fuel?` · ${n.fuel} Т`:""} · ${n.time} с</button>`;const s=e?` · Прочность ${Math.ceil(t.blocks[e.block].hp)} / ${n.hp}`:"";Tn(Zn("factoryActions"),r);const o=document.getElementById("constructionProgress");o&&e&&(o.textContent=`${Math.floor(e.progress/n.time*100)}% · ${e.builder==null?"Нужны инженеры":"Работы идут, под огнём пауза"}`),Zn("factoryDescription").textContent={hq:"Инженеры и общие приказы",barracks:"Стрелки и пулемётные расчёты",support:"Миномёты и противотанковые пушки",motor:"Бронеавтомобили, БТР и танки"}[kn]+s}function Yp(t,e,[n,i,r,s]){const o=r-n,a=s-i,l=Math.max(0,Math.min(1,((t-n)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(t-n-l*o,e-i-l*a)}function jg(t){if(t==="crossing")return[];const e=[];for(const n of Yt[t].crossings)for(const i of[-1,1]){const r=t==="railway"&&n===0?20:0;e.push({x:n+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:n+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:n+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const $g=t=>JSON.stringify(t.map(({kind:e,x:n,z:i,w:r,d:s})=>[e,n,i,r,s]));function vf(t="crossing"){if(t==="crossing")return zs(tp(),t);const e=Yt[t],n=zs([],t);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723,frontier:19440916,district:19441007}[t];const r=()=>(i=i*16807%2147483647)/2147483647,s=(f,p,d=4.5)=>e.roads.some(v=>Yp(f,p,v)<d),o=(f,p)=>t==="railway"&&Math.abs(f)<25&&Math.abs(p)<94||!!e.sectors?.some(d=>Math.hypot(d.x-f,d.z-p)<9)||Math.abs(f)<12&&Math.abs(p)>e.hub-4&&Math.abs(p)<e.base+2||Math.hypot(f,p-e.hub)<8||Math.hypot(f,p+e.hub)<8||Math.hypot(f,p-e.base)<10||Math.hypot(f,p+e.base)<10||e.crossings.some(d=>Math.hypot(f-d,p)<7),a=(f,p,d,v,_,g)=>n.push({...F(p,d),kind:f,w:v,d:_,hp:g});for(const[f,p]of e.villages)for(const[d,v]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const _=f+d,g=p+v;s(_,g,7)||o(_,g)||Math.max(Math.abs(_),Math.abs(g))>e.bound-7||(a("house",_,g,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(_,g+6,3)||a("wall",_,g+6,6,.6,105),s(_-6,g,3)||a("fence",_-6,g,.32,7,42))}const l=jg(t),c=l.filter(f=>f.kind==="house");for(let f=n.length-1;f>=0;f--){const p=n[f];(p.kind==="wall"||p.kind==="fence")&&c.some(d=>Math.abs(d.x-p.x)<(d.w+p.w)/2+2&&Math.abs(d.z-p.z)<(d.d+p.d)/2+2)&&n.splice(f,1)}n.push(...l);const h={valley:190,forest:330,farmland:250,railway:420,frontier:760,district:1100}[t];for(let f=0,p=0;f<h&&p<8e3;p++){const d=Math.round((r()*2-1)*(e.bound-3)),v=Math.round((r()*2-1)*(e.bound-3));s(d,v)||o(d,v)||e.river&&Math.abs(v)<7||n.some(_=>di(F(d,v),_,2.4))||(a("tree",d,v,1,1,65),f++)}return n}function Zg(t,e,n=0){return e===4?"":t===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?t?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?t?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(n===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":t?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function Kg(t){return t.breakthrough?5:t.tutorial>=0?4:t.annihilation?3:t.supply?2:t.mechanized?0:1}function Jg(t){return t.recoveryCourse?"recovery":t.transportCourse?"transport":t.supplyCourse?"supply":t.armorCourse?"armor":"infantry"}function jp(t,e,n,i,r,s={}){const o=i===4;o&&Oe(t).id!=="crossing"&&(t=vf("crossing"));const a=e===1?1:0,l=new cf(t,a,n,Math.random,i!==1&&(!o||r!=="infantry"),i===2||o&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?Oe(t).allies:0,1]);return l.annihilation=i===3,l.tutorial=o?0:-1,o&&(l.level=0,r==="armor"&&Ag(l),r==="supply"&&gg(l),r==="transport"&&wg(l),r==="recovery"&&pg(l)),s.baseBuilding&&!o&&Vg(l),l}const $p="rubezh.preferences.v1",Zp=()=>localStorage;function Qg(t=Zp){const e={quality:1,muted:!1};try{const n=JSON.parse(t().getItem($p)??"null");n&&typeof n=="object"&&!Array.isArray(n)&&(Number.isInteger(n.quality)&&n.quality>=0&&n.quality<=4&&(e.quality=n.quality===4?1:n.quality),typeof n.muted=="boolean"&&(e.muted=n.muted))}catch{}return e}function yh(t,e=Zp){try{e().setItem($p,JSON.stringify({quality:t.quality,muted:t.muted}))}catch{}}function ev(){const t=document.createElement("dialog");t.id="controlsGuide",t.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Пехота против техники","Выберите стрелков, нажмите «ПТ» и коснитесь видимой вражеской машины в пределах 7 м. Попадание может повредить двигатель уже подбитой машины. Приказ восстанавливается 20 секунд, в боях со снабжением он расходует 20 боеприпасов. «Стоп» отменяет выбор цели."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Миномётный расчёт","В новых боях снабжения закажите миномёт через здание поддержки; в старых сохранениях — через штаб. Три бойца переносят орудие, для огня нужны хотя бы двое и 2,5 с на установку после остановки. Выберите «Навесной огонь» и видимую своей стороной область в пределах 10–44 м: преграды между расчётом и целью не мешают навесному огню. Каждая мина расходует 3 боеприпаса. При потере видимости или боеприпасов огонь ждёт; новый приказ движения и «Стоп» прекращают обстрел. В домах миномёт не размещается. Посадить расчёт можно через выбранный БТР."],["Противотанковая пушка","В новых боях снабжения закажите ПТ-пушку через здание поддержки; в старых сохранениях — через штаб. Расчёт из трёх бойцов медленно перекатывает орудие; для огня нужны двое и 2,8 с после остановки. «Сектор» задаёт направление на 90°, касание видимой вражеской машины выбирает приоритетную цель. Пушка автоматически стреляет по видимой технике в секторе прямой наводкой, за 2 боеприпаса. Дома и рельеф блокируют выстрел; пехота может обойти позицию с фланга. Пушка не садится в БТР и не занимает дом. «Стоп» останавливает перекатку, после установки расчёт снова прикрывает сектор."],["Строительство базы","В новых боях «Снабжение» и «Прорыв» есть штаб и стартовые инженеры. Выберите инженеров и «База» либо откройте «Штаб». Вкладки зданий показывают доступные войска. Казармы выпускают стрелков и пулемёты, поддержка — миномёты и ПТ-пушки, танковый парк — машины. Для поддержки нужны казармы, для танкового парка — поддержка. Нажмите «Строить» и укажите свободную видимую площадку сбоку своей базы, до 26 м; центральный выезд нельзя перекрывать. Инженеры подойдут к площадке. Под огнём или без двух бойцов работы не идут. Стоп или движение приостанавливает стройку; «Продолжить» назначает свободный расчёт. Отмена площадки возвращает неиспользованную долю цены. Готовые здания можно выбрать касанием на карте или вкладкой штаба; у каждого своя очередь. Заказ отменяется с полным возвратом. Разрушение здания снимает его очередь с возвратом, но стоимость самой постройки не возвращается. Старые сохранения и обучение сохраняют прежний штаб без стройки."],["Инженеры и сапёры","Закажите расчёт из четырёх бойцов в штабе. «Мешки» строит укрытие в видимой точке до 6 м: 20 резервов, 8 с полным расчётом, нужны хотя бы двое рядом. Направление мешков выбирается поперёк линии от расчёта к точке. Разрешено 6 укреплений за бой; на переправах строить нельзя. Стоп, движение, посадка, попадание или подавление прерывают работу и возвращают стоимость незавершённых мешков. Готовые мешки дают обычное тяжёлое укрытие и разрушаются обстрелом. «Помочь ремонту» требует двух бойцов у своей остановленной повреждённой машины и связанную зону снабжения. Если ремонт ещё не оплачен, списывается обычная цена 12 топлива; уже работающий ремонт повторно не оплачивается. Помощь ускоряет его, а Стоп расчёта прекращает только помощь, не ремонт машины. Потеря связи прерывает ремонт по обычным правилам."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];t.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([n,i])=>"<dt>"+n+"</dt><dd>"+i+"</dd>").join("")+"</dl>",t.addEventListener("close",()=>t.remove(),{once:!0}),document.body.append(t),t.showModal()}const bh=new WeakMap;function tv(t,e){const n=bh.get(t),i=t.clientWidth,r=e.length!==n?.ids.length||e.some((v,_)=>v!==n?.ids[_]),s=r?(n?e.find(v=>!n.ids.includes(v)):void 0)??e[0]:n?Number(n.target.id.slice(1)):e[0],o=t.querySelector("#s"+s);if(!o)return;const a=o.offsetWidth,l=o.offsetLeft,c=document.activeElement,h=c instanceof HTMLElement&&t.contains(c),f=h&&!e.includes(Number(c.id.slice(1)));if(!r&&n?.width===i&&n.target===o&&n.targetWidth===a&&n.targetOffset===l&&!f)return;(r||f)&&h&&o.focus({preventScroll:!0}),bh.set(t,{ids:[...e],width:i,target:o,targetWidth:a,targetOffset:l});const p=o.getBoundingClientRect(),d=t.getBoundingClientRect();p.left<d.left?t.scrollLeft+=p.left-d.left:p.right>d.right&&(t.scrollLeft+=p.right-d.right)}function nv(){const t={group:'<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>',back:'<path d="m11 5-7 7 7 7m9-14-7 7 7 7"/>',reverse:'<path d="M20 12H4m6-6-6 6 6 6"/>',repair:'<path d="m14 6 4 4m-9 5-5 5m5-5 6-6M14 3a6 6 0 0 0-5 8L3 17a3 3 0 0 0 4 4l6-6a6 6 0 0 0 8-5l-4 2-5-5 2-4Z"/>'};for(const[n,i]of Object.entries(t)){const r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`;document.getElementById(n).style.setProperty("--order-icon",`url("data:image/svg+xml,${encodeURIComponent(r)}")`)}const e=document.getElementById("hud");new ResizeObserver(([n])=>{e.style.setProperty("--command-height",`${n.borderBoxSize?.[0]?.blockSize??n.target.getBoundingClientRect().height}px`)}).observe(document.getElementById("actions"))}function Kp(t,e,n,i=[],r=!1){const s=ko(t,i),o=t.filter(p=>!p.vehicle),a=t.filter(p=>p.vehicle),l=[...o,...a],c=l.length?ee(l[0]).z-e.z:0,h=r?t[0]?.team?1:-1:Math.abs(c)>1?Math.sign(c):t[0]?.team?-1:1;let f=0;for(const[p,d]of l.entries()){if(!k(d).length)continue;const v=d.vehicle?(o.length?(o.length-1)*3+5:0)+(p-o.length)*4.5:p*3,_=e.z+h*v,g=F(e.x,Math.abs(_)<=Oe(n).bound?_:e.z-h*v);if(!d.vehicle){ft(d,g,n,!r&&d.byRush,s),r&&(d.forceMarch=!0);continue}const u=qe(d.vehicle.kind),m=br(n,d.vehicle.kind),x=Math.max(2,u+.5),y=s.map(b=>({...b,clearance:(b.clearance??.95)+u})),M=Ji(g,m,y,u,ee(d));if(mt(M,m,u)&&!pl(M,y))ft(d,M,n),r&&(d.forceMarch=!0),s.push({...M,clearance:x});else{f++;const b=d.men[0];s.push({...F(b.x,b.z),clearance:x});const w=b.route.at(-1);w&&s.push({...w,clearance:x})}}return f}const Jp=9;function Ya(t=[]){return new Map(t.map(e=>[e.id,{...e}]))}function iv(t,e,n,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=ee(a),c=a.men.reduce((h,f)=>A(h,l)<=A(f,l)?h:f);t.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of t)s.has(a)||(r<l.time||r-l.time>=Jp||Wn(l,n,i)?t.delete(a):o.push(l));return o}const fr=document.createElementNS("http://www.w3.org/2000/svg","svg");fr.id="sight";fr.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const eo=(t,e,n)=>F(t.x+e*Math.sin(n),t.z+e*Math.cos(n)),ii=t=>t.x.toFixed(1)+" "+t.z.toFixed(1);function Rr(t,e){const n=fr.children[t];n.getAttribute("d")!==e&&n.setAttribute("d",e)}function rv(t,e,n,i,r,s){if(!t?.vehicle&&!t?.mortar&&!t?.atGun||!k(t).length){fr.style.display="none";return}fr.parentNode||document.getElementById("hud").prepend(fr),fr.style.display="block";const o=t.mortar||t.atGun?k(t)[0]:t.men[0],a=t.vehicle,l=t.atGun?wr[_e(t)].range:t.mortar?Nt.range:it(_e(t),a?.kind).range,c=m=>r(m,.22),h=c(o),f=(m,x=0,y=Math.PI,M=96)=>{let b="",w=!1;for(let P=0;P<=M;P++){const S=eo(o,m,x+y*(2*P/M-1)),E=c(S);if(!Number.isFinite(E.x+E.z)||Math.abs(E.z)>innerHeight*4||Math.abs(E.x)>innerWidth*4||Math.max(Math.abs(S.x),Math.abs(S.z))>Oe(i).bound){w=!1;continue}b+=(w?"L":"M")+ii(E),w=!0}return b};Rr(0,e?f(l):""),Rr(1,e?f(t.mortar?Nt.minimum:3,0,Math.PI,36):"");const p=eo(o,4,o.angle);Rr(2,t.mortar?"":f(3.35,o.angle,Math.acos(.64),24)+"M"+ii(c(eo(o,3.35,o.angle-.18)))+"L"+ii(c(p))+"L"+ii(c(eo(o,3.35,o.angle+.18)))),Rr(3,e&&a?"M"+ii(h)+"L"+ii(c(eo(o,6,a.turret))):"");const d=n&&e&&!t.mortar?op(t,n,i):void 0,v=n&&t.mortar&&s?Fo(s,t,n):"",_=!!n&&(t.mortar?!!v:e?!d?.valid:A(o,n)<.75);fr.dataset.state=_?"invalid":d?.blocked?"blocked":"clear";const g=n&&c(d?.hit??n);return Rr(4,g?"M"+ii(h)+"L"+ii(g):""),Rr(5,d?.blocked&&g&&n?"M"+ii(g)+"L"+ii(c(n)):""),Rr(6,g?"M"+ii(g)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),n?t.mortar?v||`Навесной огонь · ${A(o,n).toFixed(1)} м · ${Nt.ammo} боеп.`:e?d?(_?d.distance<3?"Слишком близко":"Вне дальности":d.blocked?"Преграда":"До цели")+" · "+d.distance.toFixed(1)+" м":"За границей карты":_?"Слишком близко":"Отпустите для разворота":void 0}function kc(t){return Array.from({length:3},(e,n)=>Array.isArray(t?.[n])?[...t[n]]:[])}function Qp(t,e){const n=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=t.squads[i];if(!r||r.team!==t.player||!r.men.some(o=>o.hp>0))continue;const s=t.squads[r.carrier??i];s?.team===t.player&&k(s).length&&n.add(s.id)}return[...n]}function sv(t){if(t.winner<0)return"";const e=t.supply?.teams[1-t.player].opening,n=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(t.supply?.teams[o].replaced??0)+t.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>t.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+ka[t.armies[0]]+"</td><td>"+(t.armies[1]===1?"ГЕР":ka[t.armies[1]])+"</td></tr></thead><tbody>"+(t.annihilation?"":i("Очки",t.score.map(Math.ceil)))+(t.supply?i("Захваты",t.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(t.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>t.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+n+"</small>":"")+"</section>"}function e0(t){if(t.carrier!=null||t.inside||t.boarding!=null||t.retrieval||!t.men.some(s=>s.hp>0))return;const e=t.marchContact?{goal:t.marchContact.goal,caption:"После боя"}:t.vehicle?.traffic?{goal:t.vehicle.traffic.goal,caption:"После разъезда"}:void 0,n=t.men.find(s=>s.hp>0&&s.route.length),i=e?.goal??n?.route.at(-1);if(!i)return;const r=n?n.route:[];return{goal:i,mover:n,path:r,pending:e}}function ov(t,e,n,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][t],Math.sqrt([38e4,85e4,16e5,26e5][t]/(e*n)))}const xf="180",av=0,Sh=1,lv=2,cv=0,bl=1,uv=2,Hi=3,Mr=0,Dn=1,Ei=2,gr=0,Is=1,Eh=2,wh=3,Th=4,fv=5,Br=100,hv=101,dv=102,pv=103,mv=104,gv=200,vv=201,xv=202,_v=203,Oc=204,Bc=205,Mv=206,yv=207,bv=208,Sv=209,Ev=210,wv=211,Tv=212,Av=213,Rv=214,Gc=0,Hc=1,Vc=2,Bs=3,Wc=4,qc=5,Xc=6,Yc=7,_f=0,Cv=1,Pv=2,vr=0,Iv=1,Lv=2,Dv=3,Uv=4,zv=5,Nv=6,Fv=7,t0=300,Gs=301,Hs=302,jc=303,$c=304,Sl=306,Zc=1e3,$r=1001,Kc=1002,qn=1003,kv=1004,$o=1005,fi=1006,Vl=1007,Zr=1008,Li=1009,n0=1010,i0=1011,Eo=1012,Mf=1013,es=1014,Ti=1015,Oo=1016,yf=1017,bf=1018,wo=1020,r0=35902,s0=35899,o0=1021,a0=1022,hi=1023,To=1026,Ao=1027,El=1028,Sf=1029,l0=1030,Ef=1031,wf=1033,Ea=33776,wa=33777,Ta=33778,Aa=33779,Jc=35840,Qc=35841,eu=35842,tu=35843,nu=36196,iu=37492,ru=37496,su=37808,ou=37809,au=37810,lu=37811,cu=37812,uu=37813,fu=37814,hu=37815,du=37816,pu=37817,mu=37818,gu=37819,vu=37820,xu=37821,_u=36492,Mu=36494,yu=36495,bu=36283,Su=36284,Eu=36285,wu=36286,Ov=3200,Bv=3201,Tf=0,Gv=1,hr="",In="srgb",Vs="srgb-linear",ja="linear",Rt="srgb",os=7680,Ah=519,Hv=512,Vv=513,Wv=514,c0=515,qv=516,Xv=517,Yv=518,jv=519,Rh=35044,$v=35048,Ch="300 es",Ai=2e3,$a=2001;class Ys{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ph=1234567;const xo=Math.PI/180,Ro=180/Math.PI;function js(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[t&255]+_n[t>>8&255]+_n[t>>16&255]+_n[t>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ut(t,e,n){return Math.max(e,Math.min(n,t))}function Af(t,e){return(t%e+e)%e}function Zv(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function Kv(t,e,n){return t!==e?(n-t)/(e-t):0}function _o(t,e,n){return(1-n)*t+n*e}function Jv(t,e,n,i){return _o(t,e,1-Math.exp(-n*i))}function Qv(t,e=1){return e-Math.abs(Af(t,e*2)-e)}function e1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function t1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function n1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function i1(t,e){return t+Math.random()*(e-t)}function r1(t){return t*(.5-Math.random())}function s1(t){t!==void 0&&(Ph=t);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o1(t){return t*xo}function a1(t){return t*Ro}function l1(t){return(t&t-1)===0&&t!==0}function c1(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function u1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function f1(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),p=o((e-i)/2),d=s((i-e)/2),v=o((i-e)/2);switch(r){case"XYX":t.set(a*h,l*f,l*p,a*c);break;case"YZY":t.set(l*p,a*h,l*f,a*c);break;case"ZXZ":t.set(l*f,l*p,a*h,a*c);break;case"XZX":t.set(a*h,l*v,l*d,a*c);break;case"YXY":t.set(l*d,a*h,l*v,a*c);break;case"ZYZ":t.set(l*v,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ss(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Sn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const h1={DEG2RAD:xo,RAD2DEG:Ro,generateUUID:js,clamp:ut,euclideanModulo:Af,mapLinear:Zv,inverseLerp:Kv,lerp:_o,damp:Jv,pingpong:Qv,smoothstep:e1,smootherstep:t1,randInt:n1,randFloat:i1,randFloatSpread:r1,seededRandom:s1,degToRad:o1,radToDeg:a1,isPowerOfTwo:l1,ceilPowerOfTwo:c1,floorPowerOfTwo:u1,setQuaternionFromProperEuler:f1,normalize:Sn,denormalize:Ss};class ot{constructor(e=0,n=0){ot.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const p=s[o+0],d=s[o+1],v=s[o+2],_=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f;return}if(a===1){e[n+0]=p,e[n+1]=d,e[n+2]=v,e[n+3]=_;return}if(f!==_||l!==p||c!==d||h!==v){let g=1-a;const u=l*p+c*d+h*v+f*_,m=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const M=Math.sqrt(x),b=Math.atan2(M,u*m);g=Math.sin(g*b)/M,a=Math.sin(a*b)/M}const y=a*m;if(l=l*g+p*y,c=c*g+d*y,h=h*g+v*y,f=f*g+_*y,g===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],p=s[o+1],d=s[o+2],v=s[o+3];return e[n]=a*v+h*f+l*d-c*p,e[n+1]=l*v+h*p+c*f-a*d,e[n+2]=c*v+h*d+a*p-l*f,e[n+3]=h*v-a*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),p=l(i/2),d=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=p*h*f+c*d*v,this._y=c*d*f-p*h*v,this._z=c*h*v+p*d*f,this._w=c*h*f-p*d*v;break;case"YXZ":this._x=p*h*f+c*d*v,this._y=c*d*f-p*h*v,this._z=c*h*v-p*d*f,this._w=c*h*f+p*d*v;break;case"ZXY":this._x=p*h*f-c*d*v,this._y=c*d*f+p*h*v,this._z=c*h*v+p*d*f,this._w=c*h*f-p*d*v;break;case"ZYX":this._x=p*h*f-c*d*v,this._y=c*d*f+p*h*v,this._z=c*h*v-p*d*f,this._w=c*h*f+p*d*v;break;case"YZX":this._x=p*h*f+c*d*v,this._y=c*d*f+p*h*v,this._z=c*h*v-p*d*f,this._w=c*h*f-p*d*v;break;case"XZY":this._x=p*h*f-c*d*v,this._y=c*d*f-p*h*v,this._z=c*h*v+p*d*f,this._w=c*h*f+p*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],p=i+a+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*r+n*this._y,this._z=d*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,p=Math.sin(n*h)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,n=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Ih.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Wl=new G,Ih=new Bo;class Ze{constructor(e,n,i,r,s,o,a,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],d=i[5],v=i[8],_=r[0],g=r[3],u=r[6],m=r[1],x=r[4],y=r[7],M=r[2],b=r[5],w=r[8];return s[0]=o*_+a*m+l*M,s[3]=o*g+a*x+l*b,s[6]=o*u+a*y+l*w,s[1]=c*_+h*m+f*M,s[4]=c*g+h*x+f*b,s[7]=c*u+h*y+f*w,s[2]=p*_+d*m+v*M,s[5]=p*g+d*x+v*b,s[8]=p*u+d*y+v*w,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,p=a*l-h*s,d=c*s-o*l,v=n*f+i*p+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=p*_,e[4]=(h*n-r*l)*_,e[5]=(r*s-a*n)*_,e[6]=d*_,e[7]=(i*l-c*n)*_,e[8]=(o*n-i*s)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(ql.makeScale(e,n)),this}rotate(e){return this.premultiply(ql.makeRotation(-e)),this}translate(e,n){return this.premultiply(ql.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ql=new Ze;function u0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Za(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function d1(){const t=Za("canvas");return t.style.display="block",t}const Lh={};function Co(t){t in Lh||(Lh[t]=!0,console.warn(t))}function p1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Dh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m1(){const t={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=Ls(r.r),r.g=Ls(r.g),r.b=Ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hr?ja:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Vs]:{primaries:e,whitePoint:i,transfer:ja,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),t}const _t=m1();function Zi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ls(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let as;class g1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{as===void 0&&(as=Za("canvas")),as.width=e.width,as.height=e.height;const r=as.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=as}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Za("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Zi(n[i]/255)*255):n[i]=Zi(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let v1=0;class Rf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Xl(r[o].image)):s.push(Xl(r[o]))}else s=Xl(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Xl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?g1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x1=0;const Yl=new G;class yn extends Ys{constructor(e=yn.DEFAULT_IMAGE,n=yn.DEFAULT_MAPPING,i=$r,r=$r,s=fi,o=Zr,a=hi,l=Li,c=yn.DEFAULT_ANISOTROPY,h=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=js(),this.name="",this.source=new Rf(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==t0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zc:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zc:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=t0;yn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,n=0,i=0,r=1){qt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],d=l[5],v=l[9],_=l[2],g=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+_)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,y=(d+1)/2,M=(u+1)/2,b=(h+p)/4,w=(f+_)/4,P=(v+g)/4;return x>y&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=b/i,s=w/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=b/r,s=P/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=P/s),this.set(i,r,s,n),this}let m=Math.sqrt((g-v)*(g-v)+(f-_)*(f-_)+(p-h)*(p-h));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(f-_)/m,this.z=(p-h)/m,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this.w=ut(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this.w=ut(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _1 extends Ys{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);const r={width:e,height:n,depth:i.depth},s=new yn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Rf(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yr extends _1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class f0 extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class M1 extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pn{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ri.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ri.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ri.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Ko.subVectors(this.max,to),ls.subVectors(e.a,to),cs.subVectors(e.b,to),us.subVectors(e.c,to),tr.subVectors(cs,ls),nr.subVectors(us,cs),Cr.subVectors(ls,us);let n=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Cr.z,Cr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Cr.z,0,-Cr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Cr.y,Cr.x,0];return!jl(n,ls,cs,us,Ko)||(n=[1,0,0,0,1,0,0,0,1],!jl(n,ls,cs,us,Ko))?!1:(Jo.crossVectors(tr,nr),n=[Jo.x,Jo.y,Jo.z],jl(n,ls,cs,us,Ko))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new G,new G,new G,new G,new G,new G,new G,new G],ri=new G,Zo=new pn,ls=new G,cs=new G,us=new G,tr=new G,nr=new G,Cr=new G,to=new G,Ko=new G,Jo=new G,Pr=new G;function jl(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Pr.fromArray(t,s);const a=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),l=e.dot(Pr),c=n.dot(Pr),h=i.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const y1=new pn,no=new G,$l=new G;class er{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):y1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const n=no.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(no,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add($l)),this.expandByPoint(no.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Fi=new G,Zl=new G,Qo=new G,ir=new G,Kl=new G,ea=new G,Jl=new G;class Cf{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Fi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,n),Fi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Zl.copy(e).add(n).multiplyScalar(.5),Qo.copy(n).sub(e).normalize(),ir.copy(this.origin).sub(Zl);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Qo),a=ir.dot(this.direction),l=-ir.dot(Qo),c=ir.lengthSq(),h=Math.abs(1-o*o);let f,p,d,v;if(h>0)if(f=o*l-a,p=o*a-l,v=s*h,f>=0)if(p>=-v)if(p<=v){const _=1/h;f*=_,p*=_,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-v?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c):p<=v?(f=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Zl).addScaledVector(Qo,p),d}intersectSphere(e,n){Fi.subVectors(e.center,this.origin);const i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,n,i,r,s){Kl.subVectors(n,e),ea.subVectors(i,e),Jl.crossVectors(Kl,ea);let o=this.direction.dot(Jl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ir.subVectors(this.origin,e);const l=a*this.direction.dot(ea.crossVectors(ir,ea));if(l<0)return null;const c=a*this.direction.dot(Kl.cross(ir));if(c<0||l+c>o)return null;const h=-a*ir.dot(Jl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,n,i,r,s,o,a,l,c,h,f,p,d,v,_,g){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,h,f,p,d,v,_,g)}set(e,n,i,r,s,o,a,l,c,h,f,p,d,v,_,g){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=v,u[11]=_,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/fs.setFromMatrixColumn(e,0).length(),s=1/fs.setFromMatrixColumn(e,1).length(),o=1/fs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const p=o*h,d=o*f,v=a*h,_=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=d+v*c,n[5]=p-_*c,n[9]=-a*l,n[2]=_-p*c,n[6]=v+d*c,n[10]=o*l}else if(e.order==="YXZ"){const p=l*h,d=l*f,v=c*h,_=c*f;n[0]=p+_*a,n[4]=v*a-d,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=d*a-v,n[6]=_+p*a,n[10]=o*l}else if(e.order==="ZXY"){const p=l*h,d=l*f,v=c*h,_=c*f;n[0]=p-_*a,n[4]=-o*f,n[8]=v+d*a,n[1]=d+v*a,n[5]=o*h,n[9]=_-p*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const p=o*h,d=o*f,v=a*h,_=a*f;n[0]=l*h,n[4]=v*c-d,n[8]=p*c+_,n[1]=l*f,n[5]=_*c+p,n[9]=d*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const p=o*l,d=o*c,v=a*l,_=a*c;n[0]=l*h,n[4]=_-p*f,n[8]=v*f+d,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=d*f+v,n[10]=p-_*f}else if(e.order==="XZY"){const p=o*l,d=o*c,v=a*l,_=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=p*f+_,n[5]=o*h,n[9]=d*f-v,n[2]=v*f-d,n[6]=a*h,n[10]=_*f+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b1,e,S1)}lookAt(e,n,i){const r=this.elements;return Nn.subVectors(e,n),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),rr.crossVectors(i,Nn),rr.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),rr.crossVectors(i,Nn)),rr.normalize(),ta.crossVectors(Nn,rr),r[0]=rr.x,r[4]=ta.x,r[8]=Nn.x,r[1]=rr.y,r[5]=ta.y,r[9]=Nn.y,r[2]=rr.z,r[6]=ta.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],d=i[13],v=i[2],_=i[6],g=i[10],u=i[14],m=i[3],x=i[7],y=i[11],M=i[15],b=r[0],w=r[4],P=r[8],S=r[12],E=r[1],L=r[5],I=r[9],U=r[13],B=r[2],q=r[6],W=r[10],J=r[14],Y=r[3],se=r[7],he=r[11],xe=r[15];return s[0]=o*b+a*E+l*B+c*Y,s[4]=o*w+a*L+l*q+c*se,s[8]=o*P+a*I+l*W+c*he,s[12]=o*S+a*U+l*J+c*xe,s[1]=h*b+f*E+p*B+d*Y,s[5]=h*w+f*L+p*q+d*se,s[9]=h*P+f*I+p*W+d*he,s[13]=h*S+f*U+p*J+d*xe,s[2]=v*b+_*E+g*B+u*Y,s[6]=v*w+_*L+g*q+u*se,s[10]=v*P+_*I+g*W+u*he,s[14]=v*S+_*U+g*J+u*xe,s[3]=m*b+x*E+y*B+M*Y,s[7]=m*w+x*L+y*q+M*se,s[11]=m*P+x*I+y*W+M*he,s[15]=m*S+x*U+y*J+M*xe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],d=e[14],v=e[3],_=e[7],g=e[11],u=e[15];return v*(+s*l*f-r*c*f-s*a*p+i*c*p+r*a*d-i*l*d)+_*(+n*l*d-n*c*p+s*o*p-r*o*d+r*c*h-s*l*h)+g*(+n*c*f-n*a*d-s*o*f+i*o*d+s*a*h-i*c*h)+u*(-r*a*h-n*l*f+n*a*p+r*o*f-i*o*p+i*l*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],d=e[11],v=e[12],_=e[13],g=e[14],u=e[15],m=f*g*c-_*p*c+_*l*d-a*g*d-f*l*u+a*p*u,x=v*p*c-h*g*c-v*l*d+o*g*d+h*l*u-o*p*u,y=h*_*c-v*f*c+v*a*d-o*_*d-h*a*u+o*f*u,M=v*f*l-h*_*l-v*a*p+o*_*p+h*a*g-o*f*g,b=n*m+i*x+r*y+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=m*w,e[1]=(_*p*s-f*g*s-_*r*d+i*g*d+f*r*u-i*p*u)*w,e[2]=(a*g*s-_*l*s+_*r*c-i*g*c-a*r*u+i*l*u)*w,e[3]=(f*l*s-a*p*s-f*r*c+i*p*c+a*r*d-i*l*d)*w,e[4]=x*w,e[5]=(h*g*s-v*p*s+v*r*d-n*g*d-h*r*u+n*p*u)*w,e[6]=(v*l*s-o*g*s-v*r*c+n*g*c+o*r*u-n*l*u)*w,e[7]=(o*p*s-h*l*s+h*r*c-n*p*c-o*r*d+n*l*d)*w,e[8]=y*w,e[9]=(v*f*s-h*_*s-v*i*d+n*_*d+h*i*u-n*f*u)*w,e[10]=(o*_*s-v*a*s+v*i*c-n*_*c-o*i*u+n*a*u)*w,e[11]=(h*a*s-o*f*s-h*i*c+n*f*c+o*i*d-n*a*d)*w,e[12]=M*w,e[13]=(h*_*r-v*f*r+v*i*p-n*_*p-h*i*g+n*f*g)*w,e[14]=(v*a*r-o*_*r-v*i*l+n*_*l+o*i*g-n*a*g)*w,e[15]=(o*f*r-h*a*r+h*i*l-n*f*l-o*i*p+n*a*p)*w,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,f=a+a,p=s*c,d=s*h,v=s*f,_=o*h,g=o*f,u=a*f,m=l*c,x=l*h,y=l*f,M=i.x,b=i.y,w=i.z;return r[0]=(1-(_+u))*M,r[1]=(d+y)*M,r[2]=(v-x)*M,r[3]=0,r[4]=(d-y)*b,r[5]=(1-(p+u))*b,r[6]=(g+m)*b,r[7]=0,r[8]=(v+x)*w,r[9]=(g-m)*w,r[10]=(1-(p+_))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=fs.set(r[0],r[1],r[2]).length();const o=fs.set(r[4],r[5],r[6]).length(),a=fs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],si.copy(this);const c=1/s,h=1/o,f=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,n.setFromRotationMatrix(si),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Ai,l=!1){const c=this.elements,h=2*s/(n-e),f=2*s/(i-r),p=(n+e)/(n-e),d=(i+r)/(i-r);let v,_;if(l)v=s/(o-s),_=o*s/(o-s);else if(a===Ai)v=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===$a)v=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ai,l=!1){const c=this.elements,h=2/(n-e),f=2/(i-r),p=-(n+e)/(n-e),d=-(i+r)/(i-r);let v,_;if(l)v=1/(o-s),_=o/(o-s);else if(a===Ai)v=-2/(o-s),_=-(o+s)/(o-s);else if(a===$a)v=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const fs=new G,si=new Tt,b1=new G(0,0,0),S1=new G(1,1,1),rr=new G,ta=new G,Nn=new G,zh=new Tt,Nh=new Bo;class ti{constructor(e=0,n=0,i=0,r=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],p=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class Pf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let E1=0;const Fh=new G,hs=new Bo,ki=new Tt,na=new G,io=new G,w1=new G,T1=new Bo,kh=new G(1,0,0),Oh=new G(0,1,0),Bh=new G(0,0,1),Gh={type:"added"},A1={type:"removed"},ds={type:"childadded",child:null},Ql={type:"childremoved",child:null};class $t extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new G,n=new ti,i=new Bo,r=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ze}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return hs.setFromAxisAngle(e,n),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,n){return hs.setFromAxisAngle(e,n),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,n){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?na.copy(e):na.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(io,na,this.up):ki.lookAt(na,io,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(ki),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(A1),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,w1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,T1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}$t.DEFAULT_UP=new G(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oi=new G,Oi=new G,ec=new G,Bi=new G,ps=new G,ms=new G,Hh=new G,tc=new G,nc=new G,ic=new G,rc=new qt,sc=new qt,oc=new qt;class ci{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),oi.subVectors(e,n),r.cross(oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){oi.subVectors(r,n),Oi.subVectors(i,n),ec.subVectors(e,n);const o=oi.dot(oi),a=oi.dot(Oi),l=oi.dot(ec),c=Oi.dot(Oi),h=Oi.dot(ec),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const p=1/f,d=(c*l-a*h)*p,v=(o*h-a*l)*p;return s.set(1-d-v,v,d)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return rc.setScalar(0),sc.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,i),oc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(rc,s.x),o.addScaledVector(sc,s.y),o.addScaledVector(oc,s.z),o}static isFrontFacing(e,n,i,r){return oi.subVectors(i,n),Oi.subVectors(e,n),oi.cross(Oi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),oi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ci.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return ci.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;ps.subVectors(r,i),ms.subVectors(s,i),tc.subVectors(e,i);const l=ps.dot(tc),c=ms.dot(tc);if(l<=0&&c<=0)return n.copy(i);nc.subVectors(e,r);const h=ps.dot(nc),f=ms.dot(nc);if(h>=0&&f<=h)return n.copy(r);const p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(ps,o);ic.subVectors(e,s);const d=ps.dot(ic),v=ms.dot(ic);if(v>=0&&d<=v)return n.copy(s);const _=d*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(ms,a);const g=h*v-d*f;if(g<=0&&f-h>=0&&d-v>=0)return Hh.subVectors(s,r),a=(f-h)/(f-h+(d-v)),n.copy(r).addScaledVector(Hh,a);const u=1/(g+_+p);return o=_*u,a=p*u,n.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},ia={h:0,s:0,l:0};function ac(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class et{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=_t.workingColorSpace){return this.r=e,this.g=n,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=_t.workingColorSpace){if(e=Af(e,1),n=ut(n,0,1),i=ut(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=ac(o,s,e+1/3),this.g=ac(o,s,e),this.b=ac(o,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,n=In){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=In){const i=h0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return _t.workingToColorSpace(Mn.copy(this),e),Math.round(ut(Mn.r*255,0,255))*65536+Math.round(ut(Mn.g*255,0,255))*256+Math.round(ut(Mn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=_t.workingColorSpace){_t.workingToColorSpace(Mn.copy(this),n);const i=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=_t.workingColorSpace){return _t.workingToColorSpace(Mn.copy(this),n),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=In){_t.workingToColorSpace(Mn.copy(this),e);const n=Mn.r,i=Mn.g,r=Mn.b;return e!==In?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+n,sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(sr),e.getHSL(ia);const i=_o(sr.h,ia.h,n),r=_o(sr.s,ia.s,n),s=_o(sr.l,ia.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new et;et.NAMES=h0;let R1=0;class $s extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Is,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oc&&(i.blendSrc=this.blendSrc),this.blendDst!==Bc&&(i.blendDst=this.blendDst),this.blendEquation!==Br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Cn extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new G,ra=new ot;let C1=0;class Qn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ra.fromBufferAttribute(this,n),ra.applyMatrix3(e),this.setXY(n,ra.x,ra.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix3(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix4(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.applyNormalMatrix(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Zt.fromBufferAttribute(this,n),Zt.transformDirection(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ss(n,this.array)),n}setX(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ss(n,this.array)),n}setY(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ss(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ss(n,this.array)),n}setW(e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),r=Sn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),r=Sn(r,this.array),s=Sn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rh&&(e.usage=this.usage),e}}class d0 extends Qn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class p0 extends Qn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ut extends Qn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let P1=0;const $n=new Tt,lc=new $t,gs=new G,Fn=new pn,ro=new pn,ln=new G;class xn extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u0(e)?p0:d0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,n,i){return $n.makeTranslation(e,n,i),this.applyMatrix4($n),this}scale(e,n,i){return $n.makeScale(e,n,i),this.applyMatrix4($n),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Fn.min,ro.min),Fn.expandByPoint(ln),ln.addVectors(Fn.max,ro.max),Fn.expandByPoint(ln)):(Fn.expandByPoint(ro.min),Fn.expandByPoint(ro.max))}Fn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(e,c),ln.add(gs)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new G,l[P]=new G;const c=new G,h=new G,f=new G,p=new ot,d=new ot,v=new ot,_=new G,g=new G;function u(P,S,E){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,E),p.fromBufferAttribute(s,P),d.fromBufferAttribute(s,S),v.fromBufferAttribute(s,E),h.sub(c),f.sub(c),d.sub(p),v.sub(p);const L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(L),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(L),a[P].add(_),a[S].add(_),a[E].add(_),l[P].add(g),l[S].add(g),l[E].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let P=0,S=m.length;P<S;++P){const E=m[P],L=E.start,I=E.count;for(let U=L,B=L+I;U<B;U+=3)u(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new G,y=new G,M=new G,b=new G;function w(P){M.fromBufferAttribute(r,P),b.copy(M);const S=a[P];x.copy(S),x.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(b,S);const L=y.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,S=m.length;P<S;++P){const E=m[P],L=E.start,I=E.count;for(let U=L,B=L+I;U<B;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);const r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(e)for(let p=0,d=e.count;p<d;p+=3){const v=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=n.count;p<d;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),o.fromBufferAttribute(n,p+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ln.fromBufferAttribute(e,n),ln.normalize(),e.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h);let d=0,v=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let u=0;u<h;u++)p[v++]=c[d++]}return new Qn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new xn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const p=c[h],d=e(p,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vh=new Tt,Ir=new Cf,sa=new er,Wh=new G,oa=new G,aa=new G,la=new G,cc=new G,ca=new G,qh=new G,ua=new G;class Qt extends $t{constructor(e=new xn,n=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(cc.fromBufferAttribute(f,e),o?ca.addScaledVector(cc,h):ca.addScaledVector(cc.sub(n),h))}n.add(ca)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!(sa.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(sa,Wh)===null||Ir.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Vh.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Vh),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ir)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=p.length;v<_;v++){const g=p[v],u=o[g.materialIndex],m=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=m,M=x;y<M;y+=3){const b=a.getX(y),w=a.getX(y+1),P=a.getX(y+2);r=fa(this,u,e,i,c,h,f,b,w,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=v,u=_;g<u;g+=3){const m=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);r=fa(this,o,e,i,c,h,f,m,x,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=p.length;v<_;v++){const g=p[v],u=o[g.materialIndex],m=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=m,M=x;y<M;y+=3){const b=y,w=y+1,P=y+2;r=fa(this,u,e,i,c,h,f,b,w,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=v,u=_;g<u;g+=3){const m=g,x=g+1,y=g+2;r=fa(this,o,e,i,c,h,f,m,x,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function I1(t,e,n,i,r,s,o,a){let l;if(e.side===Dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Mr,a),l===null)return null;ua.copy(a),ua.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ua);return c<n.near||c>n.far?null:{distance:c,point:ua.clone(),object:t}}function fa(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,oa),t.getVertexPosition(l,aa),t.getVertexPosition(c,la);const h=I1(t,e,n,i,oa,aa,la,qh);if(h){const f=new G;ci.getBarycoord(qh,oa,aa,la,f),r&&(h.uv=ci.getInterpolatedAttribute(r,a,l,c,f,new ot)),s&&(h.uv1=ci.getInterpolatedAttribute(s,a,l,c,f,new ot)),o&&(h.normal=ci.getInterpolatedAttribute(o,a,l,c,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new G,materialIndex:0};ci.getNormal(oa,aa,la,p.normal),h.face=p,h.barycoord=f}return h}class Di extends xn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let p=0,d=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(f,2));function v(_,g,u,m,x,y,M,b,w,P,S){const E=y/w,L=M/P,I=y/2,U=M/2,B=b/2,q=w+1,W=P+1;let J=0,Y=0;const se=new G;for(let he=0;he<W;he++){const xe=he*L-U;for(let Ue=0;Ue<q;Ue++){const ht=Ue*E-I;se[_]=ht*m,se[g]=xe*x,se[u]=B,c.push(se.x,se.y,se.z),se[_]=0,se[g]=0,se[u]=b>0?1:-1,h.push(se.x,se.y,se.z),f.push(Ue/w),f.push(1-he/P),J+=1}}for(let he=0;he<P;he++)for(let xe=0;xe<w;xe++){const Ue=p+xe+q*he,ht=p+xe+q*(he+1),Mt=p+(xe+1)+q*(he+1),lt=p+(xe+1)+q*he;l.push(Ue,ht,lt),l.push(ht,Mt,lt),Y+=6}a.addGroup(d,Y,S),d+=Y,p+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ws(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function En(t){const e={};for(let n=0;n<t.length;n++){const i=Ws(t[n]);for(const r in i)e[r]=i[r]}return e}function L1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function m0(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const D1={clone:Ws,merge:En};var U1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U1,this.fragmentShader=z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=L1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class g0 extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const or=new G,Xh=new ot,Yh=new ot;class Kn extends g0{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ro*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,n){return this.getViewBounds(e,Xh,Yh),n.subVectors(Yh,Xh)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const vs=-90,xs=1;class N1 extends $t{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(vs,xs,e,n);r.layers=this.layers,this.add(r);const s=new Kn(vs,xs,e,n);s.layers=this.layers,this.add(s);const o=new Kn(vs,xs,e,n);o.layers=this.layers,this.add(o);const a=new Kn(vs,xs,e,n);a.layers=this.layers,this.add(a);const l=new Kn(vs,xs,e,n);l.layers=this.layers,this.add(l);const c=new Kn(vs,xs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,p,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class v0 extends yn{constructor(e=[],n=Gs,i,r,s,o,a,l,c,h){super(e,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class F1 extends yr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new v0(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Di(5,5,5),s=new Qi({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:gr});s.uniforms.tEquirect.value=n;const o=new Qt(r,s),a=n.minFilter;return n.minFilter===Zr&&(n.minFilter=fi),new N1(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}class ws extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k1={type:"move"};class uc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=n.getJointPose(_,i),u=this._getHandJoint(c,_);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&p>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new ws;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class If{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=n}clone(){return new If(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Lf extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class x0 extends yn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=qn,h=qn,f,p){super(null,o,a,l,c,h,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jh extends Qn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _s=new Tt,$h=new Tt,ha=[],Zh=new pn,O1=new Tt,so=new Qt,oo=new er;class Ui extends Qt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new jh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,O1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_s),Zh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(Zh)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_s),oo.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(oo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),e.ray.intersectsSphere(oo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),$h.multiplyMatrices(i,_s),so.matrixWorld=$h,so.raycast(e,ha);for(let o=0,a=ha.length;o<a;o++){const l=ha[o];l.instanceId=s,l.object=this,n.push(l)}ha.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new jh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new x0(new Float32Array(r*this.count),r,this.count,El,Ti));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fc=new G,B1=new G,G1=new Ze;class cr{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=fc.subVectors(i,n).cross(B1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(fc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||G1.getNormalMatrix(e),r=this.coplanarPoint(fc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new er,H1=new ot(.5,.5),da=new G;class wl{constructor(e=new cr,n=new cr,i=new cr,r=new cr,s=new cr,o=new cr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ai,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],p=s[6],d=s[7],v=s[8],_=s[9],g=s[10],u=s[11],m=s[12],x=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-o,d-h,u-v,M-m).normalize(),r[1].setComponents(c+o,d+h,u+v,M+m).normalize(),r[2].setComponents(c+a,d+f,u+_,M+x).normalize(),r[3].setComponents(c-a,d-f,u-_,M-x).normalize(),i)r[4].setComponents(l,p,g,y).normalize(),r[5].setComponents(c-l,d-p,u-g,M-y).normalize();else if(r[4].setComponents(c-l,d-p,u-g,M-y).normalize(),n===Ai)r[5].setComponents(c+l,d+p,u+g,M+y).normalize();else if(n===$a)r[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);const n=H1.distanceTo(e.center);return Lr.radius=.7071067811865476+n,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(da.x=r.normal.x>0?e.max.x:e.min.x,da.y=r.normal.y>0?e.max.y:e.min.y,da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tl extends yn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Df extends yn{constructor(e,n,i=es,r,s,o,a=qn,l=qn,c,h=To,f=1){if(h!==To&&h!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:n,depth:f};super(p,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class _0 extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Go extends xn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],p=[],d=[];let v=0;const _=[],g=i/2;let u=0;m(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(d,2));function m(){const y=new G,M=new G;let b=0;const w=(n-e)/i;for(let P=0;P<=s;P++){const S=[],E=P/s,L=E*(n-e)+e;for(let I=0;I<=r;I++){const U=I/r,B=U*l+a,q=Math.sin(B),W=Math.cos(B);M.x=L*q,M.y=-E*i+g,M.z=L*W,f.push(M.x,M.y,M.z),y.set(q,w,W).normalize(),p.push(y.x,y.y,y.z),d.push(U,1-E),S.push(v++)}_.push(S)}for(let P=0;P<r;P++)for(let S=0;S<s;S++){const E=_[S][P],L=_[S+1][P],I=_[S+1][P+1],U=_[S][P+1];(e>0||S!==0)&&(h.push(E,L,U),b+=3),(n>0||S!==s-1)&&(h.push(L,I,U),b+=3)}c.addGroup(u,b,0),u+=b}function x(y){const M=v,b=new ot,w=new G;let P=0;const S=y===!0?e:n,E=y===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,g*E,0),p.push(0,E,0),d.push(.5,.5),v++;const L=v;for(let I=0;I<=r;I++){const B=I/r*l+a,q=Math.cos(B),W=Math.sin(B);w.x=S*W,w.y=g*E,w.z=S*q,f.push(w.x,w.y,w.z),p.push(0,E,0),b.x=q*.5+.5,b.y=W*.5*E+.5,d.push(b.x,b.y),v++}for(let I=0;I<r;I++){const U=M+I,B=L+I;y===!0?h.push(B,B+1,U):h.push(B+1,B,U),P+=3}c.addGroup(u,P,y===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ho extends xn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const x=new G,y=new G,M=new G;for(let b=0;b<n.length;b+=3)d(n[b+0],x),d(n[b+1],y),d(n[b+2],M),l(x,y,M,m)}function l(m,x,y,M){const b=M+1,w=[];for(let P=0;P<=b;P++){w[P]=[];const S=m.clone().lerp(y,P/b),E=x.clone().lerp(y,P/b),L=b-P;for(let I=0;I<=L;I++)I===0&&P===b?w[P][I]=S:w[P][I]=S.clone().lerp(E,I/L)}for(let P=0;P<b;P++)for(let S=0;S<2*(b-P)-1;S++){const E=Math.floor(S/2);S%2===0?(p(w[P][E+1]),p(w[P+1][E]),p(w[P][E])):(p(w[P][E+1]),p(w[P+1][E+1]),p(w[P+1][E]))}}function c(m){const x=new G;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(m),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const m=new G;for(let x=0;x<s.length;x+=3){m.x=s[x+0],m.y=s[x+1],m.z=s[x+2];const y=g(m)/2/Math.PI+.5,M=u(m)/Math.PI+.5;o.push(y,1-M)}v(),f()}function f(){for(let m=0;m<o.length;m+=6){const x=o[m+0],y=o[m+2],M=o[m+4],b=Math.max(x,y,M),w=Math.min(x,y,M);b>.9&&w<.1&&(x<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),M<.2&&(o[m+4]+=1))}}function p(m){s.push(m.x,m.y,m.z)}function d(m,x){const y=m*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function v(){const m=new G,x=new G,y=new G,M=new G,b=new ot,w=new ot,P=new ot;for(let S=0,E=0;S<s.length;S+=9,E+=6){m.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),b.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),P.set(o[E+4],o[E+5]),M.copy(m).add(x).add(y).divideScalar(3);const L=g(M);_(b,E+0,m,L),_(w,E+2,x,L),_(P,E+4,y,L)}}function _(m,x,y,M){M<0&&m.x===1&&(o[x]=m.x-1),y.x===0&&y.z===0&&(o[x]=M/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.vertices,e.indices,e.radius,e.details)}}class Uf extends Ho{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Uf(e.radius,e.detail)}}class zf extends Ho{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new zf(e.radius,e.detail)}}class Nf extends Ho{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Nf(e.radius,e.detail)}}class ni extends xn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,p=n/l,d=[],v=[],_=[],g=[];for(let u=0;u<h;u++){const m=u*p-o;for(let x=0;x<c;x++){const y=x*f-s;v.push(y,-m,0),_.push(0,0,1),g.push(x/a),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<a;m++){const x=m+c*u,y=m+c*(u+1),M=m+1+c*(u+1),b=m+1+c*u;d.push(x,y,b),d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new Ut(v,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zs extends xn{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const p=(n-e)/r,d=new G,v=new ot;for(let _=0;_<=r;_++){for(let g=0;g<=i;g++){const u=s+g/i*o;d.x=f*Math.cos(u),d.y=f*Math.sin(u),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/n+1)/2,v.y=(d.y/n+1)/2,h.push(v.x,v.y)}f+=p}for(let _=0;_<r;_++){const g=_*(i+1);for(let u=0;u<i;u++){const m=u+g,x=m,y=m+i+1,M=m+i+2,b=m+1;a.push(x,y,b),a.push(y,M,b)}}this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Al extends xn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new G,p=new G,d=[],v=[],_=[],g=[];for(let u=0;u<=i;u++){const m=[],x=u/i;let y=0;u===0&&o===0?y=.5/n:u===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){const b=M/n;f.x=-e*Math.cos(r+b*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+x*a),v.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),g.push(b+y,1-x),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){const x=h[u][m+1],y=h[u][m],M=h[u+1][m],b=h[u+1][m+1];(u!==0||o>0)&&d.push(x,y,b),(u!==i-1||l<Math.PI)&&d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new Ut(v,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Al(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rl extends xn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new G,f=new G,p=new G;for(let d=0;d<=i;d++)for(let v=0;v<=r;v++){const _=v/r*s,g=d/i*Math.PI*2;f.x=(e+n*Math.cos(g))*Math.cos(_),f.y=(e+n*Math.cos(g))*Math.sin(_),f.z=n*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(v/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=r;v++){const _=(r+1)*d+v-1,g=(r+1)*(d-1)+v-1,u=(r+1)*(d-1)+v,m=(r+1)*d+v;o.push(_,g,m),o.push(g,u,m)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class M0 extends $s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ff extends $s{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class V1 extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class W1 extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class y0 extends $t{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class q1 extends y0{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const hc=new Tt,Kh=new G,Jh=new G;class X1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Kh.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kh),Jh.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Jh),n.updateMatrixWorld(),hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class b0 extends g0{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Y1 extends X1{constructor(){super(new b0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class j1 extends y0{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Y1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $1 extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Qh=new Tt;class Z1{constructor(e,n,i=0,r=1/0){this.ray=new Cf(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Pf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Qh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qh),this}intersectObject(e,n=!0,i=[]){return Tu(e,this,i,n),i.sort(ed),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Tu(e[r],this,i,n);return i.sort(ed),i}}function ed(t,e){return t.distance-e.distance}function Tu(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let o=0,a=s.length;o<a;o++)Tu(s[o],e,n,!0)}}function td(t,e,n,i){const r=K1(i);switch(n){case o0:return t*e;case El:return t*e/r.components*r.byteLength;case Sf:return t*e/r.components*r.byteLength;case l0:return t*e*2/r.components*r.byteLength;case Ef:return t*e*2/r.components*r.byteLength;case a0:return t*e*3/r.components*r.byteLength;case hi:return t*e*4/r.components*r.byteLength;case wf:return t*e*4/r.components*r.byteLength;case Ea:case wa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Qc:case tu:return Math.max(t,16)*Math.max(e,8)/4;case Jc:case eu:return Math.max(t,8)*Math.max(e,8)/2;case nu:case iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ru:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case fu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case du:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case gu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case vu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case xu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case _u:case Mu:case yu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case bu:case Su:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Eu:case wu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function K1(t){switch(t){case Li:case n0:return{byteLength:1,components:1};case Eo:case i0:case Oo:return{byteLength:2,components:1};case yf:case bf:return{byteLength:2,components:4};case es:case Mf:case Ti:return{byteLength:4,components:1};case r0:case s0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xf);function S0(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function J1(t){const e=new WeakMap;function n(a,l){const c=a.array,h=a.usage,f=c.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,h);else{f.sort((d,v)=>d.start-v.start);let p=0;for(let d=1;d<f.length;d++){const v=f[p],_=f[d];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++p,f[p]=_)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){const _=f[d];t.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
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
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hx=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,Sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ex=`vec3 transformedNormal = objectNormal;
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
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,Kx=`struct PhysicalMaterial {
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
}`,Jx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F_=`float getShadowMask() {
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
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,H_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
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
}`,sM=`#if DEPTH_PACKING == 3200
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
}`,oM=`#define DISTANCE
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
}`,aM=`#define DISTANCE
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`uniform float scale;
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
}`,fM=`uniform vec3 diffuse;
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
}`,hM=`#include <common>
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
}`,dM=`uniform vec3 diffuse;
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
}`,pM=`#define LAMBERT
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define MATCAP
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
}`,vM=`#define MATCAP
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
}`,xM=`#define NORMAL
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
}`,_M=`#define NORMAL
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
}`,MM=`#define PHONG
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
}`,yM=`#define PHONG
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
}`,bM=`#define STANDARD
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
}`,SM=`#define STANDARD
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
}`,EM=`#define TOON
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
}`,wM=`#define TOON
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
}`,TM=`uniform float size;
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
}`,AM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,CM=`uniform vec3 color;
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
}`,PM=`uniform float rotation;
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
}`,IM=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Q1,alphahash_pars_fragment:ex,alphamap_fragment:tx,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:rx,aomap_fragment:sx,aomap_pars_fragment:ox,batching_pars_vertex:ax,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:ux,bsdfs:fx,iridescence_fragment:hx,bumpmap_pars_fragment:dx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:vx,color_fragment:xx,color_pars_fragment:_x,color_pars_vertex:Mx,color_vertex:yx,common:bx,cube_uv_reflection_fragment:Sx,defaultnormal_vertex:Ex,displacementmap_pars_vertex:wx,displacementmap_vertex:Tx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:Px,envmap_fragment:Ix,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Ux,envmap_physical_pars_fragment:qx,envmap_vertex:zx,fog_vertex:Nx,fog_pars_vertex:Fx,fog_fragment:kx,fog_pars_fragment:Ox,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Vx,lights_pars_begin:Wx,lights_toon_fragment:Xx,lights_toon_pars_fragment:Yx,lights_phong_fragment:jx,lights_phong_pars_fragment:$x,lights_physical_fragment:Zx,lights_physical_pars_fragment:Kx,lights_fragment_begin:Jx,lights_fragment_maps:Qx,lights_fragment_end:e_,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:r_,map_fragment:s_,map_pars_fragment:o_,map_particle_fragment:a_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:u_,morphinstance_vertex:f_,morphcolor_vertex:h_,morphnormal_vertex:d_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:v_,normal_pars_fragment:x_,normal_pars_vertex:__,normal_vertex:M_,normalmap_pars_fragment:y_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:S_,clearcoat_pars_fragment:E_,iridescence_pars_fragment:w_,opaque_fragment:T_,packing:A_,premultiplied_alpha_fragment:R_,project_vertex:C_,dithering_fragment:P_,dithering_pars_fragment:I_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:z_,shadowmap_vertex:N_,shadowmask_pars_fragment:F_,skinbase_vertex:k_,skinning_pars_vertex:O_,skinning_vertex:B_,skinnormal_vertex:G_,specularmap_fragment:H_,specularmap_pars_fragment:V_,tonemapping_fragment:W_,tonemapping_pars_fragment:q_,transmission_fragment:X_,transmission_pars_fragment:Y_,uv_pars_fragment:j_,uv_pars_vertex:$_,uv_vertex:Z_,worldpos_vertex:K_,background_vert:J_,background_frag:Q_,backgroundCube_vert:eM,backgroundCube_frag:tM,cube_vert:nM,cube_frag:iM,depth_vert:rM,depth_frag:sM,distanceRGBA_vert:oM,distanceRGBA_frag:aM,equirect_vert:lM,equirect_frag:cM,linedashed_vert:uM,linedashed_frag:fM,meshbasic_vert:hM,meshbasic_frag:dM,meshlambert_vert:pM,meshlambert_frag:mM,meshmatcap_vert:gM,meshmatcap_frag:vM,meshnormal_vert:xM,meshnormal_frag:_M,meshphong_vert:MM,meshphong_frag:yM,meshphysical_vert:bM,meshphysical_frag:SM,meshtoon_vert:EM,meshtoon_frag:wM,points_vert:TM,points_frag:AM,shadow_vert:RM,shadow_frag:CM,sprite_vert:PM,sprite_frag:IM},pe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},bi={basic:{uniforms:En([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:En([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new et(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:En([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:En([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:En([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new et(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:En([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:En([pe.points,pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:En([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:En([pe.common,pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:En([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:En([pe.sprite,pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:En([pe.common,pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:En([pe.lights,pe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};bi.physical={uniforms:En([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const pa={r:0,b:0,g:0},Dr=new ti,LM=new Tt;function DM(t,e,n,i,r,s,o){const a=new et(0);let l=s===!0?0:1,c,h,f=null,p=0,d=null;function v(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?n:e).get(y)),y}function _(x){let y=!1;const M=v(x);M===null?u(a,l):M&&M.isColor&&(u(M,1),y=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(x,y){const M=v(y);M&&(M.isCubeTexture||M.mapping===Sl)?(h===void 0&&(h=new Qt(new Di(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:Ws(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Dr.copy(y.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(LM.makeRotationFromEuler(Dr)),h.material.toneMapped=_t.getTransfer(M.colorSpace)!==Rt,(f!==M||p!==M.version||d!==t.toneMapping)&&(h.material.needsUpdate=!0,f=M,p=M.version,d=t.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qt(new ni(2,2),new Qi({name:"BackgroundMaterial",uniforms:Ws(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_t.getTransfer(M.colorSpace)!==Rt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,p=M.version,d=t.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,y){x.getRGB(pa,m0(t)),i.buffers.color.setClear(pa.r,pa.g,pa.b,y,o)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(a,l)},render:_,addToRenderList:g,dispose:m}}function UM(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,o=!1;function a(E,L,I,U,B){let q=!1;const W=f(U,I,L);s!==W&&(s=W,c(s.object)),q=d(E,U,I,B),q&&v(E,U,I,B),B!==null&&e.update(B,t.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(E,L,I,U),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return t.createVertexArray()}function c(E){return t.bindVertexArray(E)}function h(E){return t.deleteVertexArray(E)}function f(E,L,I){const U=I.wireframe===!0;let B=i[E.id];B===void 0&&(B={},i[E.id]=B);let q=B[L.id];q===void 0&&(q={},B[L.id]=q);let W=q[U];return W===void 0&&(W=p(l()),q[U]=W),W}function p(E){const L=[],I=[],U=[];for(let B=0;B<n;B++)L[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:U,object:E,attributes:{},index:null}}function d(E,L,I,U){const B=s.attributes,q=L.attributes;let W=0;const J=I.getAttributes();for(const Y in J)if(J[Y].location>=0){const he=B[Y];let xe=q[Y];if(xe===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(xe=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(xe=E.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function v(E,L,I,U){const B={},q=L.attributes;let W=0;const J=I.getAttributes();for(const Y in J)if(J[Y].location>=0){let he=q[Y];he===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(he=E.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),B[Y]=xe,W++}s.attributes=B,s.attributesNum=W,s.index=U}function _(){const E=s.newAttributes;for(let L=0,I=E.length;L<I;L++)E[L]=0}function g(E){u(E,0)}function u(E,L){const I=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;I[E]=1,U[E]===0&&(t.enableVertexAttribArray(E),U[E]=1),B[E]!==L&&(t.vertexAttribDivisor(E,L),B[E]=L)}function m(){const E=s.newAttributes,L=s.enabledAttributes;for(let I=0,U=L.length;I<U;I++)L[I]!==E[I]&&(t.disableVertexAttribArray(I),L[I]=0)}function x(E,L,I,U,B,q,W){W===!0?t.vertexAttribIPointer(E,L,I,B,q):t.vertexAttribPointer(E,L,I,U,B,q)}function y(E,L,I,U){_();const B=U.attributes,q=I.getAttributes(),W=L.defaultAttributeValues;for(const J in q){const Y=q[J];if(Y.location>=0){let se=B[J];if(se===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){const he=se.normalized,xe=se.itemSize,Ue=e.get(se);if(Ue===void 0)continue;const ht=Ue.buffer,Mt=Ue.type,lt=Ue.bytesPerElement,te=Mt===t.INT||Mt===t.UNSIGNED_INT||se.gpuType===Mf;if(se.isInterleavedBufferAttribute){const ie=se.data,ye=ie.stride,Be=se.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<Y.locationSize;Re++)u(Y.location+Re,ie.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<Y.locationSize;Re++)g(Y.location+Re);t.bindBuffer(t.ARRAY_BUFFER,ht);for(let Re=0;Re<Y.locationSize;Re++)x(Y.location+Re,xe/Y.locationSize,Mt,he,ye*lt,(Be+xe/Y.locationSize*Re)*lt,te)}else{if(se.isInstancedBufferAttribute){for(let ie=0;ie<Y.locationSize;ie++)u(Y.location+ie,se.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ie=0;ie<Y.locationSize;ie++)g(Y.location+ie);t.bindBuffer(t.ARRAY_BUFFER,ht);for(let ie=0;ie<Y.locationSize;ie++)x(Y.location+ie,xe/Y.locationSize,Mt,he,xe*lt,xe/Y.locationSize*ie*lt,te)}}else if(W!==void 0){const he=W[J];if(he!==void 0)switch(he.length){case 2:t.vertexAttrib2fv(Y.location,he);break;case 3:t.vertexAttrib3fv(Y.location,he);break;case 4:t.vertexAttrib4fv(Y.location,he);break;default:t.vertexAttrib1fv(Y.location,he)}}}}m()}function M(){P();for(const E in i){const L=i[E];for(const I in L){const U=L[I];for(const B in U)h(U[B].object),delete U[B];delete L[I]}delete i[E]}}function b(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const I in L){const U=L[I];for(const B in U)h(U[B].object),delete U[B];delete L[I]}delete i[E.id]}function w(E){for(const L in i){const I=i[L];if(I[E.id]===void 0)continue;const U=I[E.id];for(const B in U)h(U[B].object),delete U[B];delete I[E.id]}}function P(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:m}}function zM(t,e,n){let i;function r(c){i=c}function s(c,h){t.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,f){f!==0&&(t.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let v=0;v<f;v++)d+=h[v];n.update(d,i,1)}function l(c,h,f,p){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)o(c[v],h[v],p[v]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let v=0;for(let _=0;_<f;_++)v+=h[_]*p[_];n.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function NM(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==hi&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const P=w===Oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Li&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ti&&!P)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function FM(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new cr,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||i!==0||r;return r=p,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){n=h(f,p,0)},this.setState=function(f,p,d){const v=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,u=t.get(f);if(!r||v===null||v.length===0||s&&!g)s?h(null):c();else{const m=s?0:i,x=m*4;let y=u.clippingState||null;l.value=y,y=h(v,p,x,d);for(let M=0;M!==x;++M)y[M]=n[M];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,d,v){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,v!==!0||g===null){const u=d+_*4,m=p.matrixWorldInverse;a.getNormalMatrix(m),(g===null||g.length<u)&&(g=new Float32Array(u));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(f[x]).applyMatrix4(m,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function kM(t){let e=new WeakMap;function n(o,a){return a===jc?o.mapping=Gs:a===$c&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===jc||a===$c)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new F1(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ts=4,nd=[.125,.215,.35,.446,.526,.582],Gr=20,dc=new b0,id=new et;let pc=null,mc=0,gc=0,vc=!1;const Fr=(1+Math.sqrt(5))/2,Ms=1/Fr,rd=[new G(-Fr,Ms,0),new G(Fr,Ms,0),new G(-Ms,0,Fr),new G(Ms,0,Fr),new G(0,Fr,-Ms),new G(0,Fr,Ms),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],OM=new G;class sd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=OM}=s;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=vc,e.scissorTest=!1,ma(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Gs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Oo,format:hi,colorSpace:Vs,depthBuffer:!1},r=od(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=BM(s)),this._blurMaterial=GM(s,e,n)}return r}_compileMaterial(e){const n=new Qt(this._lodPlanes[0],e);this._renderer.compile(n,dc)}_sceneToCubeUV(e,n,i,r,s){const l=new Kn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(id),f.toneMapping=vr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const _=new Cn({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),g=new Qt(new Di,_);let u=!1;const m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,u=!0):(_.color.copy(id),u=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));const M=this._cubeSize;ma(r,y*M,x>2?M:0,M,M),f.setRenderTarget(r),u&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Gs||e.mapping===Hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ma(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,dc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rd[(r-s-1)%rd.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Qt(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Gr-1),_=s/v,g=isFinite(s)?1+Math.floor(h*_):Gr;g>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gr}`);const u=[];let m=0;for(let w=0;w<Gr;++w){const P=w/_,S=Math.exp(-P*P/2);u.push(S),w===0?m+=S:w<g&&(m+=2*S)}for(let w=0;w<u.length;w++)u[w]=u[w]/m;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:x}=this;p.dTheta.value=v,p.mipInt.value=x-i;const y=this._sizeLods[r],M=3*y*(r>x-Ts?r-x+Ts:0),b=4*(this._cubeSize-y);ma(n,M,b,3*y,2*y),l.setRenderTarget(n),l.render(f,dc)}}function BM(t){const e=[],n=[],i=[];let r=t;const s=t-Ts+1+nd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Ts?l=nd[o-t+Ts-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,v=6,_=3,g=2,u=1,m=new Float32Array(_*v*d),x=new Float32Array(g*v*d),y=new Float32Array(u*v*d);for(let b=0;b<d;b++){const w=b%3*2/3-1,P=b>2?0:-1,S=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];m.set(S,_*v*b),x.set(p,g*v*b);const E=[b,b,b,b,b,b];y.set(E,u*v*b)}const M=new xn;M.setAttribute("position",new Qn(m,_)),M.setAttribute("uv",new Qn(x,g)),M.setAttribute("faceIndex",new Qn(y,u)),e.push(M),r>Ts&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function od(t,e,n){const i=new yr(t,e,n);return i.texture.mapping=Sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ma(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function GM(t,e,n){const i=new Float32Array(Gr),r=new G(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:kf(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function ad(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kf(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function ld(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gr,depthTest:!1,depthWrite:!1})}function kf(){return`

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
	`}function HM(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===jc||l===$c,h=l===Gs||l===Hs;if(c||h){let f=e.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return n===null&&(n=new sd(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(n===null&&(n=new sd(t)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function VM(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function WM(t,e,n,i){const r={},s=new WeakMap;function o(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete r[p.id];const d=s.get(p);d&&(e.remove(d),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,n.memory.geometries++),p}function l(f){const p=f.attributes;for(const d in p)e.update(p[d],t.ARRAY_BUFFER)}function c(f){const p=[],d=f.index,v=f.attributes.position;let _=0;if(d!==null){const m=d.array;_=d.version;for(let x=0,y=m.length;x<y;x+=3){const M=m[x+0],b=m[x+1],w=m[x+2];p.push(M,b,b,w,w,M)}}else if(v!==void 0){const m=v.array;_=v.version;for(let x=0,y=m.length/3-1;x<y;x+=3){const M=x+0,b=x+1,w=x+2;p.push(M,b,b,w,w,M)}}else return;const g=new(u0(p)?p0:d0)(p,1);g.version=_;const u=s.get(f);u&&e.remove(u),s.set(f,g)}function h(f){const p=s.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function qM(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){t.drawElements(i,d,s,p*o),n.update(d,i,1)}function c(p,d,v){v!==0&&(t.drawElementsInstanced(i,d,s,p*o,v),n.update(d,i,v))}function h(p,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,v);let g=0;for(let u=0;u<v;u++)g+=d[u];n.update(g,i,1)}function f(p,d,v,_){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)c(p[u]/o,d[u],_[u]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,p,0,_,0,v);let u=0;for(let m=0;m<v;m++)u+=d[m]*_[m];n.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function XM(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function YM(t,e,n){const i=new WeakMap,r=new qt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==f){let E=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var d=E;p!==void 0&&p.texture.dispose();const v=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*b*4*f),P=new f0(w,M,b,f);P.type=Ti,P.needsUpdate=!0;const S=y*4;for(let L=0;L<f;L++){const I=u[L],U=m[L],B=x[L],q=M*b*4*L;for(let W=0;W<I.count;W++){const J=W*S;v===!0&&(r.fromBufferAttribute(I,W),w[q+J+0]=r.x,w[q+J+1]=r.y,w[q+J+2]=r.z,w[q+J+3]=0),_===!0&&(r.fromBufferAttribute(U,W),w[q+J+4]=r.x,w[q+J+5]=r.y,w[q+J+6]=r.z,w[q+J+7]=0),g===!0&&(r.fromBufferAttribute(B,W),w[q+J+8]=r.x,w[q+J+9]=r.y,w[q+J+10]=r.z,w[q+J+11]=B.itemSize===4?r.w:1)}}p={count:f,texture:P,size:new ot(M,b)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const _=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function jM(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const E0=new yn,cd=new Df(1,1),w0=new f0,T0=new M1,A0=new v0,ud=[],fd=[],hd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function Ks(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=ud[r];if(s===void 0&&(s=new Float32Array(r),ud[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function sn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function on(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Cl(t,e){let n=fd[e];n===void 0&&(n=new Int32Array(e),fd[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function $M(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function ZM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2fv(this.addr,e),on(n,e)}}function KM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(sn(n,e))return;t.uniform3fv(this.addr,e),on(n,e)}}function JM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4fv(this.addr,e),on(n,e)}}function QM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),on(n,e)}else{if(sn(n,i))return;pd.set(i),t.uniformMatrix2fv(this.addr,!1,pd),on(n,i)}}function e2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),on(n,e)}else{if(sn(n,i))return;dd.set(i),t.uniformMatrix3fv(this.addr,!1,dd),on(n,i)}}function t2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),on(n,e)}else{if(sn(n,i))return;hd.set(i),t.uniformMatrix4fv(this.addr,!1,hd),on(n,i)}}function n2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function i2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2iv(this.addr,e),on(n,e)}}function r2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3iv(this.addr,e),on(n,e)}}function s2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4iv(this.addr,e),on(n,e)}}function o2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function a2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2uiv(this.addr,e),on(n,e)}}function l2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3uiv(this.addr,e),on(n,e)}}function c2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4uiv(this.addr,e),on(n,e)}}function u2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(cd.compareFunction=c0,s=cd):s=E0,n.setTexture2D(e||s,r)}function f2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||T0,r)}function h2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||A0,r)}function d2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||w0,r)}function p2(t){switch(t){case 5126:return $M;case 35664:return ZM;case 35665:return KM;case 35666:return JM;case 35674:return QM;case 35675:return e2;case 35676:return t2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return r2;case 35669:case 35673:return s2;case 5125:return o2;case 36294:return a2;case 36295:return l2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return d2}}function m2(t,e){t.uniform1fv(this.addr,e)}function g2(t,e){const n=Ks(e,this.size,2);t.uniform2fv(this.addr,n)}function v2(t,e){const n=Ks(e,this.size,3);t.uniform3fv(this.addr,n)}function x2(t,e){const n=Ks(e,this.size,4);t.uniform4fv(this.addr,n)}function _2(t,e){const n=Ks(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function M2(t,e){const n=Ks(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function y2(t,e){const n=Ks(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function b2(t,e){t.uniform1iv(this.addr,e)}function S2(t,e){t.uniform2iv(this.addr,e)}function E2(t,e){t.uniform3iv(this.addr,e)}function w2(t,e){t.uniform4iv(this.addr,e)}function T2(t,e){t.uniform1uiv(this.addr,e)}function A2(t,e){t.uniform2uiv(this.addr,e)}function R2(t,e){t.uniform3uiv(this.addr,e)}function C2(t,e){t.uniform4uiv(this.addr,e)}function P2(t,e,n){const i=this.cache,r=e.length,s=Cl(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||E0,s[o])}function I2(t,e,n){const i=this.cache,r=e.length,s=Cl(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||T0,s[o])}function L2(t,e,n){const i=this.cache,r=e.length,s=Cl(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||A0,s[o])}function D2(t,e,n){const i=this.cache,r=e.length,s=Cl(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||w0,s[o])}function U2(t){switch(t){case 5126:return m2;case 35664:return g2;case 35665:return v2;case 35666:return x2;case 35674:return _2;case 35675:return M2;case 35676:return y2;case 5124:case 35670:return b2;case 35667:case 35671:return S2;case 35668:case 35672:return E2;case 35669:case 35673:return w2;case 5125:return T2;case 36294:return A2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return L2;case 36289:case 36303:case 36311:case 36292:return D2}}class z2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=p2(n.type)}}class N2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=U2(n.type)}}class F2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const xc=/(\w+)(\])?(\[|\.)?/g;function md(t,e){t.seq.push(e),t.map[e.id]=e}function k2(t,e,n){const i=t.name,r=i.length;for(xc.lastIndex=0;;){const s=xc.exec(i),o=xc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){md(n,c===void 0?new z2(a,t,e):new N2(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new F2(a),md(n,f)),n=f}}}class Ra{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);k2(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function gd(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const O2=37297;let B2=0;function G2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const vd=new Ze;function H2(t){_t._getMatrix(vd,_t.workingColorSpace,t);const e=`mat3( ${vd.elements.map(n=>n.toFixed(4))} )`;switch(_t.getTransfer(t)){case ja:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function xd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+G2(t.getShaderSource(e),a)}else return s}function V2(t,e){const n=H2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function W2(t,e){let n;switch(e){case Iv:n="Linear";break;case Lv:n="Reinhard";break;case Dv:n="Cineon";break;case Uv:n="ACESFilmic";break;case Nv:n="AgX";break;case Fv:n="Neutral";break;case zv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ga=new G;function q2(){_t.getLuminanceCoefficients(ga);const t=ga.x.toFixed(4),e=ga.y.toFixed(4),n=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Y2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function j2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ho(t){return t!==""}function _d(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(t){return t.replace($2,K2)}const Z2=new Map;function K2(t,e){let n=Je[e];if(n===void 0){const i=Z2.get(e);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Au(n)}const J2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(t){return t.replace(J2,Q2)}function Q2(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bd(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function ey(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===bl?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===uv?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function ty(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Gs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ny(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function iy(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case _f:e="ENVMAP_BLENDING_MULTIPLY";break;case Cv:e="ENVMAP_BLENDING_MIX";break;case Pv:e="ENVMAP_BLENDING_ADD";break}return e}function ry(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function sy(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=ey(n),c=ty(n),h=ny(n),f=iy(n),p=ry(n),d=X2(n),v=Y2(s),_=r.createProgram();let g,u,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ho).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ho).join(`
`),u.length>0&&(u+=`
`)):(g=[bd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),u=[bd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vr?"#define TONE_MAPPING":"",n.toneMapping!==vr?Je.tonemapping_pars_fragment:"",n.toneMapping!==vr?W2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,V2("linearToOutputTexel",n.outputColorSpace),q2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ho).join(`
`)),o=Au(o),o=_d(o,n),o=Md(o,n),a=Au(a),a=_d(a,n),a=Md(a,n),o=yd(o),a=yd(a),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",n.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=m+g+o,y=m+u+a,M=gd(r,r.VERTEX_SHADER,x),b=gd(r,r.FRAGMENT_SHADER,y);r.attachShader(_,M),r.attachShader(_,b),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(L){if(t.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",U=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(b)||"",q=I.trim(),W=U.trim(),J=B.trim();let Y=!0,se=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,M,b);else{const he=xd(r,M,"vertex"),xe=xd(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+he+`
`+xe)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||J==="")&&(se=!1);se&&(L.diagnostics={runnable:Y,programLog:q,vertexShader:{log:W,prefix:g},fragmentShader:{log:J,prefix:u}})}r.deleteShader(M),r.deleteShader(b),P=new Ra(r,_),S=j2(r,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,O2)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=B2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}let oy=0;class ay{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new ly(e),n.set(e,i)),i}}class ly{constructor(e){this.id=oy++,this.code=e,this.usedTimes=0}}function cy(t,e,n,i,r,s,o){const a=new Pf,l=new ay,c=new Set,h=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let d=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,E,L,I,U){const B=I.fog,q=U.geometry,W=S.isMeshStandardMaterial?I.environment:null,J=(S.isMeshStandardMaterial?n:e).get(S.envMap||W),Y=J&&J.mapping===Sl?J.image.height:null,se=v[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=he!==void 0?he.length:0;let Ue=0;q.morphAttributes.position!==void 0&&(Ue=1),q.morphAttributes.normal!==void 0&&(Ue=2),q.morphAttributes.color!==void 0&&(Ue=3);let ht,Mt,lt,te;if(se){const bt=bi[se];ht=bt.vertexShader,Mt=bt.fragmentShader}else ht=S.vertexShader,Mt=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);const ie=t.getRenderTarget(),ye=t.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,Re=U.isBatchedMesh===!0,at=!!S.map,nn=!!S.matcap,N=!!J,Ct=!!S.aoMap,je=!!S.lightMap,Ve=!!S.bumpMap,Te=!!S.normalMap,kt=!!S.displacementMap,Ae=!!S.emissiveMap,Ke=!!S.metalnessMap,an=!!S.roughnessMap,Xt=S.anisotropy>0,D=S.clearcoat>0,T=S.dispersion>0,X=S.iridescence>0,Q=S.sheen>0,re=S.transmission>0,K=Xt&&!!S.anisotropyMap,De=D&&!!S.clearcoatMap,fe=D&&!!S.clearcoatNormalMap,Ce=D&&!!S.clearcoatRoughnessMap,Pe=X&&!!S.iridescenceMap,ce=X&&!!S.iridescenceThicknessMap,ve=Q&&!!S.sheenColorMap,Ge=Q&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,me=!!S.specularColorMap,$e=!!S.specularIntensityMap,O=re&&!!S.transmissionMap,ue=re&&!!S.thicknessMap,de=!!S.gradientMap,Se=!!S.alphaMap,oe=S.alphaTest>0,ne=!!S.alphaHash,we=!!S.extensions;let Ye=vr;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ye=t.toneMapping);const It={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:Mt,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Re,batchingColor:Re&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Vs,alphaToCoverage:!!S.alphaToCoverage,map:at,matcap:nn,envMap:N,envMapMode:N&&J.mapping,envMapCubeUVHeight:Y,aoMap:Ct,lightMap:je,bumpMap:Ve,normalMap:Te,displacementMap:p&&kt,emissiveMap:Ae,normalMapObjectSpace:Te&&S.normalMapType===Gv,normalMapTangentSpace:Te&&S.normalMapType===Tf,metalnessMap:Ke,roughnessMap:an,anisotropy:Xt,anisotropyMap:K,clearcoat:D,clearcoatMap:De,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:T,iridescence:X,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:Q,sheenColorMap:ve,sheenRoughnessMap:Ge,specularMap:Ie,specularColorMap:me,specularIntensityMap:$e,transmission:re,transmissionMap:O,thicknessMap:ue,gradientMap:de,opaque:S.transparent===!1&&S.blending===Is&&S.alphaToCoverage===!1,alphaMap:Se,alphaTest:oe,alphaHash:ne,combine:S.combine,mapUv:at&&_(S.map.channel),aoMapUv:Ct&&_(S.aoMap.channel),lightMapUv:je&&_(S.lightMap.channel),bumpMapUv:Ve&&_(S.bumpMap.channel),normalMapUv:Te&&_(S.normalMap.channel),displacementMapUv:kt&&_(S.displacementMap.channel),emissiveMapUv:Ae&&_(S.emissiveMap.channel),metalnessMapUv:Ke&&_(S.metalnessMap.channel),roughnessMapUv:an&&_(S.roughnessMap.channel),anisotropyMapUv:K&&_(S.anisotropyMap.channel),clearcoatMapUv:De&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(S.sheenRoughnessMap.channel),specularMapUv:Ie&&_(S.specularMap.channel),specularColorMapUv:me&&_(S.specularColorMap.channel),specularIntensityMapUv:$e&&_(S.specularIntensityMap.channel),transmissionMapUv:O&&_(S.transmissionMap.channel),thicknessMapUv:ue&&_(S.thicknessMap.channel),alphaMapUv:Se&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Te||Xt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(at||Se),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ue,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ye,decodeVideoTexture:at&&S.map.isVideoTexture===!0&&_t.getTransfer(S.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ae&&S.emissiveMap.isVideoTexture===!0&&_t.getTransfer(S.emissiveMap.colorSpace)===Rt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ei,flipSided:S.side===Dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:we&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function u(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)E.push(L),E.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(m(E,S),x(E,S),E.push(t.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function m(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const E=v[S.type];let L;if(E){const I=bi[E];L=D1.clone(I.uniforms)}else L=S.uniforms;return L}function M(S,E){let L;for(let I=0,U=h.length;I<U;I++){const B=h[I];if(B.cacheKey===E){L=B,++L.usedTimes;break}}return L===void 0&&(L=new sy(t,E,S,s),h.push(L)),L}function b(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:P}}function uy(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function fy(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Sd(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ed(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,p,d,v,_,g){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:v,renderOrder:f.renderOrder,z:_,group:g},t[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=_,u.group=g),e++,u}function a(f,p,d,v,_,g){const u=o(f,p,d,v,_,g);d.transmission>0?i.push(u):d.transparent===!0?r.push(u):n.push(u)}function l(f,p,d,v,_,g){const u=o(f,p,d,v,_,g);d.transmission>0?i.unshift(u):d.transparent===!0?r.unshift(u):n.unshift(u)}function c(f,p){n.length>1&&n.sort(f||fy),i.length>1&&i.sort(p||Sd),r.length>1&&r.sort(p||Sd)}function h(){for(let f=e,p=t.length;f<p;f++){const d=t[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function hy(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Ed,t.set(i,[o])):r>=s.length?(o=new Ed,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function dy(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new et};break;case"SpotLight":n={position:new G,direction:new G,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new et,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new et,groundColor:new et};break;case"RectAreaLight":n={color:new et,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function py(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let my=0;function gy(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function vy(t){const e=new dy,n=py(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,s=new Tt,o=new Tt;function a(c){let h=0,f=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,v=0,_=0,g=0,u=0,m=0,x=0,y=0,M=0,b=0,w=0;c.sort(gy);for(let S=0,E=c.length;S<E;S++){const L=c[S],I=L.color,U=L.intensity,B=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=I.r*U,f+=I.g*U,p+=I.b*U;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],U);w++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,Y=n.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=L.shadow.matrix,m++}i.directional[d]=W,d++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(I).multiplyScalar(U),W.distance=B,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;const J=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,J.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[_]=J.matrix,L.castShadow){const Y=n.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=q,y++}_++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(I).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=W,g++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,Y=n.get(L);Y.shadowIntensity=J.intensity,Y.shadowBias=J.bias,Y.shadowNormalBias=J.normalBias,Y.shadowRadius=J.radius,Y.shadowMapSize=J.mapSize,Y.shadowCameraNear=J.camera.near,Y.shadowCameraFar=J.camera.far,i.pointShadow[v]=Y,i.pointShadowMap[v]=q,i.pointShadowMatrix[v]=L.shadow.matrix,x++}i.point[v]=W,v++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(U),W.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[u]=W,u++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;const P=i.hash;(P.directionalLength!==d||P.pointLength!==v||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==u||P.numDirectionalShadows!==m||P.numPointShadows!==x||P.numSpotShadows!==y||P.numSpotMaps!==M||P.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,P.directionalLength=d,P.pointLength=v,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=u,P.numDirectionalShadows=m,P.numPointShadows=x,P.numSpotShadows=y,P.numSpotMaps=M,P.numLightProbes=w,i.version=my++)}function l(c,h){let f=0,p=0,d=0,v=0,_=0;const g=h.matrixWorldInverse;for(let u=0,m=c.length;u<m;u++){const x=c[u];if(x.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(x.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function wd(t){const e=new vy(t),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){e.setup(n)}function l(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function xy(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new wd(t),e.set(r,[a])):s>=o.length?(a=new wd(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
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
}`;function yy(t,e,n){let i=new wl;const r=new ot,s=new ot,o=new qt,a=new V1({depthPacking:Bv}),l=new W1,c={},h=n.maxTextureSize,f={[Mr]:Dn,[Dn]:Mr,[Ei]:Ei},p=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:_y,fragmentShader:My}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const v=new xn;v.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qt(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let u=this.type;this.render=function(b,w,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const S=t.getRenderTarget(),E=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),I=t.state;I.setBlending(gr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=u!==Hi&&this.type===Hi,B=u===Hi&&this.type!==Hi;for(let q=0,W=b.length;q<W;q++){const J=b[q],Y=J.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const se=Y.getFrameExtents();if(r.multiply(se),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,Y.mapSize.y=s.y)),Y.map===null||U===!0||B===!0){const xe=this.type!==Hi?{minFilter:qn,magFilter:qn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new yr(r.x,r.y,xe),Y.map.texture.name=J.name+".shadowMap",Y.camera.updateProjectionMatrix()}t.setRenderTarget(Y.map),t.clear();const he=Y.getViewportCount();for(let xe=0;xe<he;xe++){const Ue=Y.getViewport(xe);o.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),I.viewport(o),Y.updateMatrices(J,xe),i=Y.getFrustum(),y(w,P,Y.camera,J,this.type)}Y.isPointLightShadow!==!0&&this.type===Hi&&m(Y,P),Y.needsUpdate=!1}u=this.type,g.needsUpdate=!1,t.setRenderTarget(S,E,L)};function m(b,w){const P=e.update(_);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new yr(r.x,r.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(w,null,P,p,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(w,null,P,d,_,null)}function x(b,w,P,S){let E=null;const L=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=P.isPointLight===!0?l:a,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=E.uuid,U=w.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let q=B[U];q===void 0&&(q=E.clone(),B[U]=q,w.addEventListener("dispose",M)),E=q}if(E.visible=w.visible,E.wireframe=w.wireframe,S===Hi?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=t.properties.get(E);I.light=P}return E}function y(b,w,P,S,E){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Hi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const U=e.update(b),B=b.material;if(Array.isArray(B)){const q=U.groups;for(let W=0,J=q.length;W<J;W++){const Y=q[W],se=B[Y.materialIndex];if(se&&se.visible){const he=x(b,se,S,E);b.onBeforeShadow(t,b,w,P,U,he,Y),t.renderBufferDirect(P,null,U,he,b,Y),b.onAfterShadow(t,b,w,P,U,he,Y)}}}else if(B.visible){const q=x(b,B,S,E);b.onBeforeShadow(t,b,w,P,U,q,null),t.renderBufferDirect(P,null,U,q,b,null),b.onAfterShadow(t,b,w,P,U,q,null)}}const I=b.children;for(let U=0,B=I.length;U<B;U++)y(I[U],w,P,S,E)}function M(b){b.target.removeEventListener("dispose",M);for(const P in c){const S=c[P],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const by={[Gc]:Hc,[Vc]:Xc,[Wc]:Yc,[Bs]:qc,[Hc]:Gc,[Xc]:Vc,[Yc]:Wc,[qc]:Bs};function Sy(t,e){function n(){let O=!1;const ue=new qt;let de=null;const Se=new qt(0,0,0,0);return{setMask:function(oe){de!==oe&&!O&&(t.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){O=oe},setClear:function(oe,ne,we,Ye,It){It===!0&&(oe*=Ye,ne*=Ye,we*=Ye),ue.set(oe,ne,we,Ye),Se.equals(ue)===!1&&(t.clearColor(oe,ne,we,Ye),Se.copy(ue))},reset:function(){O=!1,de=null,Se.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,de=null,Se=null,oe=null;return{setReversed:function(ne){if(ue!==ne){const we=e.get("EXT_clip_control");ne?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ue=ne;const Ye=oe;oe=null,this.setClear(Ye)}},getReversed:function(){return ue},setTest:function(ne){ne?ie(t.DEPTH_TEST):ye(t.DEPTH_TEST)},setMask:function(ne){de!==ne&&!O&&(t.depthMask(ne),de=ne)},setFunc:function(ne){if(ue&&(ne=by[ne]),Se!==ne){switch(ne){case Gc:t.depthFunc(t.NEVER);break;case Hc:t.depthFunc(t.ALWAYS);break;case Vc:t.depthFunc(t.LESS);break;case Bs:t.depthFunc(t.LEQUAL);break;case Wc:t.depthFunc(t.EQUAL);break;case qc:t.depthFunc(t.GEQUAL);break;case Xc:t.depthFunc(t.GREATER);break;case Yc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Se=ne}},setLocked:function(ne){O=ne},setClear:function(ne){oe!==ne&&(ue&&(ne=1-ne),t.clearDepth(ne),oe=ne)},reset:function(){O=!1,de=null,Se=null,oe=null,ue=!1}}}function r(){let O=!1,ue=null,de=null,Se=null,oe=null,ne=null,we=null,Ye=null,It=null;return{setTest:function(bt){O||(bt?ie(t.STENCIL_TEST):ye(t.STENCIL_TEST))},setMask:function(bt){ue!==bt&&!O&&(t.stencilMask(bt),ue=bt)},setFunc:function(bt,zi,vi){(de!==bt||Se!==zi||oe!==vi)&&(t.stencilFunc(bt,zi,vi),de=bt,Se=zi,oe=vi)},setOp:function(bt,zi,vi){(ne!==bt||we!==zi||Ye!==vi)&&(t.stencilOp(bt,zi,vi),ne=bt,we=zi,Ye=vi)},setLocked:function(bt){O=bt},setClear:function(bt){It!==bt&&(t.clearStencil(bt),It=bt)},reset:function(){O=!1,ue=null,de=null,Se=null,oe=null,ne=null,we=null,Ye=null,It=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},p=new WeakMap,d=[],v=null,_=!1,g=null,u=null,m=null,x=null,y=null,M=null,b=null,w=new et(0,0,0),P=0,S=!1,E=null,L=null,I=null,U=null,B=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=J>=2);let se=null,he={};const xe=t.getParameter(t.SCISSOR_BOX),Ue=t.getParameter(t.VIEWPORT),ht=new qt().fromArray(xe),Mt=new qt().fromArray(Ue);function lt(O,ue,de,Se){const oe=new Uint8Array(4),ne=t.createTexture();t.bindTexture(O,ne),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let we=0;we<de;we++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,Se,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(ue+we,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return ne}const te={};te[t.TEXTURE_2D]=lt(t.TEXTURE_2D,t.TEXTURE_2D,1),te[t.TEXTURE_CUBE_MAP]=lt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[t.TEXTURE_2D_ARRAY]=lt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),te[t.TEXTURE_3D]=lt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(t.DEPTH_TEST),o.setFunc(Bs),Ve(!1),Te(Sh),ie(t.CULL_FACE),Ct(gr);function ie(O){h[O]!==!0&&(t.enable(O),h[O]=!0)}function ye(O){h[O]!==!1&&(t.disable(O),h[O]=!1)}function Be(O,ue){return f[O]!==ue?(t.bindFramebuffer(O,ue),f[O]=ue,O===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=ue),O===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function Re(O,ue){let de=d,Se=!1;if(O){de=p.get(ue),de===void 0&&(de=[],p.set(ue,de));const oe=O.textures;if(de.length!==oe.length||de[0]!==t.COLOR_ATTACHMENT0){for(let ne=0,we=oe.length;ne<we;ne++)de[ne]=t.COLOR_ATTACHMENT0+ne;de.length=oe.length,Se=!0}}else de[0]!==t.BACK&&(de[0]=t.BACK,Se=!0);Se&&t.drawBuffers(de)}function at(O){return v!==O?(t.useProgram(O),v=O,!0):!1}const nn={[Br]:t.FUNC_ADD,[hv]:t.FUNC_SUBTRACT,[dv]:t.FUNC_REVERSE_SUBTRACT};nn[pv]=t.MIN,nn[mv]=t.MAX;const N={[gv]:t.ZERO,[vv]:t.ONE,[xv]:t.SRC_COLOR,[Oc]:t.SRC_ALPHA,[Ev]:t.SRC_ALPHA_SATURATE,[bv]:t.DST_COLOR,[Mv]:t.DST_ALPHA,[_v]:t.ONE_MINUS_SRC_COLOR,[Bc]:t.ONE_MINUS_SRC_ALPHA,[Sv]:t.ONE_MINUS_DST_COLOR,[yv]:t.ONE_MINUS_DST_ALPHA,[wv]:t.CONSTANT_COLOR,[Tv]:t.ONE_MINUS_CONSTANT_COLOR,[Av]:t.CONSTANT_ALPHA,[Rv]:t.ONE_MINUS_CONSTANT_ALPHA};function Ct(O,ue,de,Se,oe,ne,we,Ye,It,bt){if(O===gr){_===!0&&(ye(t.BLEND),_=!1);return}if(_===!1&&(ie(t.BLEND),_=!0),O!==fv){if(O!==g||bt!==S){if((u!==Br||y!==Br)&&(t.blendEquation(t.FUNC_ADD),u=Br,y=Br),bt)switch(O){case Is:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Eh:t.blendFunc(t.ONE,t.ONE);break;case wh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Th:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Is:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Eh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}m=null,x=null,M=null,b=null,w.set(0,0,0),P=0,g=O,S=bt}return}oe=oe||ue,ne=ne||de,we=we||Se,(ue!==u||oe!==y)&&(t.blendEquationSeparate(nn[ue],nn[oe]),u=ue,y=oe),(de!==m||Se!==x||ne!==M||we!==b)&&(t.blendFuncSeparate(N[de],N[Se],N[ne],N[we]),m=de,x=Se,M=ne,b=we),(Ye.equals(w)===!1||It!==P)&&(t.blendColor(Ye.r,Ye.g,Ye.b,It),w.copy(Ye),P=It),g=O,S=!1}function je(O,ue){O.side===Ei?ye(t.CULL_FACE):ie(t.CULL_FACE);let de=O.side===Dn;ue&&(de=!de),Ve(de),O.blending===Is&&O.transparent===!1?Ct(gr):Ct(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Se=O.stencilWrite;a.setTest(Se),Se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):ye(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(O){E!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),E=O)}function Te(O){O!==av?(ie(t.CULL_FACE),O!==L&&(O===Sh?t.cullFace(t.BACK):O===lv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ye(t.CULL_FACE),L=O}function kt(O){O!==I&&(W&&t.lineWidth(O),I=O)}function Ae(O,ue,de){O?(ie(t.POLYGON_OFFSET_FILL),(U!==ue||B!==de)&&(t.polygonOffset(ue,de),U=ue,B=de)):ye(t.POLYGON_OFFSET_FILL)}function Ke(O){O?ie(t.SCISSOR_TEST):ye(t.SCISSOR_TEST)}function an(O){O===void 0&&(O=t.TEXTURE0+q-1),se!==O&&(t.activeTexture(O),se=O)}function Xt(O,ue,de){de===void 0&&(se===null?de=t.TEXTURE0+q-1:de=se);let Se=he[de];Se===void 0&&(Se={type:void 0,texture:void 0},he[de]=Se),(Se.type!==O||Se.texture!==ue)&&(se!==de&&(t.activeTexture(de),se=de),t.bindTexture(O,ue||te[O]),Se.type=O,Se.texture=ue)}function D(){const O=he[se];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{t.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{t.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{t.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{t.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{t.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{t.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{t.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{t.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{t.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{t.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(O){ht.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),ht.copy(O))}function Ge(O){Mt.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),Mt.copy(O))}function Ie(O,ue){let de=c.get(ue);de===void 0&&(de=new WeakMap,c.set(ue,de));let Se=de.get(O);Se===void 0&&(Se=t.getUniformBlockIndex(ue,O.name),de.set(O,Se))}function me(O,ue){const Se=c.get(ue).get(O);l.get(ue)!==Se&&(t.uniformBlockBinding(ue,Se,O.__bindingPointIndex),l.set(ue,Se))}function $e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},se=null,he={},f={},p=new WeakMap,d=[],v=null,_=!1,g=null,u=null,m=null,x=null,y=null,M=null,b=null,w=new et(0,0,0),P=0,S=!1,E=null,L=null,I=null,U=null,B=null,ht.set(0,0,t.canvas.width,t.canvas.height),Mt.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:ye,bindFramebuffer:Be,drawBuffers:Re,useProgram:at,setBlending:Ct,setMaterial:je,setFlipSided:Ve,setCullFace:Te,setLineWidth:kt,setPolygonOffset:Ae,setScissorTest:Ke,activeTexture:an,bindTexture:Xt,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:X,texImage2D:Pe,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:Q,texSubImage3D:re,compressedTexSubImage2D:K,compressedTexSubImage3D:De,scissor:ve,viewport:Ge,reset:$e}}function Ey(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,T){return d?new OffscreenCanvas(D,T):Za("canvas")}function _(D,T,X){let Q=1;const re=Xt(D);if((re.width>X||re.height>X)&&(Q=X/Math.max(re.width,re.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(Q*re.width),De=Math.floor(Q*re.height);f===void 0&&(f=v(K,De));const fe=T?v(K,De):f;return fe.width=K,fe.height=De,fe.getContext("2d").drawImage(D,0,0,K,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+K+"x"+De+")."),fe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function g(D){return D.generateMipmaps}function u(D){t.generateMipmap(D)}function m(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(D,T,X,Q,re=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=T;if(T===t.RED&&(X===t.FLOAT&&(K=t.R32F),X===t.HALF_FLOAT&&(K=t.R16F),X===t.UNSIGNED_BYTE&&(K=t.R8)),T===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(K=t.R8UI),X===t.UNSIGNED_SHORT&&(K=t.R16UI),X===t.UNSIGNED_INT&&(K=t.R32UI),X===t.BYTE&&(K=t.R8I),X===t.SHORT&&(K=t.R16I),X===t.INT&&(K=t.R32I)),T===t.RG&&(X===t.FLOAT&&(K=t.RG32F),X===t.HALF_FLOAT&&(K=t.RG16F),X===t.UNSIGNED_BYTE&&(K=t.RG8)),T===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(K=t.RG8UI),X===t.UNSIGNED_SHORT&&(K=t.RG16UI),X===t.UNSIGNED_INT&&(K=t.RG32UI),X===t.BYTE&&(K=t.RG8I),X===t.SHORT&&(K=t.RG16I),X===t.INT&&(K=t.RG32I)),T===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(K=t.RGB8UI),X===t.UNSIGNED_SHORT&&(K=t.RGB16UI),X===t.UNSIGNED_INT&&(K=t.RGB32UI),X===t.BYTE&&(K=t.RGB8I),X===t.SHORT&&(K=t.RGB16I),X===t.INT&&(K=t.RGB32I)),T===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),X===t.UNSIGNED_INT&&(K=t.RGBA32UI),X===t.BYTE&&(K=t.RGBA8I),X===t.SHORT&&(K=t.RGBA16I),X===t.INT&&(K=t.RGBA32I)),T===t.RGB&&(X===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),T===t.RGBA){const De=re?ja:_t.getTransfer(Q);X===t.FLOAT&&(K=t.RGBA32F),X===t.HALF_FLOAT&&(K=t.RGBA16F),X===t.UNSIGNED_BYTE&&(K=De===Rt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(D,T){let X;return D?T===null||T===es||T===wo?X=t.DEPTH24_STENCIL8:T===Ti?X=t.DEPTH32F_STENCIL8:T===Eo&&(X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===es||T===wo?X=t.DEPTH_COMPONENT24:T===Ti?X=t.DEPTH_COMPONENT32F:T===Eo&&(X=t.DEPTH_COMPONENT16),X}function M(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==qn&&D.minFilter!==fi?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function b(D){const T=D.target;T.removeEventListener("dispose",b),P(T),T.isVideoTexture&&h.delete(T)}function w(D){const T=D.target;T.removeEventListener("dispose",w),E(T)}function P(D){const T=i.get(D);if(T.__webglInit===void 0)return;const X=D.source,Q=p.get(X);if(Q){const re=Q[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(D),Object.keys(Q).length===0&&p.delete(X)}i.remove(D)}function S(D){const T=i.get(D);t.deleteTexture(T.__webglTexture);const X=D.source,Q=p.get(X);delete Q[T.__cacheKey],o.memory.textures--}function E(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let re=0;re<T.__webglFramebuffer[Q].length;re++)t.deleteFramebuffer(T.__webglFramebuffer[Q][re]);else t.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)t.deleteFramebuffer(T.__webglFramebuffer[Q]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=D.textures;for(let Q=0,re=X.length;Q<re;Q++){const K=i.get(X[Q]);K.__webglTexture&&(t.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(D)}let L=0;function I(){L=0}function U(){const D=L;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),L+=1,D}function B(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function q(D,T){const X=i.get(D);if(D.isVideoTexture&&Ke(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(X,D,T);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+T)}function W(D,T){const X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){te(X,D,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+T)}function J(D,T){const X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){te(X,D,T);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+T)}function Y(D,T){const X=i.get(D);if(D.version>0&&X.__version!==D.version){ie(X,D,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+T)}const se={[Zc]:t.REPEAT,[$r]:t.CLAMP_TO_EDGE,[Kc]:t.MIRRORED_REPEAT},he={[qn]:t.NEAREST,[kv]:t.NEAREST_MIPMAP_NEAREST,[$o]:t.NEAREST_MIPMAP_LINEAR,[fi]:t.LINEAR,[Vl]:t.LINEAR_MIPMAP_NEAREST,[Zr]:t.LINEAR_MIPMAP_LINEAR},xe={[Hv]:t.NEVER,[jv]:t.ALWAYS,[Vv]:t.LESS,[c0]:t.LEQUAL,[Wv]:t.EQUAL,[Yv]:t.GEQUAL,[qv]:t.GREATER,[Xv]:t.NOTEQUAL};function Ue(D,T){if(T.type===Ti&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fi||T.magFilter===Vl||T.magFilter===$o||T.magFilter===Zr||T.minFilter===fi||T.minFilter===Vl||T.minFilter===$o||T.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,se[T.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,se[T.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,se[T.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,he[T.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qn||T.minFilter!==$o&&T.minFilter!==Zr||T.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ht(D,T){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",b));const Q=T.source;let re=p.get(Q);re===void 0&&(re={},p.set(Q,re));const K=B(T);if(K!==D.__cacheKey){re[K]===void 0&&(re[K]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[K].usedTimes++;const De=re[D.__cacheKey];De!==void 0&&(re[D.__cacheKey].usedTimes--,De.usedTimes===0&&S(T)),D.__cacheKey=K,D.__webglTexture=re[K].texture}return X}function Mt(D,T,X){return Math.floor(Math.floor(D/X)/T)}function lt(D,T,X,Q){const K=D.updateRanges;if(K.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,X,Q,T.data);else{K.sort((ce,ve)=>ce.start-ve.start);let De=0;for(let ce=1;ce<K.length;ce++){const ve=K[De],Ge=K[ce],Ie=ve.start+ve.count,me=Mt(Ge.start,T.width,4),$e=Mt(ve.start,T.width,4);Ge.start<=Ie+1&&me===$e&&Mt(Ge.start+Ge.count-1,T.width,4)===me?ve.count=Math.max(ve.count,Ge.start+Ge.count-ve.start):(++De,K[De]=Ge)}K.length=De+1;const fe=t.getParameter(t.UNPACK_ROW_LENGTH),Ce=t.getParameter(t.UNPACK_SKIP_PIXELS),Pe=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let ce=0,ve=K.length;ce<ve;ce++){const Ge=K[ce],Ie=Math.floor(Ge.start/4),me=Math.ceil(Ge.count/4),$e=Ie%T.width,O=Math.floor(Ie/T.width),ue=me,de=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,$e),t.pixelStorei(t.UNPACK_SKIP_ROWS,O),n.texSubImage2D(t.TEXTURE_2D,0,$e,O,ue,de,X,Q,T.data)}D.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,fe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(t.UNPACK_SKIP_ROWS,Pe)}}function te(D,T,X){let Q=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=t.TEXTURE_3D);const re=ht(D,T),K=T.source;n.bindTexture(Q,D.__webglTexture,t.TEXTURE0+X);const De=i.get(K);if(K.version!==De.__version||re===!0){n.activeTexture(t.TEXTURE0+X);const fe=_t.getPrimaries(_t.workingColorSpace),Ce=T.colorSpace===hr?null:_t.getPrimaries(T.colorSpace),Pe=T.colorSpace===hr||fe===Ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=_(T.image,!1,r.maxTextureSize);ce=an(T,ce);const ve=s.convert(T.format,T.colorSpace),Ge=s.convert(T.type);let Ie=x(T.internalFormat,ve,Ge,T.colorSpace,T.isVideoTexture);Ue(Q,T);let me;const $e=T.mipmaps,O=T.isVideoTexture!==!0,ue=De.__version===void 0||re===!0,de=K.dataReady,Se=M(T,ce);if(T.isDepthTexture)Ie=y(T.format===Ao,T.type),ue&&(O?n.texStorage2D(t.TEXTURE_2D,1,Ie,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,Ie,ce.width,ce.height,0,ve,Ge,null));else if(T.isDataTexture)if($e.length>0){O&&ue&&n.texStorage2D(t.TEXTURE_2D,Se,Ie,$e[0].width,$e[0].height);for(let oe=0,ne=$e.length;oe<ne;oe++)me=$e[oe],O?de&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Ge,me.data):n.texImage2D(t.TEXTURE_2D,oe,Ie,me.width,me.height,0,ve,Ge,me.data);T.generateMipmaps=!1}else O?(ue&&n.texStorage2D(t.TEXTURE_2D,Se,Ie,ce.width,ce.height),de&&lt(T,ce,ve,Ge)):n.texImage2D(t.TEXTURE_2D,0,Ie,ce.width,ce.height,0,ve,Ge,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,Ie,$e[0].width,$e[0].height,ce.depth);for(let oe=0,ne=$e.length;oe<ne;oe++)if(me=$e[oe],T.format!==hi)if(ve!==null)if(O){if(de)if(T.layerUpdates.size>0){const we=td(me.width,me.height,T.format,T.type);for(const Ye of T.layerUpdates){const It=me.data.subarray(Ye*we/me.data.BYTES_PER_ELEMENT,(Ye+1)*we/me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,Ye,me.width,me.height,1,ve,It)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,ce.depth,ve,me.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,Ie,me.width,me.height,ce.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?de&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,ce.depth,ve,Ge,me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,Ie,me.width,me.height,ce.depth,0,ve,Ge,me.data)}else{O&&ue&&n.texStorage2D(t.TEXTURE_2D,Se,Ie,$e[0].width,$e[0].height);for(let oe=0,ne=$e.length;oe<ne;oe++)me=$e[oe],T.format!==hi?ve!==null?O?de&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,me.width,me.height,ve,me.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?de&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Ge,me.data):n.texImage2D(t.TEXTURE_2D,oe,Ie,me.width,me.height,0,ve,Ge,me.data)}else if(T.isDataArrayTexture)if(O){if(ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,Ie,ce.width,ce.height,ce.depth),de)if(T.layerUpdates.size>0){const oe=td(ce.width,ce.height,T.format,T.type);for(const ne of T.layerUpdates){const we=ce.data.subarray(ne*oe/ce.data.BYTES_PER_ELEMENT,(ne+1)*oe/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,ve,Ge,we)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ve,Ge,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,ve,Ge,ce.data);else if(T.isData3DTexture)O?(ue&&n.texStorage3D(t.TEXTURE_3D,Se,Ie,ce.width,ce.height,ce.depth),de&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ve,Ge,ce.data)):n.texImage3D(t.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,ve,Ge,ce.data);else if(T.isFramebufferTexture){if(ue)if(O)n.texStorage2D(t.TEXTURE_2D,Se,Ie,ce.width,ce.height);else{let oe=ce.width,ne=ce.height;for(let we=0;we<Se;we++)n.texImage2D(t.TEXTURE_2D,we,Ie,oe,ne,0,ve,Ge,null),oe>>=1,ne>>=1}}else if($e.length>0){if(O&&ue){const oe=Xt($e[0]);n.texStorage2D(t.TEXTURE_2D,Se,Ie,oe.width,oe.height)}for(let oe=0,ne=$e.length;oe<ne;oe++)me=$e[oe],O?de&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,ve,Ge,me):n.texImage2D(t.TEXTURE_2D,oe,Ie,ve,Ge,me);T.generateMipmaps=!1}else if(O){if(ue){const oe=Xt(ce);n.texStorage2D(t.TEXTURE_2D,Se,Ie,oe.width,oe.height)}de&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,Ge,ce)}else n.texImage2D(t.TEXTURE_2D,0,Ie,ve,Ge,ce);g(T)&&u(Q),De.__version=K.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ie(D,T,X){if(T.image.length!==6)return;const Q=ht(D,T),re=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+X);const K=i.get(re);if(re.version!==K.__version||Q===!0){n.activeTexture(t.TEXTURE0+X);const De=_t.getPrimaries(_t.workingColorSpace),fe=T.colorSpace===hr?null:_t.getPrimaries(T.colorSpace),Ce=T.colorSpace===hr||De===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!Pe&&!ce?ve[ne]=_(T.image[ne],!0,r.maxCubemapSize):ve[ne]=ce?T.image[ne].image:T.image[ne],ve[ne]=an(T,ve[ne]);const Ge=ve[0],Ie=s.convert(T.format,T.colorSpace),me=s.convert(T.type),$e=x(T.internalFormat,Ie,me,T.colorSpace),O=T.isVideoTexture!==!0,ue=K.__version===void 0||Q===!0,de=re.dataReady;let Se=M(T,Ge);Ue(t.TEXTURE_CUBE_MAP,T);let oe;if(Pe){O&&ue&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,$e,Ge.width,Ge.height);for(let ne=0;ne<6;ne++){oe=ve[ne].mipmaps;for(let we=0;we<oe.length;we++){const Ye=oe[we];T.format!==hi?Ie!==null?O?de&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,Ye.width,Ye.height,Ie,Ye.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,$e,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,Ye.width,Ye.height,Ie,me,Ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,$e,Ye.width,Ye.height,0,Ie,me,Ye.data)}}}else{if(oe=T.mipmaps,O&&ue){oe.length>0&&Se++;const ne=Xt(ve[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,$e,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Ie,me,ve[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,$e,ve[ne].width,ve[ne].height,0,Ie,me,ve[ne].data);for(let we=0;we<oe.length;we++){const It=oe[we].image[ne].image;O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,It.width,It.height,Ie,me,It.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,$e,It.width,It.height,0,Ie,me,It.data)}}else{O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ie,me,ve[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,$e,Ie,me,ve[ne]);for(let we=0;we<oe.length;we++){const Ye=oe[we];O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,Ie,me,Ye.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,$e,Ie,me,Ye.image[ne])}}}g(T)&&u(t.TEXTURE_CUBE_MAP),K.__version=re.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ye(D,T,X,Q,re,K){const De=s.convert(X.format,X.colorSpace),fe=s.convert(X.type),Ce=x(X.internalFormat,De,fe,X.colorSpace),Pe=i.get(T),ce=i.get(X);if(ce.__renderTarget=T,!Pe.__hasExternalTextures){const ve=Math.max(1,T.width>>K),Ge=Math.max(1,T.height>>K);re===t.TEXTURE_3D||re===t.TEXTURE_2D_ARRAY?n.texImage3D(re,K,Ce,ve,Ge,T.depth,0,De,fe,null):n.texImage2D(re,K,Ce,ve,Ge,0,De,fe,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Q,re,ce.__webglTexture,0,kt(T)):(re===t.TEXTURE_2D||re>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Q,re,ce.__webglTexture,K),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Be(D,T,X){if(t.bindRenderbuffer(t.RENDERBUFFER,D),T.depthBuffer){const Q=T.depthTexture,re=Q&&Q.isDepthTexture?Q.type:null,K=y(T.stencilBuffer,re),De=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=kt(T);Ae(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,fe,K,T.width,T.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,fe,K,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,K,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,De,t.RENDERBUFFER,D)}else{const Q=T.textures;for(let re=0;re<Q.length;re++){const K=Q[re],De=s.convert(K.format,K.colorSpace),fe=s.convert(K.type),Ce=x(K.internalFormat,De,fe,K.colorSpace),Pe=kt(T);X&&Ae(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe,Ce,T.width,T.height):Ae(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Pe,Ce,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Ce,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Re(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);const re=Q.__webglTexture,K=kt(T);if(T.depthTexture.format===To)Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(T.depthTexture.format===Ao)Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function at(D){const T=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",re)};Q.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=Q}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const Q=D.texture.mipmaps;Q&&Q.length>0?Re(T.__webglFramebuffer[0],D):Re(T.__webglFramebuffer,D)}else if(X){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=t.createRenderbuffer(),Be(T.__webglDepthbuffer[Q],D,!1);else{const re=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[Q];t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,K)}}else{const Q=D.texture.mipmaps;if(Q&&Q.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Be(T.__webglDepthbuffer,D,!1);else{const re=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,K)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function nn(D,T,X){const Q=i.get(D);T!==void 0&&ye(Q.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&at(D)}function N(D){const T=D.texture,X=i.get(D),Q=i.get(T);D.addEventListener("dispose",w);const re=D.textures,K=D.isWebGLCubeRenderTarget===!0,De=re.length>1;if(De||(Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture()),Q.__version=T.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)X.__webglFramebuffer[fe][Ce]=t.createFramebuffer()}else X.__webglFramebuffer[fe]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)X.__webglFramebuffer[fe]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(De)for(let fe=0,Ce=re.length;fe<Ce;fe++){const Pe=i.get(re[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=t.createTexture(),o.memory.textures++)}if(D.samples>0&&Ae(D)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Ce=re[fe];X.__webglColorRenderbuffer[fe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);const Pe=s.convert(Ce.format,Ce.colorSpace),ce=s.convert(Ce.type),ve=x(Ce.internalFormat,Pe,ce,Ce.colorSpace,D.isXRRenderTarget===!0),Ge=kt(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,ve,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),Be(X.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(K){n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture),Ue(t.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)ye(X.__webglFramebuffer[fe][Ce],D,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else ye(X.__webglFramebuffer[fe],D,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(T)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(De){for(let fe=0,Ce=re.length;fe<Ce;fe++){const Pe=re[fe],ce=i.get(Pe);let ve=t.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ve,ce.__webglTexture),Ue(ve,Pe),ye(X.__webglFramebuffer,D,Pe,t.COLOR_ATTACHMENT0+fe,ve,0),g(Pe)&&u(ve)}n.unbindTexture()}else{let fe=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(fe,Q.__webglTexture),Ue(fe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)ye(X.__webglFramebuffer[Ce],D,T,t.COLOR_ATTACHMENT0,fe,Ce);else ye(X.__webglFramebuffer,D,T,t.COLOR_ATTACHMENT0,fe,0);g(T)&&u(fe),n.unbindTexture()}D.depthBuffer&&at(D)}function Ct(D){const T=D.textures;for(let X=0,Q=T.length;X<Q;X++){const re=T[X];if(g(re)){const K=m(D),De=i.get(re).__webglTexture;n.bindTexture(K,De),u(K),n.unbindTexture()}}}const je=[],Ve=[];function Te(D){if(D.samples>0){if(Ae(D)===!1){const T=D.textures,X=D.width,Q=D.height;let re=t.COLOR_BUFFER_BIT;const K=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,De=i.get(D),fe=T.length>1;if(fe)for(let Pe=0;Pe<T.length;Pe++)n.bindFramebuffer(t.FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,De.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Ce=D.texture.mipmaps;Ce&&Ce.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=t.STENCIL_BUFFER_BIT)),fe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const ce=i.get(T[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ce,0)}t.blitFramebuffer(0,0,X,Q,0,0,X,Q,re,t.NEAREST),l===!0&&(je.length=0,Ve.length=0,je.push(t.COLOR_ATTACHMENT0+Pe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(je.push(K),Ve.push(K),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ve)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,je))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<T.length;Pe++){n.bindFramebuffer(t.FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const ce=i.get(T[Pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,De.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,ce,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function kt(D){return Math.min(r.maxSamples,D.samples)}function Ae(D){const T=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(D){const T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function an(D,T){const X=D.colorSpace,Q=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Vs&&X!==hr&&(_t.getTransfer(X)===Rt?(Q!==hi||re!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function Xt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=Y,this.rebindTextures=nn,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ae}function wy(t,e){function n(i,r=hr){let s;const o=_t.getTransfer(r);if(i===Li)return t.UNSIGNED_BYTE;if(i===yf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===bf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===r0)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===s0)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===n0)return t.BYTE;if(i===i0)return t.SHORT;if(i===Eo)return t.UNSIGNED_SHORT;if(i===Mf)return t.INT;if(i===es)return t.UNSIGNED_INT;if(i===Ti)return t.FLOAT;if(i===Oo)return t.HALF_FLOAT;if(i===o0)return t.ALPHA;if(i===a0)return t.RGB;if(i===hi)return t.RGBA;if(i===To)return t.DEPTH_COMPONENT;if(i===Ao)return t.DEPTH_STENCIL;if(i===El)return t.RED;if(i===Sf)return t.RED_INTEGER;if(i===l0)return t.RG;if(i===Ef)return t.RG_INTEGER;if(i===wf)return t.RGBA_INTEGER;if(i===Ea||i===wa||i===Ta||i===Aa)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Qc||i===eu||i===tu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===ru)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nu||i===iu)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ru)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===su||i===ou||i===au||i===lu||i===cu||i===uu||i===fu||i===hu||i===du||i===pu||i===mu||i===gu||i===vu||i===xu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===su)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ou)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===au)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===du)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_u||i===Mu||i===yu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===_u)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bu||i===Su||i===Eu||i===wu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Su)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`;class Ry{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new _0(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Qi({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Qt(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cy extends Ys{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,d=null,v=null;const _=typeof XRWebGLBinding<"u",g=new Ry,u={},m=n.getContextAttributes();let x=null,y=null;const M=[],b=[],w=new ot;let P=null;const S=new Kn;S.viewport=new qt;const E=new Kn;E.viewport=new qt;const L=[S,E],I=new $1;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ie=M[te];return ie===void 0&&(ie=new uc,M[te]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(te){let ie=M[te];return ie===void 0&&(ie=new uc,M[te]=ie),ie.getGripSpace()},this.getHand=function(te){let ie=M[te];return ie===void 0&&(ie=new uc,M[te]=ie),ie.getHandSpace()};function q(te){const ie=b.indexOf(te.inputSource);if(ie===-1)return;const ye=M[ie];ye!==void 0&&(ye.update(te.inputSource,te.frame,c||o),ye.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",J);for(let te=0;te<M.length;te++){const ie=b[te];ie!==null&&(b[te]=null,M[te].disconnect(ie))}U=null,B=null,g.reset();for(const te in u)delete u[te];e.setRenderTarget(x),d=null,p=null,f=null,r=null,y=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",W),r.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await n.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Be=null,Re=null;m.depth&&(Re=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=m.stencil?Ao:To,Be=m.stencil?wo:es);const at={colorFormat:n.RGBA8,depthFormat:Re,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(at),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new yr(p.textureWidth,p.textureHeight,{format:hi,type:Li,depthTexture:new Df(p.textureWidth,p.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new yr(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),lt.setContext(r),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(te){for(let ie=0;ie<te.removed.length;ie++){const ye=te.removed[ie],Be=b.indexOf(ye);Be>=0&&(b[Be]=null,M[Be].disconnect(ye))}for(let ie=0;ie<te.added.length;ie++){const ye=te.added[ie];let Be=b.indexOf(ye);if(Be===-1){for(let at=0;at<M.length;at++)if(at>=b.length){b.push(ye),Be=at;break}else if(b[at]===null){b[at]=ye,Be=at;break}if(Be===-1)break}const Re=M[Be];Re&&Re.connect(ye)}}const Y=new G,se=new G;function he(te,ie,ye){Y.setFromMatrixPosition(ie.matrixWorld),se.setFromMatrixPosition(ye.matrixWorld);const Be=Y.distanceTo(se),Re=ie.projectionMatrix.elements,at=ye.projectionMatrix.elements,nn=Re[14]/(Re[10]-1),N=Re[14]/(Re[10]+1),Ct=(Re[9]+1)/Re[5],je=(Re[9]-1)/Re[5],Ve=(Re[8]-1)/Re[0],Te=(at[8]+1)/at[0],kt=nn*Ve,Ae=nn*Te,Ke=Be/(-Ve+Te),an=Ke*-Ve;if(ie.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(an),te.translateZ(Ke),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Re[10]===-1)te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Xt=nn+Ke,D=N+Ke,T=kt-an,X=Ae+(Be-an),Q=Ct*N/D*Xt,re=je*N/D*Xt;te.projectionMatrix.makePerspective(T,X,Q,re,Xt,D),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function xe(te,ie){ie===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ie.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let ie=te.near,ye=te.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),I.near=E.near=S.near=ie,I.far=E.far=S.far=ye,(U!==I.near||B!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=te.layers.mask|6,S.layers.mask=I.layers.mask&3,E.layers.mask=I.layers.mask&5;const Be=te.parent,Re=I.cameras;xe(I,Be);for(let at=0;at<Re.length;at++)xe(Re[at],Be);Re.length===2?he(I,S,E):I.projectionMatrix.copy(S.projectionMatrix),Ue(te,I,Be)};function Ue(te,ie,ye){ye===null?te.matrix.copy(ie.matrixWorld):(te.matrix.copy(ye.matrixWorld),te.matrix.invert(),te.matrix.multiply(ie.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ro*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(te){l=te,p!==null&&(p.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(te){return u[te]};let ht=null;function Mt(te,ie){if(h=ie.getViewerPose(c||o),v=ie,h!==null){const ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Be=!1;ye.length!==I.cameras.length&&(I.cameras.length=0,Be=!0);for(let N=0;N<ye.length;N++){const Ct=ye[N];let je=null;if(d!==null)je=d.getViewport(Ct);else{const Te=f.getViewSubImage(p,Ct);je=Te.viewport,N===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let Ve=L[N];Ve===void 0&&(Ve=new Kn,Ve.layers.enable(N),Ve.viewport=new qt,L[N]=Ve),Ve.matrix.fromArray(Ct.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ct.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(je.x,je.y,je.width,je.height),N===0&&(I.matrix.copy(Ve.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Be===!0&&I.cameras.push(Ve)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const N=f.getDepthInformation(ye[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let N=0;N<ye.length;N++){const Ct=ye[N].camera;if(Ct){let je=u[Ct];je||(je=new _0,u[Ct]=je);const Ve=f.getCameraImage(Ct);je.sourceTexture=Ve}}}}for(let ye=0;ye<M.length;ye++){const Be=b[ye],Re=M[ye];Be!==null&&Re!==void 0&&Re.update(Be,ie,c||o)}ht&&ht(te,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),v=null}const lt=new S0;lt.setAnimationLoop(Mt),this.setAnimationLoop=function(te){ht=te},this.dispose=function(){}}}const Ur=new ti,Py=new Tt;function Iy(t,e){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,m0(t)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function r(g,u,m,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(g,u):u.isMeshToonMaterial?(s(g,u),f(g,u)):u.isMeshPhongMaterial?(s(g,u),h(g,u)):u.isMeshStandardMaterial?(s(g,u),p(g,u),u.isMeshPhysicalMaterial&&d(g,u,y)):u.isMeshMatcapMaterial?(s(g,u),v(g,u)):u.isMeshDepthMaterial?s(g,u):u.isMeshDistanceMaterial?(s(g,u),_(g,u)):u.isMeshNormalMaterial?s(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?l(g,u,m,x):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Dn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Dn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const m=e.get(u),x=m.envMap,y=m.envMapRotation;x&&(g.envMap.value=x,Ur.copy(y),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),g.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Ur)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,m,x){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*m,g.scale.value=x*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,m){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function _(g,u){const m=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ly(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,x){const y=x.program;i.uniformBlockBinding(m,y)}function c(m,x){let y=r[m.id];y===void 0&&(v(m),y=h(m),r[m.id]=y,m.addEventListener("dispose",g));const M=x.program;i.updateUBOMapping(m,M);const b=e.render.frame;s[m.id]!==b&&(p(m),s[m.id]=b)}function h(m){const x=f();m.__bindingPointIndex=x;const y=t.createBuffer(),M=m.__size,b=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,y),y}function f(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(m){const x=r[m.id],y=m.uniforms,M=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let b=0,w=y.length;b<w;b++){const P=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,E=P.length;S<E;S++){const L=P[S];if(d(L,b,S,M)===!0){const I=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let q=0;q<U.length;q++){const W=U[q],J=_(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,I+B,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,I,L.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(m,x,y,M){const b=m.value,w=x+"_"+y;if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:M[w]=b.clone(),!0;{const P=M[w];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return M[w]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function v(m){const x=m.uniforms;let y=0;const M=16;for(let w=0,P=x.length;w<P;w++){const S=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,L=S.length;E<L;E++){const I=S[E],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,q=U.length;B<q;B++){const W=U[B],J=_(W),Y=y%M,se=Y%J.boundary,he=Y+se;y+=se,he!==0&&M-he<J.storage&&(y+=M-he),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=J.storage}}}const b=y%M;return b>0&&(y+=M-b),m.__size=y,m.__cache={},this}function _(m){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=48,x.storage=48):m.isMatrix4?(x.boundary=64,x.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),x}function g(m){const x=m.target;x.removeEventListener("dispose",g);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function u(){for(const m in r)t.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class Dy{constructor(e={}){const{canvas:n=d1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const v=new Uint32Array(4),_=new Int32Array(4);let g=null,u=null;const m=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=In;let b=0,w=0,P=null,S=-1,E=null;const L=new qt,I=new qt;let U=null;const B=new et(0);let q=0,W=n.width,J=n.height,Y=1,se=null,he=null;const xe=new qt(0,0,W,J),Ue=new qt(0,0,W,J);let ht=!1;const Mt=new wl;let lt=!1,te=!1;const ie=new Tt,ye=new G,Be=new qt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function nn(){return P===null?Y:1}let N=i;function Ct(C,H){return n.getContext(C,H)}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${xf}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",Se,!1),n.addEventListener("webglcontextcreationerror",oe,!1),N===null){const H="webgl2";if(N=Ct(H,C),N===null)throw Ct(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let je,Ve,Te,kt,Ae,Ke,an,Xt,D,T,X,Q,re,K,De,fe,Ce,Pe,ce,ve,Ge,Ie,me,$e;function O(){je=new VM(N),je.init(),Ie=new wy(N,je),Ve=new NM(N,je,e,Ie),Te=new Sy(N,je),Ve.reversedDepthBuffer&&p&&Te.buffers.depth.setReversed(!0),kt=new XM(N),Ae=new uy,Ke=new Ey(N,je,Te,Ae,Ve,Ie,kt),an=new kM(y),Xt=new HM(y),D=new J1(N),me=new UM(N,D),T=new WM(N,D,kt,me),X=new jM(N,T,D,kt),ce=new YM(N,Ve,Ke),fe=new FM(Ae),Q=new cy(y,an,Xt,je,Ve,me,fe),re=new Iy(y,Ae),K=new hy,De=new xy(je),Pe=new DM(y,an,Xt,Te,X,d,l),Ce=new yy(y,X,Ve),$e=new Ly(N,kt,Ve,Te),ve=new zM(N,je,kt),Ge=new qM(N,je,kt),kt.programs=Q.programs,y.capabilities=Ve,y.extensions=je,y.properties=Ae,y.renderLists=K,y.shadowMap=Ce,y.state=Te,y.info=kt}O();const ue=new Cy(y,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=je.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=je.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(W,J,!1))},this.getSize=function(C){return C.set(W,J)},this.setSize=function(C,H,j=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,J=H,n.width=Math.floor(C*Y),n.height=Math.floor(H*Y),j===!0&&(n.style.width=C+"px",n.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(W*Y,J*Y).floor()},this.setDrawingBufferSize=function(C,H,j){W=C,J=H,Y=j,n.width=Math.floor(C*j),n.height=Math.floor(H*j),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(xe)},this.setViewport=function(C,H,j,$){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,H,j,$),Te.viewport(L.copy(xe).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(Ue)},this.setScissor=function(C,H,j,$){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,H,j,$),Te.scissor(I.copy(Ue).multiplyScalar(Y).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(C){Te.setScissorTest(ht=C)},this.setOpaqueSort=function(C){se=C},this.setTransparentSort=function(C){he=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,j=!0){let $=0;if(C){let V=!1;if(P!==null){const le=P.texture.format;V=le===wf||le===Ef||le===Sf}if(V){const le=P.texture.type,ge=le===Li||le===es||le===Eo||le===wo||le===yf||le===bf,Ee=Pe.getClearColor(),Me=Pe.getClearAlpha(),Fe=Ee.r,We=Ee.g,ze=Ee.b;ge?(v[0]=Fe,v[1]=We,v[2]=ze,v[3]=Me,N.clearBufferuiv(N.COLOR,0,v)):(_[0]=Fe,_[1]=We,_[2]=ze,_[3]=Me,N.clearBufferiv(N.COLOR,0,_))}else $|=N.COLOR_BUFFER_BIT}H&&($|=N.DEPTH_BUFFER_BIT),j&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Se,!1),n.removeEventListener("webglcontextcreationerror",oe,!1),Pe.dispose(),K.dispose(),De.dispose(),Ae.dispose(),an.dispose(),Xt.dispose(),X.dispose(),me.dispose(),$e.dispose(),Q.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",vi),ue.removeEventListener("sessionend",Jf),Tr.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const C=kt.autoReset,H=Ce.enabled,j=Ce.autoUpdate,$=Ce.needsUpdate,V=Ce.type;O(),kt.autoReset=C,Ce.enabled=H,Ce.autoUpdate=j,Ce.needsUpdate=$,Ce.type=V}function oe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){const H=C.target;H.removeEventListener("dispose",ne),we(H)}function we(C){Ye(C),Ae.remove(C)}function Ye(C){const H=Ae.get(C).programs;H!==void 0&&(H.forEach(function(j){Q.releaseProgram(j)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,j,$,V,le){H===null&&(H=Re);const ge=V.isMesh&&V.matrixWorld.determinant()<0,Ee=mm(C,H,j,$,V);Te.setMaterial($,ge);let Me=j.index,Fe=1;if($.wireframe===!0){if(Me=T.getWireframeAttribute(j),Me===void 0)return;Fe=2}const We=j.drawRange,ze=j.attributes.position;let ct=We.start*Fe,At=(We.start+We.count)*Fe;le!==null&&(ct=Math.max(ct,le.start*Fe),At=Math.min(At,(le.start+le.count)*Fe)),Me!==null?(ct=Math.max(ct,0),At=Math.min(At,Me.count)):ze!=null&&(ct=Math.max(ct,0),At=Math.min(At,ze.count));const Wt=At-ct;if(Wt<0||Wt===1/0)return;me.setup(V,$,Ee,j,Me);let zt,Pt=ve;if(Me!==null&&(zt=D.get(Me),Pt=Ge,Pt.setIndex(zt)),V.isMesh)$.wireframe===!0?(Te.setLineWidth($.wireframeLinewidth*nn()),Pt.setMode(N.LINES)):Pt.setMode(N.TRIANGLES);else if(V.isLine){let Ne=$.linewidth;Ne===void 0&&(Ne=1),Te.setLineWidth(Ne*nn()),V.isLineSegments?Pt.setMode(N.LINES):V.isLineLoop?Pt.setMode(N.LINE_LOOP):Pt.setMode(N.LINE_STRIP)}else V.isPoints?Pt.setMode(N.POINTS):V.isSprite&&Pt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))Pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ne=V._multiDrawStarts,Gt=V._multiDrawCounts,gt=V._multiDrawCount,Un=Me?D.get(Me).bytesPerElement:1,rs=Ae.get($).currentProgram.getUniforms();for(let zn=0;zn<gt;zn++)rs.setValue(N,"_gl_DrawID",zn),Pt.render(Ne[zn]/Un,Gt[zn])}else if(V.isInstancedMesh)Pt.renderInstances(ct,Wt,V.count);else if(j.isInstancedBufferGeometry){const Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,Ne);Pt.renderInstances(ct,Wt,Gt)}else Pt.render(ct,Wt)};function It(C,H,j){C.transparent===!0&&C.side===Ei&&C.forceSinglePass===!1?(C.side=Dn,C.needsUpdate=!0,Yo(C,H,j),C.side=Mr,C.needsUpdate=!0,Yo(C,H,j),C.side=Ei):Yo(C,H,j)}this.compile=function(C,H,j=null){j===null&&(j=C),u=De.get(j),u.init(H),x.push(u),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),C!==j&&C.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const $=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const le=V.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){const Ee=le[ge];It(Ee,j,V),$.add(Ee)}else It(le,j,V),$.add(le)}),u=x.pop(),$},this.compileAsync=function(C,H,j=null){const $=this.compile(C,H,j);return new Promise(V=>{function le(){if($.forEach(function(ge){Ae.get(ge).currentProgram.isReady()&&$.delete(ge)}),$.size===0){V(C);return}setTimeout(le,10)}je.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let bt=null;function zi(C){bt&&bt(C)}function vi(){Tr.stop()}function Jf(){Tr.start()}const Tr=new S0;Tr.setAnimationLoop(zi),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(C){bt=C,ue.setAnimationLoop(C),C===null?Tr.stop():Tr.start()},ue.addEventListener("sessionstart",vi),ue.addEventListener("sessionend",Jf),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(H),H=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,H,P),u=De.get(C,x.length),u.init(H),x.push(u),ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Mt.setFromProjectionMatrix(ie,Ai,H.reversedDepth),te=this.localClippingEnabled,lt=fe.init(this.clippingPlanes,te),g=K.get(C,m.length),g.init(),m.push(g),ue.enabled===!0&&ue.isPresenting===!0){const le=y.xr.getDepthSensingMesh();le!==null&&Ul(le,H,-1/0,y.sortObjects)}Ul(C,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(se,he),at=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,at&&Pe.addToRenderList(g,C),this.info.render.frame++,lt===!0&&fe.beginShadows();const j=u.state.shadowsArray;Ce.render(j,C,H),lt===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,V=g.transmissive;if(u.setupLights(),H.isArrayCamera){const le=H.cameras;if(V.length>0)for(let ge=0,Ee=le.length;ge<Ee;ge++){const Me=le[ge];eh($,V,C,Me)}at&&Pe.render(C);for(let ge=0,Ee=le.length;ge<Ee;ge++){const Me=le[ge];Qf(g,C,Me,Me.viewport)}}else V.length>0&&eh($,V,C,H),at&&Pe.render(C),Qf(g,C,H);P!==null&&w===0&&(Ke.updateMultisampleRenderTarget(P),Ke.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(y,C,H),me.resetDefaultState(),S=-1,E=null,x.pop(),x.length>0?(u=x[x.length-1],lt===!0&&fe.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Ul(C,H,j,$){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Mt.intersectsSprite(C)){$&&Be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ie);const ge=X.update(C),Ee=C.material;Ee.visible&&g.push(C,ge,Ee,j,Be.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Mt.intersectsObject(C))){const ge=X.update(C),Ee=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Be.copy(C.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Be.copy(ge.boundingSphere.center)),Be.applyMatrix4(C.matrixWorld).applyMatrix4(ie)),Array.isArray(Ee)){const Me=ge.groups;for(let Fe=0,We=Me.length;Fe<We;Fe++){const ze=Me[Fe],ct=Ee[ze.materialIndex];ct&&ct.visible&&g.push(C,ge,ct,j,Be.z,ze)}}else Ee.visible&&g.push(C,ge,Ee,j,Be.z,null)}}const le=C.children;for(let ge=0,Ee=le.length;ge<Ee;ge++)Ul(le[ge],H,j,$)}function Qf(C,H,j,$){const V=C.opaque,le=C.transmissive,ge=C.transparent;u.setupLightsView(j),lt===!0&&fe.setGlobalState(y.clippingPlanes,j),$&&Te.viewport(L.copy($)),V.length>0&&Xo(V,H,j),le.length>0&&Xo(le,H,j),ge.length>0&&Xo(ge,H,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function eh(C,H,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new yr(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Oo:Li,minFilter:Zr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const le=u.state.transmissionRenderTarget[$.id],ge=$.viewport||L;le.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);const Ee=y.getRenderTarget(),Me=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(B),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),at&&Pe.render(j);const We=y.toneMapping;y.toneMapping=vr;const ze=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),lt===!0&&fe.setGlobalState(y.clippingPlanes,$),Xo(C,j,$),Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le),je.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let At=0,Wt=H.length;At<Wt;At++){const zt=H[At],Pt=zt.object,Ne=zt.geometry,Gt=zt.material,gt=zt.group;if(Gt.side===Ei&&Pt.layers.test($.layers)){const Un=Gt.side;Gt.side=Dn,Gt.needsUpdate=!0,th(Pt,j,$,Ne,Gt,gt),Gt.side=Un,Gt.needsUpdate=!0,ct=!0}}ct===!0&&(Ke.updateMultisampleRenderTarget(le),Ke.updateRenderTargetMipmap(le))}y.setRenderTarget(Ee,Me,Fe),y.setClearColor(B,q),ze!==void 0&&($.viewport=ze),y.toneMapping=We}function Xo(C,H,j){const $=H.isScene===!0?H.overrideMaterial:null;for(let V=0,le=C.length;V<le;V++){const ge=C[V],Ee=ge.object,Me=ge.geometry,Fe=ge.group;let We=ge.material;We.allowOverride===!0&&$!==null&&(We=$),Ee.layers.test(j.layers)&&th(Ee,H,j,Me,We,Fe)}}function th(C,H,j,$,V,le){C.onBeforeRender(y,H,j,$,V,le),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(y,H,j,$,C,le),V.transparent===!0&&V.side===Ei&&V.forceSinglePass===!1?(V.side=Dn,V.needsUpdate=!0,y.renderBufferDirect(j,H,$,V,C,le),V.side=Mr,V.needsUpdate=!0,y.renderBufferDirect(j,H,$,V,C,le),V.side=Ei):y.renderBufferDirect(j,H,$,V,C,le),C.onAfterRender(y,H,j,$,V,le)}function Yo(C,H,j){H.isScene!==!0&&(H=Re);const $=Ae.get(C),V=u.state.lights,le=u.state.shadowsArray,ge=V.state.version,Ee=Q.getParameters(C,V.state,le,H,j),Me=Q.getProgramCacheKey(Ee);let Fe=$.programs;$.environment=C.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(C.isMeshStandardMaterial?Xt:an).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Fe===void 0&&(C.addEventListener("dispose",ne),Fe=new Map,$.programs=Fe);let We=Fe.get(Me);if(We!==void 0){if($.currentProgram===We&&$.lightsStateVersion===ge)return ih(C,Ee),We}else Ee.uniforms=Q.getUniforms(C),C.onBeforeCompile(Ee,y),We=Q.acquireProgram(Ee,Me),Fe.set(Me,We),$.uniforms=Ee.uniforms;const ze=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=fe.uniform),ih(C,Ee),$.needsLights=vm(C),$.lightsStateVersion=ge,$.needsLights&&(ze.ambientLightColor.value=V.state.ambient,ze.lightProbe.value=V.state.probe,ze.directionalLights.value=V.state.directional,ze.directionalLightShadows.value=V.state.directionalShadow,ze.spotLights.value=V.state.spot,ze.spotLightShadows.value=V.state.spotShadow,ze.rectAreaLights.value=V.state.rectArea,ze.ltc_1.value=V.state.rectAreaLTC1,ze.ltc_2.value=V.state.rectAreaLTC2,ze.pointLights.value=V.state.point,ze.pointLightShadows.value=V.state.pointShadow,ze.hemisphereLights.value=V.state.hemi,ze.directionalShadowMap.value=V.state.directionalShadowMap,ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ze.spotShadowMap.value=V.state.spotShadowMap,ze.spotLightMatrix.value=V.state.spotLightMatrix,ze.spotLightMap.value=V.state.spotLightMap,ze.pointShadowMap.value=V.state.pointShadowMap,ze.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=We,$.uniformsList=null,We}function nh(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=Ra.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function ih(C,H){const j=Ae.get(C);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function mm(C,H,j,$,V){H.isScene!==!0&&(H=Re),Ke.resetTextureUnits();const le=H.fog,ge=$.isMeshStandardMaterial?H.environment:null,Ee=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Vs,Me=($.isMeshStandardMaterial?Xt:an).get($.envMap||ge),Fe=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ze=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,At=!!j.morphAttributes.color;let Wt=vr;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Wt=y.toneMapping);const zt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pt=zt!==void 0?zt.length:0,Ne=Ae.get($),Gt=u.state.lights;if(lt===!0&&(te===!0||C!==E)){const bn=C===E&&$.id===S;fe.setState($,C,bn)}let gt=!1;$.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Gt.state.version||Ne.outputColorSpace!==Ee||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==Me||$.fog===!0&&Ne.fog!==le||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==fe.numPlanes||Ne.numIntersection!==fe.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==We||Ne.morphTargets!==ze||Ne.morphNormals!==ct||Ne.morphColors!==At||Ne.toneMapping!==Wt||Ne.morphTargetsCount!==Pt)&&(gt=!0):(gt=!0,Ne.__version=$.version);let Un=Ne.currentProgram;gt===!0&&(Un=Yo($,H,V));let rs=!1,zn=!1,Qs=!1;const Ht=Un.getUniforms(),Yn=Ne.uniforms;if(Te.useProgram(Un.program)&&(rs=!0,zn=!0,Qs=!0),$.id!==S&&(S=$.id,zn=!0),rs||E!==C){Te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ht.setValue(N,"projectionMatrix",C.projectionMatrix),Ht.setValue(N,"viewMatrix",C.matrixWorldInverse);const Pn=Ht.map.cameraPosition;Pn!==void 0&&Pn.setValue(N,ye.setFromMatrixPosition(C.matrixWorld)),Ve.logarithmicDepthBuffer&&Ht.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ht.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,zn=!0,Qs=!0)}if(V.isSkinnedMesh){Ht.setOptional(N,V,"bindMatrix"),Ht.setOptional(N,V,"bindMatrixInverse");const bn=V.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ht.setValue(N,"boneTexture",bn.boneTexture,Ke))}V.isBatchedMesh&&(Ht.setOptional(N,V,"batchingTexture"),Ht.setValue(N,"batchingTexture",V._matricesTexture,Ke),Ht.setOptional(N,V,"batchingIdTexture"),Ht.setValue(N,"batchingIdTexture",V._indirectTexture,Ke),Ht.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Ht.setValue(N,"batchingColorTexture",V._colorsTexture,Ke));const jn=j.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ce.update(V,j,Un),(zn||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Ht.setValue(N,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Yn.envMap.value=Me,Yn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Yn.envMapIntensity.value=H.environmentIntensity),zn&&(Ht.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&gm(Yn,Qs),le&&$.fog===!0&&re.refreshFogUniforms(Yn,le),re.refreshMaterialUniforms(Yn,$,Y,J,u.state.transmissionRenderTarget[C.id]),Ra.upload(N,nh(Ne),Yn,Ke)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ra.upload(N,nh(Ne),Yn,Ke),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ht.setValue(N,"center",V.center),Ht.setValue(N,"modelViewMatrix",V.modelViewMatrix),Ht.setValue(N,"normalMatrix",V.normalMatrix),Ht.setValue(N,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const bn=$.uniformsGroups;for(let Pn=0,zl=bn.length;Pn<zl;Pn++){const Ar=bn[Pn];$e.update(Ar,Un),$e.bind(Ar,Un)}}return Un}function gm(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function vm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,H,j){const $=Ae.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ae.get(C.texture).__webglTexture=H,Ae.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){const j=Ae.get(C);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};const xm=N.createFramebuffer();this.setRenderTarget=function(C,H=0,j=0){P=C,b=H,w=j;let $=!0,V=null,le=!1,ge=!1;if(C){const Me=Ae.get(C);if(Me.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(Me.__webglFramebuffer===void 0)Ke.setupRenderTarget(C);else if(Me.__hasExternalTextures)Ke.rebindTextures(C,Ae.get(C.texture).__webglTexture,Ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ze=C.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&Ae.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(C)}}const Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);const We=Ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(We[H])?V=We[H][j]:V=We[H],le=!0):C.samples>0&&Ke.useMultisampledRTT(C)===!1?V=Ae.get(C).__webglMultisampledFramebuffer:Array.isArray(We)?V=We[j]:V=We,L.copy(C.viewport),I.copy(C.scissor),U=C.scissorTest}else L.copy(xe).multiplyScalar(Y).floor(),I.copy(Ue).multiplyScalar(Y).floor(),U=ht;if(j!==0&&(V=xm),Te.bindFramebuffer(N.FRAMEBUFFER,V)&&$&&Te.drawBuffers(C,V),Te.viewport(L),Te.scissor(I),Te.setScissorTest(U),le){const Me=Ae.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,j)}else if(ge){const Me=H;for(let Fe=0;Fe<C.textures.length;Fe++){const We=Ae.get(C.textures[Fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Fe,We.__webglTexture,j,Me)}}else if(C!==null&&j!==0){const Me=Ae.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(C,H,j,$,V,le,ge,Ee=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){Te.bindFramebuffer(N.FRAMEBUFFER,Me);try{const Fe=C.textures[Ee],We=Fe.format,ze=Fe.type;if(!Ve.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-$&&j>=0&&j<=C.height-V&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(H,j,$,V,Ie.convert(We),Ie.convert(ze),le))}finally{const Fe=P!==null?Ae.get(P).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(C,H,j,$,V,le,ge,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me)if(H>=0&&H<=C.width-$&&j>=0&&j<=C.height-V){Te.bindFramebuffer(N.FRAMEBUFFER,Me);const Fe=C.textures[Ee],We=Fe.format,ze=Fe.type;if(!Ve.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.bufferData(N.PIXEL_PACK_BUFFER,le.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(H,j,$,V,Ie.convert(We),Ie.convert(ze),0);const At=P!==null?Ae.get(P).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,At);const Wt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await p1(N,Wt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,le),N.deleteBuffer(ct),N.deleteSync(Wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,j=0){const $=Math.pow(2,-j),V=Math.floor(C.image.width*$),le=Math.floor(C.image.height*$),ge=H!==null?H.x:0,Ee=H!==null?H.y:0;Ke.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,ge,Ee,V,le),Te.unbindTexture()};const _m=N.createFramebuffer(),Mm=N.createFramebuffer();this.copyTextureToTexture=function(C,H,j=null,$=null,V=0,le=null){le===null&&(V!==0?(Co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=V,V=0):le=0);let ge,Ee,Me,Fe,We,ze,ct,At,Wt;const zt=C.isCompressedTexture?C.mipmaps[le]:C.image;if(j!==null)ge=j.max.x-j.min.x,Ee=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,We=j.min.y,ze=j.isBox3?j.min.z:0;else{const jn=Math.pow(2,-V);ge=Math.floor(zt.width*jn),Ee=Math.floor(zt.height*jn),C.isDataArrayTexture?Me=zt.depth:C.isData3DTexture?Me=Math.floor(zt.depth*jn):Me=1,Fe=0,We=0,ze=0}$!==null?(ct=$.x,At=$.y,Wt=$.z):(ct=0,At=0,Wt=0);const Pt=Ie.convert(H.format),Ne=Ie.convert(H.type);let Gt;H.isData3DTexture?(Ke.setTexture3D(H,0),Gt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ke.setTexture2DArray(H,0),Gt=N.TEXTURE_2D_ARRAY):(Ke.setTexture2D(H,0),Gt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const gt=N.getParameter(N.UNPACK_ROW_LENGTH),Un=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rs=N.getParameter(N.UNPACK_SKIP_PIXELS),zn=N.getParameter(N.UNPACK_SKIP_ROWS),Qs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,zt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,zt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,We),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ze);const Ht=C.isDataArrayTexture||C.isData3DTexture,Yn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const jn=Ae.get(C),bn=Ae.get(H),Pn=Ae.get(jn.__renderTarget),zl=Ae.get(bn.__renderTarget);Te.bindFramebuffer(N.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,zl.__webglFramebuffer);for(let Ar=0;Ar<Me;Ar++)Ht&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(C).__webglTexture,V,ze+Ar),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(H).__webglTexture,le,Wt+Ar)),N.blitFramebuffer(Fe,We,ge,Ee,ct,At,ge,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Ae.has(C)){const jn=Ae.get(C),bn=Ae.get(H);Te.bindFramebuffer(N.READ_FRAMEBUFFER,_m),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mm);for(let Pn=0;Pn<Me;Pn++)Ht?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,jn.__webglTexture,V,ze+Pn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,jn.__webglTexture,V),Yn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bn.__webglTexture,le,Wt+Pn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bn.__webglTexture,le),V!==0?N.blitFramebuffer(Fe,We,ge,Ee,ct,At,ge,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):Yn?N.copyTexSubImage3D(Gt,le,ct,At,Wt+Pn,Fe,We,ge,Ee):N.copyTexSubImage2D(Gt,le,ct,At,Fe,We,ge,Ee);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Yn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Gt,le,ct,At,Wt,ge,Ee,Me,Pt,Ne,zt.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Gt,le,ct,At,Wt,ge,Ee,Me,Pt,zt.data):N.texSubImage3D(Gt,le,ct,At,Wt,ge,Ee,Me,Pt,Ne,zt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,le,ct,At,ge,Ee,Pt,Ne,zt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,le,ct,At,zt.width,zt.height,Pt,zt.data):N.texSubImage2D(N.TEXTURE_2D,le,ct,At,ge,Ee,Pt,Ne,zt);N.pixelStorei(N.UNPACK_ROW_LENGTH,gt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Un),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rs),N.pixelStorei(N.UNPACK_SKIP_ROWS,zn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qs),le===0&&H.generateMipmaps&&N.generateMipmap(Gt),Te.unbindTexture()},this.initRenderTarget=function(C){Ae.get(C).__webglFramebuffer===void 0&&Ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ke.setTextureCube(C,0):C.isData3DTexture?Ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ke.setTexture2DArray(C,0):Ke.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){b=0,w=0,P=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),n.unpackColorSpace=_t._getUnpackColorSpace()}}function Uy(t,e,n){const i=t.clone(),r=e.clone().multiplyScalar(-Math.max(0,t.max.y+4)/e.y);return i.union(t.clone().translate(r)).expandByScalar(n)}function Td(t,e,n,i){const r=t.min,s=t.max,o=new G;let a=n,l=i,c=0,h=0;for(const f of[r.x,s.x])for(const p of[r.y,s.y])for(const d of[r.z,s.z]){if(o.set(f,p,d).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const v=(o.x+1)*n/2,_=(o.y+1)*i/2;a=Math.min(a,Math.floor(v)-2),l=Math.min(l,Math.floor(_)-2),c=Math.max(c,Math.ceil(v)+2),h=Math.max(h,Math.ceil(_)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(n,c)-a),h:Math.max(0,Math.min(i,h)-l)}}let st=96,Ad=Yt.crossing.id,Jn=new Uint8Array(st*st),R0=Float64Array.from({length:st*st},(t,e)=>Le(e%st-48,Math.floor(e/st)-48));const zy=Array.from({length:192},(t,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Yi=new Uint8Array(st*st),Ru=new Uint8Array(Yi.length),qs=0,Cu,Rd;const Of=new WeakMap;let As;function Pu(t){t?Jn.set(t):Jn.fill(0),As=void 0}function C0(t,e,n){const i=Of.get(t);return i&&i.x===t.x&&i.z===t.z&&i.sign===n&&i.range===e&&i.generation===qs?i:void 0}let Ca=new Uint32Array(Yi.length),Pa=new Uint8Array(Yi.length);function P0(t){Ad===t.id&&st===t.fog||(Ad=t.id,st=t.fog,Jn=new Uint8Array(st*st),R0=Float64Array.from({length:st*st},(e,n)=>Le(n%st-st/2,Math.floor(n/st)-st/2)),Yi=new Uint8Array(st*st),Ru=new Uint8Array(st*st),Ca=new Uint32Array(st*st),Pa=new Uint8Array(st*st),Cu=void 0,As=void 0,qs++)}function Ny(t,e,n){if(!(n!==void 0&&t===Cu&&n===Rd)){Cu=t,Rd=n,Yi.fill(0);for(const i of t)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-e,Math.ceil(i.z-i.d/2));r<e&&r<i.z+i.d/2;r++)for(let s=Math.max(-e,Math.ceil(i.x-i.w/2));s<e&&s<i.x+i.w/2;s++)di(F(s,r),i)&&(Yi[s+e+st*(r+e)]=1);Yi.some((i,r)=>i!==Ru[r])&&(qs++,Ru.set(Yi))}}function Fy(t,e,n){P0(Oe(e));const i=st/2;Ny(e,i,n);const r=t.flatMap(s=>k(s).map(o=>({man:o,range:Xu(s.vehicle?.kind),sign:o.port?.sign??0})));return As?.generation===qs&&As.observers.length===r.length&&r.every(({man:s,range:o,sign:a},l)=>C0(s,o,a)===As?.observers[l])?!1:(ky(t,i),As={generation:qs,observers:r.map(({man:s})=>Of.get(s))},!0)}function ky(t,e){for(let n=0;n<Jn.length;n++)Jn[n]=Jn[n]>50?108:48;for(const n of t)for(let i of k(n)){const r=Xu(n.vehicle?.kind),s=i.port?.sign??0,o=C0(i,r,s);if(o){for(let c=0;c<o.cells.length;c++)Jn[o.cells[c]]=255;continue}let a=0;const l=Le(i.x,i.z);for(const[c,h]of zy)if(!(i.port&&(h*i.port.sign<=0||Math.abs(c)>=3*Math.abs(h))))for(let f=0;f<r;f++){let p=Math.round(i.x+f*c),d=Math.round(i.z+f*h);if(p<-e||p>=e||d<-e||d>=e)break;let v=p+e+st*(d+e);if(Pa[v]||(Pa[v]=1,Ca[a++]=v,Jn[v]=255),Yi[v]&&(!i.port||f>1)||R0[v]>l+1.55)break}for(let c=0;c<a;c++)Pa[Ca[c]]=0;Of.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:qs,cells:Ca.slice(0,a)})}}let Ri=Yt.crossing;const tn=new Lf,jt=new Kn(41,1,.3,230),Et=new Dy({antialias:!1});document.body.append(Et.domElement);tn.background=new et(14145216);tn.fog=new If(14998212,.006);const mn=new j1(16772559,2.35);mn.position.set(-32,47,-18);mn.castShadow=!0;Object.assign(mn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});mn.shadow.mapSize.set(2048,2048);mn.shadow.normalBias=.045;Et.shadowMap.enabled=!0;Et.shadowMap.autoUpdate=!1;Et.shadowMap.needsUpdate=!0;Et.shadowMap.type=bl;const I0=new q1(14872063,9606013,1.72),gi=new Lf;gi.background=tn.background;gi.fog=tn.fog;tn.background=null;const L0=mn.clone();L0.castShadow=!1;tn.add(L0,I0);gi.add(mn,I0.clone());const Bt=new G(0,0,5);let Ki=.27,en=46;function gn(t=0,e=1){Ki+=t,en=h1.clamp(en*e,10,Ri.maxZoom??(Ri.id==="crossing"?80:120)),Bt.clampScalar(-Ri.bound,Ri.bound),jt.position.set(Math.sin(Ki)*.73,.69,Math.cos(Ki)*.73).multiplyScalar(en).add(Bt),jt.lookAt(Bt),jt.updateMatrixWorld()}let D0=1;function U0(t=1,e=1){D0=e;const n=e<=1?cv:bl;if(Et.shadowMap.type!==n){Et.shadowMap.type=n;const r=new Set;gi.traverse(s=>{if(s instanceof Qt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;Vo()}const i=[512,1024,1536,2048][e];mn.shadow.mapSize.x!==i&&(mn.shadow.map?.dispose(),mn.shadow.map=null,mn.shadow.mapSize.set(i,i),Et.shadowMap.needsUpdate=!0,Ds=""),Et.setPixelRatio(t),Et.setSize(innerWidth,innerHeight),jt.aspect=innerWidth/innerHeight,jt.updateProjectionMatrix(),gn()}const ao=new Z1,Oy=new cr(new G(0,1,0),0);function fn(t,e){ao.setFromCamera(new ot(t/innerWidth*2-1,1-e/innerHeight*2),jt);const n=ao.ray.intersectPlane(Oy,new G);for(let i=0;i<5;i++)ao.ray.at((Le(n.x,n.z)-ao.ray.origin.y)/ao.ray.direction.y,n);return n}const Ka=new yr(1,1);Ka.depthTexture=new Df(1,1);let Ds="",Ja=0,Mo="";const Qa=new Lf;Qa.background=gi.background;Qa.fog=gi.fog;const ji=new x0(Jn,st,st,El);ji.magFilter=ji.minFilter=fi;const z0=new Tt,ts=new Qt(new ni(2,2),new Qi({uniforms:{vision:{value:ji},fogSpan:{value:st},playableBound:{value:35.5},inverseVP:{value:z0},img:{value:Ka.texture},depth:{value:Ka.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));ts.frustumCulled=!1;ts.renderOrder=-100;tn.add(ts);let Hr,N0=96;function By(t){if(Ri.id===t.id&&ji.image.width===t.fog)return;Ri=t,P0(t),ji.dispose(),ji.image={data:Jn,width:st,height:st},ji.needsUpdate=!0,ts.material.uniforms.fogSpan.value=st,ts.material.uniforms.playableBound.value=t.bound+.5;const e=t.id==="crossing"?48:t.extent*4/3;N0=e*2,Object.assign(mn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:t.id==="crossing"?140:t.extent*5}),mn.position.set(-32,47,-18).multiplyScalar(e/48),mn.shadow.camera.updateProjectionMatrix(),jt.far=Math.max(230,t.extent*4),jt.updateProjectionMatrix(),gn(),Vo()}function Vo(t){if(t&&Ds&&!Et.shadowMap.needsUpdate){Hr=t,Et.shadowMap.needsUpdate=!0;return}Hr=void 0,Ds="",Et.shadowMap.needsUpdate=!0}const Bf=()=>[Bt.x,Bt.z,Ki,en].join();function Gf(){Mo=Bf(),Ja=0}function Gy(){return performance.now()<Ja||Mo!==Bf()}let Iu=!1;function Hy(){Iu=!1;let{width:t,height:e}=Et.domElement;const n=Bf(),i=performance.now();Mo&&n!==Mo&&(Ja=i+220),Mo=n;const r=i<Ja,s=[t,e,n].join();if(Ds!==s||Hr||!r&&Et.shadowMap.needsUpdate){Iu=!0;const a=Ka,l=1;a.setSize(Math.round(t*l),Math.round(e*l));const c=gi.userData.cutaway?.();c&&(Et.shadowMap.needsUpdate=!0);const h=mn.shadow.map;if(Hr&&!r&&!c&&Ds===s&&h){const p=4*N0/h.width,d=Td(Hr,mn.shadow.camera,h.width,h.height);d&&(h.scissor.set(d.x,d.y,d.w,d.h),h.scissorTest=!0);const v=Td(Uy(Hr,mn.position,p),jt,a.width,a.height);v&&(a.scissor.set(v.x,v.y,v.w,v.h),a.scissorTest=!0)}Hr=void 0;const f=Et.shadowMap.needsUpdate;r&&(Et.shadowMap.needsUpdate=!1),Et.setRenderTarget(a),Et.render(gi,jt),a.scissorTest=!1,h&&(h.scissorTest=!1),Et.setRenderTarget(null),r&&(Et.shadowMap.needsUpdate=f),ts.material.uniforms.img.value=a.texture,ts.material.uniforms.depth.value=a.depthTexture,z0.multiplyMatrices(jt.matrixWorld,jt.projectionMatrixInverse),Ds=s}const o=Et.shadowMap.needsUpdate;return Et.shadowMap.needsUpdate=!1,Et.render(tn,jt),Et.shadowMap.needsUpdate=o,r}const Vi=document.createElementNS("http://www.w3.org/2000/svg","svg");Vi.id="fireArc";Vi.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let Cd="",Pd=[],Id;function Vy(t,e,n,i,r){Vi.parentElement||document.getElementById("hud").prepend(Vi);const s=t?.mg||t?.atGun?k(t):[],o=t&&Er(t);if(!t||!o||s.length<2||t.boarding!=null||s.some(I=>I.route.length||I.walk>.2)){Vi.style.display="none";return}Vi.style.display="block",Vi.classList.toggle("ready",t.atGun?t.atGun.setup>=wt.setup:ju(t));const a=t.atGun?wr[_e(t)].range:void 0,l=[t.id,o.x,o.z,t.axis,a,o.port?.sign,n].join();(Id!==e||l!==Cd)&&(Id=e,Cd=l,Pd=km(o,t.axis,e,a));const c=I=>I.x.toFixed(1)+" "+I.z.toFixed(1),h=I=>new G(I.x,Le(I.x,I.z)+.18,I.z).applyMatrix4(jt.matrixWorldInverse),f=I=>{const U=I.clone().applyMatrix4(jt.projectionMatrix);return{x:(U.x+1)*i/2,z:(1-U.y)*r/2}},p=h(o),d=Pd.map(h),v=-jt.near,_=(I,U)=>I.clone().lerp(U,(v-I.z)/(U.z-I.z)),g=[p,...d],u=[];let m=g[g.length-1];for(const I of g)I.z<=v!=m.z<=v&&u.push(_(m,I)),I.z<=v&&u.push(I),m=I;if(u.length<3){Vi.style.display="none";return}const x=(I,U)=>{const B=Vi.children[I];B.getAttribute("d")!==U&&B.setAttribute("d",U)};x(0,"M"+u.map(I=>c(f(I))).join("L")+"Z");const y=d[32];if(p.z>v&&y.z>v){x(1,""),x(2,"");return}const M=f(p.z>v?_(p,y):p),b=f(y.z>v?_(p,y):y),w=A(M,b);x(1,"M"+c(M)+"L"+c(b));const P=(b.x-M.x)/(w||1),S=(b.z-M.z)/(w||1),E=(I,U)=>c({x:M.x+P*I-S*U,z:M.z+S*I+P*U}),L=Math.min(w-3,58);x(2,w<22?"":"M"+E(L-11,6)+"L"+E(L,0)+"L"+E(L-11,-6))}function el(t){return t instanceof Uint8Array?t.slice():Array.isArray(t)?t.map(el):t&&typeof t=="object"?Object.fromEntries(Object.entries(t).map(([e,n])=>[e,el(n)])):t}function Wy(t,e){const{random:n,...i}=t;return el({schema:t.armies.includes(2)||t.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function qy(t){const e=Yt[t.state?.worldId??"crossing"];if(!e||t.schema!==1&&t.schema!==2||!Array.isArray(t.state?.squads)||!t.state.blocks?.length||t.view.fog.length!==e.fog*e.fog||t.state.winner!==-1)throw new Error("Несовместимое сохранение");const n=el(t.state),i=new cf(n.blocks);Object.assign(i,n),zs(i.blocks,i.worldId),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let zr;function F0(){if(zr)return zr;const t=new Promise((e,n)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,n(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{zr===t&&(zr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return zr=t,t.catch(()=>{zr===t&&(zr=void 0)}),t}async function Xy(t,e){const n=await F0();await new Promise((i,r)=>{const s=n.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,t)})}async function Yy(t){const e=await F0();return new Promise((n,i)=>{const r=e.transaction("matches").objectStore("matches").get(t);r.onsuccess=()=>n(r.result),r.onerror=()=>i(r.error)})}const Ld=t=>document.getElementById(t);let lo=0;function k0(t,e,n,i,r){return Xy(n,Wy(t,{x:Bt.x,z:Bt.z,yaw:Ki,zoom:en,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Jn.slice()}))}function O0(t,e,n,i,r){const s=++lo,o=Ld("save");o&&(o.onclick=async()=>{try{await k0(t,e,"manual",n,i),lo===s&&(o.textContent="Сохранено",O0(t,e,n,i,r))}catch{lo===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=Ld(a);Yy(a).then(c=>{if(!c||lo!==s)return;l.hidden=!1;const h=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":ka[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",f=Yt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",p=document.createElement("span"),d=document.createElement("span");p.className="saveSummary",p.textContent=h,d.className="saveWorld",d.textContent=f,l.replaceChildren(p,d),l.title=l.ariaLabel=h+" · "+f,l.onclick=()=>{try{r(qy(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&lo===s&&(o.textContent="Нет доступа")})}}let Po=[];const Hf=new Map,Wo=new Map;let Io=0,Kr=0,Lu=[];function jy(t,e){if(Io!==t||Kr!==e){Lu=[];const n=Math.max(70,(t-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=t-80;s+=n)Lu.push(F(s,r))}Io=t,Kr=e,Po=[],Hf.clear(),Wo.clear()}function va(t,e,n){Po.push({...t,w:e,h:n})}function $y(t,e){Po.push({...t,w:e*1.35,h:e})}const Vf=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],Zy=[...Vf,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],Ky=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function tl(t,e,n,i=Vf){if(!(t.x<0||t.x>Io||t.z<0||t.z>Kr-45))for(const[r,s]of i){const o=t.x+r,a=t.z+s;if(!(a<n+54||a>Kr-74||o<e/2||o>Io-e/2)&&!(o<Math.min(153,Kr*.22+18)+e/2&&a<Kr*.22+48)&&!Po.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+n)/2+4))return Po.push({x:o,z:a,w:e,h:n}),F(o,a)}}function Jy(t,e,n){const i=tl(F(e.x,e.z-13),n?107:50,23,Wo.size?Zy:Vf);return i&&Hf.set(t,i),i}function Qy(t,e){return tl(t,Math.max(48,e.length*7+10),14)}function eb(t,e){let n=tl(e,132,30,Ky);if(!n&&e.x>=0&&e.x<=Io&&e.z>=0&&e.z<=Kr-45){const i=Lu.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);n=tl(e,132,30,i)}return n&&Wo.set(t,n),n}const Dd=.32;function B0(t,e){return Math.abs(e)>(Math.abs(t)<3.8?3.85:3.15)}function tb(){let t=new Map,e=-1;return{reset(){t.clear(),e=-1},update(n,i,r){const s=new Map;(i<e||i-e>.5)&&t.clear(),e=i;for(const o of n){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const p of[-1,1]){const d=o.id*2+(p===1?1:0),v=a.x+Math.cos(a.angle)*h*p,_=a.z-Math.sin(a.angle)*h*p,g=t.get(d),u={x:v,z:_,remaining:Dd};if(s.set(d,u),!g)continue;const m=v-g.x,x=_-g.z,y=Math.hypot(m,x);if(y>5)continue;let M=g.remaining;for(;M<=y;M+=Dd){const b=g.x+m*M/y,w=g.z+x*M/y;B0(b,w)&&r({x:b,z:w,width:f,tire:c,angle:Math.atan2(m,x)})}u.remaining=M-y}}t=s}}}function nb(t){return{clouds:t?Math.min(10,Math.floor(80/t)):0,fragments:t?Math.min(9,Math.floor(96/t)):0}}function ib(t,e,n,i,r){const s=t.createBufferSource(),o=t.createGain(),a=t.createStereoPanner();let l=!1;function c(h){l||(l=!0,s.onended=null,h&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(n),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let Vn,Lo;const dr={},Ud=new WeakSet,_c=new WeakMap,zd=new WeakMap,_i=new Map,nl=new Set;let Mc=0,Nd=-1;function Wf(){if(!Vn){let t;try{t=new AudioContext;const e=t.createGain();e.gain.value=0,e.connect(t.destination),Vn=t,Lo=e,Vn.suspend().catch(console.warn)}catch(e){return t?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(n=>n.arrayBuffer()).then(n=>Vn.decodeAudioData(n)).then(n=>dr[e]=n).catch(console.warn)}return!0}function rb(){Wf()&&Vn.resume().catch(console.warn)}function sb(){if(Vn){Lo.gain.cancelScheduledValues(Vn.currentTime),Lo.gain.value=0;for(const t of nl)t.dispose();for(const t of _i.values())t.dispose();_i.clear(),Vn.suspend().catch(console.warn)}}function Du(t,e){const n=ib(Vn,t,Lo,e,()=>nl.delete(n));return e||nl.add(n),n}function G0(t,e,n){const i=e.x-Bt.x,r=e.z-Bt.z,s=n/(1+Math.hypot(i,r,en*.25)*.075);t.gain.gain.setTargetAtTime(s,Vn.currentTime,.012),t.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Ki)-r*Math.sin(Ki))/Math.max(8,en*.43)))}function co(t,e,n,i=10){if(!dr[t]||nl.size>=i)return;const r=Du(dr[t],!1);G0(r,e,n)}function ob(t,e,n,i){if(!Vn)return;Lo.gain.setTargetAtTime(i?0:1,Vn.currentTime,.016),n<Nd&&(Mc=0),Nd=n;const r=new Set;if(!i){dr.breeze&&(_i.has(-1)||_i.set(-1,Du(dr.breeze,!0)),_i.get(-1).gain.gain.setTargetAtTime(.33,Vn.currentTime,.4),r.add(-1)),n>=Mc&&dr.distant&&(co("distant",{x:-20,z:0},.5,5),Mc=n+18+6*Math.sin(n));for(const s of t)if(!Ud.has(s)){if(Ud.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";co(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&co("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&dr.motor){const o=s.men[0];_i.has(s.id)||_i.set(s.id,Du(dr.motor,!0));const a=_i.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,G0(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&_c.has(o)&&_c.get(o)!==a&&co("stride",o,.095,3),_c.set(o,a),o.reload>0&&o.reload>(zd.get(o)??0)&&co("reload",o,.35,6),zd.set(o,o.reload)}}}for(const[s,o]of _i)r.has(s)||(o.dispose(),_i.delete(s))}const ur=new Ui(new Di,new Cn({color:16768914}),64);ur.frustumCulled=!1;const Pl=new Qt(new Zs(4.27,4.36,72),new Cn({color:16766856,transparent:!0,opacity:.76}));Pl.rotation.x=-Math.PI/2;Pl.position.y=.21;tn.add(ur,Pl);function ab(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");let n=e.createRadialGradient(32,32,1,32,32,31);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.48,"rgba(255,255,255,.62)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new Tl(t)}const qf=ab(),ui=new Ui(new ni(2.4,2.4),new Cn({transparent:!0,map:qf,opacity:.87,depthWrite:!1}),100);ui.frustumCulled=!1;tn.add(ui);const lb=new et;let Uu=100;function Es(t,e,n,i,r){ui.count>=Uu||(yt.quaternion.copy(jt.quaternion),yt.position.set(t,e,n),yt.scale.setScalar(i),yt.updateMatrix(),ui.setMatrixAt(ui.count,yt.matrix),ui.setColorAt(ui.count++,lb.setHex(r)))}const Vr=new Ui(new Di,new Cn({color:5982517}),96);Vr.frustumCulled=!1;tn.add(Vr);const cb=[0,1].map(()=>{const t=new Qt(new Zs(An-.17,An,48),new Cn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.renderOrder=8,tn.add(t),t}),yt=new $t;function Xf(t,e,n,i,r){ob(t,i,r,e),Vr.count=0,ui.count=0;const s=Math.max(0,t.length-32);let o=0;for(let c=s;c<t.length;c++){const h=t[c].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:l}=nb(o);Uu=100-o*a,hb(i,r),cb.forEach((c,h)=>{const f=n.find(p=>p.team===h&&p.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,Le(f.from.x,f.from.z)+.1,f.from.z))});for(const c of n){if(c.kind==="barrage"){const d=c.duration-c.age;d<.55&&Es(c.to.x,Le(c.to.x,c.to.z)+d*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,p=c.from.z+(c.to.z-c.from.z)*h;Es(f,Le(f,p)+2-h+(c.kind==="mortar"?9:.7)*Math.sin(Math.PI*h),p,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const p=(r*.45+f/9)%1;Es(h.x+1.6*p,Le(h.x,h.z)+1.6+p*4,h.z+.28*Math.sin(f),.25+p*.55,h.hp<=0&&p<.18?16748327:3552305)}}ur.count=0;for(let c=s;c<t.length;c++){const h=t[c];let f=h.from,p=h.to;if(h.kind==="impact"||h.kind==="bounce"){Uu+=a;const _=h.age;for(let g=0;g<l;g++){const u=Math.floor(g*9/l),m=.18+(2+u*.47)*_-6*_*_;m<=0||(yt.position.set(f.x+Math.cos(u*2.4)*_*3,Le(f.x,f.z)+m,f.z+Math.sin(u*2.4)*_*3),yt.rotation.set(u+_*8,u-_*4,_*9),yt.scale.set(.12,.1,.27),yt.updateMatrix(),Vr.count<96&&Vr.setMatrixAt(Vr.count++,yt.matrix))}for(let g=0;g<a;g++){const u=a===10?g:g*2*Math.PI/a;Es(f.x+Math.cos(u)*Math.min(.25,_)*7+_,Le(f.x,f.z)+.3+_*(u+2)*.28,f.z+Math.sin(u)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const _=4/Math.max(1,Math.hypot(f.x-p.x,f.z-p.z));Es(f.x+(p.x-f.x)*_,Le(f.x,f.z)+2,f.z+(p.z-f.z)*_,.6-h.age*2,16760649);continue}let d=new G(f.x,Le(f.x,f.z)+(h.muzzle??1.4),f.z),v=new G(p.x,Le(p.x,p.z)+(h.chest??1),p.z);yt.position.copy(d).lerp(v,.17+h.age*4),yt.lookAt(v),yt.scale.set(.042,.042,d.distanceTo(v)*.23),yt.updateMatrix(),ur.setMatrixAt(ur.count++,yt.matrix),yt.position.copy(d).lerp(v,Math.min(1,1.3/Math.max(.01,d.distanceTo(v)))),yt.scale.setScalar(.17),yt.updateMatrix(),ur.setMatrixAt(ur.count++,yt.matrix)}Vr.instanceMatrix.needsUpdate=!0,ui.instanceMatrix.needsUpdate=!0,ui.instanceColor&&(ui.instanceColor.needsUpdate=!0),ur.instanceMatrix.needsUpdate=!0}const Wr=new Ui(new ni(2.9,2.9),new Cn({map:qf,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);Wr.frustumCulled=!1;tn.add(Wr);let Fd;function ub(t){if(!(Wr.count===t.length&&Fd===t.at(-1))){Fd=t.at(-1),Wr.count=0;for(const{x:e,z:n}of t)yt.rotation.set(-Math.PI/2+Math.atan((Le(e,n-1)-Le(e,n+1))*.5),Math.atan((Le(e-1,n)-Le(e+1,n))*.5),0),yt.position.set(e,Le(e,n)+.055,n),yt.scale.set(1.15,.92,1),yt.updateMatrix(),Wr.setMatrixAt(Wr.count++,yt.matrix);Wr.instanceMatrix.needsUpdate=!0}}const qr=new Ui(new ni(1,1),new Cn({map:qf,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function H0(t,e){const n=document.createElement("canvas");n.width=64,n.height=48;const i=n.getContext("2d"),r=(l,c,h,f,p)=>{i.fillStyle="rgba(255,255,255,"+p+")",i.fillRect(l,c,h,f)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),t){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new Ui(new ni(1,.34),new Cn({map:new Tl(n),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=t?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,tn.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,X0(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const V0=H0(!1,640),W0=H0(!0,240),q0=tb();qr.frustumCulled=!1;tn.add(qr);let Ia=-1;function fb(t,e){return Math.abs(t)<3.5&&Math.abs(e)<3.54?.17:Le(t,e)+.055}function X0(t,e,n,i,r){const s=Math.atan((Le(t,e-1)-Le(t,e+1))*.5),o=Math.atan((Le(t+1,e)-Le(t-1,e))*.5);return yt.position.set(t,fb(t,e),e),yt.rotation.set(s,0,o),yt.rotateY(n),yt.rotateX(-Math.PI/2),yt.scale.set(i,r,1),yt.updateMatrix(),yt.matrix}function zu(){q0.reset(),V0.clear(),W0.clear(),Ia=-1}function hb(t,e){(e<Ia||Ia<0)&&zu(),Ia=e,q0.update(t,e,n=>(n.tire?W0:V0).stamp(n)),qr.count=0;for(const n of t)for(const i of n.men)if(!(i.hp<=0)){if(!n.vehicle){qr.count<160&&qr.setMatrixAt(qr.count++,X0(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(n.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(n.vehicle.speed);B0(o,a)&&Es(o,Le(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}qr.instanceMatrix.needsUpdate=!0}const St=t=>document.getElementById(t);function il(){const t=Xi?.armies[Xi.player]??0;return{heavy:"Тяжёлый "+it(t,"heavy").name,destroyer:"ПТ-САУ "+it(t,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",mortar:"Миномёт · "+dp[t],atGun:"ПТ-пушка · "+wr[t].name,engineer:xp[t]+" · 4",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const Nu=["infantry","mg","mortar","atGun","engineer","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function Y0(t){const e=On[t];return il()[t]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const kd=[7983871,16482405,16241034,10066312],Od=Array.from({length:11},(t,e)=>{const i=new Zs(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new Qt(i,new Cn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,tn.add(r),r});let Xi,La=[],yc;function db(t,e){const n=t.supply,i=n.nodes[e];return i.contested||i.owner===-1?2:i.owner===t.player?Ot(n,t.player,e)?0:3:1}function pb(t){Bt.set(t.x,0,t.z),gn(),St("hq").hidden=!0}function mb(t,e=()=>{}){St("hud").insertAdjacentHTML("beforeend",`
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
</section>`),Xg(()=>Xi,()=>La,e),St("openHQ").onclick=()=>{St("hq").hidden=!St("hq").hidden},St("closeHQ").onclick=()=>St("hq").hidden=!0;for(const n of Nu){const i=document.createElement("button"),r=On[n];i.id="buy-"+n,Tn(i,Y0(n)),i.onclick=()=>{const s=La.length===1?Xi.squads[La[0]]:void 0;if(n==="barrage"){const a=xl(Xi,Xi.player,n);if(a){St("why").textContent=a;return}St("hq").hidden=!0,t();return}const o=Kt(Xi,Xi.player,n,s);St("why").textContent=o||(n==="engineer"?"Заказ принят. «Мешки» — укрепление за 20 резервов. «Помочь ремонту» — к своей машине у связанного сектора; обычный ремонт стоит 12 топлива.":n==="atGun"?`Заказ принят. «Сектор» задаёт направление огня. Два бойца, установка ${wt.setup} с; выстрел — ${wt.ammo} боеп. Перекатка медленная, посадка в БТР недоступна.`:n==="mortar"?`Заказ принят. Три бойца, установка ${Nt.setup} с. «Навесной огонь» — по видимой области, ${Nt.ammo} боеп. за мину.`:n==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":il()[n]+(r.time?" — заказ принят":" — выполнено"))},St("orders").append(i)}}function gb(t,e,n,i){Xi=t,La=e;const r=t.supply;if(Pl.visible=!r&&!t.annihilation,St("hud").classList.toggle("supply",!!r),St("openHQ").hidden=St("sites").hidden=!r,(i||!r||yc!==t)&&(St("hq").hidden=!0),yc!==t){yc=t,St("buy-heavy").hidden=!Ma(t.armies[t.player],"heavy"),St("buy-destroyer").hidden=!Ma(t.armies[t.player],"destroyer");for(const p of Nu)Tn(St("buy-"+p),Y0(p));if(St("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",St("jumps").replaceChildren(),r)for(const p of[r.nodes.length,...r.nodes.keys()]){const d=document.createElement("button");d.id="go-"+p,d.textContent=p===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][p]:dh(r)[p],d.onclick=()=>pb(p===r.nodes.length?Rn(r)[t.player]:r.nodes[p]),St("jumps").append(d)}Od.forEach((p,d)=>{if(p.visible=!!r&&d<r.nodes.length+2,!r||!p.visible)return;p.geometry.dispose();const v=d>=r.nodes.length?5.95:4.4;p.geometry=new Zs(v-.15,v,64),p.geometry.rotateX(-Math.PI/2);const _=d>=r.nodes.length?Rn(r)[d-r.nodes.length]:r.nodes[d];p.position.set(_.x,0,_.z);const g=p.geometry.attributes.position;for(let u=0;u<g.count;u++)g.setY(u,Le(_.x+g.getX(u),_.z+g.getZ(u))+(d===3?.21:.12));g.needsUpdate=!0})}if(!r)return;const s=t.player,o=r.teams[s],a=qa(r,s),l=qa(r,1-s),c=o.queue;Tn(St("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-t.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),Tn(St("score"),"<span>"+Math.ceil(t.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(t.score[1-s])+"</span>");let h="";for(const p of[0,1]){const d=t.shells.find(_=>_.kind==="barrage"&&_.team===p);if(!d)continue;const v=Wo.get(p);v&&(h+='<b class="incoming" style="left:'+v.x+"px;top:"+v.z+'px">'+(p===s?"Залп":"Обстрел")+" · "+Math.ceil(d.duration-d.age)+" с</b>")}if(Od.forEach((p,d)=>{if(!p.visible)return;const v=d>=r.nodes.length?Rn(r)[d-r.nodes.length]:r.nodes[d],_=d>=r.nodes.length?d-r.nodes.length===s?0:1:db(t,d);p.material.color.setHex(kd[_]);const g=n({x:v.x,z:v.z+(t.player?3.1:-3.1)},.3),u=r.nodes[d],m=u?Math.floor(Math.abs(u.progress)*100):0;let x=d>=r.nodes.length?"База":dh(r)[d];u?.contested?x+=" · бой":m>0&&m<100?x+=" "+m+"%":_===3&&(x+=" ×");const y=Qy(g,x);y&&(h+='<span style="left:'+y.x+"px;top:"+y.z+"px;color:#"+kd[_].toString(16)+'">'+x+"</span>")}),Tn(St("sites"),h),St("hq").hidden)return;Yg(t),St("limit").textContent="Армия "+vp(t,s)+" / "+gp,St("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),St("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива";const f=t.base?gf(t)?.queue:c;St("queue").textContent=f?il()[f.unit]+" · "+Math.max(0,Math.ceil(f.due-t.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const p of Nu){const d=xl(t,s,p,e.length===1?t.squads[e[0]]:void 0),v=St("buy-"+p);v.hidden=(p==="heavy"||p==="destroyer")&&!Ma(t.armies[t.player],p)||!!t.base&&!!So(p)&&So(p)!==qg(),v.classList.toggle("unavailable",!!d),v.title=d||il()[p]}}const xr=document.createElement("canvas");xr.width=xr.height=216;xr.id="mini";const be=xr.getContext("2d");function vb(){document.getElementById("hud").append(xr),xr.onpointerdown=t=>{let e=xr.getBoundingClientRect();Bt.set(((t.clientX-e.left)/e.width-.5)*Ri.extent*2,0,((t.clientY-e.top)/e.height-.5)*Ri.extent*2),gn()}}const rl=document.createElement("canvas");rl.width=rl.height=xr.width;const un=rl.getContext("2d",{alpha:!1});let Bd,Gd=-1,Hd=-1;function xb(t,e,n){if(t===Bd&&e===Gd&&n===Hd)return;const i=Oe(t),r=i.extent,s=108/r;if(un.setTransform(s,0,0,s,108,108),un.fillStyle="#4b503e",un.fillRect(-r,-r,r*2,r*2),i.id!=="crossing"){un.strokeStyle="#938468",un.lineWidth=4;for(const[a,l,c,h]of i.roads)un.beginPath(),un.moveTo(a,l),un.lineTo(c,h),un.stroke()}un.fillStyle="#365761",i.river&&un.fillRect(-r,-3,r*2,6),un.fillStyle="#938468";for(let a of i.crossings)un.fillRect(a-3,-3,6,6);for(let a of t)un.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",un.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);const o=r/18;for(let a=0;a<36;a++)for(let l=0;l<36;l++){const c=-r+a*o,h=-r+l*o;let f=Jn[Math.floor(c+st/2)+Math.floor(h+st/2)*st];f!=255&&(un.fillStyle=f<60?"#111821bb":"#11182170",un.fillRect(c,h,o,o))}Bd=t,Gd=e,Hd=n}function _b(t,e,n,i,r,s,o,a,l,c){const h=Oe(t),f=h.extent,p=108/f,d=f/36;if(xb(t,l,c),be.setTransform(1,0,0,1,0,0),be.drawImage(rl,0,0),be.setTransform(p,0,0,p,108,108),be.lineWidth=.64*d,i){for(let v of[0,1]){const _=i.nodes[v];be.strokeStyle=v===n?"#8dbddb98":"#e0937998",be.beginPath(),be.moveTo(Rn(i)[v].x,Rn(i)[v].z),be.lineTo(_.x,_.z);for(const g of Oe(t).links?[]:i.nodes.slice(2))be.moveTo(_.x,_.z),be.lineTo(g.x,g.z);be.stroke()}for(const[v,_]of Oe(t).links??[]){const g=i.nodes[v],u=i.nodes[_];be.strokeStyle=Ot(i,n,v)&&Ot(i,n,_)?"#77dcff":"#a79c7877",be.beginPath(),be.moveTo(g.x,g.z),be.lineTo(u.x,u.z),be.stroke()}i.nodes.forEach((v,_)=>{be.strokeStyle=v.owner===-1||v.contested?"#ffdf93":v.owner===n?Ot(i,n,_)?"#77dcff":"#888":"#ff7055",be.beginPath(),be.arc(v.x,v.z,4*d,0,7),be.stroke()})}else r||(be.strokeStyle="#ffdf93",be.beginPath(),be.arc(0,0,4*d,0,7),be.stroke());for(const v of o)be.strokeStyle="#ffd3a4",be.lineWidth=.85*d,be.beginPath(),v.vehicle?be.rect(v.x-2.4*d,v.z-2.4*d,4.8*d,4.8*d):be.arc(v.x,v.z,2.5*d,0,Math.PI*2),be.stroke();for(const v of e){if(v.team!==n||!a.includes(v.id))continue;const _=e0(v);if(!_)continue;if(_.mover){be.beginPath(),be.moveTo(_.mover.x,_.mover.z);for(const x of _.path)be.lineTo(x.x,x.z);be.lineWidth=d,be.strokeStyle="#b7ebff",be.stroke()}const{x:g,z:u}=_.goal,m=2.8*d;be.beginPath(),be.moveTo(g,u-m),be.lineTo(g+m,u),be.lineTo(g,u+m),be.lineTo(g-m,u),be.closePath(),be.fillStyle=_.pending?"#ffd68a":"#b7ebff",be.fill(),be.lineWidth=.6*d,be.strokeStyle="#142326",be.stroke()}for(let v of e){const _=ee(v);be.fillStyle=v.team==n?"#77dcff":"#ff7055",be.beginPath(),be.arc(_.x,_.z,2*d,0,7),be.fill()}for(const v of[0,1]){const _=s.find(g=>g.kind==="barrage"&&g.team===v);_&&(be.beginPath(),be.arc(_.from.x,_.from.z,An,0,Math.PI*2),be.fillStyle=v===n?"#ffbb473f":"#ff462050",be.strokeStyle=v===n?"#ffda82":"#ff5636",be.lineWidth=1.1*d,be.fill(),be.stroke())}be.lineWidth=.64*d,be.strokeStyle="#ffffffa6",be.beginPath();for(let[v,_]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let g=fn(v,_);be.lineTo(g.x,g.z)}be.closePath(),be.stroke()}function Mb(t,e,n,i=16){const r=t.index,s=t.getAttribute("position");if(![e,n,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*n*6||s.count!==(e+1)*(n+1))throw new Error("Некорректная сетка земли");const o=[],a=new G;for(let l=0;l<n;l+=i)for(let c=0;c<e;c+=i){const h=new xn,f=[],p=new pn;for(const[d,v]of Object.entries(t.attributes))h.setAttribute(d,v);for(let d=l;d<Math.min(n,l+i);d++)for(let v=c;v<Math.min(e,c+i);v++)for(let _=0;_<6;_++){const g=r.getX((d*e+v)*6+_);f.push(g),p.expandByPoint(a.fromBufferAttribute(s,g))}h.setIndex(f),h.boundingBox=p,h.boundingSphere=p.getBoundingSphere(new er),o.push(h)}return o}function yb(t){const e=new Map,n=new pn;for(const[i,r]of t){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new pn;for(const o of r)s.union(n.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function bb(t,e,n=new er){return n.center.copy(e),n.radius=Math.hypot(Math.max(Math.abs(t.min.x-e.x),Math.abs(t.max.x-e.x)),Math.max(Math.abs(t.min.y-e.y),Math.abs(t.max.y-e.y)),Math.max(Math.abs(t.min.z-e.z),Math.abs(t.max.z-e.z)))+1e-4,n}function Sb(t,e=0){const n=new WeakMap,i=new Map;return r=>{const s=Lc(r);let o=n.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s,r.fieldwork,r.facility,r.owner,r.unfinished]);o=i.get(a),o?i.delete(a):o={level:s,data:t(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:t(r)};n.set(r,o)}return o.data}}const Eb=new Di,wb=new zf(.55),Tb=new G(-32,47,-18).normalize(),Ab=new Cn({vertexColors:!0}),Fu=new Qt(new xn,Ab);function Rb(t){const e=[],n=[],i=[],r=new G,s=new G,o=new et,a=new Tt,l=new ti;function c(f,p,d,v,_,g,u,m=0,x=Eb){const y=e.length/3;a.makeRotationFromEuler(l.set(m,0,0)),o.setHex(u);const{position:M,normal:b}=x.attributes;for(let w=0;w<M.count;w++){r.fromBufferAttribute(M,w),r.set(r.x*v,r.y*_,r.z*g).applyMatrix4(a),e.push(r.x+f,r.y+p,r.z+d),s.fromBufferAttribute(b,w).applyMatrix4(a);const P=.64+.65*Math.max(0,s.dot(Tb));n.push(o.r*P,o.g*P,o.b*P)}for(let w=0;w<(x.index?.count??M.count);w++)i.push(y+(x.index?.getX(w)??w))}for(const{x:f,z:p,w:d,d:v,kind:_,hp:g}of t){const u=Le(f,p);if(g<=0){_!=="tree"&&c(f,u+.12,p,d,.36,v,7365201);continue}if(_==="house"){c(f,u+1.74,p,d,4.6,v,12298634);const m=(17123+(f+60)*541+(p+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const x of[-1,1]){g>130&&c(f,u+4.96,p+x*1.57,d+.65,.22,4.05,m,x*.53);for(let y=-1;y<=1;y++)c(f+y*d*.32,u+2,p+x*v/2,1,2.7,.13,4801593)}}else if(_==="tree")c(f,u+2.6,p,.45,5.4,.45,5718832),c(f,u+6,p,5,7,5,5660724,0,wb);else if(_==="wall"){const m=g>60?.94:.4;c(f,u+m/2-.12,p,d,m,v,9865843)}else c(f,u+.62,p,v>d?.14:d,.64,v>d?v:.14,8941132)}for(const f of Oe(t).bridges){c(f,.035,0,6.9,.13,7,7953732);for(const p of[-1,1])c(f+p*3.46,.78,0,.14,.16,7,5326136)}const h=new xn;h.setAttribute("position",new Ut(e,3)),h.setAttribute("color",new Ut(n,3)),h.setIndex(i),Fu.geometry.dispose(),Fu.geometry=h}function Cb(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=431;const i=()=>(n=n*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let p=i()*6.28,d=i()*23,v=Math.floor(h+i()*64-32);e.fillStyle="rgb("+v+","+v+","+v+")",e.beginPath(),e.ellipse(l+Math.cos(p)*d,c+Math.sin(p)*d,2+i()*4,1+i()*2,p,0,7),e.fill()}}const r=new Tl(t);return r.colorSpace=In,new Ff({map:r,alphaTest:.43,side:Ei})}const Yf=6.9,j0=.13,$0=.465,sl=.48,ku=7,Z0=.035,K0=Z0+j0/2,J0=ku*sl+$0/2;function Pb(t,e,n,i){return Math.abs(e)<=J0&&n.bridges.some(r=>Math.abs(t-r)<=Yf/2)?Math.max(i,K0):i}let Do=23;const dt=()=>(Do=Do*16807%2147483647)/2147483647,ol=new ni,Ib=Cb(),Xr=new Di,Da=new Uf(.55),kr=new Go(.38,.55,1,7),Q0=new M0({roughness:.94,flatShading:!0});function Il(){return{parts:new Map,groups:new Map([Xr,kr,ol,Da].map(t=>[t,[]]))}}let Ci=Il();const uo=new $t,Lb=Sb(t=>{Ci=Il(),Db(t);const e=yb(Ci.parts),n=new pn;for(const i of e.values())n.union(i);return{...Ci,bounds:n,byGeometry:e}},1024),bc=new Map,Ou=new Nf(.55);function Mi(t,e,n,i,r,s,o,a,l=0,c=0,h=0){uo.position.set(n,i,r),uo.rotation.set(l,c,h),uo.scale.set(s,o,a),uo.updateMatrix(),Ci.parts.has(t)||Ci.parts.set(t,[]),Ci.parts.get(t).push({matrix:uo.matrix.clone(),color:new et(e)})}const He=Mi.bind(null,Xr),Uo=new ws;gi.add(Uo);function Db({x:t,z:e,w:n,d:i,kind:r,hp:s,fieldwork:o,facility:a,owner:l,unfinished:c}){const h=Ci.parts,f=Ci.groups,p=f.get(Xr);Do=Math.abs(17123+(t+60)*541+(e+60)*173)||1;let d=Le(t,e);if(s<=0){if(r==="tree"&&Mi(kr,4863266,t,d+.27,e,.55,.85,.54),r==="house")for(let _=0;_<16;_++)He(7759443,t+(dt()-.5)*n,d+.15,e+(dt()-.5)*i,1.4,.58,.42,dt(),dt()*3);const v=r==="tree"||r==="fence";for(let _=0;_<(r==="house"?85:16);_++)Mi(v?Xr:Da,v?7888963:7497814,t+(dt()-.5)*n,d+.15,e+(dt()-.5)*i,v?.3+dt()*1.1:.7,v?.1:.65*dt(),v?.14:.65,dt(),dt());return}if(r==="factory"){const v=l===0?8109008:12350047;if(d=Cc({x:t,z:e,w:n,d:i})-.1,He(7564376,t,d-.25,e,n,.7,i),c){for(const g of[-1,1])for(const u of[-1,1])He(10190933,t+g*(n/2-.2),d+1.25,e+u*(i/2-.2),.2,2.5,.2);for(const g of[-1,1])He(11705196,t,d+2.35,e+g*(i/2-.2),n,.16,.18);He(v,t,d+.5,e,n*.65,.16,.9);for(let g=0;g<4;g++)He(10259305,t-n/2+.5+g*.7,d+.25,e,.55,.5,1.2);return}const _=a==="motor"?3.3:a==="hq"?3:2.4;He(a==="support"?6647899:11576203,t,d+_/2,e,n,_,i),He(4543560,t,d+_+.13,e,n+.3,.3,i+.3),He(v,t,d+_*.65,e-i/2-.05,n*.7,.25,.12),He(2567467,t,d+1,e-i/2-.08,a==="motor"?n*.65:1.15,2,.15);for(const g of[-1,1])He(4546146,t+g*n*.32,d+1.55,e+i/2+.04,.95,.8,.12);if(a==="hq")He(5591622,t+n*.35,d+_+1.9,e,.1,3.8,.1),He(v,t+n*.35+.6,d+_+2.9,e,1.2,.7,.08);else if(a==="motor"){He(6971989,t-n*.35,d+_+1,e,.7,2,.7);for(const g of[-1,1])Mi(kr,3685432,t+g*n*.3,d+.45,e+i/2+1,.75,.9,.75)}else if(a==="support")for(let g=0;g<3;g++)He(7955266,t-n*.3+g*1.1,d+.35,e-i/2-1,.8,.7,.7);return}if(r==="fence"){const v=i>n,_=Math.max(n,i);for(let g=0;g<=_;g+=1.5){const u=v?t:t-n/2+g,m=v?e-i/2+g:e;He(6377532,u,Le(u,m)+.58,m,.13,1.25,.14)}for(let g of[.36,.91])He(8941132,t,d+g,e,v?.08:n,.15,v?i:.08)}else if(r=="house"){d=Cc({x:t,z:e,w:n,d:i})-.115,He(6116679,t,d-.49,e,n,1.17,i);for(let g=0;g<12;g++)He(g%3===0?8678736:9533785,t,d+.108,e-i/2+(g+.5)*i/12,n,.014,i/12-.025);for(const g of[-1,1]){for(const u of[-.32,0,.32])He(12101513,t+u*n,d+.4,e+g*i/2,1.08,.13,.33);He(5588021,t+g*(n/2-.2),d+.135,e,.47,.04,1.18)}for(const g of[-1,1])He(9733224,t+g*n/2,d+.17,e,.18,.38,i),He(9733224,t,d+.17,e+g*i/2,n,.38,.18);const v={start:h.get(Xr).length,end:0,cut:!1,bounds:new pn(new G(t-n/2-1.6,d-.5,e-i/2-1.6),new G(t+n/2+1.6,d+(s<=130?4.1:6),e+i/2+1.6))};p.push(v);const _=dt()>.45?8669491:5001296;He(dt()>.4?12891285:10061938,t,d+1.74,e,n,4.6,i);for(let g of[-1,1]){if(s>130){He(_,t,d+4.96,e+g*1.57,n+.65,.22,4.05,g*.53);for(let m=0;m<10;m++)He(3747113,t,d+5.99-m*.203,e+g*(.07+m*.345),n+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let x=0;x<2;x++){const y=t+m*n*.32,M=d+1.03+1.93*x,b=e+g*(i/2+.05);He(2631977,y,M,b,.88,1.28,.12),He(11708043,y,M-.67,b,1.19,.11,.36),He(8550241,y,M,b,.07,1.32,.17);for(let w of[-1,1])He(4543046,y+w*.68,M,b,.35,1.31,.1)}let u=t+g*(n/2+.035);He(5060652,u,d+1.01,e,.12,2.19,1.22),He(7561806,u+g*.23,d+.04,e,.64,.3,1.69),He(6178102,u+g*.16,d+2.22,e,.49,.14,1.65);for(let m of[-1,1])He(3223335,u,d+2.98,e+m*1.5,.11,1.15,.87),He(12297866,u+g*.04,d+2.98,e+m*1.5,.13,1.15,.07),He(12297866,u+g*.04,d+2.98,e+m*1.5,.13,.07,.87),He(9668471,u+g*.04,d+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)He(11903876,t+g*(n/2-.1),d+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){He(4142123,t,d+4.06,e,n,.1,i),v.end=h.get(Xr).length;return}He(8611410,t+1.9,d+5.8,e-.55,.74,2,.78),He(4799281,t+1.9,d+6.82,e-.55,.88,.21,.88),v.end=h.get(Xr).length}else if(r=="wall"){if(o!=null){const _=Math.ceil(Math.max(n,i)/.67);for(let g=0;g<(s<=60?1:3);g++)for(let u=0;u<_;u++){const m=(u+.5-_/2)*.66+(g%2?.12:0),x=t+(n>i?m:0),y=e+(i>n?m:0);He([10128225,9010516,10523246][(u+g)%3],x,Le(x,y)+.12+g*.23,y,n>i?.64:.54,.24,i>n?.64:.54,0,(dt()-.5)*.08)}return}let v=Math.ceil(Math.max(n,i));for(let _=0;_<v;_++)for(let g=0;g<(s<=60?2:4);g++){let u=_+.5-v/2+g%2*.18,m=t+(n>i?u:0),x=e+(i>n?u:0);He([9865843,7958369,10853255][Math.floor(dt()*3)],m,Le(m,x)+g*.28-.025,x,n>i?.99:.64,.29,i>n?.99:.64,0,dt()*.08)}}else{let v=5+dt()*3;const _=[ol,Da,kr].map(g=>{const u={start:h.get(g)?.length??0,end:0,cut:!1,bounds:new pn(new G(t-4.1,d+.4,e-4.1),new G(t+4.1,d+v+3.5,e+4.1))};return f.get(g).push(u),()=>{u.end=h.get(g).length}});Mi(kr,5718832,t,d+v*.4,e,.56,v*.95,.56,.08);for(let g=0;g<42;g++){let u=g*2.4,m=Math.sqrt(dt())*2.35,x=dt()*2.6-m*.76,y=t+m*Math.sin(u),M=e+m*Math.cos(u);g<12&&Mi(Da,3620900,y,d+v+x,M,1.8,1.7,1.8,u,x),g<8&&Mi(kr,5522482,t+m*.4*Math.sin(u),d+v-1.9,e+m*.4*Math.cos(u),.18,2.7,.18,.65,u),Mi(ol,[8622913,7701564,9738322,7702321,8753475][g%5],y,d+v+x,M,3.2+dt(),3.7+dt(),1,-.6+dt()*.9,u)}for(const g of _)g();Mi(kr,5718832,t,d+.2,e,.55,.6,.55)}}function Ub(t){if(t.id==="railway")for(const e of[-16,-8,8,16]){for(let n=-88;n<=88;n+=1.6)He(5325619,e,Le(e,n)+.04,n,3.2,.09,.3);for(const n of[-.9,.9])for(let i=-88;i<88;i+=4)He(9800053,e+n,Le(e+n,i)+.12,i+2,.12,.12,4)}for(const e of t.bridges){for(let n=-ku;n<=ku;n++)He(7953732,e,Z0,n*sl,Yf,j0,$0);for(let n of[-1,1]){He(5326136,e+3.46*n,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)He(6639932,e+n*3.46,.1,i,.24,1.85,.24)}}Do=714;for(let e=0;e<(t.id==="crossing"?2400:4500);e++){let n=t.id==="crossing"?dt()*86-43:(dt()*2-1)*(t.extent+4),i=t.id==="crossing"?dt()*80-40:(dt()*2-1)*(t.extent+4);if(t.id==="crossing"?Math.abs(n)<3||Math.abs(i)<3:t.roads.some(s=>Yp(n,i,s)<3)||t.river&&Math.abs(i)<3)continue;let r=dt()*.32;Mi(Ou,e%2?8551485:6645550,n,Le(n,i),i,.12+dt()*.33,r,.24)}}let lr=[],Bu=0;function Gu(t){const e=t.map(Lb);if(e.length===lr.length&&e.every((f,p)=>f===lr[p]))return;const n=new pn;for(let f=0;f<Math.max(e.length,lr.length);f++)e[f]!==lr[f]&&(lr[f]&&n.union(lr[f].bounds),e[f]&&n.union(e[f].bounds));lr=e,Rb(t);const i=new Map,r=new Map,s=new Map;for(let f=0;f<e.length;f++){const p=t[f],d=`${Math.floor(p.x/32)}/${Math.floor(p.z/32)}`;let v=i.get(d);v||(v=Il(),i.set(d,v),r.set(d,new pn),s.set(d,new Map)),r.get(d).union(e[f].bounds);for(const[_,g]of e[f].parts){const u=s.get(d);u.has(_)||u.set(_,new pn),u.get(_).union(e[f].byGeometry.get(_)),v.parts.has(_)||v.parts.set(_,[]);const m=v.parts.get(_);for(const x of e[f].groups.get(_))v.groups.get(_).push({...x,start:x.start+m.length,end:x.end+m.length});m.push(...g)}}for(const f of bc.values())f.visible=!1;const o=new Cf,a=new G,l=new Tt().makeTranslation(0,-100,0),c=[];let h=!1;gi.userData.cutaway=()=>{const f=en<26;if(!f&&!h)return!1;h=f,f&&(o.origin.copy(Bt),o.origin.y=Le(Bt.x,Bt.z)+.9,o.direction.subVectors(jt.position,o.origin).normalize());let p=!1;for(const d of c)d(f)&&(p=!0);return p};for(const[f,{parts:p,groups:d}]of i)for(const[v,_]of p){const g=v.uuid+"/"+f,u=bc.get(g),m=u&&u.instanceMatrix.count>=_.length?u:new Ui(v,v===ol?Ib:Q0,Math.ceil(_.length*1.2));m!==u&&(u&&(Uo.remove(u),u.dispose()),m.castShadow=!0,m.receiveShadow=!0,bc.set(g,m),Uo.add(m)),m.visible=!0,m.count=_.length,_.forEach((y,M)=>{m.setMatrixAt(M,y.matrix),m.setColorAt(M,y.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.boundingSphere=r.get(f).getBoundingSphere(new er),bb(s.get(f).get(v),m.boundingSphere.center,m.boundingSphere);const x=d.get(v);if(x?.length){const y=new pn;for(const b of x)y.union(b.bounds);let M=!1;c.push(b=>{const w=b&&(y.containsPoint(o.origin)||!!o.intersectBox(y,a));if(!w&&!M)return!1;M=!1;let P=!1;for(const S of x){const E=w&&(S.bounds.containsPoint(o.origin)||!!o.intersectBox(S.bounds,a)&&o.origin.distanceTo(a)<en);if(M||=E,E!==S.cut){S.cut=E,P=!0;for(let L=S.start;L<S.end;L++)m.setMatrixAt(L,E?l:_[L].matrix)}}return P&&(m.instanceMatrix.needsUpdate=!0),P})}}return Bu++,n.isEmpty()?void 0:n}let Vd,Wd="",xa;const Rs=new ws;Rs.name="terrain-ground";gi.add(Rs);let ys;const Sc=[];function em(t){const e=Oe(t),n=$g(t);if(Vd===e.id&&Wd===n)return Gu(t);if(Vd=e.id,Wd=n,xa){for(const u of Rs.children)u.geometry.dispose();Rs.clear(),xa.material.map?.dispose(),xa.material.dispose()}ys&&(Qa.remove(ys),ys.geometry.dispose(),ys.material.dispose());for(const u of Sc)Uo.remove(u),u.dispose();Sc.length=0,lr=[],Do=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":e.id==="district"?"#73805d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let u=0;u<7e3;u++)r.fillStyle=u%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(dt()*e.span-o,dt()*e.span-o,dt()*2.3,0,7),r.fill();if(e.id==="frontier"){for(let u=-e.extent+32;u<e.extent-20;u+=48)for(let m=-e.extent+28;m<e.extent-20;m+=48)if(!(Math.abs(m)<14)){r.fillStyle=Math.round(u+m)%5?"#a29255":"#657844",r.fillRect(u-15,m-13,30,26),r.fillStyle="#534d2e40";for(let x=0;x<24;x++)r.fillRect(u-15+x*1.25,m-13,.2,26)}}if(e.id==="district")for(const[u,m]of e.villages)r.fillStyle="#a19a7655",r.fillRect(u-18,m-16,36,32),r.strokeStyle="#d2c49b77",r.lineWidth=2,r.strokeRect(u-16,m-14,32,28);if(e.id==="farmland")for(let u=-100;u<=100;u+=40)for(let m of[-82,-34,22,70]){r.fillStyle=(u+m)%3?"#a68b4c":"#737d45",r.fillRect(u-14,m-10,28,20),r.fillStyle="#55452c55";for(let x=0;x<32;x++)r.fillRect(u-14+x*.88,m-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const u of[-16,-8,8,16]){r.fillStyle="#5c5650",r.fillRect(u-2.3,-90,4.6,180),r.fillStyle="#40332b";for(let m=-88;m<=88;m+=1.6)r.fillRect(u-1.6,m,3.2,.3);r.fillStyle="#c8bfaa";for(const m of[-.9,.9])r.fillRect(u+m,-90,.16,180)}}if(e.id==="crossing"){for(let u of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*u,20*u,30*u,19*u);for(let m=0;m<52;m++)r.fillStyle="#71583066",r.fillRect(u*(12+m*.57),20*u,.18,19*u)}for(let u=-10;u<=10;u++){r.lineWidth=u==0?4.9:.22,r.strokeStyle=u==0?"#bc9f72":Math.abs(u)==5?"#77543799":"#b09770aa",r.beginPath();for(let m=-65;m<=65;m++)r.lineTo(u*.24+1.32*Math.sin(m*.18)+dt()*.19,m);r.stroke();for(let m of[-1,1]){r.beginPath();for(let x=-50;x<50;x++)r.lineTo(x,m*(4.6+Math.sin(x*.21))+u*.168+dt()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[u,m]of e.villages){r.fillStyle="#99844f",r.fillRect(u-11,m-8,22,16),r.fillStyle="#645a3566";for(let x=0;x<18;x++)r.fillRect(u-11+x*1.25,m-8,.18,16)}for(const[u,m,x,y]of e.roads){for(const[P,S]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=P,r.strokeStyle=S,r.beginPath(),r.moveTo(u,m),r.lineTo(x,y),r.stroke();const M=Math.hypot(x-u,y-m),b=(y-m)/M,w=(u-x)/M;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const P of[-1,1])r.beginPath(),r.moveTo(u+b*P,m+w*P),r.lineTo(x+b*P,y+w*P),r.stroke()}}for(let u of t){let m=r.createRadialGradient(u.x,u.z,0,u.x,u.z,Math.max(u.w,u.d)*.6+1.8);m.addColorStop(0,"#1f2317bb"),m.addColorStop(1,"#34362200"),r.fillStyle=m,r.fillRect(u.x-8,u.z-8,16,16)}for(let u=0;u<(e.river?95:0);u++)r.fillStyle=u%2?"#d3dec414":"#39565e25",r.fillRect(-o,dt()*5.7-2.85,e.span,.14);const a=new Float32Array(2048);for(let u=0;u<a.length;u++)a[u]=Math.sin(u/(s*5.7));let l=r.getImageData(0,0,2048,2048),c=l.data,h=0;for(let u=0;u<c.length;u+=4){const m=u>>>13;(u&8191)===0&&(h=Math.sin(m/(s*6.3)));let x=Math.abs(m/s-o),y=u%8192/4/s-o,M=(dt()-.5)*42;if(e.river&&x<2.72+dt()*.27&&!e.crossings.some(b=>!e.bridges.includes(b)&&Math.abs(y-b)<=3))c[u]=68+M*.36,c[u+1]=97+M*.36,c[u+2]=95+M*.36;else{const b=a[(u&8191)>>>2]*h;c[u]+=M+b*7,c[u+1]+=M+b*9,c[u+2]+=M+b*5}}r.putImageData(l,0,0);const f=new Tl(i);f.colorSpace=In,f.anisotropy=4;const p=new ni(e.span,e.span,160,160);p.rotateX(-Math.PI/2);let d=p.attributes.position;for(let u=0;u<d.count;u++)d.setY(u,Le(d.getX(u),d.getZ(u)));p.computeVertexNormals();const v=new Ff({map:f});for(const u of Mb(p,160,160)){const m=new Qt(u,v);m.name="ground",m.receiveShadow=!0,Rs.add(m)}xa=Rs.children[0];const _=new ni(e.span,e.span,48,48);_.rotateX(-Math.PI/2);const g=_.attributes.position;for(let u=0;u<g.count;u++)g.setY(u,Le(g.getX(u),g.getZ(u)));ys=new Qt(_,new Cn({map:f,color:15392713})),Qa.add(Fu,ys),Ci=Il(),Ub(e);for(const[u,m]of Ci.parts){const x=new Map;for(const y of m){const M=y.matrix.elements,b=`${Math.floor(M[12]/32)}/${Math.floor(M[14]/32)}`;x.has(b)||x.set(b,[]),x.get(b).push(y)}for(const y of x.values()){const M=new Ui(u,Q0,y.length);M.name=u===Ou?"grass":"bridge",M.castShadow=u!==Ou,M.receiveShadow=!0,y.forEach((b,w)=>{M.setMatrixAt(w,b.matrix),M.setColorAt(w,b.color)}),M.computeBoundingSphere(),Uo.add(M),Sc.push(M)}}Gu(t)}const zb=2*Math.PI;function Nb(t,e,n){const i=t/zb,r=Math.min(1,Math.max(0,e/.65)),s=Math.min(1,n),o=Math.max(0,n-1),a=.38-.12*s-.08*o,l=.19-.06*s-.08*o,c=(.5-.5*Math.cos(2*t))*r,h=.91-.37*s-.34*o+(.031-.022*o)*c,f=-.14*s-.08*o,p=r*(.07+.24*s)*(1-o);function d(v){const _=i+(v===1?0:.5),g=_-Math.floor(_),u=Math.max(0,2*g-1),m=g<.5?1-4*g:2*u*u*(3-2*u)-1,x=l*Math.sin(Math.PI*u)**2*r,y=v===1,M=(.485-(y?.035:.36)*s)*(1-o)+.124*o,b=(.065+(y?.24:-.08)*s)*(1-o)-.62*o,w=(y?.29:-.47)*s*(1-o)-1.04*o,P=(.49-.23*s)*(1-o)+.124*o,S=(.1+.04*s)*(1-o)-.62*o;return{kneeY:M+(P-M)*r+.66*x,kneeZ:b+(S-b+a*m*.6)*r+x*.46,footY:.095+x,footZ:w*(1-r)+(f-.82*o+a*m)*r,toe:.38*o+x*(.9-2*u)}}return{hip:h,back:f,lean:p,kneel:s,prone:o,leg:d}}const jf=.3,tm=.04,nm=.165,Ec=jf/2;function Fb(t,e,n,i,r){const s=Math.sin(i),o=Math.cos(i);function a(l,c){const h=e+l*o+c*s,f=n-l*s+c*o;return Pb(h,f,t,Le(h,f))}return(l,c,h)=>{const f=c+tm,p=a(l,f-Ec),d=a(l,f+Ec),v=-Math.atan2(d-p,jf),_=Math.abs(Math.sin(h))*Ec+(Math.cos(h)-1)*(nm/2);return{lift:(p+d)/2-r-.045+_,pitch:h+v}}}const ai=6,Jr=10,al=(ai+1)*(Jr+1);function qd(t){const e=new xn,n=[],i=[];for(let r=0;r<t;r++)for(let s=0;s<=Jr;s++)for(let o=0;o<=ai;o++){const a=Math.min(o,ai-o),l=Math.min(s,Jr-s),c=Math.min(1,a/1.5,l/1.7);if(n.push(.012,.009,.006,c*.59),o<ai&&s<Jr){const h=r*al+s*(ai+1)+o;i.push(h,h+ai+1,h+1,h+1,h+ai+1,h+ai+2)}}return e.setAttribute("color",new Ut(n,4)),e.setAttribute("position",new Qn(new Float32Array(al*t*3),3).setUsage($v)),e.setIndex(i),e}function kb(t){let e=8,n=0;const i=new Qt(qd(e),new Cn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",t.add(i),{begin(){n=0},add(r,s){if(n===e){const v=i.geometry;i.geometry=qd(e*=2),i.geometry.attributes.position.array.set(v.attributes.position.array),v.dispose()}const o=r.men[0],a=r.vehicle.kind,l=Math.sin(o.angle),c=Math.cos(o.angle),h=a==="heavy"?2.42:a==="scout"||a==="carrier"||a==="light"?1.76:2.08,f=a==="heavy"?3.8:a==="scout"||a==="light"?2.8:3.37,p=i.geometry.attributes.position;let d=n++*al;for(let v=0;v<=Jr;v++)for(let _=0;_<=ai;_++){const g=h*(2*_/ai-1),u=f*(2*v/Jr-1),m=o.x+g*c+u*l,x=o.z-g*l+u*c;p.setXYZ(d++,m,s(m,x)+.034,x)}},finish(){if(i.visible=n>0,i.geometry.setDrawRange(0,n*ai*Jr*6),!n)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,n*al*3),r.needsUpdate=!0}}}function im(t,e,n=Yt.crossing){const i=Le(t,e),r=J0-Math.abs(e);if(r<=-sl/2)return i;let s=-1/0;for(const o of n.bridges)s=Math.max(s,Math.min(Yf/2-Math.abs(t-o),r));return i+Math.max(0,K0-i)*Math.min(1,Math.max(0,.5+s/sl))}function Ob(t,e,n,i="armor",r=im){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,h=s?1.08:1,f=s?1.14:1,p=(o?1:l?1.04:a?1.06:1.19)*c,d=(o?1.4:a?1.6:l?1.9:2.16)*f,v=Math.sin(n),_=Math.cos(n),g=(I,U)=>r(t+I*_+U*v,e-I*v+U*_),u=[],m=[];let x=0,y=0,M=0;const b=d/3;for(let I=-3;I<=3;I++){const U=g(-p,I*b),B=g(p,I*b);u.push(U),m.push(B),x+=U+B,y+=B-U,M+=(U+B)*I}const w=x/14;y/=14*p,M/=56*b;const P=-Math.atan(M),S=Math.atan(y*Math.cos(P));for(const I of[-1,1]){const U=I<0?u:m;for(let B=0;B<7;B++){const q=U[B]-w-y*I*p-M*(B-3)*b;U[B]=Math.max(-.14,Math.min(.14,q/h))}}function E(I,U){const B=Math.max(0,Math.min(6,3+U*f/b)),q=Math.min(5,Math.floor(B)),W=I<0?u:m;return W[q]+(W[q+1]-W[q])*(B-q)}function L(I,U){const B=(1+Math.cos(U.angle))/2;if(B<1e-6)return;const q=(E(I,U.z+.1)-E(I,U.z-.1))/.2;U.y+=B*E(I,U.z),U.angle-=Math.atan(q)*B}return{y:w,pitch:P,roll:S,offset:E,flex:L}}function Bb(t,e,n,i,r){return(t-n*1.19*i*e)/r}function rm(t,e,n,i){const r=2*t,s=Math.PI*e,o=2*(r+s);return{count:i,length:o,pitch:o/i,pose(a){let l=(a%o+o)%o;if(l<r)return{z:t-l,y:n-e,angle:0};if(l-=r,l<s){const h=l/e;return{z:-t-e*Math.sin(h),y:n-e*Math.cos(h),angle:h}}if(l-=s,l<r)return{z:l-t,y:n+e,angle:Math.PI};const c=(l-r)/e;return{z:t+e*Math.sin(c),y:n+e*Math.cos(c),angle:Math.PI+c}}}}const Gb=rm(2.16,.47,.54,50),{count:Hb,pitch:Xd,pose:Vb}=Gb,_a=rm(1.73,.42,.46,42),Nr=t=>{const e=Math.max(0,Math.min(1,t));return e*e*(3-2*e)};function Wb(t,e,n,i,r=t.reload*Pc/2.6,s=!1){const o=Math.min(1,t.walk/2.6),a=t.port?0:(1-Nr(e/(Yr*.38)))*(1-Nr(t.pose-1)),l=a*o*Math.sin(t.phase),c=s?0:a*.265+l*.045,h=s?1-Nr((e-.4)/(Ps-.4))+Nr((e-Ps)/(of-Ps)):1,f=.2+(n-.148*a+.014*l-.2)*h,p=(i-.055*a-.027*t.kick)*h,d=Math.sin(c),v=Math.cos(c),_=1-Math.max(0,Math.min(1,r/Pc)),g=(w,P)=>Nr((_-w)/(P-w)),u=(g(0,.15)-g(.81,1))*(1-a),m=(g(.18,.43)-g(.49,.74))*(1-a),x=(g(.04,.18)-g(.74,.9))*(1-a),y={x:-.05-.29*m,distance:.54-.235*m,up:-.09-.093*m,fresh:_>=.46||r<=0,lid:x};function M(w,P=0){return{y:f-w*d+P*v,z:p+w*v+P*d}}function b(w){const P=w>0,S=P?M(.26,-.105):M(.575+u*(y.distance-.575),-.063+u*(y.up+.063)),E={x:P?.11:.04+u*(y.x-.135-.04),...S},L=E.x-w*.2,I=E.y-n,U=E.z-i,B=Math.hypot(L,I,U),q=L/B,W=I/B,J=U/B,Y=w*(.55+.5*Nr(t.pose-1)),se=-1+.55*Nr(t.pose-1),he=q*Y+W*se,xe=Y-he*q,Ue=se-he*W,ht=-he*J,Mt=Math.sqrt(Math.max(0,.343**2-B**2/4))/Math.hypot(xe,Ue,ht),lt={x:w*.2+L/2+xe*Mt,y:n+I/2+Ue*Mt,z:i+U/2+ht*Mt};return{hand:E,elbow:lt}}return{y:f,z:p,lower:c,point:M,arm:b,box:y}}function qb(t,e,n,i,r,s=0){const o=Math.min(1,Math.max(0,(n/Yr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,f=Math.sin(t.angle),p=Math.cos(t.angle),d=Le(t.x+c*p+h*f,t.z-c*f+h*p)-Le(t.x,t.z)-.05,v=l+a*(d+.02-l);return{x:c,y:v,z:h,opened:a}}function Js(t,e=!1){const n=[],i=[],r=t[0].points.length;for(const a of t)for(const[l,c]of a.points)n.push(l,a.y,c);for(let a=0;a<t.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,h=a*r+(l+1)%r;i.push(c,c+r,h,h,c+r,h+r)}for(const a of[!1,!0]){const l=t[a?t.length-1:0],c=a?(t.length-1)*r:0,h=n.length/3;n.push(l.points.reduce((f,p)=>f+p[0],0)/r,l.y,l.points.reduce((f,p)=>f+p[1],0)/r);for(let f=0;f<r;f++){const p=c+f,d=c+(f+1)%r;i.push(...a?[h,d,p]:[h,p,d])}}const s=new xn;s.setAttribute("position",new Ut(n,3)),s.setIndex(i);const o=e?s:s.toNonIndexed();return e||s.dispose(),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function Xb(){return Js([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function Yb(){return Js([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function jb(){const t=(e,n,i,r)=>({y:e,points:Array.from({length:16},(s,o)=>{const a=-Math.PI/2+o*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[n*c,l*(l>0?i:r)-.08]})});return Js([t(1.63,.87,.86,.95),t(1.89,1.12,1.09,1.19),t(2.28,1.01,.96,1.14),t(2.47,.77,.64,.94)],!0)}function $b(){return Js([{y:.61,points:[[-.64,-1.78],[.64,-1.78],[.82,-1.33],[.83,1.43],[.5,1.99],[-.5,1.99],[-.83,1.43],[-.82,-1.33]]},{y:1.03,points:[[-.71,-1.62],[.71,-1.62],[.92,-1.18],[.91,1.37],[.49,1.88],[-.49,1.88],[-.91,1.37],[-.92,-1.18]]},{y:1.46,points:[[-.48,-1.22],[.48,-1.22],[.65,-.92],[.64,.85],[.4,1.06],[-.4,1.06],[-.64,.85],[-.65,-.92]]}])}function Zb(){return Js([{y:1.47,points:[[-.34,-.52],[.34,-.52],[.54,-.16],[.5,.36],[.28,.55],[-.28,.55],[-.5,.36],[-.54,-.16]]},{y:2.06,points:[[-.28,-.48],[.28,-.48],[.45,-.15],[.42,.33],[.24,.49],[-.24,.49],[-.42,.33],[-.45,-.15]]}])}function Kb(){return Js([{y:1.58,points:[[-.65,-.68],[.56,-.68],[.72,.13],[.43,.78],[-.43,.78],[-.69,.19]]},{y:2.18,points:[[-.47,-.55],[.43,-.55],[.56,.12],[.32,.61],[-.33,.61],[-.51,.15]]}])}const wc=kb(tn),Wi=[new Di,new Al(.5,9,7),new Go(.46,.52,1,9),new Rl(.54,.023,5,26),Xb(),Yb(),jb(),$b(),Zb(),Kb()],Jb=[Wi[0],new Al(.5,6,4),new Go(.46,.52,1,5),new Rl(.54,.023,3,16),Wi[4],Wi[5],Wi[6],Wi[7],Wi[8],Wi[9]],sm=new wl,Tc=new er,Qb=new Ff,om=new M0;let Jt=!1;function bs(t,e,n){return Tc.center.set(t,Le(t,e)+1,e),Tc.radius=n,sm.intersectsSphere(Tc)}const ll=Wi.map((t,e)=>{let n=new Ui(t,e===3?new Cn:om,2048);return n.castShadow=!1,n.frustumCulled=!1,tn.add(n),n}),vt=new $t,fo=new $t,am=new Tt,Yd=new et;function z(t,e,n,i,r,s,o,a,l=0,c=0,h=0){fo.position.set(n,i,r),fo.scale.set(s,o,a),fo.rotation.set(l,h,c,"YXZ"),fo.updateMatrix();let f=ll[t];if(f.count===f.instanceMatrix.count){const p=new Ui(f.geometry,f.material,f.count*2);p.frustumCulled=!1,p.instanceMatrix.array.set(f.instanceMatrix.array),p.setColorAt(0,Yd),p.instanceColor.array.set(f.instanceColor.array),p.count=f.count,tn.remove(f),f.dispose(),tn.add(p),f=ll[t]=p}f.setMatrixAt(f.count,am.multiplyMatrices(vt.matrix,fo.matrix)),f.setColorAt(f.count++,Yd.setHex(e))}function ar(t,e,n,i,r,s,o,a){const l=s-n,c=o-i,h=a-r;z(2,t,(n+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function eS(t,e){sm.setFromProjectionMatrix(am.multiplyMatrices(jt.projectionMatrix,jt.matrixWorldInverse)),Jt=en>54||en>30&&D0<=1;const n=Jt&&Et.domElement.height/(en*.748)<16;ll.forEach((i,r)=>{i.count=0,i.geometry=(Jt?Jb:Wi)[r],r!==3&&(i.material=Jt?Qb:om)}),wc.begin();for(const i of t)i.vehicle&&bs(i.men[0].x,i.men[0].z,5)&&(wc.add(i,lm),tS(i,e.includes(i.id)));wc.finish();for(const i of t){const r=i.engineer?.job;if(r?.kind!=="sandbags"||!e.includes(i.id)||!bs(r.point.x,r.point.z,4))continue;const s=r.point;vt.position.set(s.x,Le(s.x,s.z)+.04,s.z),vt.rotation.set(0,r.vertical?Math.PI/2:0,0),vt.updateMatrix();for(const o of[-1,1])z(0,13741666,o*2,.2,0,.07,.4,.07);for(let o=0;o<Math.ceil(Math.min(1,r.progress/8)*3);o++)for(let a=0;a<6;a++)z(0,9732954,(a-2.5)*.66+(o%2?.12:0),.12+o*.23,0,.64,.24,.54)}for(const i of t){if(!i.atGun)continue;const r=k(i)[0];if(!r||!bs(r.x,r.z,4))continue;vt.position.set(r.x,Le(r.x,r.z)+.06,r.z),vt.rotation.set(0,r.angle,0),vt.updateMatrix();const s=_e(i),o=s===1?6054742:s===2?5661500:6710084,a=s===1?2.45:s===2?2.1:1.8;e.includes(i.id)&&z(3,7988470,0,.03,0,2.2,2.2,2.2,Math.PI/2),z(0,o,0,.4,.1,1.5,.16,.38),z(0,o,0,.9,.35,1.45,.78,.1,-.12),z(0,o,0,.88,.2-r.kick*.13,.28,.25,.6),z(2,3291438,0,.94,.35+a/2-r.kick*.13,.13,a,.13,Math.PI/2),s===1&&z(0,3423025,0,.94,.38+a-r.kick*.13,.24,.19,.27);for(const l of[-1,1])z(2,2435879,l*.82,.43,.24,.76,.2,.76,0,Math.PI/2),z(2,o,l*.94,.43,.24,.5,.035,.5,0,Math.PI/2),z(0,3488816,l*.97,.43,.24,.04,.52,.06,r.phase*.4),ar(o,.075,l*.24,.32,0,l*.58,.11,-1.2),z(0,o,l*.58,.08,-1.2,.3,.12,.24)}for(const i of t){if(!i.mortar||i.carrier!=null)continue;const r=k(i)[0];if(!r||!bs(r.x,r.z,3))continue;const s=i.mortar.setup>0,o=i.mortar.aim?Math.atan2(i.mortar.aim.x-r.x,i.mortar.aim.z-r.z):r.angle;vt.position.set(r.x,Le(r.x,r.z)+.06,r.z),vt.rotation.set(0,o,0),vt.updateMatrix();const a=_e(i)===1?4870475:_e(i)===2?5660987:6447174;if(s){z(2,a,0,.04,.65,.7,.09,.7),z(2,2962481,0,.56-r.kick*.05,.85,.15,1.15,.15,Math.PI/5);for(const l of[-1,1])ar(a,.035,l*.42,.02,1.04,0,.65,.92);z(0,a,.64,.14,.5,.37,.28,.58)}else z(2,a,0,1.15,-.3,.16,1.12,.16,-.2),z(0,a,0,.95,-.44,.62,.09,.62,Math.PI/2)}for(const i of t){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=Ps||!bs(r.x,r.z,1.65))){vt.position.set(r.x,Le(r.x,r.z)+.25,r.z),vt.rotation.set(0,r.angle,0),vt.updateMatrix(),z(0,3684658,.083,0,.43,.081,.104,.87),z(0,2698797,.083,0,.45,.15,.17,.48),z(0,6579007,-.05,-.09,.54,.18,.21,.26),z(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])ar(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of t)for(let r of k(i)){if(i.vehicle||!bs(r.x,r.z,1.65))continue;vt.rotation.set(0,0,0,"XYZ");const s=r.port?.floor??Le(r.x,r.z);vt.position.set(r.x,s+.05,r.z),vt.rotation.x=r.hit>0?-.13:0,vt.rotation.y=r.angle,vt.updateMatrix();const o=_e(i)===1,a=_e(i)===2;let l=a?7566922:o?5527894:8418375,c=a?4673330:o?3949380:4868657,h=3024159;const{prone:f,hip:p,back:d,lean:v,leg:_}=Nb(r.phase,r.walk,r.pose),g=!Jt&&!r.port&&r.hit<=0?Fb(Ri,r.x,r.z,r.angle,s):void 0,u=i.retrieval&&r===i.men[i.gunner]&&i.setup<Ps,m=!u&&i.mg&&i.strength>=2&&r===i.men[i.gunner],x=m&&!r.port&&f>.85&&i.setup>0,y=Math.sin(Math.PI*r.reload/2.6),M=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-Ps)/.4):0,b=.14+f*1.14+v+M*(1-f)*1.14,w=p+.5*Math.cos(b),P=d+.5*Math.sin(b),S=m||u&&i.retrieval?.lifting&&i.setup>.4?Wb(r,i.setup,w,P,i.beltTime,!!i.retrieval&&i.setup<of):void 0,E=S?.lower??(.5-.29*f)*y,L=S?0:.092*r.kick,I=S?.y??w,U=S?.z??P-L;e.includes(i.id)&&z(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const W of[-1,1]){const J=W===1,{kneeY:Y,kneeZ:se,footY:he,footZ:xe,toe:Ue}=_(W),ht=W*(.115+.09*f),Mt=g?.(ht,xe,Ue),lt=Mt?.lift??0,te=Y+lt*.38;ar(c,.2,W*.1,p,d,ht,te,se),ar(c,.166,ht,te,se,ht,he+lt,xe),z(0,h,ht,he+lt,xe+tm,.17,nm,jf,Mt?.pitch??Ue);const ie=S?.arm(W),ye=J?.28:.61,Be=ie?.hand.x??.077,Re=ie?.hand.z??P+ye*Math.cos(E)-L,at=ie?.hand.y??w-ye*Math.sin(E)-.055,nn=ie?.elbow.x??W*.3,N=ie?.elbow.y??w-.245-E*.16+.065*f,Ct=ie?.elbow.z??P+(J?.04:.31);ar(l,.174,W*.2,w,P,nn,N,Ct),ar(l,.142,nn,N,Ct,Be,at,Re),!n&&(z(1,11765347,Be,at,Re,.13,.14,.15),z(0,5919029,.17*W,p+.105,d+.165,.146,.18,.09,b))}z(2,l,0,(p+w)/2,(d+P)/2,.505,.62,.37,b),n||z(2,h,0,p+.058,d,.51,.09,.39,b),z(0,c,0,w-.15*Math.cos(b)+.214*Math.sin(b),P-.15*Math.sin(b)-.214*Math.cos(b),.385,.41,.225,b);const B=w+.197-.068*f,q=P+.062+.139*f;if(z(1,11897960,-.025,B,q,.275,.37,.29),z(1,c,-.025,B+.13,q-.025,.406,.279,.413),n||z(2,c,-.025,B+.083,q,.42,.05,.445),!(u&&i.retrieval?.lifting)){if(i.engineer){z(0,5133115,0,w-.1,P-.23,.34,.4,.16);const W=!!i.engineer.job;if(z(2,7822649,W?.3:-.22,W?w-.14:w,W?P+.38:P-.33,.04,.65,.04,W?-.6:.2),z(0,4080704,W?.3:-.22,W?w-.4:w-.3,W?P+.55:P-.38,.18,.24,.045,W?-.6:.2),W)continue}if(!((i.mortar||i.atGun)&&r===k(i)[0])){if(z(0,m?3684658:5256479,.083,I-.43*Math.sin(E),U+.43*Math.cos(E),.081,.104,.87,E),S){if(!n){const Y=S.point(.26,-.09);z(0,3156e3,.083,Y.y,Y.z,.072,.16,.065,E-.16);const{y:se,z:he}=S.point(.8,-.025);z(0,2435362,.083,se,he,.128,.095,.087,E);for(const xe of[-1,1]){const Ue=qb(r,xe,x?i.setup:0,se,he,E);ar(2501414,.035,.083+xe*.032,se,he,Ue.x,Ue.y,Ue.z),Ue.opened>.5&&z(0,1514777,Ue.x,Ue.y,Ue.z,.076,.034,.1)}z(0,1777180,.083,S.point(.99,.09).y,S.point(.99,.09).z,.034,.097,.041,E)}z(0,2698797,.083,S.point(.45).y,S.point(.45).z,.15,.17,.48,E);const W=S.box,J=S.point(W.distance,W.up);if(z(0,W.fresh?6579007:4736817,W.x,J.y,J.z,.18,.21,.26,E),!n){const Y=S.point(.66,.09),se=E+W.lid*1.12;z(0,4475202,.083,Y.y+.135*Math.sin(se),Y.z-.135*Math.cos(se),.155,.034,.27,se);const he=S.point(W.distance,W.up+.103);if(z(0,3685416,W.x,he.y,he.z,.19,.026,.27,E),W.fresh)for(let xe=0;xe<Math.min(4,i.belt);xe++){const Ue=S.point(W.distance,W.up+.13+.013*xe);z(0,11766595,W.x-.055+.038*xe,Ue.y,Ue.z,.029,.03,.13,E)}}z(2,3684918,.083,S.point(.87,.022).y,S.point(.87,.022).z,.09,.54,.09,Math.PI/2+E)}z(2,2631202,.083,I+.022-.94*Math.sin(E),U+.94*Math.cos(E),.047,.48,.047,Math.PI/2+E)}}}for(let i of ll)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}const lm=(t,e)=>im(t,e,Ri);function tS(t,e){const n=t.men[0],i=t.vehicle,r=n.hp<=0,s=_e(t)===1,o=_e(t)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,h=Ob(n.x,n.z,n.angle,i.kind,lm);vt.scale.setScalar(1),vt.position.set(n.x,h.y+(i.kind==="light"?.03:.008),n.z),vt.rotation.set(h.pitch,n.angle,h.roll,"YXZ"),vt.updateMatrix();function f(){vt.rotateY(i.turret-n.angle),r&&(vt.rotateX(.18),vt.rotateZ(.16)),vt.updateMatrix()}function p(u,m,x){const y=n.phase-u*n.angle;for(let M=0;M<x;M++){const b=m+M*.22+(-y%.22+.22)%.22;z(0,l,u,.1+h.offset(u,b),b,.48,.15,.13)}}if(e&&!r&&z(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const u=s?.33:0;z(0,l,0,.62,0,1.73,.54,4.76),z(0,a,0,.92,-.6,2.1,.38,3.8),z(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),z(0,l,0,1.02,2.53,1.55,.61,.09);for(let m=-4;m<=4;m++)z(0,a,m*.16,1.04,2.59,.07,.53,.06);z(0,a,0,1.51,.94,2,.75,.19,-.36),z(0,a,0,1.39,-2.46,2.02,.92,.16,.12),z(0,l,0,1.13,-.98,1.89,.1,2.75);for(const m of[-1,1]){const x=m*1.04;z(0,a,x,1.42,-.75,.14,.95,3.55,0,m*u),z(0,l,m*.47,1.65,.99,.59,.13,.09,-.36),z(0,a,x,1.04,1.68,.56,.11,1.32),z(1,13547653,m*.79,1.31,2.31,.24,.21,.23),z(0,5654328,m*.68,1.24,-1.07,.42,.18,2.48),z(0,a,x*1.08,.96,-.84,.5,.1,3.07);for(const y of[.075,.78])z(0,c,x,y,-.85,.44,.14,2.78);Jt||p(x,-2.18,13);for(const y of[-2,-1.41,-.82,-.23,.36,1.76]){const M=y>1?.97:.66,b=(y>1?.48:.42)+h.offset(m,y);z(2,c,x,b,y,M,.41,M,0,Math.PI/2),z(2,a,x+m*.22,b,y,M*.71,.05,M*.71,0,Math.PI/2),z(2,l,x+m*.26,b,y,.19,.07,.19,0,Math.PI/2),Jt||z(0,l,x+m*.25,b+.16*Math.cos((n.phase-x*n.angle)*2/M),y+.16*Math.sin((n.phase-x*n.angle)*2/M),.04,.07,.07)}}if(!Jt){for(const m of[-1,1]){z(0,l,1.14*m,1.55,.65,.045,.36,.15),z(0,a,1.06*m,1.89,-.75,.11,.08,3.55),z(0,l,m*.93,.93,-2.47,.15,.22,.12),z(0,8535085,m*.93,.99,-2.54,.12,.08,.05);for(let x=0;x<3;x++){const y=-1.98+x*.47;z(0,6709833,m*1.14,1.34,y,.21,.53,.42),z(0,l,m*1.26,1.33,y,.025,.54,.055),z(0,l,m*1.26,1.33,y,.025,.048,.42)}for(let x=0;x<8;x++)z(1,9932145,1.14*m,1.73,.79-x*.42,.044,.044,.044);z(0,l,m*.86,1.04,2.52,.11,.07,.29),z(2,l,m*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}z(2,l,-.94,2.69,-2.01,.028,1.93,.028),z(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const m of[-1,1])z(0,l,m*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let m=0;m<(i.riders??0);m++){const x=m%2?.63:-.63,y=-.31-.7*Math.floor(m/2);if(z(0,s?5527894:8418375,x,1.59,y,.43,.57,.45),z(1,11766377,x,1.9,y,.28,.31,.28),!Jt){const M=Math.sign(x),b=s?5527894:8418375;for(const w of[-1,1])z(2,b,x-M*.14,1.61,y+w*.22,.15,.43,.15,0,-M*.49),z(2,4537904,x-M*.28,1.46,y+w*.11,.17,.42,.17,0,Math.PI/2);z(0,5849902,x-M*.22,1.82,y+.16,.065,.83,.09,-.22),z(2,l,x-M*.22,2.31,y+.05,.041,.32,.041,-.22),z(2,s?4014654:5461559,x,1.96,y,.43,.04,.43)}z(1,s?4014654:5461559,x,2.01,y,.42,.27,.42)}z(0,l,0,1.92,0,.09,.83,.09),f(),z(0,l,0,2.28,.08,.21,.19,.68),z(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&z(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const u=i.kind==="scout",m=u?1.39:1.55;z(0,l,0,.68,0,1.52,.62,3.8),o&&u?(z(7,a,0,0,0,1,1,1),z(0,l,0,1.37,.97,.58,.11,.06,-.48),Jt||z(0,a,0,1.46,.93,.71,.045,.17)):o?(z(4,a,0,.17,0,.84,.88,.84),z(0,a,-.37,1.46,.93,.55,.1,.48,-.16),z(0,l,-.37,1.52,1.11,.24,.055,.08)):(z(0,a,0,m-.34,-.16,u?1.88:2.08,.67,3.58),z(0,a,0,m-.5,1.78,u?1.88:2.08,.86,.27,-.7),z(0,a,0,m-.37,-1.92,1.77,.62,.22,.38));for(const M of[-1,1]){const b=M*(u?1:1.06);if(o&&u)for(const P of[-1.28,1.28])z(0,a,b,.96,P,.48,.095,1.25);else z(0,a,b,1.01,0,.49,.11,4.14);if(!u)if(o&&!Jt&&en<31){const P=n.phase-b*n.angle;for(let S=0;S<_a.count;S++){const E=_a.pose(S*_a.pitch+P);h.flex(M,E),z(0,i.tracks&&M===1&&S%10===0?6766375:l,b,E.y,E.z,.46,.1,_a.pitch*.88,E.angle)}}else{for(const P of[.04,.87])z(0,c,b,P,0,.46,.14,3.73);!o&&!Jt&&p(b,-1.85,17)}const w=u?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const P of w){const S=u?.94:s||o?.82:.68,E=(u?.47:S*.5+.075)+h.offset(M,P),L=o&&u&&P>0&&!Jt&&!r?Bm(i,b):0,I=Math.cos(L),U=Math.sin(L),B=(q,W,J,Y)=>z(2,q,b+W*I,E,P-W*U,J,Y,J,0,Math.PI/2,L);if(B(c,0,S,.41),B(a,M*.217,S*.68,.055),B(l,M*.257,.22,.08),!Jt)for(let q=0;q<4;q++){const W=2*(n.phase-b*n.angle)/S+q*Math.PI/2,J=M*.25,Y=.21*Math.sin(W);z(0,l,b+J*I+Y*U,E+.21*Math.cos(W),P-J*U+Y*I,.04,.054,.054,0,0,L)}}z(1,14863509,M*.74,m-.14,1.64,.18,.18,.15),z(0,l,M*.47,m+.02,1.11,.44,.07,.29),z(0,a,M*.93,m-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)z(0,l,0,m+.015,-1.05-M*.13,1.15,.048,.077);f();const x=o&&!u?.16:0;o&&u?(z(8,a,0,0,0,1,1,1),z(0,l,0,2.065,-.035,.54,.025,.64),z(0,l,0,m+.43,.49,.2,.18,.37)):o?(z(9,a,x,0,0,1,1,1),z(0,a,x,2.2,-.18,.72,.065,.68),z(0,l,x,m+.43,.69,.45,.32,.26),Jt||z(2,l,x-.42,2.43,-.4,.027,.58,.027)):(z(2,l,0,m+.06,0,1.58,.14,1.58),z(u||!s?2:0,a,0,m+.43,0,1.47,.66,1.53),u?(z(2,c,0,m+.77,0,1.15,.045,1.18),z(1,a,.29,m+.84,-.15,.38,.32,.38),z(0,l,0,m+.94,.37,.11,.14,.95)):(z(2,l,.26,m+.79,-.26,.62,.11,.62),z(2,a,.26,m+.89,-.26,.58,.11,.58),z(0,a,0,m+.43,-.69,1.18,.54,.42)),z(2,l,-.56,m+1.24,-.39,.027,1.65,.027),z(0,l,0,m+.43,.75,.66,.42,.26));const y=o?u?.65:1.7:s?1.29:1.67;z(2,a,x,m+.43,.78+y/2-i.recoil,.13,y,.13,Math.PI/2),z(2,l,x,m+.43,.78+y-i.recoil,.15,.22,.15,Math.PI/2);return}const d=i.kind==="heavy",v=d&&!o,_=i.kind==="destroyer";d&&(vt.scale.set(1.16,1.08,1.14),vt.updateMatrix()),z(0,l,0,.78,0,2,.85,4.8),o?z(4,a,0,0,0,1,1,1):(z(0,a,0,1.23,-.12,2.56,.68,4.47),z(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let u of[-1,1]){let m=u*1.19;const x=Bb(n.phase,n.angle,u,vt.scale.x,vt.scale.z),y=!Jt&&en<31;if(z(0,c,m,.94,0,.54,.15,4.5),!y)z(0,c,m,.08,0,.54,.15,4.5);else for(let b=0;b<6;b++){const w=-2.16+.72*b,P=h.offset(u,w),S=h.offset(u,w+.72);z(0,c,m,.08+(P+S)/2,w+.36,.54,.12,Math.hypot(.72,S-P)+.008,-Math.atan2(S-P,.72))}let M=o?d?6:5:s?8:6;for(let b=0;b<M;b++){const w=-1.69+3.38*b/(M-1),P=o||v?.79:s?.48:.64;v&&(m=u*(b%2?1.25:1.13));const S=x*2/P,E=P*.5+.112+h.offset(u,w);if(z(2,c,m,E,w,P,.5,P,0,Math.PI/2),y)for(const L of[-1,1])z(0,l,m+u*.292,E+L*P*.26*Math.cos(S),w+L*P*.26*Math.sin(S),.04,.066,.066,S);z(2,a,m+u*.26,E,w,P*.76,.05,P*.76,0,Math.PI/2),z(2,l,m+u*.29,E,w,.19,.06,.19,0,Math.PI/2)}m=u*1.19;for(let b of[-1,1]){const w=.54+.5*h.offset(u,b*2.16);z(2,c,m,w,2.16*b,.97,.53,.97,0,Math.PI/2),z(2,a,m+.26*u,w,2.16*b,.74,.07,.74,0,Math.PI/2)}if(m=u*1.19,y)for(let b=0;b<Hb;b++){const w=Vb(b*Xd+x);h.flex(u,w);const P=i.tracks&&u===1&&b%10===0;z(0,P?6766375:b%3===0?4933952:l,m,w.y,w.z,.606,.108,Xd*.86,w.angle)}if(z(0,a,m,1.08,0,.66,.12,5.04),z(1,13942937,u*.93,1.43,2.18,.21,.21,.16),z(0,l,u*.97,1.64,-1.85,.42,.3,.59),v){z(2,l,.64*u,1.26,-2.46,.36,.95,.36),z(2,a,.64*u,1.76,-2.46,.41,.07,.41),z(0,a,u*1.49,1.06,0,.18,.32,4.52);for(let b=0;b<6;b++)z(0,l,u*1.59,1.06,-1.86+.74*b,.04,.25,.042)}else if(s)for(let b=0;b<4;b++)z(0,a,u*1.54,1,-1.58+b*1.03,.08,.95,1)}for(let u=0;u<8;u++)z(0,l,0,1.58,-1.19-u*.14,1.44,.045,.076);if(!Jt&&en<31){const u=r?l:s?11903094:7502162;for(const m of[-1,1]){o||(z(2,l,m*.59,1.58,1.54,.64,.06,.65),z(2,a,m*.59,1.64,1.54,.59,.08,.61),z(0,u,m*.59,1.72,1.66,.25,.12,.15),z(0,c,m*.59,1.73,1.742,.18,.052,.025)),z(0,l,m*.93,1.55,2.18,.34,.043,.24),z(0,l,m*1.36,1.16,-.54,.25,.08,1.5);for(const x of[-1.12,-.07])z(0,u,m*1.36,1.23,x,.29,.066,.087);if(v){z(2,l,m*.45,1.63,-1.7,.78,.1,.78),z(2,a,m*.45,1.69,-1.7,.32,.08,.32);for(let x=0;x<5;x++)z(0,u,m*.45,1.69,-1.94+x*.12,.58,.04,.039)}}if(!s){z(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const m of[-1,1])z(2,4209198,.45*m,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||n.hp<70)&&z(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){_||(z(0,l,-.48,1.37,1.84,.68,.065,.61,.59),z(0,a,-.48,1.41,1.81,.59,.055,.53,.59),z(0,l,-.48,1.6,1.61,.32,.1,.07,.59),z(1,l,.68,1.36,1.84,.23,.22,.24));for(const m of[-1,1]){z(2,a,m*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const x of[-1.97,-.67])z(2,l,m*1.23,1.51,x,.43,.055,.43,Math.PI/2);if(!Jt)for(const x of[-1.73,-.91])z(2,l,m*1.23,1.51,x,.45,.045,.45,Math.PI/2)}if(_)z(0,a,0,1.93,.22,2.08,.82,2.7),z(0,a,0,2.01,1.52,2.02,.77,.22,-.34),z(0,l,-.55,2.37,-.32,.62,.08,.6),z(2,a,.53,2.4,-.3,.52,.08,.52),f(),z(1,l,0,2.03,1.45,.86,.76,.43);else{if(f(),z(d?6:5,a,0,0,0,1,1,1),d)z(2,l,-.43,2.48,-.45,.58,.19,.58),z(2,a,-.43,2.61,-.45,.62,.075,.62),z(2,a,.43,2.47,-.12,.54,.06,.54),z(1,a,0,2.03,.98,1.05,.7,.69);else{for(const m of[-1,1])z(2,l,m*.36,2.305,-.16,.51,.04,.55),z(2,a,m*.36,2.34,-.16,.46,.04,.49);z(0,a,0,2.02,.91,.88,.48,.33)}if(!Jt){z(0,l,-.37,d?2.67:2.39,.17,.2,.12,.11),z(2,l,.47,d?2.48:2.3,-.56,.035,.47,.035);for(const m of[-1,1]){z(0,l,m*(d?1.01:.85),2.02,-.19,.04,.055,.63);for(const x of[-.46,.08])z(0,a,m*(d?1.01:.85),1.96,x,.06,.15,.055)}}}const u=d?3.8:_?3.55:2.85;if(z(2,a,0,2.03,1.14+u/2-i.recoil,d?.24:.18,u,d?.24:.18,Math.PI/2),d){const m=1.14+u-i.recoil;z(0,l,0,2.03,m+.1,.39,.31,.5);for(const x of[-1,1])for(const y of[-.04,.2])z(0,1316370,x*.198,2.03,m+y,.012,.17,.13)}else z(2,l,0,2.03,1.14+u-i.recoil,.23,.2,.23,Math.PI/2);z(2,1382163,0,2.03,1.14+u+(d?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),vt.scale.setScalar(1);return}if(f(),z(2,l,0,1.66,0,1.92,.23,1.92),_){z(2,c,0,1.79,0,1.84,.08,1.88),z(0,a,0,2.1,.88,1.9,.84,.22,-.26),z(0,l,0,2,1.08,.88,.71,.45,-.14);for(const u of[-1,1])z(0,a,u*.94,2.08,-.07,.16,.83,1.93,0,u*.27),z(0,a,u*.54,2.15,-1.08,.92,.69,.48),z(0,l,u*.55,2.5,-1.09,.8,.05,.39),r||(z(1,4474930,u*.48,2.11,-.18,.53,.6,.45),z(1,11305823,u*.48,2.43,-.15,.29,.33,.3),z(1,4343857,u*.48,2.57,-.15,.41,.28,.43));z(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),z(2,l,-.65,2.77,-1,.06,.61,.06),z(0,l,-.65,3.05,-.7,.12,.14,1.28),z(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(v){z(2,a,0,2.07,0,2.12,.95,2.19),z(0,a,0,2.05,-1.1,1.88,.72,.57),z(0,l,0,2.44,-1.1,1.9,.045,.55),z(2,l,.48,2.6,-.42,.77,.24,.77),z(2,a,.48,2.76,-.42,.81,.11,.81),z(2,a,-.42,2.58,.04,.59,.08,.59),z(0,a,0,2.04,.93,1.66,.81,.45);for(let u of[-1,1])for(let m=-1;m<=1;m++)z(0,l,u*1.04,2.13,m*.24,.14,.55,.18);z(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),z(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else z(s?0:2,a,0,2,-.02,1.92,.85,2.19),z(0,a,0,2.02,-1.04,1.5,.69,.55),z(2,l,.48,2.44,-.31,.76,.2,.76),z(2,a,.48,2.58,-.31,.8,.12,.8),z(2,l,-.45,2.44,-.15,.57,.08,.57),z(2,l,-.79,3.01,-.73,.026,1.8,.026),z(0,l,0,2.01,1.02,.97,.6,.32);if(!Jt&&en<31){if(_)for(const u of[-1,1]){z(0,l,u*.79,2.29,-.47,.15,.19,.66);for(let m=0;m<4;m++)z(2,11571797,u*.79,2.4,-.68+m*.137,.085,.12,.085)}else{const u=v?2.82:2.64,m=v?-.42:-.31;z(0,l,.48,u,m,.24,.078,.073);for(let x=0;x<8;x++){const y=x*Math.PI/4;z(2,a,.48+.338*Math.cos(y),u-.146,m+.338*Math.sin(y),.092,.147,.092)}}z(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let g=v?3.72:_?3.68:s?3.24:2.76;z(2,a,0,2,1+g/2-i.recoil,.18,g,.18,Math.PI/2),z(2,l,0,2,1+g-i.recoil,.23,.24,.23,Math.PI/2),z(2,1447446,0,2,1.13+g-i.recoil,.14,.03,.14,Math.PI/2),vt.scale.setScalar(1)}function nS(t,e,n,i){let r=new Map,s=!1,o=!1,a;const l=Et.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&n(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let h=r.get(c.pointerId);if(!h)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const f=[...r.values()].find(p=>p!==h);if(f){let p=f.clientX,d=f.clientY,v=g=>Math.atan2(g.clientY-d,g.clientX-p),_=g=>Math.max(10,Math.hypot(g.clientY-d,g.clientX-p));gn(v(c)-v(h),_(h)/_(c))}else{if(!s&&Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY)<7)return;s=!0,Bt.add(fn(h.clientX,h.clientY).sub(fn(c.clientX,c.clientY))),gn()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&t(c.clientX,c.clientY),o=!1,n(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,n(),r.delete(c.pointerId),s=!0},l.onwheel=c=>gn(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>U0(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&gn(c.key=="q"?-.15:.15)}}let Ln,tt=-1,Qe=-1,Vt=-1,pr="sandbags",Ft=!1,zo=!0,Ll=!1,Xe=tp(),No=0;em(Xe);const cm=Qg();let R=new cf(Xe,0,1,Math.random,!0),ae=[0],_r=kc(),Us=Ya(),ke=!0,hn=!1,yi=cm.muted,po=cm.quality,qi=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions" role="group" aria-label="Приказы выбранному отряду"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button><button id="antiTank" hidden>ПТ</button><button id="baseBuild" hidden>База</button><button id="bags" hidden>Мешки · 20 Р</button><button id="fieldRepair" hidden>Помочь ремонту</button></div><button id="reverse" hidden>Назад</button><button id="repair" hidden>Ремонт</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const Z=t=>document.getElementById(t),Ua=Z("menu");vb();mb(aS,lS);nv();const mo=t=>t.vehicle?it(_e(t),t.vehicle.kind).name:t.atGun?"ПТ-пушка "+wr[_e(t)].name:t.engineer?xp[_e(t)]:t.mortar?"Миномёт "+dp[_e(t)]:t.mg?"ПЛ"+(t.id-4):t.id<4?["А","Б"][t.id%2]:"П"+(t.id-4);function Hu(){const t=Bu;By(Oe(Xe)),em(Xe),Bu!==t&&Vo()}let cl=15;function $f(){qi&&R.winner<0&&k0(R,ae,"auto",_r,Us).catch(()=>{xt="Автосохранение недоступно",nt=R.time+3})}function qo(){sb(),rn=void 0,ul=void 0,rt=!1,tt=-1,Qe=-1,Ft=!1,zo=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])Z(s).textContent=o;ke=!0,Ua.hidden=!1,Ua.setAttribute("aria-labelledby","menuTitle"),Ua.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${R.armies[R.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1 id="menuTitle">${R.winner<0?qi?"Пауза":"Переправа":R.winner===2?"Ничья":R.winner==R.player?"Победа":"Поражение"}</h1><p id="brief">${R.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(R.time)+" с боя · Выжило "+R.squads.filter(s=>s.team===R.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(R.supply?" бойцов · Захватов "+R.supply.teams[R.player].captured:" из 10")}</p><p id="mapBrief" hidden></p>${sv(R)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option><option value="frontier">Широкая долина · 512 м</option><option value="district">Пограничный округ · 640 м</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${yi?"Без звука":"Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${qi&&R.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${qi?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${qi&&R.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,Z("help").onclick=ev,O0(R,ae,_r,Us,(s,o)=>{R=s,Xe=R.blocks,No=R.revision,Hu(),zu(),Z("cards").replaceChildren(),Lt=void 0,Pu(o.fog),ns=-1,yo=0,ae=o.selected,_r=kc(o.groups),Us=Ya(o.reports),qi=!0,hn=Dt=rt=!1,nt=0,Z("group").className="",Bt.set(o.x,0,o.z),gn(o.yaw-Ki,o.zoom/en),Gf(),cl=R.time+15,Ac()});for(let[s,o]of[["side",R.armies[R.player]],["mode",Kg(R)],["level",R.level],["quality",po]])Z(s).selectedIndex=o;const t=Z("mapSelect");t.value=R.worldId;const e=Z("mode"),n=Z("lesson");n.value=Jg(R);const i=Z("brief").textContent;function r(){const s=e.selectedIndex===4;if(t.disabled=s,s&&(t.value="crossing"),iS(),n.hidden=!s,Z("level").hidden=s,n.parentElement.hidden=!s,Z("level").parentElement.hidden=s,R.winner>=0)return;Z("theatre").textContent="РУБЕЖ 1944",qi||(Z("menuTitle").textContent=Yt[t.value].name);const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};Z("brief").textContent=s?o[n.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+it(Z("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=Zg(Z("side").selectedIndex,e.selectedIndex,Yt[t.value].allies);a&&(Z("brief").textContent+=" "+a);const l=Z("mapBrief");if(l.hidden=t.value==="crossing",t.value!=="crossing"){t.value==="valley"&&(Z("brief").textContent=Z("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода."));const c=Yt[t.value];l.textContent=c.description??(c.id==="valley"?"144 × 144 м · Два моста, центральный брод и шесть деревень.":"192 × 192 м · Три направления наступления и восемь деревень."),Yt[t.value].links&&[2,5].includes(e.selectedIndex)&&(Z("brief").textContent="Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника."),Yt[t.value].river||(Z("brief").textContent=Z("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел"))}[2,5].includes(e.selectedIndex)&&(Z("brief").textContent+=" Стройте базу инженерами: казармы → поддержка → танковый парк. У зданий отдельные очереди.")}Z("side").onchange=Z("level").onchange=r,e.onchange=n.onchange=t.onchange=r,r(),Z("mute").onclick=()=>{yi=!yi,yi||Wf(),yh({quality:po,muted:yi}),Z("mute").textContent=yi?"Без звука":"Звук вкл."},Z("quality").onchange=()=>{po=Z("quality").selectedIndex,yh({quality:po,muted:yi}),Dl()},Z("new").onclick=()=>{zu(),Xe=vf(e.selectedIndex===4?"crossing":t.value),nt=0,Hu(),No=0,R=jp(Xe,Z("side").selectedIndex,Z("level").selectedIndex,e.selectedIndex,n.value,{baseBuilding:!0}),cl=15,Z("cards").replaceChildren(),Lt=void 0,Pu(),ns=-1,yo=0,ae=[R.player*2],_r=kc(),Us=Ya(),qi=!0,hn=!1,nt=0,Dt=rt=!1,Z("group").className="",um(R.player),Ac()},Z("resume")&&(Z("resume").onclick=Ac)}let Bn=innerWidth,Gn=innerHeight;function Dl(){Bn=innerWidth,Gn=innerHeight;const t=po;U0(ov(t,innerWidth,innerHeight,devicePixelRatio),t),zo=!0}function um(t){Bt.set(0,0,(t?-1:1)*(Oe(Xe).hub-4)),gn(.27+Math.PI*t-Ki,46/en),Gf()}function iS(){qi||(Xe=vf(Z("mode").selectedIndex===4?"crossing":Z("mapSelect").value),R=jp(Xe,Z("side").selectedIndex,Z("level").selectedIndex,Z("mode").selectedIndex,Z("lesson").value,{baseBuilding:!0}),No=R.revision,Hu(),ae=[R.player*2],Us=Ya(),Pu(),ns=-1,za=0,Z("cards").replaceChildren(),um(R.player),zo=!0)}function Ac(){Ll||(Na=0,Fa=performance.now(),fl=performance.now(),yi||rb(),Ua.hidden=!0,ke=!1)}function fm(t){tt=-1,Qe=-1,Ft=!1,R.armorCourse?.step===0&&t.id===R.armorCourse.unit&&(R.armorCourse.step=1),R.supplyCourse?.step===3&&t.id===R.supplyCourse.unit&&(R.supplyCourse.step=4),R.recoveryCourse?.step===0&&t.id===R.recoveryCourse.infantry&&(R.recoveryCourse.step=1),R.recoveryCourse?.step===4&&t.id===R.recoveryCourse.armor&&(R.recoveryCourse.step=5),R.transportCourse?.step===0&&t.id===R.transportCourse.infantry&&(R.transportCourse.step=1),R.tutorial===0&&!R.armorCourse&&!R.supplyCourse&&!R.transportCourse&&!R.recoveryCourse&&(R.tutorial=1,R.trainee=t.id),Dt=rt=!1,hn?ae.includes(t.id)&&ae.length>1?ae=ae.filter(e=>e!=t.id):ae.includes(t.id)||ae.push(t.id):ae=[t.id]}const rS=new G;function cn(t,e=0){let n=rS.set(t.x,Le(t.x,t.z)+e,t.z).project(jt);return F((n.x+1)*Bn/2,(1-n.y)*Gn/2)}let li=[],Lt,jd=0,ns=-1,za=0,$d;function sS(){const t=R.side(R.player);R.time>=ns&&(Fy(t,Xe,R.revision)&&(jd++,ji.needsUpdate=!0),ns=R.time+.3);const e=R.contacts(R.player),n=iv(Us,e,t,Xe,R.time);li=[...t,...e],ae=[...new Set(ae.map(M=>R.squads[M].carrier??M))].filter(M=>k(R.squads[M]).length),!ae.length&&t.length&&(ae=[t[0].id],Dt=rt=!1);for(const[M,b]of Zd.entries()){const w=Qp(R,_r[M]);if(b.hidden=!hn&&!w.length,b.hidden)continue;const P=(hn?w.length?"↻ ":"+ ":"")+(M+1);b.textContent!==P&&(b.textContent=P),b.title=(hn?"Назначить группу ":"Выбрать группу ")+(M+1),b.classList.toggle("active",w.length===ae.length&&w.every(S=>ae.includes(S)))}(R.time>=za||$d!==Xe||R.time<za-.1)&&(_b(Xe,li,R.player,R.supply,R.annihilation,R.shells,n,ae,R.revision,jd),za=R.time+.1,$d=Xe);const i=R.armies.map(M=>M===1?"ГЕР":ka[M]);R.annihilation?Tn(Z("score"),"<span>"+i[R.player]+"　"+t.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-R.player]+"　видно "+e.length+"</span>"):R.supply||Tn(Z("score"),`<span>${i[R.player]}　${Math.ceil(R.score[R.player])}</span><small>${Oe(Xe).river?"МОСТ":"УЗЕЛ"}　${R.zone==0?"◇":i[R.zone>0?0:1]+" "+Math.round(Math.abs(R.zone)*100)+"%"}</small><span>${Math.ceil(R.score[1-R.player])}　${i[1-R.player]}</span>`);const r=li.filter(M=>M.team!==R.player).flatMap(k);for(let M of t){let b="s"+M.id;if(!Z(b)){let I=document.createElement("button");I.id=b,Z("cards").append(I),I.onclick=()=>{if(!ke){if(ae.includes(M.id)&&!hn){let U=ee(M);Bt.set(U.x,0,U.z),gn()}fm(M)}}}let w=Z(b),P=M.vehicle?[]:k(M).map(I=>Np(I,M.team,r,Xe)),S=P.filter(Boolean).length,E=P.filter(I=>I>=.5).length;w.classList.toggle("active",ae.includes(M.id));const L=String(ae.includes(M.id));if(w.getAttribute("aria-pressed")!==L&&w.setAttribute("aria-pressed",L),M.vehicle){const I=M.vehicle,U=[I.tracks?"Ходовая":"",I.engine?"Мотор":"",I.gun?"Орудие":""].filter(Boolean);w.title=U.length?"Повреждения: "+U.join(", ")+". Требуется ремонт.":"",Tn(w,mo(M)+(I.passenger!=null?" + "+mo(R.squads[I.passenger]):"")+(M.marchContact?" · Бой":"")+" · "+Math.ceil(M.men[0].hp)+"%"+(I.repair?" · Ремонт":I.traffic?" · Уступает":"")+'<i style="background:linear-gradient(90deg,#91caa2 '+M.men[0].hp+'%,#454b47 0)"></i>'+(U.length?'<small class="spirit faults">'+U.join(" · ")+"</small>":""));continue}Tn(w,mo(M)+(M.marchContact?" · Бой":"")+"　"+k(M).length+"/"+M.men.length+"　"+(M.house!=null?M.inside?"В доме":"К дому":M.boarding!=null?"Посадка":M.atGun?rg(R,M):M.engineer?bg(R,M):M.mortar?hg(R,M):M.stress>.5?"Подавлен":M.mg?k(M).length<2?"Один":M.retrieval&&M.setup<of?"Подбор":M.beltTime>0?"Лента "+Math.ceil(M.beltTime):ju(M)?"Готов":M.setup>0?"Установка":"Перенос":M.bounding?"Рывок":M.morale<.38?"Дух низок":S?E?"Тяж. "+E+(S>E?" + "+(S-E):""):"Лёгк. "+S:k(M).some(I=>I.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+k(M).reduce((I,U)=>I+U.hp,0)/M.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(M.morale*100)+"%　Опыт "+M.xp+(Ha(M)?" · "+["","I","II"][Ha(M)]:"")+"</small>")}for(let M of[...Z("cards").children])t.some(b=>"s"+b.id==M.id)||M.remove();tv(Z("cards"),ae);const s=ae.length===1?R.squads[ae[0]]:void 0;(ke||!s?.engineer||s.id!==Vt||hn||rt||Ft||tt>=0||Qe>=0)&&(Vt=-1),Ln&&(ke||Ln.game!==R||s?.id!==Ln.unit||hn||rt||Ft||tt>=0||Qe>=0||Vt>=0)&&(Ln=void 0),Z("baseBuild").hidden=!R.base||!s?.engineer,Z("maneuvers").classList.toggle("engineer",!!s?.engineer),Z("bags").hidden=!s?.engineer||s.boarding!=null||s.house!=null||s.engineer.job?.kind==="repair",Z("fieldRepair").hidden=!s?.engineer||s.boarding!=null||s.house!=null||s.engineer.job?.kind==="sandbags",Z("bags").textContent=s?.engineer?.job?.kind==="sandbags"?"Отменить мешки":Vt>=0&&pr==="sandbags"?"Отмена":"Мешки · 20 Р",Z("fieldRepair").textContent=s?.engineer?.job?.kind==="repair"?"Прервать помощь":Vt>=0&&pr==="repair"?"Отмена":"Помочь ремонту",Z("bags").title="Мешки с песком: 20 резервов, до 6 м, 6 укреплений за бой. При отмене резервы возвращаются.",Z("fieldRepair").title="Ускорить оплаченный ремонт своей машины у связанного сектора. Без действующего ремонта — 12 топлива; Стоп прекращает только помощь.",Z("bags").classList.toggle("active",s?.engineer?.job?.kind==="sandbags"||Vt>=0&&pr==="sandbags"),Z("fieldRepair").classList.toggle("active",s?.engineer?.job?.kind==="repair"||Vt>=0&&pr==="repair");const o=Z("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg&&!s?.atGun||k(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==tt)&&(tt=-1),o.hidden||(o.textContent=tt>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",tt>=0||s?.vehicle?.facing!=null),Vy(o.hidden?void 0:s,Xe,R.revision,Bn,Gn);const a=Z("antiTank");if(a.hidden=!s||!Rp(R,s),(a.hidden||s?.id!==Qe)&&(Qe=-1),!a.hidden&&s){const M=sf[_e(s)],b=Math.ceil((s.nextAntiTank??0)-R.time),w=Qe>=0?"Отмена":b>0?`ПТ · ${b} с`:"ПТ";a.textContent!==w&&(a.textContent=w),a.title=M+(R.supply?` · ${rf} боеп.`:""),a.setAttribute("aria-label",Qe>=0?"Отменить противотанковый приказ":a.title)}a.classList.toggle("active",Qe>=0);const l=Z("stance"),c=Z("house");c.hidden=!s||!!s.mortar||!!s.atGun||!!s.engineer?.job||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!fp(R,s),!c.hidden&&s&&(c.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),l.hidden=s?.house!=null||!s||!!s.vehicle||!!s.mortar||!!s.atGun||!!s.engineer?.job||s.boarding!=null,!l.hidden&&s&&(l.textContent=["Поза · авто","С колена","Лёжа "+k(s).filter(M=>M.pose>1.8).length+"/"+k(s).length][s.stance],l.classList.toggle("active",s.stance>0));const h=Z("bounds");h.hidden=l.hidden||!s||k(s).length<2,!h.hidden&&s&&(h.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",h.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.mortar&&!s.atGun&&!s.vehicle&&t.some(M=>M.vehicle?.kind==="carrier"&&M.vehicle.passenger==null);Z("bomb").hidden=s?.house!=null||!s?.vehicle&&!s?.mortar&&!f||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&Fs(_e(s),s.vehicle.kind);const p=s?.mortar?"Навесной огонь":f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";Z("bomb").textContent!==p&&(Z("bomb").textContent=p),Z("bomb").classList.toggle("ride",!!f&&!s?.vehicle),Z("bomb").classList.toggle("active",rt||!!s?.vehicle?.aim||!!s?.mortar?.aim),Z("bomb").title=s?.mortar?`${Nt.minimum}–${Nt.range} м · ${Nt.ammo} боеп. за мину · только видимая область`:"",Z("repair").hidden=Z("reverse").hidden=!s?.vehicle;const d=Z("repair"),v=!!s?.vehicle?.repair;if(d.classList.toggle("active",v),s?.vehicle){const M=R.supply&&!v?xl(R,R.player,"repair",s):"",b=R.supply?On.repair.fuel+" топлива":"Без затрат",w=v?"ремонт":M==="Нужна база или связанный сектор"?"К базе":M==="Ремонт не требуется"?"Не нужен":M==="Не хватает топлива"?"Нет топлива":M?"Недоступен":b,P=v?"Прервать ремонт"+(R.supply?". Топливо не возвращается":""):"Ремонт · "+b+". "+(M||"Машина остановится до завершения ремонта");Tn(d,(v?"Прервать":"Ремонт")+"<small>"+w+"</small>"),d.title=P,d.setAttribute("aria-label",P),d.dataset.unavailable=String(!!M)}if(Z("reverse").classList.toggle("active",Dt&&!!s?.vehicle),Z("hint").hidden=!!R.supply||ke||R.time>5||Gn<450||!!s?.vehicle,Z("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",jy(Bn,Gn),R.tutorial>=0&&!ke){va(F(Bn/2,80),Bn*.8,64);const M=Z("lessonTarget");M.hidden||va(F(parseFloat(M.style.left),parseFloat(M.style.top)),155,60)}if(Zd.some(M=>!M.hidden)){const M=Z("squadsBar").getBoundingClientRect();va(F(M.x+M.width/2,M.y+M.height/2),M.width,M.height)}if(R.shells.some(M=>M.kind==="barrage"))for(const M of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const b=Z(M).getBoundingClientRect();b.width&&b.height&&va(F(b.x+b.width/2,b.y+b.height/2),b.width,b.height)}for(const M of[0,1]){const b=R.shells.find(w=>w.kind==="barrage"&&w.team===M);if(b){const w=cn(b.from,.6);eb(M,F(w.x,w.z-32))}}for(const M of li)if(M.vehicle){const b=ee(M);$y(cn(b,1.2),Math.min(160,Gn*3.1/en))}const _=ae.length===1?R.squads[ae[0]]:void 0,g=_?.team===R.player?e0(_)?.pending:void 0,u=g&&cn(g.goal),m=u&&u.x>=65&&u.x<=Bn-65&&u.z>=65&&u.z<=Gn-80,x=Qe>=0?R.squads[Qe]:void 0,y=x&&!Ml(R,x);Tn(Z("tags"),(Wo.size?[...li].sort((M,b)=>+!!b.vehicle-+!!M.vehicle):li).map(M=>{const b=Jy(M.id,cn(ee(M),M.inside?6.5:M.vehicle?3.3:2.25),!!M.vehicle);if(!b)return"";const w=y&&M.vehicle&&Cp(R,x,M);return`<div class="tag ${M.team!=R.player?"enemy":ae.includes(M.id)?"sel":""}${w?" antiTankTarget":""}" style="left:${b.x}px;top:${b.z+13}px">${mo(M)}　${M.vehicle?Math.ceil(M.men[0].hp)+"%":k(M).length}</div>`}).join("")+n.map(M=>{const b=cn(M,1.5);if(b.x<16||b.x>Bn-16||b.z<64||b.z>Gn-58)return"";const w=Math.min(1,(Jp-R.time+M.time)/3);return`<div class="memory ${M.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(b.x)}px;top:${Math.round(b.z)}px;opacity:${w.toFixed(1)}"><b>?</b></div>`}).join("")+(g&&m?`<div class="tag pendingOrder" style="left:${u.x}px;top:${u.z}px">${g.caption}</div>`:Lt&&!g?'<div class="tag" style="left:'+cn(Lt).x+"px;top:"+cn(Lt).z+'px">⌖</div>':""))}let ul,rn;function Zf(t){return ae.length===t.length&&t.every((e,n)=>R.squads[ae[n]]===e)}function oS(){const t=Z("slotsPreview");if(!rn||ke||!Zf(rn.squads)||Ft||tt>=0){rn=void 0,Tn(t,"");return}const e=li.filter(s=>s.team!==R.player).flatMap(k);t.classList.toggle("multiple",rn.squads.length>1);const n=Fp(rn.squads,rn.p,Xe,e,R.squads);if(Tn(t,n?.map(({dest:s,quality:o,squad:a})=>{const l=cn(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!n)return"Здесь нельзя построиться";const i=n.filter(s=>s.quality>=.5).length,r=n.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(n.length-i-r)}let Dt=!1,rt=!1,xt="",nt=0;function hm(t){const e=R.squads[ae[0]];if(!(ke||ae.length!==1||!e?.engineer)){if(e.engineer.job){Cs(R,e),Vt=-1;return}if(Vt===e.id&&pr===t){Vt=-1;return}Ft=rt=Dt=!1,tt=Qe=-1,rn=void 0,pr=t,Vt=e.id,nt=0}}Z("bags").onclick=()=>hm("sandbags");Z("fieldRepair").onclick=()=>hm("repair");Z("turn").onclick=()=>{ke||(Qe=-1,Ft=rt=Dt=!1,tt=tt<0?ae[0]:-1,nt=0)};function aS(){tt=-1,Qe=-1,Ft=!0,rt=Dt=!1}Z("antiTank").onclick=()=>{const t=ae.length===1?R.squads[ae[0]]:void 0;if(ke||!t)return;if(Qe===t.id){Qe=-1;return}tt=-1,Ft=rt=Dt=!1,rn=void 0;const e=Ml(R,t);if(e){xt=e,nt=R.time+2.5;return}Qe=t.id,nt=0};Z("bomb").onclick=()=>{tt=-1,Qe=-1,Ft=!1;const t=R.squads[ae[0]];if(!(!t||ke)){if(t.mortar){rt=!rt,Dt=!1;return}if(!(t.vehicle?.kind==="scout"&&Fs(_e(t),"scout"))){if(!t.vehicle||t.vehicle.kind==="carrier"){rt=Dt=!1;const e=R.side(R.player).sort((i,r)=>A(ee(i),ee(t))-A(ee(r),ee(t))),n=t.vehicle?t:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!n)return;if(t.boarding!=null){t.boarding=void 0;for(const i of k(t))i.route=[];xt="Посадка отменена"}else if(n.vehicle.passenger!=null){const i=n.vehicle.passenger;xt=af(R,n),xt||(ae=[i],xt="Отряд высажен")}else{const i=t.vehicle?e.find(r=>!r.vehicle&&!r.atGun&&r.boarding==null&&r.house==null):t;xt=i?Dp(R,n,i)||"К машине · "+mo(i):"Нет свободного отряда"}nt=R.time+2.5;return}rt=!rt,Dt=!1}}};Z("repair").onclick=()=>{tt=-1,Qe=-1,Ft=!1;const t=R.squads[ae[0]];if(!(ke||!t?.vehicle)){if(rt=!1,R.supply&&!t.vehicle.repair){const e=Kt(R,R.player,"repair",t);e&&(xt=e,nt=R.time+2);return}t.marchContact=void 0,Sr(t),t.vehicle.facing=void 0,t.vehicle.coverMove=void 0,t.vehicle.aim=void 0,t.vehicle.repair=!t.vehicle.repair,t.men[0].route=[],Dt=rt=!1}};Z("reverse").onclick=()=>{tt=-1,Qe=-1,Ft=!1,rt=!1,Dt=!Dt};function Vu(t,e,n=!1){const i=n?li.filter(r=>r.team!==R.player&&r.vehicle):li;return i.find(r=>{let s=Hf.get(r.id);return s&&Math.abs(s.x-t)<(r.vehicle?43:25)&&Math.abs(s.z-e)<17})??i.find(r=>[cn(ee(r),r.vehicle?3.6:2.6),...k(r).map(s=>cn(s,1))].some(s=>A(F(t,e),s)<22))}function lS(t){const e=ae.length===1?R.squads[ae[0]]:void 0,n=e?.engineer&&!e.engineer.job&&e.engineer.building==null?e:R.side(R.player).find(r=>r.engineer&&!r.engineer.job&&r.engineer.building==null);if(!n){xt="Нужны свободные инженеры. Их можно заказать в штабе.",nt=R.time+4,document.getElementById("why").textContent=xt;return}ae=[n.id],Ln={kind:t,unit:n.id,game:R},Vt=-1,tt=-1,Qe=-1,Ft=rt=Dt=hn=!1,Z("hq").hidden=!0;const i=pf(R,R.player,t)??ee(n);Bt.set(i.x,0,i.z),gn(0,38/en),Gf(),xt="Выберите свободную площадку сбоку у своей базы, до 26 м. Стоп — отмена размещения.",nt=R.time+3600}Z("baseBuild").onclick=()=>Xp(R,"barracks");function dm(t,e){if(!ke&&Ln){const o=fn(t,e),a=qp(R,R.squads[Ln.unit],Ln.kind,o);xt=a||"Стройка началась. Стоп — приостановить; продолжение и отмена — в здании.",a||(Ln=void 0),nt=R.time+(a?20:4);return}if(rn){const{squads:o,p:a}=rn;!ke&&Zf(o)&&Fp(o,a,Xe,[],R.squads)&&(xh(o,a,Xe,R.squads),Lt=a,nt=0);return}if(ke)return;if(Vt>=0){const o=R.squads[Vt];if(Vt=-1,pr==="sandbags")xt=Sp(R,o,fn(t,e))||"Мешки: работа началась";else{const a=Vu(t,e);xt=a?wp(R,o,R.squads[a.id]):"Выберите свою повреждённую машину"}nt=R.time+3;return}if(tt>=0){const o=R.squads[tt];if(tt=-1,Qe=-1,o.vehicle){Zm(o,fn(t,e))?(Bl(R,o.id,"hull",fn(t,e)),Lt=void 0,xt="Разворот корпуса"):xt="Укажите точку дальше от машины",nt=R.time+1.5;return}if(o.atGun?Ku(o,fn(t,e)):Oa(o,fn(t,e))){o.marchContact=void 0,vn(o);for(const a of k(o))a.route=[];o.goal=ee(o),o.target=-1,Lt=void 0}else xt=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",nt=R.time+2;return}if(Ft){const o=fn(t,e);tt=-1,Qe=-1,Ft=!1,xt=Kt(R,R.player,"barrage",void 0,F(o.x,o.z))||"Батарея открывает огонь",nt=R.time+2;return}if(rt&&ae.length===1&&(R.squads[ae[0]].vehicle||R.squads[ae[0]].mortar)){const o=R.squads[ae[0]];if(rt=!1,o.mortar){xt=Uc(R,o,fn(t,e))||"Миномёт: огонь по области · Стоп для прекращения",Lt=o.mortar.aim,nt=R.time+3;return}jm(o,fn(t,e),Xe)?(Lt=o.vehicle.aim,Bl(R,o.id,"fire",fn(t,e))):(xt="Цель вне допустимой дальности",nt=R.time+2);return}const n=Vu(t,e,Qe>=0);if(Qe>=0){const o=R.squads[Qe],a=n&&R.squads[n.id],l=Pp(R,o,a);l||(Qe=-1),xt=l||`${sf[_e(o)]} · ${a?.vehicle?.engine?"двигатель повреждён":"машина поражена"}`,nt=R.time+2.5;return}if(n?.team===R.player){fm(n);return}let i=fn(t,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>Oe(Xe).bound)return;if(!n&&R.base&&!hn){const o=R.base.facilities.find(a=>a.team===R.player&&Xn(R,a)&&di(i,Xe[a.block],1.2));if(o){Xp(R,o.kind);return}}if(!n&&ae.length===1){const o=R.squads[ae[0]],a=Xe.find(l=>l.kind==="house"&&l.hp>0&&di(i,l));if(a&&!o.vehicle&&o.house==null){xt=Qu(R,o,a)||"К боковому входу",Lt=o.goal,nt=R.time+2;return}}const r=ae.map(o=>R.squads[o]);if(!n&&R.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Lt=F(i.x,i.z);const o=Kp(r,Lt,Xe,R.squads);Dt=rt=!1,o?(xt="Машинам тесно. Выберите другую точку",nt=R.time+2.5):nt=0;return}if(!n&&R.tutorial<0&&lf(r)){Lt=F(i.x,i.z),xh(r,Lt,Xe,R.squads),Dt=rt=!1,nt=0;return}const s=R.tutorial<0?ko(r,R.squads):[];for(let[o,a]of ae.entries()){let l=R.squads[a];if(n){if(l.atGun){xt=ig(R,l,R.squads[n.id])||"ПТ-пушка: приоритетная цель",nt=R.time+2;continue}if(Cs(R,l),l.mortar){xt=Uc(R,l,ee(n))||"Миномёт: огонь по области",nt=R.time+2;continue}if(l.marchContact=void 0,l.vehicle&&(Sr(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),vn(l),l.target=n.id,l.mg&&!n.vehicle&&k(l).length>=2){const c=Er(l),h=k(n).find(f=>A(c,f)<gl.range&&pt(c,f,Xe));if(h&&Oa(l,h)){k(l).forEach(f=>f.route=[]),l.goal=ee(l);continue}}A(ee(l),ee(n))<(l.vehicle?it(_e(l),l.vehicle.kind).range-.5:n.vehicle?8:16)?k(l).forEach(c=>c.route=[]):(ft(l,ee(n),Xe,!1,s),l.target=n.id)}else{if(R.tutorial<=1&&R.tutorial>=0&&!R.armorCourse&&!R.supplyCourse&&!R.transportCourse&&!R.recoveryCourse){const c=R.player?-1:1;l.byRush&&A(i,F(-6*c,6*c))<3.8?(R.tutorial=1,R.lesson=2,R.trainee=l.id):R.tutorial=2}nt=0,Lt=F(i.x,i.z),ft(l,F(i.x+3*o,i.z),Xe,l.byRush,s),l.vehicle&&(l.vehicle.reverse=Dt,Dt&&Bl(R,l.id,"reverse",i))}}Dt=rt=!1}nS(dm,(t,e)=>{if(rn){if(ke||!Zf(rn.squads)||Ft||Vt>=0||Ln||Qe>=0||tt>=0)return!1;const i=fn(t,e);return rn.p=F(i.x,i.z),!0}if(ke||ae.length!==1||!R.squads[ae[0]]?.vehicle&&!R.squads[ae[0]]?.mortar&&!R.squads[ae[0]]?.atGun||!rt&&tt!==ae[0])return!1;const n=fn(t,e);return ul=F(n.x,n.z),!0},()=>{ul=void 0,rn=void 0},(t,e)=>{const n=ae.map(r=>R.squads[r]);if(ke||R.tutorial>=0||Ft||Vt>=0||Ln||Qe>=0||tt>=0||!lf(n)||Vu(t,e))return!1;const i=fn(t,e);return Xe.some(r=>r.hp>0&&r.kind==="house"&&di(i,r))?!1:(rn={squads:n,p:F(i.x,i.z)},!0)});Z("house").onclick=()=>{Vt=-1,tt=-1,Qe=-1;const t=R.squads[ae[0]];if(ke||!t||t.vehicle||ae.length!==1)return;if(t.house!=null){Os(t,Xe);return}const e=fp(R,t);e&&(xt=Qu(R,t,e)||"К боковому входу",nt=R.time+2,Lt=t.goal)};Z("bounds").onclick=()=>{const t=R.squads[ae[0]];if(!(ke||!t||t.vehicle||ae.length!==1)){if(tt=-1,Qe=-1,Ft=!1,t.bounding){vn(t);return}t.byRush=!t.byRush,t.marchContact&&(t.marchContact.rush=t.byRush,t.marchContact.bounds=t.byRush),t.byRush||(nt=0),t.byRush&&R.tutorial<0&&(xt="Укажите цель перебежек",nt=R.time+2)}};Z("stance").onclick=()=>{Vt=-1,tt=-1,Qe=-1;const t=R.squads[ae[0]];ke||!t||t.vehicle||ae.length!==1||(t.stance=(t.stance+1)%3)};function pm(t,e){if(ke||R.winner>=0)return;const n=Qp(R,e?ae:_r[t]);if(n.length){if(e)_r[t]=n,xt="Группа "+(t+1)+" сохранена",nt=R.time+2;else{if(n.length===ae.length&&n.every(i=>ae.includes(i))){const i=n.map(r=>ee(R.squads[r]));Bt.set(i.reduce((r,s)=>r+s.x,0)/n.length,0,i.reduce((r,s)=>r+s.z,0)/n.length),gn()}ae=n,nt=0}tt=-1,Qe=-1,Ft=Dt=rt=hn=!1,Z("group").classList.remove("active")}}const Zd=_r.map((t,e)=>{const n=document.createElement("button");return n.id="squadKey"+(e+1),n.hidden=!0,n.onclick=()=>pm(e,hn),Z("squadsBar").append(n),n});addEventListener("keydown",t=>{ke||t.repeat||t.altKey||t.metaKey||t.shiftKey||!/^[123]$/.test(t.key)||(t.preventDefault(),pm(Number(t.key)-1,t.ctrlKey))});Z("group").onclick=()=>{tt=-1,Qe=-1,Ft=!1,ke||(hn=!hn,Dt=rt=!1,xt="Выберите отряды и номер · ↻ заменить",nt=hn?R.time+4:0,Z("group").classList.toggle("active",hn))};Z("stop").onclick=()=>{if(Ln){Ln=void 0,nt=0;return}if(rn){rn=void 0;return}if(Ft||rt||tt>=0||Qe>=0||Vt>=0){Vt=-1,rt=!1,tt=-1,Qe=-1,Ft=!1;return}if(!ke)for(let t of ae){Lt=void 0,R.squads[t].inside||Os(R.squads[t],Xe),R.squads[t].retrieval&&mi(R.squads[t]),pp(R.squads[t]),Cs(R,R.squads[t]),R.squads[t].atGun&&(R.squads[t].atGun.setup=0),R.squads[t].marchContact=void 0,vn(R.squads[t]),R.squads[t].boarding=void 0,R.squads[t].target=-1,rt=Dt=!1;const e=R.squads[t].vehicle;e&&(Sr(R.squads[t]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),k(R.squads[t]).forEach(n=>n.route=[])}};Z("back").onclick=()=>{if(ke)return;tt=-1,Qe=-1,Ft=rt=Dt=!1,rn=void 0,nt=0;const t=ae.map(n=>R.squads[n]),e=(R.player?-1:1)*(Oe(Xe).base-5);if(R.tutorial<0&&t.length>1&&t.some(n=>n.vehicle)){Lt=F(0,e),Kp(t,Lt,Xe,R.squads,!0)&&(xt="Часть техники ждёт свободного места",nt=R.time+2.5);return}for(const n of t)ft(n,F(n.id%2*4,e),Xe),n.forceMarch=!0};Z("pause").onclick=()=>{ke||qo()};function Kf(){ke||(Xf([],!0,[],[],R.time),$f(),qo())}document.addEventListener("visibilitychange",()=>{document.hidden&&Kf()});document.addEventListener("freeze",Kf);window.addEventListener("pagehide",Kf);Et.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Ll=!0,ke||($f(),qo()),Xf([],!0,[],[],R.time)});Et.domElement.addEventListener("webglcontextrestored",()=>{Ll=!1,Vo(),ji.needsUpdate=!0,ns=-1,Dl()});onresize=Dl;Dl();qo();yi||Wf();let fl=performance.now(),yo=0,Na=0,Fa=fl,Rc;function xi(t){const e=t?Z(t):void 0;e!==Rc&&(Rc?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),Rc=e,t?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function cS(){const t=Z("lessonTarget");t.hidden=!0;const e=Z("hint");if(e.classList.toggle("practice",R.tutorial>=0),Z("hqLesson").hidden=!0,(ke||!R.supplyCourse&&!R.transportCourse&&!R.recoveryCourse)&&xi(),ke||R.tutorial<0)return;e.hidden=!1;const n=R.squads[ae[0]],i=R.player?-1:1,r=R.recoveryCourse;if(r){const l=r,c=R.squads[l.infantry],h=R.squads[l.armor],f=Z("hq");if(l.step<9&&(!c.men.some(v=>v.hp>0)||!k(h).length)){xi(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const p=l.step<=3?c:h,d=ae.length===1&&n?.id===p.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(h.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(f.hidden=!0),l.step===0||l.step===4||l.step<9&&!d){f.hidden=!0,xi("s"+p.id),l.step>0&&l.step!==4&&(e.textContent=p===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(xi(l.step===3?f.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!f.hidden&&(Z("hqLesson").hidden=!1,Z("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&f.hidden){const v=Wa(R,l.step===1?"infantry":"armor"),_=cn(v,.6);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="К складу",t.style.left=Math.max(70,Math.min(Bn-90,_.x))+"px",t.style.top=Math.max(119,Math.min(Gn-184,_.z))+"px",t.onclick=()=>{ke||ae.length!==1||ae[0]!==p.id||(ft(p,v,Xe),Lt=v,Bt.set(v.x,0,v.z+4*i),gn())}}return}const s=R.transportCourse;if(s){const l=R.squads[s.infantry],c=R.squads[s.carrier];if(!l.men.some(p=>p.hp>0)||!k(c).length){xi(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const p=ae.length===1&&n?.id===c.id;xi(p?"bomb":"s"+c.id),e.textContent=p?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const h=s.step<=2?l:c,f=ae.length===1&&n?.id===h.id;if(xi(s.step===0||!f&&s.step<6?"s"+h.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!f){e.textContent=h===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&f){const p=Ip(R),d=cn(p);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="Позиция",t.style.left=Math.max(70,Math.min(Bn-90,d.x))+"px",t.style.top=Math.max(119,Math.min(Gn-184,d.z))+"px",t.onclick=()=>{ke||ae.length!==1||ae[0]!==c.id||(ft(c,p,Xe),Lt=p,Bt.set(p.x,0,p.z+4*i),gn())}}return}const o=R.supplyCourse;if(o){const l=o,c=Z("hq");if(l.step===0&&!c.hidden&&(l.step=1),xi(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const h=Z("hqLesson");h.hidden=!1,h.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!k(R.squads[l.unit]).length){xi(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const h=R.squads[l.unit];if(!h||!k(h).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(ae.length!==1||n?.id!==l.unit)xi("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const f=R.supply.nodes[3],p=cn(f,.6);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="Мост",t.style.left=Math.max(70,Math.min(Bn-90,p.x))+"px",t.style.top=Math.max(119,Math.min(Gn-184,p.z))+"px",t.onclick=()=>{ke||ae.length!==1||ae[0]!==l.unit||(ft(h,f,Xe),Lt=f,Bt.set(f.x,0,f.z+4*i),gn())}}}return}const a=R.armorCourse;if(a&&a.step<7){if(R.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||ae.length!==1||n?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&tt===a.unit?"hull":a.step===3&&Dt?"reverse":a.step===5&&rt?"fire":void 0;if(c){const h=vo(R,c),f=cn(h);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",t.style.left=Math.max(70,Math.min(Bn-90,f.x))+"px",t.style.top=Math.max(119,Math.min(Gn-184,f.z))+"px",t.onclick=()=>{if(ke||ae.length!==1||ae[0]!==a.unit)return;const p=cn(h);dm(p.x,p.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(R.tutorial===1&&n){if(n.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(ae.length!==1||k(n).length<2)e.textContent="Выберите один полный отряд";else{const l=F(-6*i,6*i);n.id!==R.trainee&&(R.trainee=n.id,R.lesson=0),R.lesson===0&&n.stance===1&&(R.lesson=1),R.lesson===2&&A(ee(n),l)<2.7&&!n.bounding&&(R.lesson=3);const c=R.lesson===3?4:R.lesson===2?3:n.byRush?2:R.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],R.lesson===2&&!n.bounding&&A(ee(n),l)>=2.7&&(R.lesson=1),c===2||c===4){const h=c===2?l:F(0,0),f=cn(h,.6);t.hidden=!1,t.classList.toggle("wallTarget",c===2),t.textContent=c===2?"Стена":"Мост",t.style.left=Math.max(50,Math.min(Bn-76,f.x+(c===2?84:0)))+"px",t.style.top=Math.max(119,Math.min(Gn-184,f.z))+"px",t.onclick=()=>{ke||(ft(n,h,Xe,c===2),Lt=h,c===2?R.lesson=2:R.tutorial=2,Bt.set(h.x,0,h.z+4*i),gn())}}}return}e.textContent=R.tutorial===0?"1 / 6　Выберите карточку стрелков":R.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const Or=new URLSearchParams(location.search).has("profile"),Wu=[];Or&&Object.assign(window,{frameCosts:Wu});let Kd=!0,Jd=!1;function qu(t){if(Ll||ke&&!zo&&!Jd&&!Gy()){requestAnimationFrame(qu);return}const e=Or?performance.now():0;for(zo=!1,ke||(yo+=Math.max(0,Math.min(.5,(t-fl)/1e3))),fl=t;yo>=.05;)R.step(),yo-=.05;!ke&&R.time>=cl&&(cl=R.time+15,$f()),R.winner>=0&&!ke&&qo(),Lt&&!ae.some(p=>R.squads[p].vehicle?.aim||R.squads[p].mortar?.aim||R.squads[p].vehicle?.traffic||R.squads[p].marchContact||k(R.squads[p]).some(d=>d.route.length))&&(Lt=void 0);const n=Or?performance.now():0;let i=-1;R.revision!==No&&(Vo(Gu(Xe)),No=R.revision,Or&&(i=performance.now()-n),ns=-1),ub(R.craters),sS(),gb(R,ae,cn,ke),cS();const r=rv(!ke&&ae.length===1&&(rt||tt===ae[0])?R.squads[ae[0]]:void 0,rt,ul,Xe,cn,R),s=oS();Z("hint").classList.toggle("direction",tt>=0||Qe>=0||Vt>=0||!!Ln||rt||!!s),!ke&&Vt>=0?(Z("hint").hidden=!1,Z("hint").textContent=pr==="sandbags"?"Мешки: видимая точка до 6 м · 20 резервов · Стоп для отмены":"Коснитесь своей повреждённой машины · до 6 м · база или связанный сектор"):!ke&&tt>=0?(Z("hint").hidden=!1,Z("hint").textContent=R.squads[tt].vehicle?"Укажите направление лобовой брони":R.squads[tt].atGun?`Сектор ПТ-пушки · 90° / ${wr[_e(R.squads[tt])].range} м`:"Коснитесь карты для поворота · 90° / 23 м"):!ke&&Qe>=0?(Z("hint").hidden=!1,Z("hint").textContent=R.time<nt?xt:`${sf[_e(R.squads[Qe])]} · выберите машину в пределах ${Tp} м`):!ke&&(Ft||rt||R.time<nt)&&(Z("hint").hidden=!1,Z("hint").textContent=Ft?"Укажите видимую точку · Стоп для отмены":rt?R.squads[ae[0]]?.mortar?`Видимая область · ${Nt.minimum}–${Nt.range} м · ${Nt.ammo} боеп. за мину`:"Ведите прицел · 3–"+it(R.squads[ae[0]]?.army??R.armies[R.player],R.squads[ae[0]]?.vehicle?.kind).range+" м":xt),r&&(Z("hint").textContent=r),s&&(Z("hint").hidden=!1,Z("hint").textContent=s);const o=Or?performance.now():0,a=R.side(R.player),l=R.squads.filter(p=>p.vehicle&&!k(p).length&&(p.team===R.player||Wn(p.men[0],a,Xe))),c=l.length?[...li,...l]:li;eS(c,ae),Xf(R.shots.filter(p=>Wn(p.from,a,Xe)),yi||ke,R.shells.filter(p=>p.kind==="barrage"||Wn(p.from,a,Xe)),c,R.time);const h=Or?performance.now():0,f=Hy();Jd=f,Kd&&(Kd=!1,window.dispatchEvent(new Event("game-ready"))),Or&&!ke&&Wu.length<1e3&&Wu.push([n-e,o-n,h-o,performance.now()-h,i,R.time,t,Number(f),Number(Iu)]),Na++,t-Fa>=1500&&(Z("fps").textContent=(Na*1e3/(t-Fa)).toFixed(1)+" кадр/с",Na=0,Fa=t),requestAnimationFrame(qu)}requestAnimationFrame(qu);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("Автономная загрузка",t));
