(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Sa=["США","Германия","СССР"];function Ae(n){return n.army??n.team}function lc(n,e){return n===2||e===(n===1?"heavy":"destroyer")}const Rm=["Южный склад","Северный склад","Брод З","Мост","Брод В"],Cm=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],Wt={farmland:wf("farmland",120,72),railway:wf("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:Rm},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function wf(n,e,t){const i=e-24,r=e===120?52:68;return{id:n,name:n==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:n==="farmland",crossings:[-t,0,t],bridges:n==="farmland"?[-t,t]:[],allies:2,roads:[[0,-e+8,0,e-8],[-t,-i,-t,i],[t,-i,t,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-t,0,t,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-t-15,r],[t+15,-r],[-t+20,-r],[t-20,r],[-22,i-7],[22,-i+7],[-t-15,-22],[t+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-t,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:t,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:Cm.map(([s,o])=>[s,o]),description:n==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const _d=new WeakMap,Xe=n=>_d.get(n)??Wt.crossing;function ys(n,e){return _d.set(n,typeof e=="string"?Wt[e]:e),n}const Is=(n,e)=>ys(e,Xe(n)),Pm=n=>[{x:0,z:n.base},{x:0,z:-n.base}];class Im{items=[];serial=0;get length(){return this.items.length}less(e,t){return e.value.f<t.value.f||e.value.f===t.value.f&&e.serial<t.serial}push(e){const t={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(t);r>0;){const s=r-1>>1;if(!this.less(t,i[s]))break;i[r]=i[s],r=s}i[r]=t}pop(){const e=this.items,t=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return t.value}}const O=(n,e)=>({x:n,z:e}),P=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Ue(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function Md(n,e,t=0,i=Wt.crossing){return i.river&&Math.abs(e)<2.7+t&&!i.crossings.some(r=>Math.abs(n-r)<=(i.bridges.includes(r)?3.4:3)-t)}function yd(n){let e=Ue(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Ue(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function Sd(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const Mi=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function ht(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const h of t){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||i&&t[i.index]===h&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===h&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const f=h.x-n.x,d=h.z-n.z,p=h.w/2,g=h.d/2;if(!s&&Math.abs(f)>=p||!o&&Math.abs(d)>=g)continue;const _=s?(f-Math.sign(s)*p)/s:0,v=s?(f+Math.sign(s)*p)/s:1,u=o?(d-Math.sign(o)*g)/o:0,m=o?(d+Math.sign(o)*g)/o:1;if(Math.max(0,_,u)<Math.min(1,v,m))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(P(n,e)*2),l=Ue(n.x,n.z)+1.5,c=Ue(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(Ue(n.x+f*s,n.z+f*o)>l+(c-l)*f)return!1}return!0}const Af=new WeakMap,Dm=[];function ja(n,e,t){if(t>2||e.length<12)return e;let i=Af.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},Af.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??Dm}function St(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=Xe(e).bound&&!Md(n.x,n.z,t,Xe(e))&&!ja(n,e,t).some(i=>i.hp>0&&Mi(n,i,t))}function Za(n,e){return e.some(t=>P(t,n)<(t.clearance??.95))}function kr(n,e,t=[],i=.32,r){const s=Math.round(n.x),o=Math.round(n.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;const f=O(s+c,o+h);St(f,e,i)&&!Za(f,t)&&(!l||P(f,n)<P(l,n)||r&&P(f,n)===P(l,n)&&P(f,r)<P(l,r))&&(l=f)}if(l)return l}return n}function or(n,e,t,i=.32,r=1/0){const s=p=>p.z*1024+p.x,o=kr(n,t,[],i),a=r===1/0?0:P(n,o);if(a>r)return[];e=kr(e,t,[],i);const l=new Im,c=new Map,h=new Map([[s(o),a]]);let f=o;for(l.push({p:o,g:a,f:a});l.length;){const{p,g}=l.pop();if(!(g>h.get(s(p)))){if(P(p,e)<P(f,e)&&(f=p),P(f,e)<.72||i<1&&g>P(n,e)+22&&P(f,e)<6)break;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++){const u=O(p.x+_,p.z+v),m=g+Math.hypot(_,v);r!==1/0&&m+P(u,e)>r||(h.get(s(u))??1/0)<=m||!St(u,t,i)||_*v&&(!St(O(p.x,u.z),t,i)||!St(O(u.x,p.z),t,i))||(c.set(s(u),p),h.set(s(u),m),l.push({p:u,g:m,f:m+P(u,e)}))}}}let d=[];for(;c.has(s(f));)d.unshift(f),f=c.get(s(f));return P(n,o)>.42&&d.unshift(o),d}function Lm(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if(e.mortar&&e.mortar.setup>0&&!r)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=ja(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&Mi(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),h=Math.cos(n.angle);e.men.some(f=>f!==n&&f.hp>0&&Math.abs((f.x-n.x)*h-(f.z-n.z)*c)<.48&&Math.abs((f.x-n.x)*c+(f.z-n.z)*h)<1.85)&&(o=1);for(const f of[-1,-.5,.5])if(!St(O(n.x+f*c,n.z+f*h),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function bd(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function Um(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function to(n){return Um(n.pose)+(n.port?n.port.floor-Ue(n.x,n.z):0)}function cc(n){return n.port?{...O(n.x,n.z),port:n.port}:O(n.x,n.z)}const Ni=9,Ka=79,Vn={min:.74,width:.55},Ss=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],zm=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],Nm=n=>n===1?"heavy":"destroyer",bs=(n,e)=>e==="carrier"||n===2&&e==="scout",Fm={armor:zm,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function Qe(n,e="armor"){return n===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:n===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:Fm[e][n]}const bu=n=>n==="scout"?40:30,Ge=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,as={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4,mortar:4},Eu={mortar:{splash:3,damage:52,blast:48},heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},fi={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},_n=fi.spread+Eu.barrage.splash,Om={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},km=1.2;function ml(n,e,t,i){const r=e-n;if(Math.abs(r)<1e-12)return n>t&&n<i?[-1/0,1/0]:[1,0];const s=(t-n)/r,o=(i-n)/r;return[Math.min(s,o),Math.max(s,o)]}function ms(n,e,t,i,r=()=>!1){const s=Xe(t);if(Math.max(Math.abs(e.x),Math.abs(e.z))>s.bound)return!1;if(s.river){const[f,d]=ml(n.z,e.z,-2.7-i,2.7+i),p=Math.max(0,f),g=Math.min(1,d);if(g>p+1e-10){const _=n.x+(e.x-n.x)*p,v=n.x+(e.x-n.x)*g;if(!s.crossings.some(u=>{const m=(s.bridges.includes(u)?3.4:3)-i;return Math.abs(_-u)<=m&&Math.abs(v-u)<=m}))return!1}}const o=Math.min(n.x,e.x),a=Math.max(n.x,e.x),l=Math.min(n.z,e.z),c=Math.max(n.z,e.z),h=ja(O((n.x+e.x)/2,(n.z+e.z)/2),t,i+P(n,e)/2);for(const f of h){if(f.hp<=0||a<=f.x-f.w/2-i||o>=f.x+f.w/2+i||c<=f.z-f.d/2-i||l>=f.z+f.d/2+i)continue;const[d,p]=ml(n.x,e.x,f.x-f.w/2-i,f.x+f.w/2+i),[g,_]=ml(n.z,e.z,f.z-f.d/2-i,f.z+f.d/2+i);if(Math.min(1,p,_)>Math.max(0,d,g)+1e-10)return!1}return!r(n,e)}function Bm(n,e,t,i,r,s=()=>!1){for(;e.length&&P(n,e[0])<.19&&(!e[1]||ms(n,e[1],i,r));)e.shift();const o=Math.min(5,2.2+Math.abs(t)*.45);let a=0;for(let l=1;l<Math.min(e.length,7)&&!(P(n,e[l])>o);l++)a=l;for(let l=a;l>0;l--)if(ms(n,e[l],i,r,s)){e.splice(0,l);break}return e[0]}function Hm(n,e,t,i,r=i){const s=Math.abs(t);return s>=1.4?0:Math.min(n*Math.cos(s)**2,Math.sqrt(8*Math.max(0,r-.02)),e*i/(2*Math.max(.05,Math.sin(s))))}function Gm(n,e){if(!e.length)return 0;let t=n,i=0;const r=e[0].x-n.x,s=e[0].z-n.z,o=Math.hypot(r,s);for(const a of e){const l=a.x-t.x,c=a.z-t.z,h=Math.hypot(l,c);if(i&&(l*r+c*s<=0||Math.abs(l*s-c*r)>.06*h*o))break;i+=h,t=a}return i}function Vm(n,e,t){const i=t.x-e.x,r=t.z-e.z,s=Math.max(0,Math.min(1,((n.x-e.x)*i+(n.z-e.z)*r)/(i*i+r*r||1)));return Math.hypot(n.x-e.x-i*s,n.z-e.z-r*s)}function Ed(n="armor",e){const t=Om[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=km}const Rf=new WeakMap;function cr(n,e="armor"){let t=Rf.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},Rf.set(n,t));let i=t.types.get(e);return i||(i=Is(n,n.filter(r=>!Ed(e,r))),t.types.set(e,i)),i}function xi(n,e,t,i,r,s=1/0){const o=cr(t,i),a=or(n,e,o,r,s),l=kr(n,o,[],r);if(P(n,l)>.19&&(!a.length||P(a[0],l)>.001)&&P(n,l)<=s&&a.unshift(l),a.length&&!ms(n,a[0],o,r-.12)){const c=a[0],f=[O(n.x,c.z),O(c.x,n.z)].find(d=>P(n,d)>.001&&ms(n,d,o,r-.12)&&ms(d,c,o,r-.12));f&&a.unshift(f)}if(s!==1/0){let c=n,h=0;for(const f of a)h+=P(c,f),c=f;if(h>s+1e-8)return[]}return a}function oa(n,e){if(!e)return n;const t=n.x-e.origin.x,i=n.z-e.origin.z;return O(t*e.forward.z-i*e.forward.x,t*e.forward.x+i*e.forward.z)}function Wm(n,e){return O(e.origin.x+n.x*e.forward.z+n.z*e.forward.x,e.origin.z-n.x*e.forward.x+n.z*e.forward.z)}function Cf(n){const e=n.men[0],t=e.route.find(r=>P(e,r)>1)??e.route.at(-1);if(!t)return;const i=P(e,t);return i>.1?O((t.x-e.x)/i,(t.z-e.z)/i):void 0}function gl(n,e,t){const i=n.men[0],r=Cf(n),s=n.vehicle;if(!r)return!1;const o=e.find(S=>{if(S===n||S.team!==n.team||!S.vehicle||S.vehicle.traffic||S.vehicle.repair||(S.vehicle.trafficDelay??0)>0||S.men[0].hp<=0)return!1;const T=S.men[0],C=Cf(S),b=P(i,T),E=Ge(s.kind)+Ge(S.vehicle.kind);return!!C&&b<E+3&&b>.1&&r.x*C.x+r.z*C.z<-.85&&((T.x-i.x)*r.x+(T.z-i.z)*r.z)/b>.85&&Math.abs((T.x-i.x)*r.z-(T.z-i.z)*r.x)<Math.min(Ge(s.kind),Ge(S.vehicle.kind))&&(n.goal.x-T.x)*r.x+(n.goal.z-T.z)*r.z>1});if(!o)return!1;const a=n.id>o.id?n:o,l=a===n?o:n,c=a.men[0],h=l.men[0],f=Ge(a.vehicle.kind),d=P(c,h),p={origin:O((c.x+h.x)/2,(c.z+h.z)/2),forward:O((c.x-h.x)/d,(c.z-h.z)/d)},g=e.filter(S=>S!==a&&S!==l&&S.team===n.team&&S.vehicle),_=Is(t,[...t,...g.map(S=>({x:S.men[0].x,z:S.men[0].z,w:2*(Ge(S.vehicle.kind)+.24),d:2*(Ge(S.vehicle.kind)+.24),kind:"hull",hp:1}))]),v=Math.ceil(f+Ge(l.vehicle.kind)+.7);let u,m=[],x=1/0;const y=S=>St(S,cr(t,a.vehicle.kind),f)&&!e.some(T=>T.team===n.team&&!T.vehicle&&T.carrier==null&&T.men.some(C=>C.hp>0&&P(C,S)<f+.5))&&!g.some(T=>P(S,T.men[0])<f+Ge(T.vehicle.kind)+.3||T.vehicle.traffic&&P(S,T.vehicle.traffic.bay)<f+Ge(T.vehicle.kind)+.3);for(const S of[-1,1])for(const T of[4,8,12,16,20]){const C=Wm(O(S*v,T),p);if(!y(C))continue;const b=xi(c,C,_,a.vehicle.kind,f,28),E=b.at(-1);if(!E||!y(E)||P(E,C)>.5||b.some(D=>oa(D,p).z<-.1))continue;const A=b.length+P(c,C);A<x&&(u={...E},m=b,x=A)}if(!u)return a.vehicle.trafficDelay=1,!1;a.vehicle.traffic={other:l.id,lane:0,goal:{...a.goal},bay:u,sign:1,reverse:a.vehicle.reverse,phase:"back",elapsed:0,frame:p},c.route=m;const M=m[0]??u;return a.vehicle.reverse=(M.x-c.x)*Math.sin(c.angle)+(M.z-c.z)*Math.cos(c.angle)<0,n===l}function ur(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function Pf(n,e,t){return Is(e,[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=Ge(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function If(n,e,t){ur(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??xi(n.men[0],n.goal,e,n.vehicle.kind,Ge(n.vehicle.kind))}function Xm(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=Ge(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+Ge(e.vehicle.kind)+.7),h=r.filter(u=>u!==n&&u!==e&&u.team===n.team&&u.vehicle),f=Is(t,[...t,...h.map(u=>({x:u.men[0].x,z:u.men[0].z,w:2*Ge(u.vehicle.kind),d:2*Ge(u.vehicle.kind),kind:"hull",hp:1}))]),d=u=>h.some(m=>{const x=a+Ge(m.vehicle.kind)+.3;return P(u,m.men[0])<x||m.vehicle.traffic&&P(u,m.vehicle.traffic.bay)<x});let p,g=[],_=1/0;for(const u of[-1,1])for(const m of[5,7,9,11]){const x=O(i+u*c,l*m);if(d(x)||!St(x,cr(t,s.kind),a))continue;const y=xi(o,x,f,s.kind,a);if(P(y.at(-1)??o,x)>.5||y.some(S=>S.z*l<0))continue;const M=y.length+P(o,x);M<_&&(_=M,p=x,g=y)}if(!p)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:p,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=g;const v=g[0]??p;return s.reverse=(v.x-o.x)*Math.sin(o.angle)+(v.z-o.z)*Math.cos(o.angle)<0,!0}function qm(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Ge(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(P(r.recovery,n.goal)>.1||P(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!n.marchContact&&!r.repair&&r.trafficDelay<=0&&(s.route=xi(s,n.goal,Pf(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const p=e.find(g=>g.id===a.other&&g.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,P(n.goal,a.goal)>.1||!p||p.men[0].hp<=0||r.repair||a.elapsed>28)return If(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&P(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const g=oa(p.men[0],a.frame).z*a.sign>=oa(a.bay,a.frame).z*a.sign+Ge(p.vehicle.kind)-.1;if(a.retry<=0&&(g||!p.men[0].route.length)&&P(s,p.men[0])>o+Ge(p.vehicle.kind)+.3){a.retry=.35;const _=xi(s,n.goal,Pf(n,t,e),r.kind,o),v=_.find(u=>Math.abs(oa(u,a.frame).z)<3);if(v&&(a.frame||Math.abs(v.x-a.lane)<3)&&P(_.at(-1)??s,n.goal)<.75)return If(n,t,_),!1}return!0}return!1}if(e.find(p=>p.men[0].hp>0&&p.vehicle?.traffic?.other===n.id&&p.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0)return!1;if(Math.abs(s.z)>7)return gl(n,e,t);const c=Xe(t).crossings.find(p=>Math.abs(s.x-p)<2);if(c==null)return gl(n,e,t);const h=e.find(p=>p!==n&&p.team===n.team&&p.vehicle&&!p.vehicle.traffic&&(p.vehicle.trafficDelay??0)<=0&&!p.vehicle.repair&&p.men[0].hp>0&&p.men[0].route.length&&Math.abs(p.men[0].x-c)<2&&p.men[0].z*s.z<0&&s.z*n.goal.z<0&&p.men[0].z*p.goal.z<0&&(n.goal.z-s.z)*(p.goal.z-p.men[0].z)<0&&P(s,p.men[0])<o+Ge(p.vehicle.kind)+3);if(!h)return gl(n,e,t);const f=n.id>h.id?n:h,d=f===n?h:n;return Xm(f,d,t,c,e)?n===d:(f.vehicle.trafficDelay=1,!1)}const Ja={range:23,damage:15,mag:24,delay:1.75},Lr=1.6,uc=3.7;function fr(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function Tu(n){return n.setup>=Lr&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function ri(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function Ym(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=fr(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(ri(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){ri(n);return}if(n.setup<Lr){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,Lr-n.setup))}return n.setup=Math.min(Lr,n.setup+e),n.setup>=Lr&&(n.retrieval=void 0),Tu(n)?i:void 0}const Td=Math.PI/4;function wu(n,e,t){const i=P(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(Td)-1e-9}function ba(n,e){const t=n.men.filter(a=>a.hp>0),i=fr(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||P(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&ri(n),n.axis=o,!0}function $m(n,e,t){const i=[];for(let r=-32;r<=32;r++){const s=e+r*Td/32,o=Math.sin(s),a=Math.cos(s),l=h=>O(n.x+h*o,n.z+h*a);let c=Ja.range;if(!ht(n,l(c),t)){let h=0;for(let f=0;f<9;f++){const d=(h+c)/2;ht(n,l(d),t)?h=d:c=d}c=h}i.push(l(c))}return i}function Ea(n){return n.xp>=12?2:n.xp>=5?1:0}function jm(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=Ea(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function Zm(n){return(1+.045*Ea(n))*(.7+.3*n.morale)}function Mn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function Km(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){Mn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&P(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function wd(n,e){const t=re(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&P(t,i)<17).sort((i,r)=>P(t,i)-P(t,r))[0]}function Ur(n,e){return O(n.x+e*(n.w/2+1),n.z)}function Au(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.mortar||e.carrier!=null||e.house!=null||!q(e).length)return"Вход недоступен";if(n.squads.some(l=>l.house===i&&q(l).length&&l.team===e.team))return"Дом занят";const r=re(e),s=[1,-1].filter(l=>St(Ur(t,l),n.blocks)).sort((l,c)=>P(r,Ur(t,l))-P(r,Ur(t,c)))[0];if(!s)return"Вход закрыт";const o=Ur(t,s),a=q(e).map(l=>or(l,o,n.blocks));return a.some((l,c)=>P(l.at(-1)??q(e)[c],o)>1.3)?"Нет пути":(Mn(e),e.mg&&ri(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,q(e).forEach((l,c)=>l.route=a[c]),"")}function Es(n,e,t){if(n.house==null)return;n.mg&&ri(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;St(Ur(i,o),e)&&(n.entry=o)}for(const o of q(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=kr(Ur(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=re(n)}function Df(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=q(e);if(!t||t.hp<=0||!i.length){Es(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>P(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&q(s).length)){Es(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:yd(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=re(e))}}function Jm(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>q(e).some(a=>q(o).some(l=>P(a,l)<17&&ht(a,l,n.blocks)))))?!0:(Es(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||q(e).length<3)return!1;const r=re(e);if(P(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||P(o,i)>13||P(r,o)>8||![1,-1].some(c=>P(r,Ur(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&q(c).some(h=>P(l,h)<15&&ht(l,h,n.blocks)))&&!Au(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}const Qm=2.56,Ad=new WeakMap;function Lf(n,e,t){const i=Math.abs(t)<1e-5?0:e*Math.sign(t)/Math.max(.06,Math.abs(t));Ad.set(n,Math.max(-.25,Math.min(.25,i)))}function e0(n,e){const t=Ad.get(n)??0;return Math.atan2(Qm*t,1-e*t)}function t0(n,e,t,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(n.level!==2)return o.coverMove=void 0,!1;const l=t.filter(x=>x.vehicle&&Qe(Ae(x),x.vehicle.kind).penetration>0),c=x=>l.some(y=>{const M=y.men[0],S=Ge(o.kind)+.4;return[x,O(x.x+S,x.z),O(x.x-S,x.z),O(x.x,x.z+S),O(x.x,x.z-S)].some(T=>ht(T,M,n.blocks))}),h=o.coverMove;if(h){if(!h.service&&h.until>n.time&&n.blocks[h.block]?.hp>0&&P(e.goal,h.point)<1.3&&s(h.point)&&!a.route.some(x=>n.shells.some(y=>y.kind==="barrage"&&y.age>0&&P(x,y.from)<_n+1))&&!c(h.point)&&(a.route.length||P(a,h.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||n.time<(o.coverAfter??0))return!1;const f=Qe(Ae(e),o.kind),d=f.penetration*(Vn.min+Vn.width*.5),p=l.filter(x=>{const y=x.men[0],M=Qe(Ae(x),x.vehicle.kind);return y.hp>f.damage&&P(a,y)<M.range+2&&ht(a,y,n.blocks)&&M.armor[Ds(y,a)]>d}).sort((x,y)=>P(a,x.men[0])-P(a,y.men[0]))[0];if(!p)return!1;o.coverAfter=n.time+5;const g=n.blocks.map((x,y)=>({b:x,index:y})).filter(({b:x})=>x.kind==="house"&&x.hp>0&&P(a,x)<24).sort((x,y)=>P(a,x.b)-P(a,y.b)).slice(0,6),_=[];for(const{b:x,index:y}of g){const M=[];for(const T of[Ge(o.kind)+1.5,Ge(o.kind)+4])for(const C of[-1,0,1])for(const b of[-1,0,1])(C||b)&&M.push(O(x.x+C*(x.w/2+T),x.z+b*(x.d/2+T)));const S=P(x,p.men[0]);if(S>.1)for(const T of[1.5,4,7]){const C=Math.hypot(x.w,x.d)*.5+Ge(o.kind)+T;M.push(O(x.x+(x.x-p.men[0].x)*C/S,x.z+(x.z-p.men[0].z)*C/S))}for(const T of M){const C=O(Math.round(T.x),Math.round(T.z)),b=P(a,C);b<2||b>22||P(C,p.men[0])<8||c(C)||!s(C)||t.some(E=>!E.vehicle&&q(E).some(A=>P(C,A)<Ni+1.5))||_.push({point:C,block:y,cost:b+P(C,e.goal)*.15})}}_.sort((x,y)=>x.cost-y.cost);let v=0,u=!1;const m=_.slice(0,3).find(x=>{const y=xi(a,x.point,n.blocks,o.kind,Ge(o.kind),24);if(!y.length||P(y.at(-1),x.point)>.1)return!1;let M=0,S=0,T=0,C=a.angle,b=a;const E=Math.cos(Math.atan2(y[0].x-a.x,y[0].z-a.z)-a.angle)<-.5;for(const A of y){const D=Math.atan2(A.x-b.x,A.z-b.z)+(E?Math.PI:0),U=Math.abs(Ln(D-C));if(C=D,T+=U/f.turn,U>.1&&S++,M+=P(b,A),b=A,P(A,p.men[0])<Math.min(P(a,p.men[0]),8)-.25||n.shells.some(k=>k.kind==="barrage"&&k.age>0&&P(A,k.from)<_n+1))return!1}return v=Math.max(8,4+M/(f.speed*(E?.53:1))+T+S*.6),u=E,M<=24&&v<=22});return m?(gt(e,m.point,n.blocks),o.reverse=u,o.coverMove={point:{...e.goal},block:m.block,until:n.time+v},o.coverAfter=n.time+v+10,!0):!1}function Ta(n,e,t){const i=e.vehicle,r=q(e)[0];if(!n.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=Qe(Ae(e),i.kind),a=Ge(i.kind),l=cr(n.blocks,i.kind),c=n.shells.filter(m=>m.kind==="barrage"&&m.age>0).map(m=>m.from),h=m=>St(m,l,a)&&!c.some(x=>P(m,x)<_n+1)&&!n.squads.some(x=>x!==e&&(x.vehicle?P(m,x.men[0])<a+Ge(x.vehicle.kind)+.3:q(x).some(y=>P(m,y)<a+.5))),f=m=>{if(!h(m))return!1;const x=Math.ceil(P(r,m)*2);for(let y=1;y<=x;y++){const M=O(r.x+(m.x-r.x)*y/x,r.z+(m.z-r.z)*y/x);if(!St(M,l,a)||c.some(S=>P(M,S)<_n+1))return!1}return!0};if(t0(n,e,t,f,!s,h))return!0;if(s)return!1;const d=t.filter(m=>{const x=q(m)[0];if(!m.vehicle||!x||!ht(r,x,n.blocks)||P(r,x)>o.range+3)return!1;const y=Qe(Ae(m),m.vehicle.kind);return y.penetration>0&&y.armor[Ds(x,r)]<=o.penetration*(Vn.min+Vn.width)}).sort((m,x)=>P(r,m.men[0])-P(r,x.men[0]))[0];if(!d)return!1;const p=d.men[0],g=P(r,p),_=o.range-1;if(g<.1)return!1;let v,u=!1;if(g<_-2){const m=Math.min(6,_-g);v=O(r.x+(r.x-p.x)*m/g,r.z+(r.z-p.z)*m/g),u=!0}else g>o.range-.8&&(v=O(p.x+(r.x-p.x)*_/g,p.z+(r.z-p.z)*_/g));if(v&&f(v))(P(e.goal,v)>1.3||!r.route.length)&&gt(e,v,n.blocks),i.reverse=u;else{if(g>o.range)return!1;r.route=[],e.goal=O(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(p.x-r.x,p.z-r.z),e.target=d.id,!0}function Rd(n){return Ae(n)===2&&n.vehicle?.kind==="destroyer"}function n0(n,e,t){const i=q(e),r=e.mg&&i.length>=2?fr(e):void 0;let s,o=1/0;for(const a of n.side(1-e.team))for(const l of q(a))for(const c of i){if(t&&c.cool>.2)continue;const h=c===r,f=e.vehicle?Qe(Ae(e),e.vehicle.kind).range:h?Ja.range:Ss[Ae(e)].range,d=P(c,l);if(e.vehicle&&a.vehicle&&bs(Ae(e),e.vehicle.kind)||d>=f||a.vehicle&&!e.vehicle&&(e.mg||c!==i[0]||d>Ni||Qe(Ae(a),a.vehicle.kind).armor[Ds(l,c)]>Ka*(Vn.min+Vn.width)))continue;const p=d-(a.id===e.target?e.vehicle?40:35:0)-(e.vehicle&&a.vehicle?18:0);p>=o||!ht(c,l,n.blocks)||e.vehicle&&!bs(Ae(e),e.vehicle.kind)&&Xd(n,e,l)||(o=p,s={unit:a,point:l})}return s}function i0(n,e){const t=n.vehicle,i=n.men[0],r=e.point,s=Qe(Ae(n),t.kind);if(Rd(n))return!0;const o=Math.abs(Ln(Math.atan2(r.x-i.x,r.z-i.z)-t.turret));if(o<.12)return!1;const a=o/(s.slew*(t.gun?.36:1)),l=e.unit.vehicle?.speed??r.walk,c=r.x+Math.sin(r.angle)*l*a-(i.x+Math.sin(i.angle)*t.speed*a),h=r.z+Math.cos(r.angle)*l*a-(i.z+Math.cos(i.angle)*t.speed*a);return Math.hypot(c,h)>s.range||Math.abs(Ln(Math.atan2(c,h)-t.turret))>o*1.45+.03}function vl(n,e,t){const i=e.marchContact;i&&(gt(e,i.goal,n.blocks,i.bounds),e.byRush=i.rush,e.vehicle&&(e.vehicle.reverse=i.reverse),e.target=i.target,e.nextMarchFire=n.time+t)}function r0(n){if(!(n.tutorial>=0&&n.tutorial<3))for(const e of n.squads){if(e.mortar){e.marchContact=void 0;continue}if(e.bounding)continue;let t=e.marchContact;const i=q(e),r=e.vehicle;if(!i.length){e.marchContact=void 0;continue}if(t&&P(e.goal,t.goal)>.1){e.marchContact=void 0;continue}if(e.forceMarch||e.carrier!=null||e.boarding!=null||e.house!=null||e.retrieval||r?.repair||r?.aim){e.marchContact=void 0;continue}if(n.shells.some(a=>a.kind==="barrage"&&a.age>0&&i.some(l=>P(l,a.from)<_n+(r?.passenger!=null?6.5:0)))||n.time<e.regroupUntil||e.stress>.75||e.morale<.35||!!r?.coverMove||!!r&&i[0].hp<35){t&&vl(n,e,.5);continue}if(r&&(r.traffic||n.squads.some(a=>a.vehicle?.traffic?.other===e.id))){e.marchContact=void 0,e.nextMarchFire=n.time+.5;continue}if(t)for(const a of i)a.route=[],a.walk=0;if(!t&&(!i.some(a=>a.route.length)||n.time<(e.nextMarchFire??0)))continue;if(t&&n.time>=t.until){vl(n,e,.75);continue}if(t&&n.time<t.checkAfter)continue;const o=n0(n,e,!t);if(!o){t?(t.checkAfter=n.time+.2,n.time-t.lastSeen>=.35&&vl(n,e,.15)):e.nextMarchFire=n.time+.2;continue}if(!t){if(r&&!i0(e,o)){e.nextMarchFire=n.time+.2;continue}if(!i.some(l=>l.cool<=.2)){e.nextMarchFire=n.time+.2;continue}t={goal:{...e.goal},bounds:e.bounding,rush:e.byRush,reverse:r?.reverse??!1,target:e.target,until:n.time+8,lastSeen:n.time,checkAfter:n.time+.2},Mn(e);for(const l of i)l.route=[],l.walk=0;e.marchContact=t}if(t.lastSeen=n.time,t.checkAfter=n.time+.2,e.target=o.unit.id,r&&Rd(e))r.facing=Math.atan2(o.point.x-i[0].x,o.point.z-i[0].z);else if(!r&&e.mg){const a=fr(e);a&&!wu(e.axis,a,o.point)&&ba(e,o.point)}}}const Cd=["81-мм M1","81-мм GrW 34","82-мм миномёт"],Ut={minimum:10,range:44,setup:2.5,reload:5.5,ammo:3,spread:2.2,splash:Eu.mortar.splash};function s0(n,e,t,i,r){const s=tr(n,e,t,i,!1,r);return s.men=s.men.slice(0,3),s.strength=3,s.mortar={setup:0,cooldown:0},s}function Pd(n){n.mortar&&(n.mortar.setup=0,n.mortar.aim=void 0)}function So(n,e,t){if(!e.mortar||n.winner>=0||!n.supply)return"Миномёт недоступен";if(!Number.isFinite(t.x+t.z)||Math.max(Math.abs(t.x),Math.abs(t.z))>Xe(n.blocks).bound)return"За границей карты";if(e.carrier!=null||e.boarding!=null||e.house!=null)return"Сначала высадите расчёт";if(q(e).length<2)return"Нужны два бойца";const i=P(q(e)[0],t);return i<Ut.minimum?"Слишком близко":i>Ut.range?"Вне дальности":gi(t,n.side(e.team),n.blocks)?e.stress>=.75?"Расчёт подавлен":n.supply.teams[e.team].ammo<Ut.ammo?"Не хватает боеприпасов":"":"Нужна видимая область"}function fc(n,e,t){const i=So(n,e,t);if(i)return i;e.marchContact=void 0,Mn(e),e.target=-1,e.goal=re(e);for(const r of q(e))r.route=[];return e.mortar.aim=O(t.x,t.z),""}function o0(n,e){const t=e.mortar;return q(e).length<2?"Нужны два бойца":e.boarding!=null?"Посадка":q(e).some(i=>i.route.length||i.walk>.2)?"Перенос":e.stress>=.75?"Подавлен":t.setup<Ut.setup?"Установка "+Math.ceil(Ut.setup-t.setup)+" с":t.aim?So(n,e,t.aim)||(t.cooldown>0?"Заряжание "+Math.ceil(t.cooldown)+" с":"Огонь"):"Готов"}function a0(n,e,t){const i=e.mortar,r=q(e);i.cooldown=Math.max(0,i.cooldown-t);for(const f of r)f.hit=Math.max(0,f.hit-t),f.kick=Math.max(0,f.kick-t*5),f.reload=f===r[1]&&i.aim&&i.setup>=Ut.setup?Math.min(2.6,i.cooldown):0;if(r.length<2||e.carrier!=null||e.boarding!=null||e.house!=null||r.some(f=>f.route.length||f.walk>.2)){i.setup=0;return}if(e.stress>=.75){i.setup=0;return}const s=e.men.indexOf(r[0]);if(e.gunner!==s&&(e.gunner=s,i.setup=0),i.setup=Math.min(Ut.setup,i.setup+t),!i.aim||i.setup<Ut.setup||i.cooldown>0||So(n,e,i.aim))return;const o=r[0],a=n.random()*Math.PI*2,l=Math.sqrt(n.random())*Ut.spread,c=Xe(n.blocks).bound,h=O(Math.max(-c,Math.min(c,i.aim.x+Math.cos(a)*l)),Math.max(-c,Math.min(c,i.aim.z+Math.sin(a)*l)));n.supply.teams[e.team].ammo-=Ut.ammo,i.cooldown=Ut.reload*(1+e.stress),o.angle=Math.atan2(i.aim.x-o.x,i.aim.z-o.z),o.kick=1,n.shells.push({kind:"mortar",army:Ae(e),team:e.team,from:O(o.x,o.z),to:h,age:0,duration:1.8+P(o,h)/35}),n.shots.push({from:O(o.x,o.z),to:O(o.x,o.z),kind:"cannon",age:0,hit:!1,muzzle:.8})}function Ru(n,e,t=n.contacts(e.team)){const i=q(e)[0];if(!i||e.carrier!=null||e.boarding!=null)return;if(t.find(h=>P(i,re(h))<14)||q(e).length<2){const h=e.team?-1:1,f=O(i.x,Math.min(Xe(n.blocks).bound-2,Math.max(-Xe(n.blocks).bound+2,i.z+h*12)));!i.route.length&&St(f,n.blocks)&&gt(e,f,n.blocks),Pd(e);return}const s=t.filter(h=>!h.vehicle).flatMap(q).filter(h=>!So(n,e,h)&&!n.side(e.team).some(f=>q(f).some(d=>P(d,h)<Ut.splash+Ut.spread))).sort((h,f)=>P(i,h)-P(i,f))[0];if(s){(!e.mortar.aim||P(e.mortar.aim,s)>2)&&fc(n,e,s);return}if(e.mortar.aim=void 0,i.route.length)return;const o=n.side(e.team).filter(h=>h!==e&&!h.mortar&&!h.mg&&h.carrier==null).sort((h,f)=>P(i,re(h))-P(i,re(f)))[0];if(!o)return;const a=re(o),l=O(a.x,a.z+(e.team?-18:18));if(P(i,l)<6||!St(l,n.blocks)||Math.max(Math.abs(l.x),Math.abs(l.z))>Xe(n.blocks).bound||t.some(h=>P(l,re(h))<18))return;const c=or(i,l,n.blocks);c.length&&P(c.at(-1),l)<1&&gt(e,l,n.blocks)}function Id(n){return O(0,n.player?-12:12)}function l0(n){const e=Ca(n.player,n.squads.length,0,n.player?-30:30,"carrier",n.armies[n.player]);n.squads.push(e),n.transportCourse={step:0,infantry:n.player*2,carrier:e.id},n.tutorial=0,n.level=0}function c0(n){const e=n.transportCourse;if(!e||e.step===0||e.step===6)return;const t=n.squads[e.infantry],i=n.squads[e.carrier],r=i.vehicle;if(!q(i).length||!t.men.some(o=>o.hp>0))return;e.step===1&&t.boarding===i.id&&(e.step=2),e.step===2&&(t.carrier===i.id?e.step=3:t.boarding==null&&(e.step=1));const s=Id(n);if(e.step===3||e.step===4){if(r.passenger!==t.id){e.step=1;return}e.step===3&&P(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=P(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===t.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||P(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&t.carrier==null&&r.passenger==null&&P(re(t),s)<8&&(e.step=6,n.tutorial=2)}function no(n,e){const t=n.player?-1:1,i=e==="hull"?O(-6,9):e==="reverse"?O(5,18):O(-2,11);return O(i.x*t,i.z*t)}function u0(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=O(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function xl(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&P(i,no(n,t))<2&&r.step++}function f0(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=no(n,"hull");e.step=Math.abs(Ln(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=P(r,no(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&P(s.from,r)<1&&P(s.to,no(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}const gs=.62,Cu=1.06;function h0(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>P(i,o)-P(i,a))){const o=P(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const h=O(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!St(h,e,.25)||t.some(f=>f.vehicle&&P(f.men[0],h)<1.85)){l=!1;break}}if(l){ri(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[O(i.x,i.z)];return}}}function d0(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),ri(n);return}if(P(i,t)>.16){(!i.route.length||t.lifting)&&ri(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function Dd(n,e,t){const i=Math.ceil(P(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!St(O(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function Ld(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!q(e).length||t.house!=null||t.vehicle||!q(t).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(n.squads.some(s=>s!==t&&s.boarding===e.id))return"Уже идёт посадка";if(t.stress>.75)return"Отряд подавлен";const r=e.men[0];return e.marchContact=void 0,r.route=[],e.goal=O(r.x,r.z),i.reverse=!1,gt(t,O(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function Pu(n,e){const t=e.vehicle;if(t?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let h=0;h<20&&a.length<o.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,d=O(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!St(d,n.blocks,.32)||!Dd(i,d,n.blocks)||a.some(p=>P(p,d)<.96)||l.some(p=>p.vehicle?P(p.men[0],d)<Ge(p.vehicle.kind)+.45:q(p).some(g=>P(g,d)<.88))||a.push(d)}return!r&&a.length<o.length?"Нет места для высадки":(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=re(s),"")}function Uf(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!q(r).length||!q(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of q(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!q(e).every(a=>P(a,o)<4.3&&Dd(a,o,n.blocks)))continue;s.riders=q(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&Pu(n,t)}}function p0(n,e){const t=n.contacts(e),i=e?-1:1,r=Xe(n.blocks),s=n.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){if(l.mortar){Ru(n,l,t);continue}const c=re(l),h=p=>P(re(p),c)-(p.vehicle&&l.vehicle?18:0)+(p.vehicle&&!l.vehicle?6:0),f=t.slice().sort((p,g)=>h(p)-h(g))[0],d=r.id==="crossing"?[O(0,i*2),O(0,-i*19),O(20,-i*23),O(23,0),O(20,i*24),O(0,i*28),O(-24,i*23),O(-23,0),O(-23,-i*22),O(-3,-i*30)]:[O(0,i*2),O(0,-i*r.hub),O(r.crossings[2],-i*(r.hub+6)),O(r.crossings[2],0),O(r.crossings[2],i*r.hub),O(0,i*(r.base-2)),O(r.crossings[0],i*r.hub),O(r.crossings[0],0),O(r.crossings[0],-i*r.hub),O(0,-i*r.base)];if(!(l.vehicle?.coverMove&&Ta(n,l,t))){if(n.level>0&&Qe(n.armies[e]).penetration<Qe(n.armies[1-e]).penetration&&n.time<40&&l.vehicle&&c.z*i>-8&&(!f||P(c,re(f))>Qe(Ae(l),l.vehicle?.kind).range)){const p=O(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(P(l.goal,p)>1||!q(l)[0].route.length)&&gt(l,p,n.blocks);continue}if(f){if(Ta(n,l,t))continue;l.target=f.id;const p=re(f),g=l.vehicle?Qe(Ae(l),l.vehicle?.kind).range:f.vehicle?9:Ss[Ae(l)].range,_=P(c,p),u=(!l.vehicle&&f.vehicle?q(l).slice(0,1):q(l)).some(m=>q(f).some(x=>P(m,x)<g&&ht(m,x,n.blocks)));if(!l.vehicle&&n.level>0&&a===1&&_>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const m=O(c.x<0?r.crossings[0]:r.crossings[2],-i*12);P(l.goal,m)>2&&gt(l,m,n.blocks);continue}if(n.level>0&&!l.vehicle&&a===0&&o&&n.time<23&&_>19&&(P(c,re(o))>6||t.some(m=>m.vehicle&&m.men[0].hp>45))){for(const m of q(l))m.route=[];l.goal=c;continue}if(u&&_<g+1){for(const m of q(l))m.route=[];l.goal=c}else{const m=l.vehicle&&n.level>0&&n.time<80?O(p.x+(c.x-p.x)*.46,p.z+(c.z-p.z)*.46):p;(P(m,l.goal)>3||!q(l).some(x=>x.route.length))&&gt(l,m,n.blocks),l.target=f.id}}else q(l).some(p=>p.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),gt(l,d[l.patrol%d.length],n.blocks),l.patrol++)}}}function wa(n,e){const t=n.player?-1:1;return e==="infantry"?O(-t,15*t):O(4*t,14*t)}function m0(n){const e=n.squads[n.player*2],t=n.squads[4+n.player],i=n.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=re(e),t.men[0].hp=60,t.vehicle.engine=!0,n.recoveryCourse={step:0,infantry:e.id,armor:t.id,replacements:n.supply.teams[n.player].replaced,repairStarted:!1},n.tutorial=0,n.level=0}function Lo(n,e,t){return Nt(n.supply,n.player,n.player)&&e.carrier==null&&e.house==null&&!q(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&P(re(e),wa(n,t))<(t==="infantry"?1.8:.8)}function g0(n){const e=n.recoveryCourse;if(!e||!n.supply||e.step===9)return;const t=n.squads[e.infantry],i=n.squads[e.armor],r=i.vehicle;if(!(!t.men.some(s=>s.hp>0)||!q(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&P(t.goal,wa(n,"infantry"))<1&&(e.step=2),e.step===2&&(Lo(n,t,"infantry")?e.step=3:q(t).some(s=>s.route.length)||(e.step=1)),e.step===3&&(Lo(n,t,"infantry")?q(t).length===t.men.length&&n.supply.teams[n.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&P(i.goal,wa(n,"armor"))<1&&(e.step=6),e.step===6&&(Lo(n,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!Lo(n,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,n.tutorial=2;return}e.step=r.repair?8:7}}function v0(n){n.supplyCourse={step:0,firstNew:n.squads.length,unit:-1,enemyScore:n.score[1-n.player]},n.tutorial=0,n.level=0}function x0(n){const e=n.supplyCourse,t=n.supply;if(!e||!t||e.step===7)return;const i=t.teams[n.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=n.squads.find(a=>a.id>=e.firstNew&&a.team===n.player&&!a.vehicle&&!a.mg&&q(a).length);o&&(e.unit=o.id,e.step=3)}const r=n.squads[e.unit],s=t.nodes[3];!r||!q(r).length||(e.step===4&&P(r.goal,s)<2&&(e.step=5),e.step===5&&Nt(t,n.player,3)&&q(r).some(o=>P(o,s)<=4.4)&&(e.enemyScore=n.score[1-n.player],e.step=6),e.step===6&&(Nt(t,n.player,3)?n.score[1-n.player]<e.enemyScore-1&&(e.step=7,n.tutorial=2):e.step=5))}const zf=n=>Wt[n?.worldId??"crossing"].sites,ii=n=>Pm(Wt[n?.worldId??"crossing"]),Ud=4.4,zd=30,Jn={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},mortar:{men:140,ammo:0,fuel:0,time:14},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function Wr(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function Nf(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function _0(n="crossing"){const e=Wt[n];return{worldId:n,nodes:e.sectors?.map((t,i)=>({...Wr(t.x,t.z,i<2?i:-1),resource:t.resource}))??[Wr(0,e.hub,0),Wr(0,-e.hub,1),Wr(e.crossings[0],0),Wr(0,0),Wr(e.crossings[2],0)],teams:[Nf(),Nf()]}}function Nt(n,e,t){const i=Wt[n.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=n.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[h,f]of i){const d=h===l?f:f===l?h:-1;d>=0&&!o.has(d)&&a.push(d)}}}return o.has(t)}const r=n.nodes[e];if(r.owner!==e||r.contested)return!1;const s=n.nodes[t];return s.owner!==e||s.contested?!1:t===e||t>=2||n.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function hi(n,e,t){return P(t,ii(n)[e])<=6||n.nodes.some((i,r)=>Nt(n,e,r)&&P(i,t)<=Ud+1)}function aa(n,e){return Wt[n.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function Aa(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{if(Nt(n,e,a))if(a<2)t+=1.1,i+=.22,r+=.2;else{const l=aa(n,a);(!Wt[n.worldId??"crossing"].links||l==="victory")&&s++,t+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:t,ammo:i,fuel:r,flags:s}}function Nd(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?as[r.vehicle.kind??"armor"]:r.mortar?as.mortar:r.mg?as.mg:as.infantry),0)+(t?as[t.unit]:0)}function Qa(n,e,t,i){if(!n.supply||n.winner>=0)return"Бой завершён";const r=n.supply.teams[e],s=Jn[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="mortar"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&!lc(n.armies[e],t))return"Другая армия";if(r.queue)return"Штаб занят";if(Nd(n,e)+as[t]>zd)return"Лимит армии";if(t!=="mg"&&t!=="mortar"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return"Максимум две машины"}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!q(i).length)return"Выберите подразделение";if(t==="replace"&&i.house!=null)return"Покиньте дом";if(t==="replace"&&(i.vehicle||q(i).length===i.men.length))return"Нужен неполный отряд";if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!hi(n.supply,e,re(i)))return"Нужна база или связанный сектор"}return t==="barrage"&&(r.nextBarrage??0)>n.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-n.time)+" с":t==="rally"&&r.nextRally>n.time?"Связь восстанавливается":t==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function xn(n,e,t,i,r){const s=Qa(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=Jn[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>Xe(n.blocks).bound||!gi(r,n.side(e),n.blocks))return"Нужна видимая цель";o.nextBarrage=n.time+fi.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<fi.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*fi.spread;n.shells.push({kind:"barrage",team:e,from:O(r.x,r.z),to:O(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:fi.delay+c*fi.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="mortar"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=kr(re(i),n.blocks,n.squads.flatMap(q));i.mg&&i.men[i.gunner]?.hp<=0&&(ri(i),i.gunner=i.men.indexOf(fr(i))),i.men[l]={...tr(e,c.x,c.z,i.id,!1,n.armies[e]).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=q(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(i.marchContact=void 0,ur(i),i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function M0(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=O(o*r,ii(n.supply)[e].z),l=i.unit==="mortar"?s0(e,a.x,a.z,s,n.armies[e]):i.unit!=="infantry"&&i.unit!=="mg"?Ca(e,s,a.x,a.z,i.unit,n.armies[e]):tr(e,a.x,a.z,s,i.unit==="mg",n.armies[e]);if(l.men.every(c=>St(c,n.blocks,l.vehicle?Ge(l.vehicle.kind):.32))&&!n.squads.some(c=>c.men.some(h=>(h.hp>0||c.vehicle)&&l.men.some(f=>P(f,h)<(l.vehicle?Ge(l.vehicle.kind)+.06:.45)+(c.vehicle?Ge(c.vehicle.kind)+.06:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function y0(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(q));for(const o of t.nodes){const[a,l]=i.map(h=>h.some(f=>P(o,f)<=Ud));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[Aa(t,0),Aa(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),M0(n,o);for(const h of n.side(o))h.vehicle?.repair&&!hi(t,o,re(h))&&(h.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}x0(n),g0(n),n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function S0(n,e,t){const i=e.vehicle,r=q(e)[0],s=i?.coverMove,o=n.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(n.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<Jn.repair.fuel||hi(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=Ge(i.kind),c=cr(n.blocks,i.kind),h=[...n.squads.filter(u=>u!==e&&u.team===e.team),...t],f=u=>{if(!St(u,c,l)||n.shells.some(x=>x.kind==="barrage"&&x.age>0&&P(u,x.from)<_n+1)||h.some(x=>x.vehicle&&P(u,x.men[0])<l+Ge(x.vehicle.kind)+.3))return!1;const m=[u,O(u.x+l+.4,u.z),O(u.x-l-.4,u.z),O(u.x,u.z+l+.4),O(u.x,u.z-l-.4)];return!t.some(x=>{const y=x.vehicle&&Qe(Ae(x),x.vehicle.kind);return y&&y.penetration<=0?!1:q(x).some(M=>P(u,M)<(y?y.range+2:Ni+1.5)&&m.some(S=>ht(S,M,n.blocks)))})},d=u=>{let m=r,x=0;if(!f(m))return!1;for(const y of u){if(x+=P(m,y),x>40)return!1;const M=Math.ceil(P(m,y)*2);for(let S=1;S<=M;S++)if(!f(O(m.x+(y.x-m.x)*S/M,m.z+(y.z-m.z)*S/M)))return!1;m=y}return!0},p=u=>f(u)&&!h.some(m=>!m.vehicle&&q(m).some(x=>P(u,x)<l+.5));if(s.service)return s.until>n.time&&P(e.goal,s.point)<1.3&&hi(o,e.team,s.point)&&p(s.point)&&d(r.route)&&(r.route.length||i.traffic||P(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=n.time||P(r,s.point)>1.5||P(e.goal,s.point)>1.3||(s.serviceAfter??0)>n.time)return!1;s.serviceAfter=n.time+5;const _=[ii(o)[e.team],...o.nodes.filter((u,m)=>Nt(o,e.team,m))].flatMap(u=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([m,x])=>O(u.x+m,u.z+x))).filter(u=>P(r,u)<=40&&hi(o,e.team,u)&&p(u)).sort((u,m)=>P(r,u)-P(r,m)),v=Qe(Ae(e),i.kind);for(const u of _.slice(0,4)){const m=xi(r,u,n.blocks,i.kind,l,40);if(!m.length||P(m.at(-1),u)>.1||!d(m))continue;const x=Math.cos(Math.atan2(m[0].x-r.x,m[0].z-r.z)-r.angle)<-.5;let y=0,M=0,S=r.angle,T=r;for(const b of m){y+=P(T,b);const E=Math.atan2(b.x-T.x,b.z-T.z)+(x?Math.PI:0);M+=Math.abs(Ln(E-S))/(v.turn*(i.tracks?.42:1)),S=E,T=b}const C=Math.max(8,6+y/(v.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(x?.53:1))+M);if(!(y>40||C>40))return gt(e,u,n.blocks),i.reverse=x,i.coverMove={...s,point:{...e.goal},until:n.time+C,service:!0},!0}return!1}function _l(n,e,t,i){const r=n.supply.nodes[e],s=n.supply.nodes[t],o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a);return l>.1?O(r.x+o*i/l,r.z+a*i/l):O(r.x,r.z)}function Fd(n,e,t,i){const r=n.supply,s=Xe(n.blocks),o=q(e),a=r?.nodes[i];if(n.level!==2||!r||!s.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||o.length<3||e.stress>.65||e.morale<.35||!Nt(r,e.team,e.team))return!1;const l=re(e);if(P(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=Lu(n,a,t,o);if(!c.length)return!1;const h=o[0],f=c.find(M=>P(h,M.men[0])<=Ni&&h.cool<=.5&&ht(h,M.men[0],n.blocks)&&Qe(Ae(M),M.vehicle.kind).armor[Ds(M.men[0],h)]<Ka*(Vn.min+Vn.width));if(f){Mn(e);for(const M of o)M.route=[];return e.goal=l,e.target=f.id,!0}const d=[...n.squads.filter(M=>M!==e&&M.team===e.team),...t],p=ys([...n.blocks,...d.filter(M=>M.vehicle&&(M.team!==e.team||M.men[0].walk<.1)).map(M=>({x:M.men[0].x,z:M.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],s.id),g=n.shells.filter(M=>M.kind==="barrage"&&M.age>0).map(M=>M.from),_=M=>!g.some(S=>P(S,M)<_n+1),v=M=>_(M)&&c.every(S=>P(M,S.men[0])>Qe(Ae(S),S.vehicle.kind).range+1||!ht(M,S.men[0],n.blocks)),u=r.nodes[e.team],m=Math.atan2(u.x-l.x,u.z-l.z),x=[l];for(const M of[0,-.6,.6,-1.2,1.2])for(const S of[6,10,14,18])x.push(O(l.x+Math.sin(m+M)*S,l.z+Math.cos(m+M)*S));const y=x.filter(M=>St(M,p,1.7)&&v(M)).sort((M,S)=>P(l,M)-P(l,S));for(const M of y.slice(0,2)){const S=d.filter(b=>!b.vehicle).flatMap(q).map(b=>({...O(b.x,b.z),clearance:.9})),T=Nu(e,M,n.blocks,S),C=[];for(const{m:b,dest:E}of T){if(!v(E)||!St(E,p))break;const A=or(b,E,p,.32,28),D=A.at(-1)??b;if(P(D,E)>.75||!v(D))break;let U=b,k=!0;for(const V of A){const W=Math.max(1,Math.ceil(P(U,V)*2));for(let K=1;K<=W;K++){const Y=O(U.x+(V.x-U.x)*K/W,U.z+(V.z-U.z)*K/W);if(!St(Y,p)||!_(Y)||c.some(se=>ht(Y,se.men[0],n.blocks)&&P(Y,se.men[0])<P(b,se.men[0])-1.5)){k=!1;break}}if(!k)break;U=V}if(!k)break;C.push({m:b,route:A})}if(C.length===o.length){Mn(e),e.goal=O(M.x,M.z),e.target=-1;for(const{m:b,route:E}of C)b.route=E;return e.regroupUntil=n.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:n.time+22}),Uu(n,e,t),!0}}return!1}const Ff=new WeakMap;function b0(n,e){let t=Ff.get(n);return(!t||t.time!==n.time||t.used.has(e))&&(t={time:n.time,used:new Set,contacts:[0,1].map(i=>n.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==n.time).map(s=>({...s}))})).filter(r=>r.men.length))},Ff.set(n,t)),t.used.add(e),t.contacts[e]}function E0(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!Nt(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=_=>_.fordTask&&_.fordTask.until>n.time&&_.house==null&&_.boarding==null&&q(_).length>=3&&s.nodes[_.fordTask.index].owner!==o,c=e.vehicle,h=c?t.filter(_=>l(_)&&!r.has(_.fordTask.index)).sort((_,v)=>P(re(e),s.nodes[_.fordTask.index])-P(re(e),s.nodes[v.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,d=s.nodes[f],p=f>=5?Lu(n,d,i,q(h))[0]:Ra(n,d,i),g=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||P(re(e),d)>25)return;if(r.add(f),p){const _=re(p);return P(_,re(e))<Qe(Ae(e),c.kind).range-.4&&ht(_,re(e),n.blocks)?(e.men[0].route=[],e.goal=re(e),{index:f,target:p.id}):{index:f,point:f>=5?_l(n,f,o,6):O(d.x,a*6),target:p.id}}return{index:f,point:f>=5?_l(n,f,o,g?8:1.5):O(d.x,a*(g?8:1.5))}}if(p){if(f>=5){if(!Fd(n,e,i,f)&&P(e.goal,d)<5){for(const _ of q(e))_.route=[];e.goal=re(e)}return{index:f}}if(P(e.goal,d)<5&&!dc(n,e,i,d)){for(const _ of q(e))_.route=[];e.goal=re(e)}return{index:f}}return g?{index:f}:e.stress>.55?{index:f}:{index:f,point:f>=5?_l(n,f,o,1.1):O(d.x,a*1.1)}}function Od(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function T0(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!Nt(i,t,t)||e.stress>.45)return;const r=Od(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=Xe(n.blocks).id==="crossing"?n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):n.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<Xe(n.blocks).hub).sort((a,l)=>P(a,O(0,s*10))-P(l,O(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function kd(n,e,t,i){const r=t.length?t.reduce((s,o)=>P(s,n)<=P(o,n)?s:o):O(n.x,n.z+(e?5:-5));return ao(n,r,i)}function bo(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,Ge(i.vehicle.kind)+.5);t.push({...O(s.x,s.z),clearance:o}),s!==r&&t.push({...O(r.x,r.z),clearance:o})}else for(const r of q(i)){const s=r.route.at(-1)??r;t.push({...O(s.x,s.z),clearance:s===r?.82:.95})}return t}function Bd(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!Iu(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>Xe(t).bound||t.some(a=>a.hp>0&&a.kind==="house"&&Mi(e,a)))return;const o=bo(s,r);return s.flatMap((a,l)=>Nu(a,Hd(a,e,l,t),t,o).map(({dest:c})=>({squad:a.id,dest:c,quality:kd(c,a.team,i,t)})))}function Iu(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&q(e).length>0)}function Hd(n,e,t,i){if(t===0||i.some(l=>l.kind==="wall"&&l.hp>0&&P(l,e)<3.8))return e;const r=re(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=Xe(i).bound?O(e.x,a):O(e.x,e.z-s*o*t)}function Of(n,e,t,i=[]){const r=bo(n,i);n.forEach((s,o)=>gt(s,Hd(s,e,o,t),t,s.byRush,r))}function w0(n){const e=new Map;for(const t of n.shells)t.kind==="barrage"&&t.age>0&&e.set(`${t.from.x}/${t.from.z}`,t.from);return[...e.values()]}function A0(n,e,t){const i=re(e),r=_n+(e.vehicle?.passenger!=null?6.5:0),s=t.reduce((p,g)=>!p||P(i,g)<P(i,p)?g:p,void 0);if(!n.level||!s||P(i,s)>=r)return!1;const o=p=>t.every(g=>P(p,g)>r),a=e.vehicle?Ge(e.vehicle.kind):.32,l=e.vehicle?cr(n.blocks,e.vehicle.kind):n.blocks;if(!e.vehicle?.repair&&q(e).every(p=>{const g=p.route.at(-1)??p;return o(g)&&St(g,l,a)}))return!0;const c=bo([e],n.squads),h=c.map(p=>({...p,clearance:(p.clearance??.95)+(e.vehicle?a:0)})),f=Math.atan2(i.x-s.x,i.z-s.z),d=[];for(const p of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let g=0;g<16;g++){const _=f+g*Math.PI/8,v=O(Math.round(s.x+p*Math.sin(_)),Math.round(s.z+p*Math.cos(_)));o(v)&&St(v,l,a)&&!Za(v,h)&&d.push(v)}d.sort((p,g)=>P(i,p)-P(i,g));for(const p of d.slice(0,8)){const g=or(i,p,l,a);if(!(!g.length||P(g.at(-1),p)>.01))return gt(e,p,n.blocks,!1,[...c,...t.map(_=>({..._,clearance:_n+.25}))]),!0}return e.vehicle&&(gt(e,i,n.blocks),e.men[0].route=[]),!0}function Ml(n){const e=n.vehicle;return n.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function Gd(n,e,t,i){const r=n.nodes[i];return i>=2&&r.z*(t?-1:1)>0&&r.owner!==t&&!r.contested&&e.some(([s,o])=>s===i&&Nt(n,t,o)||o===i&&Nt(n,t,s))}function Vd(n,e){return O(n.x,n.z+e*1.1)}function kf(n,e,t){const i=n.supply,r=e.team,s=r?-1:1,{links:o}=Xe(n.blocks),a=re(e);if(!o)return O(i.nodes[2].owner!==r?i.nodes[2].x:i.nodes[4].x,s*5);const l=i.nodes.filter((c,h)=>Gd(i,o,r,h)).sort((c,h)=>P(a,c)-P(a,h));for(const c of l){const h=Vd(c,s);if(t.some(d=>P(d,h)<.01))continue;const f=xi(a,h,n.blocks,"carrier",Ge("carrier"));if(f.length&&P(f.at(-1),h)<1.5)return h}}function R0(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=b0(n,e);Od(n,e);const a=r.filter(u=>u.vehicle),l=r.filter(u=>!u.vehicle&&!u.mortar),c=r.some(u=>u.mortar)?Ut.ammo*3:0;if(n.level>0&&i.ammo>=Jn.barrage.ammo+c&&(i.nextBarrage??0)<=n.time){const u=o.flatMap(q),m=r.flatMap(q),x=u.filter(y=>y.walk<.35&&!m.some(M=>P(y,M)<_n+.2)).map(y=>({m:y,count:u.filter(M=>P(y,M)<4&&M.walk<.35).length})).sort((y,M)=>M.count-y.count)[0];x&&x.count>=4&&xn(n,e,"barrage",void 0,x.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const u=(Math.imul(n.seed^e*9973,48271)>>>0)%3,m=o.some(y=>y.vehicle)?"light":["carrier","light","scout"][u],x=!Nt(t,e,e)||a[0].men[0].hp<70||Ml(a[0])?Jn.repair.fuel:0;i.fuel-Jn[m].fuel>=x?xn(n,e,m):i.fuel-Jn.scout.fuel>=x&&xn(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(u=>P(re(u),ii(t)[e])<11)&&i.produced>0&&xn(n,e,"carrier"),!i.queue){const u=n.level>0&&!a.length&&l.length>=2,m=u&&i.fuel>48&&Nt(t,e,4)&&l.length>=3;if(!(u&&(n.breakthrough||o.some(y=>y.vehicle))&&!xn(n,e,Nm(n.armies[e])))&&(!u||xn(n,e,"armor")&&!m)){const y=n.level>0&&l.length>=2&&!n.squads.some(S=>S.team===e&&S.mg&&S.men.some(T=>T.hp>0))&&o.some(S=>!S.vehicle),M=n.level>0&&n.time>35&&i.ammo>=30&&l.some(S=>S.mg)&&o.some(S=>!S.vehicle)&&!r.some(S=>S.mortar);xn(n,e,y?"mg":M?"mortar":"infantry")}}n.level&&r.some(u=>u.stress>.6||u.morale<.35)&&xn(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&xn(n,e,"drill");const h=w0(n),f=new Set(r.filter(u=>A0(n,u,h)).map(u=>u.id)),d=new Map;for(const u of r.filter(m=>m.mortar))f.has(u.id)||(q(u).length<u.men.length&&hi(t,e,re(u))&&xn(n,e,"replace",u),Ru(n,u,o));const{links:p}=Xe(n.blocks),g=a.filter(u=>u.vehicle?.kind==="carrier");for(const u of g){if(f.has(u.id))continue;const m=re(u),x=p?g.filter(S=>S!==u&&!f.has(S.id)&&n.time<S.holdUntil&&(S.vehicle.passenger!=null||l.some(T=>T.boarding===S.id&&n.time<T.deadline))).map(S=>S.goal):[],y=u.vehicle.passenger;if(y!=null){const S=o.some(T=>P(m,re(T))<13);if(p&&!S&&n.time<u.holdUntil){const T=t.nodes.findIndex((C,b)=>b>=2&&C.z*s>0&&P(u.goal,Vd(C,s))<.01);if(T>=0&&!Gd(t,p,e,T)){const C=kf(n,u,x);if(C){gt(u,C,n.blocks);continue}u.holdUntil=n.time}}if(S||P(m,u.goal)<4||n.time>=u.holdUntil){if(u.men[0].route=[],!Pu(n,u)&&S){const T=n.squads[y],C=re(T);h.every(b=>P(C,b)>_n+8)&&yl(n,T,o,C,!0)}}else u.men[0].route.length||gt(u,u.goal,n.blocks);continue}const M=l.find(S=>!f.has(S.id)&&P(re(S),m)<11&&P(m,ii(t)[e])<10&&S.boarding==null&&(!n.level||q(S).length>(S.mg?1:2)));if(M&&!l.some(S=>S.boarding===u.id)){const S=kf(n,u,x);if(S&&!Ld(n,u,M)){u.goal=S;const T=Qe(Ae(u),"carrier").speed;u.holdUntil=n.time+(p?Math.max(32,24+P(m,S)/T*1.8):32)}}}const _=new Set;for(const u of l){const m=u.fordTask;m&&Uu(n,u,o),m&&(m.until<=n.time||t.nodes[m.index].owner===e||!Nt(t,e,e)||u.boarding!=null||u.house!=null||q(u).length<3)&&(m.until<=n.time&&(u.fordAvoid={index:m.index,until:n.time+10}),u.fordTask=void 0)}let v=!1;for(const u of[...l,...a]){let m=function(A){(u.vehicle?.traffic||u.marchContact)&&P(u.goal,A)<1.35||(P(u.goal,A)>1.35||!q(u).some(D=>D.route.length)&&P(x,A)>4.3)&&gt(u,A,n.blocks,n.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&q(u).length>=3&&P(x,A)>7&&o.length>0&&!n.shells.some(D=>D.kind==="barrage"&&D.age>0&&P(x,D.from)<_n))};if(f.has(u.id)||u.boarding!=null||u.vehicle?.passenger!=null||l.some(A=>A.boarding===u.id))continue;u.vehicle&&(u.vehicle.facing=void 0);const x=re(u),y=o.slice().sort((A,D)=>P(x,re(A))-P(x,re(D)))[0];n.level&&hi(t,e,x)&&(!u.vehicle&&q(u).length<u.men.length&&xn(n,e,"replace",u),u.vehicle&&(u.men[0].hp<64||Ml(u))&&xn(n,e,"repair",u));const M=!u.vehicle&&q(u).length<=(u.mg?1:2);if(n.level&&r.length>1&&M&&u.house==null&&hi(t,e,x)){Mn(u);for(const A of q(u))A.route=[];u.goal=x;continue}if(u.vehicle?.repair||S0(n,u,o)||n.level&&u.stress>.65&&hi(t,e,x)&&q(u).length<3)continue;if(n.level&&r.length>1&&(u.vehicle?(u.men[0].hp<32||Ml(u)&&(!y||P(x,re(y))>Qe(Ae(u),u.vehicle.kind).range+2))&&i.fuel>=Jn.repair.fuel:M)&&!hi(t,e,x)){u.marchContact=void 0,m(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:ii(t)[e]),u.forceMarch=!0,u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&n.level&&u.boarding==null&&u.house==null&&q(u).length>=2){const A=fr(u),D=o.find(U=>!U.vehicle&&q(U).some(k=>P(A,k)<22.5&&ht(A,k,n.blocks)));if(D){for(const k of q(u))k.route=[];Mn(u),u.goal=x,u.target=D.id;const U=q(D).filter(k=>P(A,k)<22.5&&ht(A,k,n.blocks));U.some(k=>wu(u.axis,A,k))||ba(u,U[0]);continue}}if(Ta(n,u,o))continue;if(n.level&&u.vehicle?.kind==="heavy"){const A=o.filter(D=>D.vehicle?.kind==="destroyer"&&ht(x,re(D),n.blocks)).sort((D,U)=>P(x,re(D))-P(x,re(U)))[0];if(A){const D=re(A),U=P(x,D),k=Qe(Ae(u),"heavy").range-5;U>k+.5?gt(u,O(D.x+(x.x-D.x)*k/U,D.z+(x.z-D.z)*k/U),n.blocks):(u.men[0].route=[],u.goal=x),u.vehicle.facing=Math.atan2(D.x-x.x,D.z-x.z),u.target=A.id;continue}}if(u.vehicle?.kind==="destroyer"){const A=o.filter(D=>D.vehicle&&ht(x,re(D),n.blocks)).sort((D,U)=>P(x,re(D))-P(x,re(U)))[0];if(A){const D=re(A),U=P(x,D);if(U>.1&&U<Qe(Ae(u),"destroyer").range+2){const k=Qe(Ae(u),"destroyer").range-.8;U<k-1.1?(m(O(x.x+(x.x-D.x)*(k-U)/U,x.z+(x.z-D.z)*(k-U)/U)),u.vehicle.reverse=!0):U<=k+.6?(u.men[0].route=[],u.goal=x):gt(u,O(D.x+(x.x-D.x)*k/U,D.z+(x.z-D.z)*k/U),n.blocks),u.target=A.id;continue}}}if(u.id===4+e&&u.vehicle&&(v||n.breakthrough&&n.level&&n.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&Nt(t,e,e)&&l.some(A=>A.house==null&&A.boarding==null&&!A.mg&&A.stress<=.45&&q(A).length>=3&&P(A.goal,t.nodes[3])<7))){m(O(-s*2,s*10));continue}if(n.time<u.regroupUntil&&Nt(t,e,e))continue;const S=E0(n,u,l,o,_);if(S){S.point&&m(S.point),S.target!=null&&(u.target=S.target),d.set(S.index,(d.get(S.index)??0)+1);continue}if(n.level&&!u.vehicle&&!u.mg&&u.house==null&&Nt(t,e,e)&&q(u).length>=3){const A=t.nodes.find((D,U)=>(U===2||U===4)&&D.owner===e&&P(D,x)<5.5&&Ra(n,D,o));if(A){const D=t.nodes.indexOf(A);d.set(D,(d.get(D)??0)+1);const U=Ra(n,A,o),k=q(u)[0];if(P(k,re(U))<=Ni&&ht(k,re(U),n.blocks)){Mn(u);for(const V of q(u))V.route=[];u.goal=x,u.target=U.id}else m(O(A.x,s*2.7));continue}}const T=T0(n,u);if(T){if(T.index!==3&&dc(n,u,o,T.point))continue;T.index===3&&(v=!0),d.set(T.index,(d.get(T.index)??0)+1),(T.index===3||P(x,T.point)<7||!yl(n,u,o,T.point))&&m(T.point);continue}let C=-1/0,b=3;t.nodes.forEach((A,D)=>{let U=0;D===e?U=Nt(t,e,D)?-30:100:D===1-e?U=n.level===2&&t.nodes.slice(2).filter(V=>V.owner===e).length>=2&&A.owner!==e?35:-50:(U=A.owner===e?4:A.owner===-1?32:40,u.vehicle?.kind==="scout"&&D!==3&&(U+=10),D===3&&(U+=n.level?5:14),n.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&D===3&&A.owner===-1&&l.some(V=>P(V.goal,A)<7)&&(U+=12),aa(t,D)==="fuel"&&!a.length&&(U+=6),n.level===2&&D!==3&&Math.sign(A.x)===Math.sign(x.x)&&Math.abs(x.x)>3&&(U+=5),n.level===2&&aa(t,D)==="ammo"&&i.ammo<25&&(U+=5),n.level===2&&A.owner===e&&o.some(V=>P(re(V),A)<10)&&(U+=21),u.vehicle&&l.some(V=>P(V.goal,A)<7)&&!a.some(V=>V!==u&&P(V.goal,A)<8)&&(U+=n.level?20:0));const k=Xe(n.blocks).links;if(k&&A.owner!==e&&D>=2){const V=k.some(([W,K])=>W===D&&Nt(t,e,K)||K===D&&Nt(t,e,W));U+=V?22:-18,aa(t,D)==="victory"&&(U+=8)}A.contested&&(U+=13),u.fordAvoid?.index===D&&u.fordAvoid.until>n.time&&(U-=100),U-=P(A,x)*.51,U-=(d.get(D)??0)*(n.level?24:11),n.level===2&&(U-=o.filter(V=>P(re(V),A)<8).length*3),P(u.goal,A)<4.5&&(U+=7),U>C&&(C=U,b=D)}),d.set(b,(d.get(b)??0)+1);const E=t.nodes[b];(b===2||b===4)&&dc(n,u,o,E)||Fd(n,u,o,b)||Jm(n,u,o,E)||yl(n,u,o,E)||(u.vehicle&&b>=2&&l.some(A=>P(A.goal,E)<7)&&E.owner!==1-e?m(O(E.x,E.z+s*6)):m(O(E.x+s*(d.get(b)-1)*1.5,E.z+s*1.1)),y&&(u.target=o.find(A=>A.vehicle&&u.vehicle)?.id??y.id))}}function ao(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=P(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=O(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of ja(o,t,.08))if(Mi(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function gi(n,e,t){return e.some(i=>q(i).some(r=>P(r,n)<bu(i.vehicle?.kind)&&ht(r,n,t)))}class Du{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=Xe(e).id){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,ys(e,c);const h=Xe(e);for(const f of this.squads){const p=(f.team?-1:1)*(h.hub+(f.id%2?7:4)),g=p-f.men[0].z;for(const _ of f.men)_.z+=g;f.goal.z=p,f.army=l[f.team];for(const _ of f.men)_.ammo=Ss[f.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=_0(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(Ca(0,4,4,h.hub+5,a?"destroyer":"armor",l[0]),Ca(1,5,-4,-h.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[tr(0,0,19,0),tr(0,-5,22,1),tr(1,0,-19,2),tr(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&q(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:q(i).filter(r=>gi(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&gi(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return q(e).some(i=>gi(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return p0(this,e);if(this.supply)return R0(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.mortar){Ru(this,o,t);continue}if(o.vehicle){F0(this,o);continue}let a=re(o),l=t.slice().sort((f,d)=>P(re(f),a)-P(re(d),a))[0],c=!1,h=O(0,r*1.6);this.level&&s>0&&(h=O(-6*r,6*r)),this.level&&s===0&&this.time<4&&(h=O(1*r,5*r)),s>0&&this.level&&l&&q(o).length<=2&&i.length>1&&this.time<36?(h=O(0,r*(Xe(this.blocks).hub+3)),c=!0):this.level==2&&l&&s>0&&this.time<30&&ao(re(l),a,this.blocks)>0?h=O(Xe(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(h=O(2*r,r*2)),c&&(o.marchContact=void 0),!(o.marchContact&&P(o.goal,h)<1.1)&&(P(o.goal,h)>1.1||!q(o).some(f=>f.route.length)&&P(a,h)>3)&&gt(o,h,this.blocks),c&&(o.forceMarch=!0),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),r0(this);for(const s of O0(this.squads,this.blocks,e))this.revision++,this.shots.push({from:O(s.x,s.z),to:O(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});Df(this),Uf(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(N0(this,s),!1)),Df(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){q(s).length&&z0(this,s,e);continue}if(jm(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.mortar){a0(this,s,e);continue}B0(this,s),s.mg&&(h0(s,this.blocks,this.squads),d0(s,e));const o=Ym(s,e),a=this.side(1-s.team).map(l=>({f:l,men:q(l)}));for(let l of q(s)){const c=l===o,h=c?Ja:Ss[Ae(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,d,p;for(let{f:m,men:x}of a)for(let y of x){if(y.hp<=0||c&&!wu(s.axis,l,y))continue;let M=P(l,y),S=M-(s.target==m.id?35:0);m.vehicle&&(s.mg||l!==q(s)[0]||M>Ni)||M<h.range&&S<f&&ht(l,y,this.blocks)&&(f=S,d=y,p=m)}if(!d||!p){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let g=d;if(l.angle=Math.atan2(g.x-l.x,g.z-l.z),p.vehicle){const m=qd(p,l,Ka,29,this.random);this.shots.push({from:cc(l),to:O(g.x,g.z),kind:"rocket",muzzle:to(l),age:0,hit:m}),m&&(s.xp+=2),l.cool=6;continue}let _=ao(g,l,this.blocks),v=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*P(l,g))*(1-.62*s.stress)*(1-_)*bd(g)*(1-.12*l.fatigue)*Zm(s)*(c?.69:1),u=this.random()<v;if(g.alert=3.5,p.stress=Math.min(1,p.stress+(c?.108:.062)*(1-_)),u&&(g.hp-=h.damage*(1-_*.52),g.hit=.18,s.xp++),this.shots.push({from:cc(l),muzzle:to(l),chest:to(g)-.1,to:O(g.x+(u?0:this.random()*2-1),g.z),age:0,hit:u}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=uc);continue}l.cool=(h.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if(Uf(this),c0(this),f0(this),this.supply)return y0(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>q(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(q).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}function Ra(n,e,t){return t.find(i=>i.vehicle&&P(re(i),e)<Qe(Ae(i),i.vehicle.kind).range&&ht(re(i),e,n.blocks))}function Lu(n,e,t,i=[]){const r=[...i];for(const s of[-3,0,3])for(const o of[-3,0,3])r.push(O(e.x+s,e.z+o));return t.filter(s=>s.vehicle&&r.some(o=>P(re(s),o)<Qe(Ae(s),s.vehicle.kind).range&&ht(re(s),o,n.blocks)))}function Uu(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=i.index>=5?Lu(n,n.supply.nodes[i.index],t,q(e))[0]:Ra(n,n.supply.nodes[i.index],t);if(r){const o=re(r);i.last={...O(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||gi(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function hc(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function C0(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=hc(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==hc(i)&&n.revision++}!Md(e.x,e.z,0,Xe(n.blocks))&&(!Xe(n.blocks).river||Math.abs(e.z)>3.6)&&!n.craters.some(i=>P(e,i)<1.45)&&(n.craters.push(O(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function zu(n,e,t){const i=Math.ceil(P(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=O(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&Mi(o,a,.06))||Ue(o.x,o.z)>Ue(n.x,n.z)*(1-s)+Ue(e.x,e.z)*s+1.4)return o}return O(e.x,e.z)}function Wd(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||bs(Ae(n),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>Xe(t).bound)return;const s=zu(r,e,t),o=P(r,s);return{hit:s,distance:o,blocked:P(s,e)>.01,valid:o>=3&&o<=Qe(Ae(n),i.kind).range}}function P0(n,e,t){const i=n.vehicle,r=n.men[0],s=Wd(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return n.marchContact=void 0,ur(n),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function I0(n,e,t,i){const r=re(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||P(r,a)>8||P(a,i)>12)continue;const l=a.w>a.d?O(a.x,a.z+Math.sign(r.z-a.z)):O(a.x+Math.sign(r.x-a.x),a.z);if(!St(l,n.blocks)||!ht(l,t,n.blocks)||P(l,t)>Ss[Ae(e)].range-1||ao(l,t,n.blocks)<.35)continue;const c=P(r,l)+P(l,i)*.4;c<o&&(s=a,o=c)}return s}function yl(n,e,t,i,r=!1){if(!n.level||!t.length||e.vehicle)return!1;const s=re(e);let o,a=1/0;for(const h of t){const f=re(h),d=P(s,f);if(d>(h.vehicle?8:15)||!q(e).some(g=>ht(g,f,n.blocks)))continue;const p=d+(h.vehicle?-5:q(h).length);p<a&&(a=p,o=h)}if(!o)return!1;const l=re(o);if(!r&&n.time<e.holdUntil)return e.target=o.id,!0;if(!r&&(n.time<e.nextHold||P(s,i)<3.4))return!1;const c=o.vehicle?void 0:I0(n,e,l,i);if(c)gt(e,c,n.blocks);else{if(o.vehicle&&P(l,s)>7)return!1;for(const h of q(e))h.route=[];e.goal=s}return e.target=o.id,e.holdUntil=n.time+(c?6:3),e.nextHold=e.holdUntil+4,!0}function Xd(n,e,t){const i=zu(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&q(r).some(s=>P(s,i)<3.4))}function dc(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=re(e),s=e.team?-1:1;if(P(r,i)>13||r.z*s<-2)return!1;const o=q(e),a=o[0],l=t.filter(_=>{if(!_.vehicle)return!1;const v=_.men[0],u=Qe(Ae(_),_.vehicle.kind).range;return P(v,i)<u&&ht(v,i,n.blocks)||o.some(m=>P(m,v)<u&&ht(m,v,n.blocks))});if(!l.length)return!1;const c=l.filter(_=>Qe(Ae(_),_.vehicle.kind).armor[Ds(_.men[0],a)]<Ka*(Vn.min+Vn.width)),h=c.find(_=>P(a,_.men[0])<=Ni&&ht(a,_.men[0],n.blocks));if(h&&a.cool<=.5){Mn(e);for(const _ of o)_.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&P(a,c[0].men[0])<Ni+4&&P(i,c[0].men[0])<Ni-1)return!1;let f,d=-1/0;for(const _ of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const v of[14,18,22]){const u=O(Math.sign(i.x)*_,s*v);if(!St(u,n.blocks,1.5))continue;const x=Math.min(...l.map(y=>{const M=y.men[0],S=P(M,u);return S+(ht(M,u,n.blocks)?S>Qe(Ae(y),y.vehicle.kind).range?12:0:30)}))-P(u,r)*1.1;x>d&&(f=u,d=x)}if(!f)return!1;gt(e,f,n.blocks),e.regroupUntil=n.time+5;const p=i.x<0?2:4,g=n.supply?.nodes[e.team];return g?.owner===e.team&&!g.contested&&n.supply?.nodes[p].owner!==e.team&&o.length>=3&&e.fordTask?.index!==p&&(e.fordTask={index:p,until:n.time+22}),Uu(n,e,t),!0}function Ca(n,e,t,i,r="armor",s=n){const o=tr(n,t,i,e,!1,s);return o.men=[{...o.men[0],x:t,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function Ln(n){return Math.atan2(Math.sin(n),Math.cos(n))}function la(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function D0(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||P(i,e)<.75?!1:(n.marchContact=void 0,ur(n),t.coverMove=void 0,i.route=[],n.goal=O(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function L0(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Qe(Ae(n),r.kind),a=s.angle,l=r.kind==="scout"&&Ae(n)===2;r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const c=qm(n,t,e,i),h=cr(e,r.kind),f=Ge(r.kind);let d=Bm(s,s.route,r.speed,h,f-.12,(m,x)=>t.some(y=>y!==n&&y.vehicle&&Vm(y.men[0],m,x)<f+Ge(y.vehicle.kind)+.16)),p=0;if(!d&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=la(s.angle,s.angle+Ln(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(Ln(r.facing-s.angle))<1e-6&&(r.facing=void 0),d&&!c){const m=Math.atan2(d.x-s.x,d.z-s.z)+(r.reverse?Math.PI:0),x=Ln(m-s.angle);s.angle=la(s.angle,s.angle+x,o.turn*i*(r.tracks?.42:1));const y=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);p=Hm(y,o.turn*(r.tracks?.42:1),x,P(s,d),Gm(s,s.route))*(r.reverse?-1:1)}Ae(n)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,Ln(r.turret-s.angle)))),r.speed=la(r.speed,p,i*(Math.abs(p)>Math.abs(r.speed)?2.2:6));const g=Math.sign(r.speed)*Math.min(Math.abs(r.speed*i),d?P(s,d):1/0),_=O(s.x+Math.sin(s.angle)*g,s.z+Math.cos(s.angle)*g),v=t.find(m=>m!==n&&m.vehicle&&P(m.men[0],_)<f+Ge(m.vehicle.kind)+.12&&P(m.men[0],_)<P(m.men[0],s));if(s.walk=0,!ms(s,_,h,f-.12)||v){if(r.speed=0,l&&Lf(r,0,0),++r.blocked>=6&&!n.marchContact){const m=v?Is(e,[...e,{...O(v.men[0].x,v.men[0].z),w:2*(Ge(v.vehicle.kind)+.24),d:2*(Ge(v.vehicle.kind)+.24),kind:"hull",hp:1}]):e;v&&(r.recovery={...n.goal}),s.route=xi(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,m,r.kind,f),r.blocked=0}return[]}r.blocked=0;const u=[];if(Math.abs(g)>1e-4)for(const m of e)m.hp>0&&Ed(r.kind,m)&&Mi(_,m,f-.12)&&(m.hp=0,u.push(m));return Object.assign(s,_),s.walk=Math.abs(r.speed),s.phase+=g,l&&Lf(r,s.angle-a,g),u}function Ds(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function qd(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=Qe(Ae(n),o.kind).armor[Ds(s,e)];if(t*(Vn.min+r()*Vn.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const Yd=n=>Math.max(.1,n/55);function U0(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=Yd(P(n,o));o=O(e.x+r*l,e.z+s*l)}return o}function z0(n,e,t){const i=e.vehicle,r=e.men[0],s=Qe(Ae(e),i.kind);if(i.repair)return;const o=bs(Ae(e),i.kind),a=Ae(e)===2&&i.kind==="destroyer";let l,c,h=1/0,f;for(const v of n.side(1-e.team))for(const u of q(v)){if(o&&v.vehicle)continue;const m=P(r,u),x=m-(v.vehicle?18:0)-(v.id===e.target?40:0);m<s.range&&x<h&&ht(r,u,n.blocks)&&(h=x,f=u,l=u,c=v)}if(i.aim?f=i.aim:l&&!o&&l.walk>.1&&(f=U0(r,l,(c?.vehicle?.speed??0)<0)),!f)return;const d=Math.atan2(f.x-r.x,f.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=d),i.turret=r.angle+Math.max(-.14,Math.min(.14,Ln(i.turret-r.angle))));const p=Ln(d-i.turret);if(i.turret=la(i.turret,i.turret+p,s.slew*t*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,Ln(i.turret-r.angle)))),Math.abs(a?Ln(d-i.turret):p)>.07||r.cool>0)return;if(o&&c&&l){const v=ao(l,r,n.blocks),u=n.random()<(r.walk>.2?.24:.51)*(1-v)*bd(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-v)),u&&(l.hp-=s.damage,l.hit=.16),n.shots.push({from:O(r.x,r.z),to:O(l.x,l.z),muzzle:1.98,chest:to(l)-.1,age:0,hit:u}),r.cool=s.delay*(i.gun?1.7:1);return}const g=(.012+r.walk*.012)*P(r,f);let _=O(f.x+g*(n.random()*2-1),f.z+g*(n.random()*2-1));if(!(!i.aim&&Xd(n,e,_))){if(i.aim){if(r.walk>.1)return;_=i.aim,i.aim=void 0}_=zu(r,_,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:O(r.x,r.z),to:_,age:0,kind:i.kind,duration:Yd(P(r,_)),team:e.team,army:Ae(e)}),n.shots.push({from:O(r.x,r.z),to:_,hit:!1,age:0,kind:"cannon"})}}function N0(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage"||e.kind==="mortar",o=Eu[e.kind??"armor"],a=Qe(e.army??n.armies[r],s?void 0:e.kind);let l=!1;for(let h of n.squads)for(let f of q(h)){const d=P(f,i);h.vehicle?s&&d<(e.kind==="mortar"?2:fi.armorRadius)?(f.hp=Math.max(0,f.hp-Math.round(e.kind==="mortar"?6*(1-d/2):fi.armorDamage*(1-d/fi.armorRadius))),f.hit=.45,h.vehicle.repair=!1,e.kind!=="mortar"&&d<fi.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!s&&d<Ge(h.vehicle.kind)+.04&&(l=!qd(h,t,a.penetration,a.damage,n.random)):d<o.splash&&ht(i,f,n.blocks)&&(f.hp-=(1-d/o.splash)*o.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=n.revision;C0(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function F0(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1;if(Ta(n,e,s))return;const a=o?O(0,r*(Xe(n.blocks).hub+3)):O(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&P(i,a)<3){t.repair=!0,i.route=[];return}P(e.goal,a)>1.2&&(gt(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}function tr(n,e,t,i,r=!1,s=n){return{team:n,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,mortar:void 0,id:i,goal:O(e,t),target:-1,marchContact:void 0,nextMarchFire:0,nextAntiTank:void 0,forceMarch:!1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(n?-1:1)*(a%3-1)*1.35,z:t+(n?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:Ss[s].mag,hit:0,reload:0,kick:0}))}}const q=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function re(n){let e=q(n);return e.length?e.reduce((t,i)=>O(t.x+i.x/e.length,t.z+i.z/e.length),O(0,0)):n.goal}function gt(n,e,t,i=!1,r=[]){if(n.carrier==null){if(n.mortar&&(n.mortar.aim=void 0,n.mortar.setup=0,i=!1),n.marchContact=void 0,n.nextMarchFire=0,n.forceMarch=!1,e=O(e.x,e.z),n.mg){ri(n);const s=re(n);P(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(Es(n,t,e),Mn(n),n.bounding=i&&!n.vehicle&&q(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){ur(n),n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=xi(n.men[0],e,t,n.vehicle.kind,Ge(n.vehicle.kind));return}for(const{m:s,dest:o}of Nu(n,e,t,r))s.route=or(s,o,t)}}function Nu(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&P(e,o)<3.8),s=re(n);return q(n).map((o,a)=>{let l=O(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const c=a-(n.mg?1:2),h=r.w>r.d,f=(h?s.z-r.z:s.x-r.x)>0?1:-1;l=h?O(r.x+c,r.z+f):O(r.x+f,r.z+c);for(let d=0;d<6&&Za(l,i);d++)l=h?O(l.x,l.z+f):O(l.x+f,l.z)}return l=kr(l,t,i),i.push(l),{m:o,dest:l}})}function O0(n,e,t){const i=[];for(const o of n)o.vehicle&&q(o).length&&i.push(...L0(o,e,n,t));for(const o of n)o.bounding&&Km(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap(q);for(let o of n)for(let a of q(o)){if(o.vehicle||(Lm(a,o,e,t),o.inside||a.covering))continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const v of r)if(P(a,v)<1.72){let m=Math.atan2(a.x-v.x,a.z-v.z),x=O(a.x+Math.sin(m)*.24,a.z+Math.cos(m)*.24);St(x,e,.22)&&Object.assign(a,x)}for(;a.route.length&&P(a,a.route[0])<(a.route.length>1?.34:.13);)a.route.shift();const l=a.route[0];if(l&&a.detour!==l&&r.some(v=>v.walk<.1&&P(v,l)<1.76)){const v=r.filter(x=>x.walk<.1).map(x=>({x:x.x,z:x.z,kind:"hull",hp:1,w:2.96,d:2.96})),u=a.route.at(-1),m=or(a,u,Is(e,[...e,...v]));m.length&&P(m.at(-1),u)<.01&&(a.route=m),a.detour=a.route[0]}const c=a.route[0];if(a.walk=0,!c)continue;const h=P(a,c);let f=(c.x-a.x)/h,d=(c.z-a.z)/h;for(let v of s)if(v!==a){let u=P(a,v);u<.82&&u>.001&&(f+=(a.x-v.x)*(.82-u)*1.7/u,d+=(a.z-v.z)*(.82-u)*1.7/u)}const p=(f*(c.x-a.x)+d*(c.z-a.z))/h;p<.48&&(f+=(.48-p)*(c.x-a.x)/h+(c.z-a.z)*.35/h,d+=(.48-p)*(c.z-a.z)/h-(c.x-a.x)*.35/h);let g=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.bounding?1.19:o.stance?.78:1),_=O(a.x+f*g*t,a.z+d*g*t);if((!St(_,e,.24)||P(_,c)>=h)&&(_=O(a.x+(c.x-a.x)/h*Math.min(g*t,h),a.z+(c.z-a.z)/h*Math.min(g*t,h))),!St(_,e,.21)){a.route=or(a,a.route.at(-1)??o.goal,e);continue}a.walk=P(a,_)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(f,d),Object.assign(a,_)}return i}const $d=7,Fu=20,k0=20,pc=18,jd=70,Ou=["Липкая граната","Фаустпатрон","Граната РПГ-43"];function Zd(n,e){return n.winner<0&&n.tutorial<0&&(n.mechanized||n.squads.some(t=>!!t.vehicle))&&!e.vehicle&&!e.mg&&!e.mortar&&e.house==null&&e.carrier==null&&e.boarding==null&&q(e).length>0}function el(n,e){if(!Zd(n,e))return"Приказ недоступен этому отряду";if(e.stress>=.75)return"Отряд подавлен";if((e.nextAntiTank??0)>n.time)return"ПТ-приказ восстанавливается";const t=n.supply?.teams[e.team];if(t&&t.ammo<Fu)return"Не хватает боеприпасов"}function Kd(n,e,t){const i=t.men[0];if(!t.vehicle||t.team===e.team||i.hp<=0)return;let r,s=$d;for(const o of q(e)){const a=P(o,i);a>s||r&&a===s||!ht(o,i,n.blocks)||(r=o,s=a)}return r}function Jd(n,e,t){const i=el(n,e);if(i)return i;const r=t?.vehicle,s=t?.men[0];if(!t||!s||!r||t.team===e.team||s.hp<=0)return"Выберите вражескую машину";const o=Kd(n,e,t);if(!o)return"Машина вне дальности или за преградой";e.nextAntiTank=n.time+k0;const a=n.supply?.teams[e.team];a&&(a.ammo-=Fu),o.alert=3.5,o.kick=1,o.cool=Math.max(o.cool,.8),o.angle=Math.atan2(s.x-o.x,s.z-o.z),s.hp=Math.max(0,s.hp-pc),s.hit=.45,r.repair=!1,s.hp>0&&s.hp<=jd&&(r.engine=!0),s.hp===0&&(r.speed=0,s.route=[]);const l=cc(o),c=O(s.x,s.z);Ae(e)===1&&n.shots.push({from:l,to:c,kind:"rocket",muzzle:to(o),age:0,hit:!0}),n.shots.push({from:c,to:c,kind:"impact",age:0,hit:!0}),e.xp+=2}function B0(n,e){if(!(e.team===n.player||n.level<2||el(n,e))){for(const t of n.side(1-e.team))if(t.vehicle&&!t.vehicle.engine&&t.men[0].hp<=jd+pc&&t.men[0].hp>pc&&!Jd(n,e,t))return}}function Qd(n,e,[t,i,r,s]){const o=r-t,a=s-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-l*o,e-i-l*a)}function H0(n){if(n==="crossing")return[];const e=[];for(const t of Wt[n].crossings)for(const i of[-1,1]){const r=n==="railway"&&t===0?20:0;e.push({x:t+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:t+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:t+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const G0=n=>JSON.stringify(n.map(({kind:e,x:t,z:i,w:r,d:s})=>[e,t,i,r,s]));function ku(n="crossing"){if(n==="crossing")return ys(Sd(),n);const e=Wt[n],t=ys([],n);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723}[n];const r=()=>(i=i*16807%2147483647)/2147483647,s=(f,d,p=4.5)=>e.roads.some(g=>Qd(f,d,g)<p),o=(f,d)=>n==="railway"&&Math.abs(f)<25&&Math.abs(d)<94||!!e.sectors?.some(p=>Math.hypot(p.x-f,p.z-d)<9)||Math.abs(f)<12&&Math.abs(d)>e.hub-4&&Math.abs(d)<e.base+2||Math.hypot(f,d-e.hub)<8||Math.hypot(f,d+e.hub)<8||Math.hypot(f,d-e.base)<10||Math.hypot(f,d+e.base)<10||e.crossings.some(p=>Math.hypot(f-p,d)<7),a=(f,d,p,g,_,v)=>t.push({...O(d,p),kind:f,w:g,d:_,hp:v});for(const[f,d]of e.villages)for(const[p,g]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const _=f+p,v=d+g;s(_,v,7)||o(_,v)||Math.max(Math.abs(_),Math.abs(v))>e.bound-7||(a("house",_,v,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(_,v+6,3)||a("wall",_,v+6,6,.6,105),s(_-6,v,3)||a("fence",_-6,v,.32,7,42))}const l=H0(n),c=l.filter(f=>f.kind==="house");for(let f=t.length-1;f>=0;f--){const d=t[f];(d.kind==="wall"||d.kind==="fence")&&c.some(p=>Math.abs(p.x-d.x)<(p.w+d.w)/2+2&&Math.abs(p.z-d.z)<(p.d+d.d)/2+2)&&t.splice(f,1)}t.push(...l);const h={valley:190,forest:330,farmland:250,railway:420}[n];for(let f=0,d=0;f<h&&d<8e3;d++){const p=Math.round((r()*2-1)*(e.bound-3)),g=Math.round((r()*2-1)*(e.bound-3));s(p,g)||o(p,g)||e.river&&Math.abs(g)<7||t.some(_=>Mi(O(p,g),_,2.4))||(a("tree",p,g,1,1,65),f++)}return t}function V0(n,e,t=0){return e===4?"":n===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?n?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?n?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(t===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":n?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function W0(n){return n.breakthrough?5:n.tutorial>=0?4:n.annihilation?3:n.supply?2:n.mechanized?0:1}function X0(n){return n.recoveryCourse?"recovery":n.transportCourse?"transport":n.supplyCourse?"supply":n.armorCourse?"armor":"infantry"}function ep(n,e,t,i,r){const s=i===4;s&&Xe(n).id!=="crossing"&&(n=ku("crossing"));const o=e===1?1:0,a=new Du(n,o,t,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?Xe(n).allies:0,1]);return a.annihilation=i===3,a.tutorial=s?0:-1,s&&(a.level=0,r==="armor"&&u0(a),r==="supply"&&v0(a),r==="transport"&&l0(a),r==="recovery"&&m0(a)),a}const tp="rubezh.preferences.v1",np=()=>localStorage;function q0(n=np){const e={quality:1,muted:!1};try{const t=JSON.parse(n().getItem(tp)??"null");t&&typeof t=="object"&&!Array.isArray(t)&&(Number.isInteger(t.quality)&&t.quality>=0&&t.quality<=4&&(e.quality=t.quality===4?1:t.quality),typeof t.muted=="boolean"&&(e.muted=t.muted))}catch{}return e}function Bf(n,e=np){try{e().setItem(tp,JSON.stringify({quality:n.quality,muted:n.muted}))}catch{}}function Y0(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Пехота против техники","Выберите стрелков, нажмите «ПТ» и коснитесь видимой вражеской машины в пределах 7 м. Попадание может повредить двигатель уже подбитой машины. Приказ восстанавливается 20 секунд, в боях со снабжением он расходует 20 боеприпасов. «Стоп» отменяет выбор цели."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Миномётный расчёт","Закажите миномёт в штабе. Три бойца переносят орудие, для огня нужны хотя бы двое и 2,5 с на установку после остановки. Выберите «Навесной огонь» и видимую своей стороной область в пределах 10–44 м: преграды между расчётом и целью не мешают навесному огню. Каждая мина расходует 3 боеприпаса. При потере видимости или боеприпасов огонь ждёт; новый приказ движения и «Стоп» прекращают обстрел. В домах миномёт не размещается. Посадить расчёт можно через выбранный БТР."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];n.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const Hf=new WeakMap;function $0(n,e){const t=Hf.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((g,_)=>g!==t?.ids[_]),s=r?(t?e.find(g=>!t.ids.includes(g)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=o.offsetWidth,l=o.offsetLeft,c=document.activeElement,h=c instanceof HTMLElement&&n.contains(c),f=h&&!e.includes(Number(c.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&t.targetWidth===a&&t.targetOffset===l&&!f)return;(r||f)&&h&&o.focus({preventScroll:!0}),Hf.set(n,{ids:[...e],width:i,target:o,targetWidth:a,targetOffset:l});const d=o.getBoundingClientRect(),p=n.getBoundingClientRect();d.left<p.left?n.scrollLeft+=d.left-p.left:d.right>p.right&&(n.scrollLeft+=d.right-p.right)}function ip(n,e,t,i=[],r=!1){const s=bo(n,i),o=n.filter(d=>!d.vehicle),a=n.filter(d=>d.vehicle),l=[...o,...a],c=l.length?re(l[0]).z-e.z:0,h=r?n[0]?.team?1:-1:Math.abs(c)>1?Math.sign(c):n[0]?.team?-1:1;let f=0;for(const[d,p]of l.entries()){if(!q(p).length)continue;const g=p.vehicle?(o.length?(o.length-1)*3+5:0)+(d-o.length)*4.5:d*3,_=e.z+h*g,v=O(e.x,Math.abs(_)<=Xe(t).bound?_:e.z-h*g);if(!p.vehicle){gt(p,v,t,!r&&p.byRush,s),r&&(p.forceMarch=!0);continue}const u=Ge(p.vehicle.kind),m=cr(t,p.vehicle.kind),x=Math.max(2,u+.5),y=s.map(S=>({...S,clearance:(S.clearance??.95)+u})),M=kr(v,m,y,u,re(p));if(St(M,m,u)&&!Za(M,y))gt(p,M,t),r&&(p.forceMarch=!0),s.push({...M,clearance:x});else{f++;const S=p.men[0];s.push({...O(S.x,S.z),clearance:x});const T=S.route.at(-1);T&&s.push({...T,clearance:x})}}return f}const rp=9;function Pa(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function j0(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=re(a),c=a.men.reduce((h,f)=>P(h,l)<=P(f,l)?h:f);n.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of n)s.has(a)||(r<l.time||r-l.time>=rp||gi(l,t,i)?n.delete(a):o.push(l));return o}const Ki=document.createElementNS("http://www.w3.org/2000/svg","svg");Ki.id="sight";Ki.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const Bs=(n,e,t)=>O(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),qn=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function pr(n,e){const t=Ki.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function Z0(n,e,t,i,r,s){if(!n?.vehicle&&!n?.mortar||!q(n).length){Ki.style.display="none";return}Ki.parentNode||document.getElementById("hud").prepend(Ki),Ki.style.display="block";const o=n.mortar?q(n)[0]:n.men[0],a=n.vehicle,l=n.mortar?Ut.range:Qe(Ae(n),a?.kind).range,c=m=>r(m,.22),h=c(o),f=(m,x=0,y=Math.PI,M=96)=>{let S="",T=!1;for(let C=0;C<=M;C++){const b=Bs(o,m,x+y*(2*C/M-1)),E=c(b);if(!Number.isFinite(E.x+E.z)||Math.abs(E.z)>innerHeight*4||Math.abs(E.x)>innerWidth*4||Math.max(Math.abs(b.x),Math.abs(b.z))>Xe(i).bound){T=!1;continue}S+=(T?"L":"M")+qn(E),T=!0}return S};pr(0,e?f(l):""),pr(1,e?f(n.mortar?Ut.minimum:3,0,Math.PI,36):"");const d=Bs(o,4,o.angle);pr(2,n.mortar?"":f(3.35,o.angle,Math.acos(.64),24)+"M"+qn(c(Bs(o,3.35,o.angle-.18)))+"L"+qn(c(d))+"L"+qn(c(Bs(o,3.35,o.angle+.18)))),pr(3,e&&a?"M"+qn(h)+"L"+qn(c(Bs(o,6,a.turret))):"");const p=t&&e&&!n.mortar?Wd(n,t,i):void 0,g=t&&n.mortar&&s?So(s,n,t):"",_=!!t&&(n.mortar?!!g:e?!p?.valid:P(o,t)<.75);Ki.dataset.state=_?"invalid":p?.blocked?"blocked":"clear";const v=t&&c(p?.hit??t);return pr(4,v?"M"+qn(h)+"L"+qn(v):""),pr(5,p?.blocked&&v&&t?"M"+qn(v)+"L"+qn(c(t)):""),pr(6,v?"M"+qn(v)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?n.mortar?g||`Навесной огонь · ${P(o,t).toFixed(1)} м · ${Ut.ammo} боеп.`:e?p?(_?p.distance<3?"Слишком близко":"Вне дальности":p.blocked?"Преграда":"До цели")+" · "+p.distance.toFixed(1)+" м":"За границей карты":_?"Слишком близко":"Отпустите для разворота":void 0}function mc(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function sp(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&q(s).length&&t.add(s.id)}return[...t]}function K0(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+Sa[n.armies[0]]+"</td><td>"+(n.armies[1]===1?"ГЕР":Sa[n.armies[1]])+"</td></tr></thead><tbody>"+(n.annihilation?"":i("Очки",n.score.map(Math.ceil)))+(n.supply?i("Захваты",n.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(n.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+t+"</small>":"")+"</section>"}function op(n){if(n.carrier!=null||n.inside||n.boarding!=null||n.retrieval||!n.men.some(s=>s.hp>0))return;const e=n.marchContact?{goal:n.marchContact.goal,caption:"После боя"}:n.vehicle?.traffic?{goal:n.vehicle.traffic.goal,caption:"После разъезда"}:void 0,t=n.men.find(s=>s.hp>0&&s.route.length),i=e?.goal??t?.route.at(-1);if(!i)return;const r=t?t.route:[];return{goal:i,mover:t,path:r,pending:e}}function J0(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}const Gf=new WeakMap;function Pn(n,e){Gf.get(n)!==e&&(Gf.set(n,e),n.innerHTML=e)}const Bu="180",Q0=0,Vf=1,eg=2,tg=0,tl=1,ng=2,Ci=3,ar=0,Tn=1,di=2,nr=0,vs=1,Wf=2,Xf=3,qf=4,ig=5,wr=100,rg=101,sg=102,og=103,ag=104,lg=200,cg=201,ug=202,fg=203,gc=204,vc=205,hg=206,dg=207,pg=208,mg=209,gg=210,vg=211,xg=212,_g=213,Mg=214,xc=0,_c=1,Mc=2,Ts=3,yc=4,Sc=5,bc=6,Ec=7,Hu=0,yg=1,Sg=2,ir=0,bg=1,Eg=2,Tg=3,wg=4,Ag=5,Rg=6,Cg=7,ap=300,ws=301,As=302,Tc=303,wc=304,nl=306,Ac=1e3,zr=1001,Rc=1002,Nn=1003,Pg=1004,Uo=1005,ti=1006,Sl=1007,Nr=1008,_i=1009,lp=1010,cp=1011,lo=1012,Gu=1013,Br=1014,pi=1015,Eo=1016,Vu=1017,Wu=1018,co=1020,up=35902,fp=35899,hp=1021,dp=1022,ni=1023,uo=1026,fo=1027,il=1028,Xu=1029,pp=1030,qu=1031,Yu=1033,ca=33776,ua=33777,fa=33778,ha=33779,Cc=35840,Pc=35841,Ic=35842,Dc=35843,Lc=36196,Uc=37492,zc=37496,Nc=37808,Fc=37809,Oc=37810,kc=37811,Bc=37812,Hc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,$c=37820,jc=37821,Zc=36492,Kc=36494,Jc=36495,Qc=36283,eu=36284,tu=36285,nu=36286,Ig=3200,Dg=3201,$u=0,Lg=1,Ji="",En="srgb",Rs="srgb-linear",Ia="linear",Tt="srgb",Xr=7680,Yf=519,Ug=512,zg=513,Ng=514,mp=515,Fg=516,Og=517,kg=518,Bg=519,$f=35044,Hg=35048,jf="300 es",mi=2e3,Da=2001;class Ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zf=1234567;const io=Math.PI/180,ho=180/Math.PI;function Us(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function ju(n,e){return(n%e+e)%e}function Gg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Vg(n,e,t){return n!==e?(t-n)/(e-n):0}function ro(n,e,t){return(1-t)*n+t*e}function Wg(n,e,t,i){return ro(n,e,1-Math.exp(-t*i))}function Xg(n,e=1){return e-Math.abs(ju(n,e*2)-e)}function qg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $g(n,e){return n+Math.floor(Math.random()*(e-n+1))}function jg(n,e){return n+Math.random()*(e-n)}function Zg(n){return n*(.5-Math.random())}function Kg(n){n!==void 0&&(Zf=n);let e=Zf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jg(n){return n*io}function Qg(n){return n*ho}function ev(n){return(n&n-1)===0&&n!==0}function tv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function iv(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ls(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const rv={DEG2RAD:io,RAD2DEG:ho,generateUUID:Us,clamp:st,euclideanModulo:ju,mapLinear:Gg,inverseLerp:Vg,lerp:ro,damp:Wg,pingpong:Xg,smoothstep:qg,smootherstep:Yg,randInt:$g,randFloat:jg,randFloatSpread:Zg,seededRandom:Kg,degToRad:Jg,radToDeg:Qg,isPowerOfTwo:ev,ceilPowerOfTwo:tv,floorPowerOfTwo:nv,setQuaternionFromProperEuler:iv,normalize:gn,denormalize:ls};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class To{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==d||c!==p||h!==g){let v=1-a;const u=l*d+c*p+h*g+f*_,m=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const M=Math.sqrt(x),S=Math.atan2(M,u*m);v=Math.sin(v*S)/M,a=Math.sin(a*S)/M}const y=a*m;if(l=l*v+d*y,c=c*v+p*y,h=h*v+g*y,f=f*v+_*y,v===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*f+l*p-c*d,e[t+1]=l*g+h*d+c*f-a*p,e[t+2]=c*g+h*p+a*d-l*f,e[t+3]=h*g-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bl=new B,Kf=new To;class je{constructor(e,t,i,r,s,o,a,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],g=i[8],_=r[0],v=r[3],u=r[6],m=r[1],x=r[4],y=r[7],M=r[2],S=r[5],T=r[8];return s[0]=o*_+a*m+l*M,s[3]=o*v+a*x+l*S,s[6]=o*u+a*y+l*T,s[1]=c*_+h*m+f*M,s[4]=c*v+h*x+f*S,s[7]=c*u+h*y+f*T,s[2]=d*_+p*m+g*M,s[5]=d*v+p*x+g*S,s[8]=d*u+p*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,p=c*s-o*l,g=t*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const El=new je;function gp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sv(){const n=La("canvas");return n.style.display="block",n}const Jf={};function po(n){n in Jf||(Jf[n]=!0,console.warn(n))}function ov(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Qf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function av(){const n={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ji?Ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rs]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:Qf,fromXYZ:eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Qf,fromXYZ:eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}const mt=av();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qr;class lv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=La("canvas")),qr.width=e.width,qr.height=e.height;const r=qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=La("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cv=0;class Zu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Tl(r[o].image)):s.push(Tl(r[o]))}else s=Tl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Tl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uv=0;const wl=new B;class pn extends Ls{constructor(e=pn.DEFAULT_IMAGE,t=pn.DEFAULT_MAPPING,i=zr,r=zr,s=ti,o=Nr,a=ni,l=_i,c=pn.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Us(),this.name="",this.source=new Zu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ac:e.x=e.x-Math.floor(e.x);break;case zr:e.x=e.x<0?0:1;break;case Rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ac:e.y=e.y-Math.floor(e.y);break;case zr:e.y=e.y<0?0:1;break;case Rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=ap;pn.DEFAULT_ANISOTROPY=1;class Gt{constructor(e=0,t=0,i=0,r=1){Gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],_=l[2],v=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(p+1)/2,M=(u+1)/2,S=(h+d)/4,T=(f+_)/4,C=(g+v)/4;return x>y&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=S/i,s=T/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=C/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=T/s,r=C/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(f-_)/m,this.z=(d-h)/m,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fv extends Ls{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new pn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lr extends fv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class vp extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hv extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ln{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),No.subVectors(this.max,Hs),Yr.subVectors(e.a,Hs),$r.subVectors(e.b,Hs),jr.subVectors(e.c,Hs),Gi.subVectors($r,Yr),Vi.subVectors(jr,$r),mr.subVectors(Yr,jr);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-mr.z,mr.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,mr.z,0,-mr.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-mr.y,mr.x,0];return!Al(t,Yr,$r,jr,No)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,Yr,$r,jr,No))?!1:(Fo.crossVectors(Gi,Vi),t=[Fo.x,Fo.y,Fo.z],Al(t,Yr,$r,jr,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ei=[new B,new B,new B,new B,new B,new B,new B,new B],Yn=new B,zo=new ln,Yr=new B,$r=new B,jr=new B,Gi=new B,Vi=new B,mr=new B,Hs=new B,No=new B,Fo=new B,gr=new B;function Al(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){gr.fromArray(n,s);const a=r.x*Math.abs(gr.x)+r.y*Math.abs(gr.y)+r.z*Math.abs(gr.z),l=e.dot(gr),c=t.dot(gr),h=i.dot(gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const dv=new ln,Gs=new B,Rl=new B;class Hi{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):dv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Gs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Rl)),this.expandByPoint(Gs.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ti=new B,Cl=new B,Oo=new B,Wi=new B,Pl=new B,ko=new B,Il=new B;class Ku{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Cl.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Cl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),a=Wi.dot(this.direction),l=-Wi.dot(Oo),c=Wi.lengthSq(),h=Math.abs(1-o*o);let f,d,p,g;if(h>0)if(f=o*l-a,d=o*a-l,g=s*h,f>=0)if(d>=-g)if(d<=g){const _=1/h;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Cl).addScaledVector(Oo,d),p}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);const i=Ti.dot(this.direction),r=Ti.dot(Ti)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,r,s){Pl.subVectors(t,e),ko.subVectors(i,e),Il.crossVectors(Pl,ko);let o=this.direction.dot(Il),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);const l=a*this.direction.dot(ko.crossVectors(Wi,ko));if(l<0)return null;const c=a*this.direction.dot(Pl.cross(Wi));if(c<0||l+c>o)return null;const h=-a*Wi.dot(Il);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(e,t,i,r,s,o,a,l,c,h,f,d,p,g,_,v){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,d,p,g,_,v)}set(e,t,i,r,s,o,a,l,c,h,f,d,p,g,_,v){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=_,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Zr.setFromMatrixColumn(e,0).length(),s=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*h,p=o*f,g=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,p=l*f,g=c*h,_=c*f;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,p=l*f,g=c*h,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,p=o*f,g=a*h,_=a*f;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=o*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pv,e,mv)}lookAt(e,t,i){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Xi.crossVectors(i,Rn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Xi.crossVectors(i,Rn)),Xi.normalize(),Bo.crossVectors(Rn,Xi),r[0]=Xi.x,r[4]=Bo.x,r[8]=Rn.x,r[1]=Xi.y,r[5]=Bo.y,r[9]=Rn.y,r[2]=Xi.z,r[6]=Bo.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],g=i[2],_=i[6],v=i[10],u=i[14],m=i[3],x=i[7],y=i[11],M=i[15],S=r[0],T=r[4],C=r[8],b=r[12],E=r[1],A=r[5],D=r[9],U=r[13],k=r[2],V=r[6],W=r[10],K=r[14],Y=r[3],se=r[7],he=r[11],xe=r[15];return s[0]=o*S+a*E+l*k+c*Y,s[4]=o*T+a*A+l*V+c*se,s[8]=o*C+a*D+l*W+c*he,s[12]=o*b+a*U+l*K+c*xe,s[1]=h*S+f*E+d*k+p*Y,s[5]=h*T+f*A+d*V+p*se,s[9]=h*C+f*D+d*W+p*he,s[13]=h*b+f*U+d*K+p*xe,s[2]=g*S+_*E+v*k+u*Y,s[6]=g*T+_*A+v*V+u*se,s[10]=g*C+_*D+v*W+u*he,s[14]=g*b+_*U+v*K+u*xe,s[3]=m*S+x*E+y*k+M*Y,s[7]=m*T+x*A+y*V+M*se,s[11]=m*C+x*D+y*W+M*he,s[15]=m*b+x*U+y*K+M*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],_=e[7],v=e[11],u=e[15];return g*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+_*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+v*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*h-i*c*h)+u*(-r*a*h-t*l*f+t*a*d+r*o*f-i*o*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],_=e[13],v=e[14],u=e[15],m=f*v*c-_*d*c+_*l*p-a*v*p-f*l*u+a*d*u,x=g*d*c-h*v*c-g*l*p+o*v*p+h*l*u-o*d*u,y=h*_*c-g*f*c+g*a*p-o*_*p-h*a*u+o*f*u,M=g*f*l-h*_*l-g*a*d+o*_*d+h*a*v-o*f*v,S=t*m+i*x+r*y+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=m*T,e[1]=(_*d*s-f*v*s-_*r*p+i*v*p+f*r*u-i*d*u)*T,e[2]=(a*v*s-_*l*s+_*r*c-i*v*c-a*r*u+i*l*u)*T,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*T,e[4]=x*T,e[5]=(h*v*s-g*d*s+g*r*p-t*v*p-h*r*u+t*d*u)*T,e[6]=(g*l*s-o*v*s-g*r*c+t*v*c+o*r*u-t*l*u)*T,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*p+t*l*p)*T,e[8]=y*T,e[9]=(g*f*s-h*_*s-g*i*p+t*_*p+h*i*u-t*f*u)*T,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*u+t*a*u)*T,e[11]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*p-t*a*p)*T,e[12]=M*T,e[13]=(h*_*r-g*f*r+g*i*d-t*_*d-h*i*v+t*f*v)*T,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*v-t*a*v)*T,e[15]=(o*f*r-h*a*r+h*i*l-t*f*l-o*i*d+t*a*d)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,d=s*c,p=s*h,g=s*f,_=o*h,v=o*f,u=a*f,m=l*c,x=l*h,y=l*f,M=i.x,S=i.y,T=i.z;return r[0]=(1-(_+u))*M,r[1]=(p+y)*M,r[2]=(g-x)*M,r[3]=0,r[4]=(p-y)*S,r[5]=(1-(d+u))*S,r[6]=(v+m)*S,r[7]=0,r[8]=(g+x)*T,r[9]=(v-m)*T,r[10]=(1-(d+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Zr.set(r[0],r[1],r[2]).length();const o=Zr.set(r[4],r[5],r[6]).length(),a=Zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$n.copy(this);const c=1/s,h=1/o,f=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=mi,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===mi)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Da)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=mi,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===mi)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Da)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Zr=new B,$n=new bt,pv=new B(0,0,0),mv=new B(1,1,1),Xi=new B,Bo=new B,Rn=new B,th=new bt,nh=new To;class Wn{constructor(e=0,t=0,i=0,r=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(th,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nh.setFromEuler(this),this.setFromQuaternion(nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class Ju{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gv=0;const ih=new B,Kr=new To,wi=new bt,Ho=new B,Vs=new B,vv=new B,xv=new To,rh=new B(1,0,0),sh=new B(0,1,0),oh=new B(0,0,1),ah={type:"added"},_v={type:"removed"},Jr={type:"childadded",child:null},Dl={type:"childremoved",child:null};class qt extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new B,t=new Wn,i=new To,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new je}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ju,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(rh,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(oh,e)}translateOnAxis(e,t){return ih.copy(e).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rh,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ho.copy(e):Ho.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Vs,Ho,this.up):wi.lookAt(Ho,Vs,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),Kr.setFromRotationMatrix(wi),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ah),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_v),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ah),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,vv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,xv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}qt.DEFAULT_UP=new B(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new B,Ai=new B,Ll=new B,Ri=new B,Qr=new B,es=new B,lh=new B,Ul=new B,zl=new B,Nl=new B,Fl=new Gt,Ol=new Gt,kl=new Gt;class Qn{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),jn.subVectors(e,t),r.cross(jn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){jn.subVectors(r,t),Ai.subVectors(i,t),Ll.subVectors(e,t);const o=jn.dot(jn),a=jn.dot(Ai),l=jn.dot(Ll),c=Ai.dot(Ai),h=Ai.dot(Ll),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Fl.setScalar(0),Ol.setScalar(0),kl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,i),kl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Fl,s.x),o.addScaledVector(Ol,s.y),o.addScaledVector(kl,s.z),o}static isFrontFacing(e,t,i,r){return jn.subVectors(i,t),Ai.subVectors(e,t),jn.cross(Ai).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),jn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Qr.subVectors(r,i),es.subVectors(s,i),Ul.subVectors(e,i);const l=Qr.dot(Ul),c=es.dot(Ul);if(l<=0&&c<=0)return t.copy(i);zl.subVectors(e,r);const h=Qr.dot(zl),f=es.dot(zl);if(h>=0&&f<=h)return t.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Qr,o);Nl.subVectors(e,s);const p=Qr.dot(Nl),g=es.dot(Nl);if(g>=0&&p<=g)return t.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(es,a);const v=h*g-p*f;if(v<=0&&f-h>=0&&p-g>=0)return lh.subVectors(s,r),a=(f-h)/(f-h+(p-g)),t.copy(r).addScaledVector(lh,a);const u=1/(v+_+d);return o=_*u,a=d*u,t.copy(i).addScaledVector(Qr,o).addScaledVector(es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Bl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=ju(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Bl(o,s,e+1/3),this.g=Bl(o,s,e),this.b=Bl(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=En){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){const i=xp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return mt.workingToColorSpace(hn.copy(this),e),Math.round(st(hn.r*255,0,255))*65536+Math.round(st(hn.g*255,0,255))*256+Math.round(st(hn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(hn.copy(this),t);const i=hn.r,r=hn.g,s=hn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=En){mt.workingToColorSpace(hn.copy(this),e);const t=hn.r,i=hn.g,r=hn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Go);const i=ro(qi.h,Go.h,t),r=ro(qi.s,Go.s,t),s=ro(qi.l,Go.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Je;Je.NAMES=xp;let Mv=0;class zs extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=vs,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=vc,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(i.blending=this.blending),this.side!==ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gc&&(i.blendSrc=this.blendSrc),this.blendDst!==vc&&(i.blendDst=this.blendDst),this.blendEquation!==wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class yn extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new B,Vo=new tt;let yv=0;class Gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$f,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ls(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array),r=gn(r,this.array),s=gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$f&&(e.usage=this.usage),e}}class _p extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Mp extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class It extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Sv=0;const kn=new bt,Hl=new qt,ts=new B,Cn=new ln,Ws=new ln,rn=new B;class un extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?Mp:_p)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Cn.min,Ws.min),Cn.expandByPoint(rn),rn.addVectors(Cn.max,Ws.max),Cn.expandByPoint(rn)):(Cn.expandByPoint(Ws.min),Cn.expandByPoint(Ws.max))}Cn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(e,c),rn.add(ts)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new B,l[C]=new B;const c=new B,h=new B,f=new B,d=new tt,p=new tt,g=new tt,_=new B,v=new B;function u(C,b,E){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,E),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,E),h.sub(c),f.sub(c),p.sub(d),g.sub(d);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(A),v.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[C].add(_),a[b].add(_),a[E].add(_),l[C].add(v),l[b].add(v),l[E].add(v))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let C=0,b=m.length;C<b;++C){const E=m[C],A=E.start,D=E.count;for(let U=A,k=A+D;U<k;U+=3)u(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new B,y=new B,M=new B,S=new B;function T(C){M.fromBufferAttribute(r,C),S.copy(M);const b=a[C];x.copy(b),x.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(S,b);const A=y.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,A)}for(let C=0,b=m.length;C<b;++C){const E=m[C],A=E.start,D=E.count;for(let U=A,k=A+D;U<k;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new Gn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ch=new bt,vr=new Ku,Wo=new Hi,uh=new B,Xo=new B,qo=new B,Yo=new B,Gl=new B,$o=new B,fh=new B,jo=new B;class Zt extends qt{constructor(e=new un,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){$o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(Gl.fromBufferAttribute(f,e),o?$o.addScaledVector(Gl,h):$o.addScaledVector(Gl.sub(t),h))}t.add($o)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(s),vr.copy(e.ray).recast(e.near),!(Wo.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Wo,uh)===null||vr.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(ch.copy(s).invert(),vr.copy(e.ray).applyMatrix4(ch),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const v=d[g],u=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,M=x;y<M;y+=3){const S=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);r=Zo(this,u,e,i,c,h,f,S,T,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=g,u=_;v<u;v+=3){const m=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);r=Zo(this,o,e,i,c,h,f,m,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const v=d[g],u=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,M=x;y<M;y+=3){const S=y,T=y+1,C=y+2;r=Zo(this,u,e,i,c,h,f,S,T,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=g,u=_;v<u;v+=3){const m=v,x=v+1,y=v+2;r=Zo(this,o,e,i,c,h,f,m,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function bv(n,e,t,i,r,s,o,a){let l;if(e.side===Tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ar,a),l===null)return null;jo.copy(a),jo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:n}}function Zo(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Xo),n.getVertexPosition(l,qo),n.getVertexPosition(c,Yo);const h=bv(n,e,t,i,Xo,qo,Yo,fh);if(h){const f=new B;Qn.getBarycoord(fh,Xo,qo,Yo,f),r&&(h.uv=Qn.getInterpolatedAttribute(r,a,l,c,f,new tt)),s&&(h.uv1=Qn.getInterpolatedAttribute(s,a,l,c,f,new tt)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new B,materialIndex:0};Qn.getNormal(Xo,qo,Yo,d.normal),h.face=d,h.barycoord=f}return h}class yi extends un{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2));function g(_,v,u,m,x,y,M,S,T,C,b){const E=y/T,A=M/C,D=y/2,U=M/2,k=S/2,V=T+1,W=C+1;let K=0,Y=0;const se=new B;for(let he=0;he<W;he++){const xe=he*A-U;for(let Le=0;Le<V;Le++){const at=Le*E-D;se[_]=at*m,se[v]=xe*x,se[u]=k,c.push(se.x,se.y,se.z),se[_]=0,se[v]=0,se[u]=S>0?1:-1,h.push(se.x,se.y,se.z),f.push(Le/T),f.push(1-he/C),K+=1}}for(let he=0;he<C;he++)for(let xe=0;xe<T;xe++){const Le=d+xe+V*he,at=d+xe+V*(he+1),vt=d+(xe+1)+V*(he+1),it=d+(xe+1)+V*he;l.push(Le,at,it),l.push(at,vt,it),Y+=6}a.addGroup(p,Y,b),p+=Y,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Cs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function vn(n){const e={};for(let t=0;t<n.length;t++){const i=Cs(n[t]);for(const r in i)e[r]=i[r]}return e}function Ev(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Tv={clone:Cs,merge:vn};var wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wv,this.fragmentShader=Av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Sp extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new B,hh=new tt,dh=new tt;class Bn extends Sp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,hh,dh),t.subVectors(dh,hh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(io*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ns=-90,is=1;class Rv extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bn(ns,is,e,t);r.layers=this.layers,this.add(r);const s=new Bn(ns,is,e,t);s.layers=this.layers,this.add(s);const o=new Bn(ns,is,e,t);o.layers=this.layers,this.add(o);const a=new Bn(ns,is,e,t);a.layers=this.layers,this.add(a);const l=new Bn(ns,is,e,t);l.layers=this.layers,this.add(l);const c=new Bn(ns,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class bp extends pn{constructor(e=[],t=ws,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cv extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yi(5,5,5),s=new Bi({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:nr});s.uniforms.tEquirect.value=t;const o=new Zt(r,s),a=t.minFilter;return t.minFilter===Nr&&(t.minFilter=ti),new Rv(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class fs extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pv={type:"move"};class Vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),u=this._getHandJoint(c,_);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new fs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Qu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new Qu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ef extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ep extends pn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Nn,h=Nn,f,d){super(null,o,a,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ph extends Gn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const rs=new bt,mh=new bt,Ko=[],gh=new ln,Iv=new bt,Xs=new Zt,qs=new Hi;class Si extends Zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ph(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Iv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,rs),gh.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(gh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,rs),qs.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(i),e.ray.intersectsSphere(qs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,rs),mh.multiplyMatrices(i,rs),Xs.matrixWorld=mh,Xs.raycast(e,Ko);for(let o=0,a=Ko.length;o<a;o++){const l=Ko[o];l.instanceId=s,l.object=this,t.push(l)}Ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ph(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ep(new Float32Array(r*this.count),r,this.count,il,pi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Wl=new B,Dv=new B,Lv=new je;class ji{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Wl.subVectors(i,t).cross(Dv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Wl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Lv.getNormalMatrix(e),r=this.coplanarPoint(Wl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new Hi,Uv=new tt(.5,.5),Jo=new B;class rl{constructor(e=new ji,t=new ji,i=new ji,r=new ji,s=new ji,o=new ji){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],p=s[7],g=s[8],_=s[9],v=s[10],u=s[11],m=s[12],x=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-o,p-h,u-g,M-m).normalize(),r[1].setComponents(c+o,p+h,u+g,M+m).normalize(),r[2].setComponents(c+a,p+f,u+_,M+x).normalize(),r[3].setComponents(c-a,p-f,u-_,M-x).normalize(),i)r[4].setComponents(l,d,v,y).normalize(),r[5].setComponents(c-l,p-d,u-v,M-y).normalize();else if(r[4].setComponents(c-l,p-d,u-v,M-y).normalize(),t===mi)r[5].setComponents(c+l,p+d,u+v,M+y).normalize();else if(t===Da)r[5].setComponents(l,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);const t=Uv.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Jo.x=r.normal.x>0?e.max.x:e.min.x,Jo.y=r.normal.y>0?e.max.y:e.min.y,Jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sl extends pn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tf extends pn{constructor(e,t,i=Br,r,s,o,a=Nn,l=Nn,c,h=uo,f=1){if(h!==uo&&h!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Tp extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wo extends un{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],d=[],p=[];let g=0;const _=[],v=i/2;let u=0;m(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(p,2));function m(){const y=new B,M=new B;let S=0;const T=(t-e)/i;for(let C=0;C<=s;C++){const b=[],E=C/s,A=E*(t-e)+e;for(let D=0;D<=r;D++){const U=D/r,k=U*l+a,V=Math.sin(k),W=Math.cos(k);M.x=A*V,M.y=-E*i+v,M.z=A*W,f.push(M.x,M.y,M.z),y.set(V,T,W).normalize(),d.push(y.x,y.y,y.z),p.push(U,1-E),b.push(g++)}_.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){const E=_[b][C],A=_[b+1][C],D=_[b+1][C+1],U=_[b][C+1];(e>0||b!==0)&&(h.push(E,A,U),S+=3),(t>0||b!==s-1)&&(h.push(A,D,U),S+=3)}c.addGroup(u,S,0),u+=S}function x(y){const M=g,S=new tt,T=new B;let C=0;const b=y===!0?e:t,E=y===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,v*E,0),d.push(0,E,0),p.push(.5,.5),g++;const A=g;for(let D=0;D<=r;D++){const k=D/r*l+a,V=Math.cos(k),W=Math.sin(k);T.x=b*W,T.y=v*E,T.z=b*V,f.push(T.x,T.y,T.z),d.push(0,E,0),S.x=V*.5+.5,S.y=W*.5*E+.5,p.push(S.x,S.y),g++}for(let D=0;D<r;D++){const U=M+D,k=A+D;y===!0?h.push(k,k+1,U):h.push(k+1,k,U),C+=3}c.addGroup(u,C,y===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ao extends un{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const x=new B,y=new B,M=new B;for(let S=0;S<t.length;S+=3)p(t[S+0],x),p(t[S+1],y),p(t[S+2],M),l(x,y,M,m)}function l(m,x,y,M){const S=M+1,T=[];for(let C=0;C<=S;C++){T[C]=[];const b=m.clone().lerp(y,C/S),E=x.clone().lerp(y,C/S),A=S-C;for(let D=0;D<=A;D++)D===0&&C===S?T[C][D]=b:T[C][D]=b.clone().lerp(E,D/A)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){const E=Math.floor(b/2);b%2===0?(d(T[C][E+1]),d(T[C+1][E]),d(T[C][E])):(d(T[C][E+1]),d(T[C+1][E+1]),d(T[C+1][E]))}}function c(m){const x=new B;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(m),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const m=new B;for(let x=0;x<s.length;x+=3){m.x=s[x+0],m.y=s[x+1],m.z=s[x+2];const y=v(m)/2/Math.PI+.5,M=u(m)/Math.PI+.5;o.push(y,1-M)}g(),f()}function f(){for(let m=0;m<o.length;m+=6){const x=o[m+0],y=o[m+2],M=o[m+4],S=Math.max(x,y,M),T=Math.min(x,y,M);S>.9&&T<.1&&(x<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),M<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function p(m,x){const y=m*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){const m=new B,x=new B,y=new B,M=new B,S=new tt,T=new tt,C=new tt;for(let b=0,E=0;b<s.length;b+=9,E+=6){m.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),M.copy(m).add(x).add(y).divideScalar(3);const A=v(M);_(S,E+0,m,A),_(T,E+2,x,A),_(C,E+4,y,A)}}function _(m,x,y,M){M<0&&m.x===1&&(o[x]=m.x-1),y.x===0&&y.z===0&&(o[x]=M/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.vertices,e.indices,e.radius,e.details)}}class nf extends Ao{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nf(e.radius,e.detail)}}class rf extends Ao{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new rf(e.radius,e.detail)}}class sf extends Ao{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sf(e.radius,e.detail)}}class Xn extends un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=t/l,p=[],g=[],_=[],v=[];for(let u=0;u<h;u++){const m=u*d-o;for(let x=0;x<c;x++){const y=x*f-s;g.push(y,-m,0),_.push(0,0,1),v.push(x/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<a;m++){const x=m+c*u,y=m+c*(u+1),M=m+1+c*(u+1),S=m+1+c*u;p.push(x,y,S),p.push(y,M,S)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ns extends un{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const d=(t-e)/r,p=new B,g=new tt;for(let _=0;_<=r;_++){for(let v=0;v<=i;v++){const u=s+v/i*o;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let _=0;_<r;_++){const v=_*(i+1);for(let u=0;u<i;u++){const m=u+v,x=m,y=m+i+1,M=m+i+2,S=m+1;a.push(x,y,S),a.push(y,M,S)}}this.setIndex(a),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ol extends un{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new B,d=new B,p=[],g=[],_=[],v=[];for(let u=0;u<=i;u++){const m=[],x=u/i;let y=0;u===0&&o===0?y=.5/t:u===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){const S=M/t;f.x=-e*Math.cos(r+S*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+S*s)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),v.push(S+y,1-x),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<t;m++){const x=h[u][m+1],y=h[u][m],M=h[u+1][m],S=h[u+1][m+1];(u!==0||o>0)&&p.push(x,y,S),(u!==i-1||l<Math.PI)&&p.push(y,M,S)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class al extends un{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new B,f=new B,d=new B;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*s,v=p/i*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(_),f.y=(e+t*Math.cos(v))*Math.sin(_),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,v=(r+1)*(p-1)+g-1,u=(r+1)*(p-1)+g,m=(r+1)*p+g;o.push(_,v,m),o.push(v,u,m)}this.setIndex(o),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wp extends zs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class of extends zs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zv extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nv extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ap extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Fv extends Ap{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Xl=new bt,vh=new B,xh=new B;class Ov{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(vh),xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xh),t.updateMatrixWorld(),Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Rp extends Sp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kv extends Ov{constructor(){super(new Rp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bv extends Ap{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new kv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hv extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const _h=new bt;class Gv{constructor(e,t,i=0,r=1/0){this.ray=new Ku(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ju,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(e,t=!0,i=[]){return iu(e,this,i,t),i.sort(Mh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)iu(e[r],this,i,t);return i.sort(Mh),i}}function Mh(n,e){return n.distance-e.distance}function iu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)iu(s[o],e,t,!0)}}function yh(n,e,t,i){const r=Vv(i);switch(t){case hp:return n*e;case il:return n*e/r.components*r.byteLength;case Xu:return n*e/r.components*r.byteLength;case pp:return n*e*2/r.components*r.byteLength;case qu:return n*e*2/r.components*r.byteLength;case dp:return n*e*3/r.components*r.byteLength;case ni:return n*e*4/r.components*r.byteLength;case Yu:return n*e*4/r.components*r.byteLength;case ca:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Dc:return Math.max(n,16)*Math.max(e,8)/4;case Cc:case Ic:return Math.max(n,8)*Math.max(e,8)/2;case Lc:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Kc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qc:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vv(n){switch(n){case _i:case lp:return{byteLength:1,components:1};case lo:case cp:case Eo:return{byteLength:2,components:1};case Vu:case Wu:return{byteLength:2,components:4};case Br:case Gu:case pi:return{byteLength:4,components:1};case up:case fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bu);function Cp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Wv(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){const g=f[d],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Xv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qv=`#ifdef USE_ALPHAHASH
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
#endif`,Yv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$v=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kv=`#ifdef USE_AOMAP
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
#endif`,Jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qv=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rx=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gx=`PhysicalMaterial material;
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
#endif`,Vx=`struct PhysicalMaterial {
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
}`,Wx=`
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,D_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,K_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,s1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,f1=`#define NORMAL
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
}`,h1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,v1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,S1=`uniform float rotation;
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
}`,b1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Xv,alphahash_pars_fragment:qv,alphamap_fragment:Yv,alphamap_pars_fragment:$v,alphatest_fragment:jv,alphatest_pars_fragment:Zv,aomap_fragment:Kv,aomap_pars_fragment:Jv,batching_pars_vertex:Qv,batching_vertex:ex,begin_vertex:tx,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:rx,bumpmap_pars_fragment:sx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:ux,color_pars_fragment:fx,color_pars_vertex:hx,color_vertex:dx,common:px,cube_uv_reflection_fragment:mx,defaultnormal_vertex:gx,displacementmap_pars_vertex:vx,displacementmap_vertex:xx,emissivemap_fragment:_x,emissivemap_pars_fragment:Mx,colorspace_fragment:yx,colorspace_pars_fragment:Sx,envmap_fragment:bx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Tx,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Fx,envmap_vertex:Ax,fog_vertex:Rx,fog_pars_vertex:Cx,fog_fragment:Px,fog_pars_fragment:Ix,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Lx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:zx,lights_pars_begin:Nx,lights_toon_fragment:Ox,lights_toon_pars_fragment:kx,lights_phong_fragment:Bx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Gx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Wx,lights_fragment_maps:Xx,lights_fragment_end:qx,logdepthbuf_fragment:Yx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Zx,map_fragment:Kx,map_pars_fragment:Jx,map_particle_fragment:Qx,map_particle_pars_fragment:e_,metalnessmap_fragment:t_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:r_,morphnormal_vertex:s_,morphtarget_pars_vertex:o_,morphtarget_vertex:a_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:u_,normal_pars_vertex:f_,normal_vertex:h_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:v_,opaque_fragment:x_,packing:__,premultiplied_alpha_fragment:M_,project_vertex:y_,dithering_fragment:S_,dithering_pars_fragment:b_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:A_,shadowmap_vertex:R_,shadowmask_pars_fragment:C_,skinbase_vertex:P_,skinning_pars_vertex:I_,skinning_vertex:D_,skinnormal_vertex:L_,specularmap_fragment:U_,specularmap_pars_fragment:z_,tonemapping_fragment:N_,tonemapping_pars_fragment:F_,transmission_fragment:O_,transmission_pars_fragment:k_,uv_pars_fragment:B_,uv_pars_vertex:H_,uv_vertex:G_,worldpos_vertex:V_,background_vert:W_,background_frag:X_,backgroundCube_vert:q_,backgroundCube_frag:Y_,cube_vert:$_,cube_frag:j_,depth_vert:Z_,depth_frag:K_,distanceRGBA_vert:J_,distanceRGBA_frag:Q_,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:r1,meshbasic_frag:s1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:u1,meshnormal_frag:f1,meshphong_vert:h1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:v1,points_vert:x1,points_frag:_1,shadow_vert:M1,shadow_frag:y1,sprite_vert:S1,sprite_frag:b1},pe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ui={basic:{uniforms:vn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:vn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:vn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:vn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:vn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:vn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:vn([pe.points,pe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:vn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:vn([pe.common,pe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:vn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:vn([pe.sprite,pe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:vn([pe.common,pe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:vn([pe.lights,pe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ui.physical={uniforms:vn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Qo={r:0,b:0,g:0},_r=new Wn,E1=new bt;function T1(n,e,t,i,r,s,o){const a=new Je(0);let l=s===!0?0:1,c,h,f=null,d=0,p=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1;const M=g(x);M===null?u(a,l):M&&M.isColor&&(u(M,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===nl)?(h===void 0&&(h=new Zt(new yi(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Cs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),_r.copy(y.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(_r)),h.material.toneMapped=mt.getTransfer(M.colorSpace)!==Tt,(f!==M||d!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Zt(new Xn(2,2),new Bi({name:"BackgroundMaterial",uniforms:Cs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=mt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,y){x.getRGB(Qo,yp(n)),i.buffers.color.setClear(Qo.r,Qo.g,Qo.b,y,o)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(a,l)},render:_,addToRenderList:v,dispose:m}}function w1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(E,A,D,U,k){let V=!1;const W=f(U,D,A);s!==W&&(s=W,c(s.object)),V=p(E,U,D,k),V&&g(E,U,D,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(E,A,D,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function f(E,A,D){const U=D.wireframe===!0;let k=i[E.id];k===void 0&&(k={},i[E.id]=k);let V=k[A.id];V===void 0&&(V={},k[A.id]=V);let W=V[U];return W===void 0&&(W=d(l()),V[U]=W),W}function d(E){const A=[],D=[],U=[];for(let k=0;k<t;k++)A[k]=0,D[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:U,object:E,attributes:{},index:null}}function p(E,A,D,U){const k=s.attributes,V=A.attributes;let W=0;const K=D.getAttributes();for(const Y in K)if(K[Y].location>=0){const he=k[Y];let xe=V[Y];if(xe===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(xe=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(xe=E.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function g(E,A,D,U){const k={},V=A.attributes;let W=0;const K=D.getAttributes();for(const Y in K)if(K[Y].location>=0){let he=V[Y];he===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(he=E.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),k[Y]=xe,W++}s.attributes=k,s.attributesNum=W,s.index=U}function _(){const E=s.newAttributes;for(let A=0,D=E.length;A<D;A++)E[A]=0}function v(E){u(E,0)}function u(E,A){const D=s.newAttributes,U=s.enabledAttributes,k=s.attributeDivisors;D[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),k[E]!==A&&(n.vertexAttribDivisor(E,A),k[E]=A)}function m(){const E=s.newAttributes,A=s.enabledAttributes;for(let D=0,U=A.length;D<U;D++)A[D]!==E[D]&&(n.disableVertexAttribArray(D),A[D]=0)}function x(E,A,D,U,k,V,W){W===!0?n.vertexAttribIPointer(E,A,D,k,V):n.vertexAttribPointer(E,A,D,U,k,V)}function y(E,A,D,U){_();const k=U.attributes,V=D.getAttributes(),W=A.defaultAttributeValues;for(const K in V){const Y=V[K];if(Y.location>=0){let se=k[K];if(se===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){const he=se.normalized,xe=se.itemSize,Le=e.get(se);if(Le===void 0)continue;const at=Le.buffer,vt=Le.type,it=Le.bytesPerElement,Q=vt===n.INT||vt===n.UNSIGNED_INT||se.gpuType===Gu;if(se.isInterleavedBufferAttribute){const ne=se.data,Me=ne.stride,Oe=se.offset;if(ne.isInstancedInterleavedBuffer){for(let Re=0;Re<Y.locationSize;Re++)u(Y.location+Re,ne.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Re=0;Re<Y.locationSize;Re++)v(Y.location+Re);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Re=0;Re<Y.locationSize;Re++)x(Y.location+Re,xe/Y.locationSize,vt,he,Me*it,(Oe+xe/Y.locationSize*Re)*it,Q)}else{if(se.isInstancedBufferAttribute){for(let ne=0;ne<Y.locationSize;ne++)u(Y.location+ne,se.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ne=0;ne<Y.locationSize;ne++)v(Y.location+ne);n.bindBuffer(n.ARRAY_BUFFER,at);for(let ne=0;ne<Y.locationSize;ne++)x(Y.location+ne,xe/Y.locationSize,vt,he,xe*it,xe/Y.locationSize*ne*it,Q)}}else if(W!==void 0){const he=W[K];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Y.location,he);break;case 3:n.vertexAttrib3fv(Y.location,he);break;case 4:n.vertexAttrib4fv(Y.location,he);break;default:n.vertexAttrib1fv(Y.location,he)}}}}m()}function M(){C();for(const E in i){const A=i[E];for(const D in A){const U=A[D];for(const k in U)h(U[k].object),delete U[k];delete A[D]}delete i[E]}}function S(E){if(i[E.id]===void 0)return;const A=i[E.id];for(const D in A){const U=A[D];for(const k in U)h(U[k].object),delete U[k];delete A[D]}delete i[E.id]}function T(E){for(const A in i){const D=i[A];if(D[E.id]===void 0)continue;const U=D[E.id];for(const k in U)h(U[k].object),delete U[k];delete D[E.id]}}function C(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:v,disableUnusedAttributes:m}}function A1(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,i,1)}function l(c,h,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==ni&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===Eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==_i&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==pi&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function C1(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ji,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,u=n.get(f);if(!r||g===null||g.length===0||s&&!v)s?h(null):c();else{const m=s?0:i,x=m*4;let y=u.clippingState||null;l.value=y,y=h(g,d,x,p);for(let M=0;M!==x;++M)y[M]=t[M];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,g){const _=f!==null?f.length:0;let v=null;if(_!==0){if(v=l.value,g!==!0||v===null){const u=p+_*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<u)&&(v=new Float32Array(u));for(let x=0,y=p;x!==_;++x,y+=4)o.copy(f[x]).applyMatrix4(m,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function P1(n){let e=new WeakMap;function t(o,a){return a===Tc?o.mapping=ws:a===wc&&(o.mapping=As),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tc||a===wc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Cv(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const hs=4,Sh=[.125,.215,.35,.446,.526,.582],Ar=20,ql=new Rp,bh=new Je;let Yl=null,$l=0,jl=0,Zl=!1;const Er=(1+Math.sqrt(5))/2,ss=1/Er,Eh=[new B(-Er,ss,0),new B(Er,ss,0),new B(-ss,0,Er),new B(ss,0,Er),new B(0,Er,-ss),new B(0,Er,ss),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],I1=new B;class Th{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=I1}=s;Yl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,$l,jl),this._renderer.xr.enabled=Zl,e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Eo,format:ni,colorSpace:Rs,depthBuffer:!1},r=wh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D1(s)),this._blurMaterial=L1(s,e,t)}return r}_compileMaterial(e){const t=new Zt(this._lodPlanes[0],e);this._renderer.compile(t,ql)}_sceneToCubeUV(e,t,i,r,s){const l=new Bn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(bh),f.toneMapping=ir,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const _=new yn({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),v=new Zt(new yi,_);let u=!1;const m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,u=!0):(_.color.copy(bh),u=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));const M=this._cubeSize;ea(r,y*M,x>2?M:0,M,M),f.setRenderTarget(r),u&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ws||e.mapping===As;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ea(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ql)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Eh[(r-s-1)%Eh.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Zt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ar-1),_=s/g,v=isFinite(s)?1+Math.floor(h*_):Ar;v>Ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ar}`);const u=[];let m=0;for(let T=0;T<Ar;++T){const C=T/_,b=Math.exp(-C*C/2);u.push(b),T===0?m+=b:T<v&&(m+=2*b)}for(let T=0;T<u.length;T++)u[T]=u[T]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const y=this._sizeLods[r],M=3*y*(r>x-hs?r-x+hs:0),S=4*(this._cubeSize-y);ea(t,M,S,3*y,2*y),l.setRenderTarget(t),l.render(f,ql)}}function D1(n){const e=[],t=[],i=[];let r=n;const s=n-hs+1+Sh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-hs?l=Sh[o-n+hs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,_=3,v=2,u=1,m=new Float32Array(_*g*p),x=new Float32Array(v*g*p),y=new Float32Array(u*g*p);for(let S=0;S<p;S++){const T=S%3*2/3-1,C=S>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];m.set(b,_*g*S),x.set(d,v*g*S);const E=[S,S,S,S,S,S];y.set(E,u*g*S)}const M=new un;M.setAttribute("position",new Gn(m,_)),M.setAttribute("uv",new Gn(x,v)),M.setAttribute("faceIndex",new Gn(y,u)),e.push(M),r>hs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function wh(n,e,t){const i=new lr(n,e,t);return i.texture.mapping=nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ea(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function L1(n,e,t){const i=new Float32Array(Ar),r=new B(0,1,0);return new Bi({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:af(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Ah(){return new Bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Rh(){return new Bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function af(){return`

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
	`}function U1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Tc||l===wc,h=l===ws||l===As;if(c||h){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Th(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Th(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function z1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&po("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function N1(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(f){const d=[],p=f.index,g=f.attributes.position;let _=0;if(p!==null){const m=p.array;_=p.version;for(let x=0,y=m.length;x<y;x+=3){const M=m[x+0],S=m[x+1],T=m[x+2];d.push(M,S,S,T,T,M)}}else if(g!==void 0){const m=g.array;_=g.version;for(let x=0,y=m.length/3-1;x<y;x+=3){const M=x+0,S=x+1,T=x+2;d.push(M,S,S,T,T,M)}}else return;const v=new(gp(d)?Mp:_p)(d,1);v.version=_;const u=s.get(f);u&&e.remove(u),s.set(f,v)}function h(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function F1(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let v=0;for(let u=0;u<g;u++)v+=p[u];t.update(v,i,1)}function f(d,p,g,_){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],_[u]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,g);let u=0;for(let m=0;m<g;m++)u+=p[m]*_[m];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function O1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function k1(n,e,t){const i=new WeakMap,r=new Gt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var p=E;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*S*4*f),C=new vp(T,M,S,f);C.type=pi,C.needsUpdate=!0;const b=y*4;for(let A=0;A<f;A++){const D=u[A],U=m[A],k=x[A],V=M*S*4*A;for(let W=0;W<D.count;W++){const K=W*b;g===!0&&(r.fromBufferAttribute(D,W),T[V+K+0]=r.x,T[V+K+1]=r.y,T[V+K+2]=r.z,T[V+K+3]=0),_===!0&&(r.fromBufferAttribute(U,W),T[V+K+4]=r.x,T[V+K+5]=r.y,T[V+K+6]=r.z,T[V+K+7]=0),v===!0&&(r.fromBufferAttribute(k,W),T[V+K+8]=r.x,T[V+K+9]=r.y,T[V+K+10]=r.z,T[V+K+11]=k.itemSize===4?r.w:1)}}d={count:f,texture:C,size:new tt(M,S)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function B1(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Pp=new pn,Ch=new tf(1,1),Ip=new vp,Dp=new hv,Lp=new bp,Ph=[],Ih=[],Dh=new Float32Array(16),Lh=new Float32Array(9),Uh=new Float32Array(4);function Fs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ph[r];if(s===void 0&&(s=new Float32Array(r),Ph[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ll(n,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function H1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function V1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function W1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function X1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Uh.set(i),n.uniformMatrix2fv(this.addr,!1,Uh),tn(t,i)}}function q1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Lh.set(i),n.uniformMatrix3fv(this.addr,!1,Lh),tn(t,i)}}function Y1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Dh.set(i),n.uniformMatrix4fv(this.addr,!1,Dh),tn(t,i)}}function $1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function j1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function Z1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function K1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function J1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Q1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function eM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function tM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function nM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ch.compareFunction=mp,s=Ch):s=Pp,t.setTexture2D(e||s,r)}function iM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Dp,r)}function rM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Lp,r)}function sM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ip,r)}function oM(n){switch(n){case 5126:return H1;case 35664:return G1;case 35665:return V1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return $1;case 35667:case 35671:return j1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return sM}}function aM(n,e){n.uniform1fv(this.addr,e)}function lM(n,e){const t=Fs(e,this.size,2);n.uniform2fv(this.addr,t)}function cM(n,e){const t=Fs(e,this.size,3);n.uniform3fv(this.addr,t)}function uM(n,e){const t=Fs(e,this.size,4);n.uniform4fv(this.addr,t)}function fM(n,e){const t=Fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function hM(n,e){const t=Fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dM(n,e){const t=Fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pM(n,e){n.uniform1iv(this.addr,e)}function mM(n,e){n.uniform2iv(this.addr,e)}function gM(n,e){n.uniform3iv(this.addr,e)}function vM(n,e){n.uniform4iv(this.addr,e)}function xM(n,e){n.uniform1uiv(this.addr,e)}function _M(n,e){n.uniform2uiv(this.addr,e)}function MM(n,e){n.uniform3uiv(this.addr,e)}function yM(n,e){n.uniform4uiv(this.addr,e)}function SM(n,e,t){const i=this.cache,r=e.length,s=ll(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Pp,s[o])}function bM(n,e,t){const i=this.cache,r=e.length,s=ll(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Dp,s[o])}function EM(n,e,t){const i=this.cache,r=e.length,s=ll(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Lp,s[o])}function TM(n,e,t){const i=this.cache,r=e.length,s=ll(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ip,s[o])}function wM(n){switch(n){case 5126:return aM;case 35664:return lM;case 35665:return cM;case 35666:return uM;case 35674:return fM;case 35675:return hM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return vM;case 5125:return xM;case 36294:return _M;case 36295:return MM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return TM}}class AM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=oM(t.type)}}class RM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wM(t.type)}}class CM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Kl=/(\w+)(\])?(\[|\.)?/g;function zh(n,e){n.seq.push(e),n.map[e.id]=e}function PM(n,e,t){const i=n.name,r=i.length;for(Kl.lastIndex=0;;){const s=Kl.exec(i),o=Kl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){zh(t,c===void 0?new AM(a,n,e):new RM(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new CM(a),zh(t,f)),t=f}}}class da{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);PM(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Nh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const IM=37297;let DM=0;function LM(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Fh=new je;function UM(n){mt._getMatrix(Fh,mt.workingColorSpace,n);const e=`mat3( ${Fh.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Oh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+LM(n.getShaderSource(e),a)}else return s}function zM(n,e){const t=UM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function NM(n,e){let t;switch(e){case bg:t="Linear";break;case Eg:t="Reinhard";break;case Tg:t="Cineon";break;case wg:t="ACESFilmic";break;case Rg:t="AgX";break;case Cg:t="Neutral";break;case Ag:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ta=new B;function FM(){mt.getLuminanceCoefficients(ta);const n=ta.x.toFixed(4),e=ta.y.toFixed(4),t=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function kM(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Js(n){return n!==""}function kh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const HM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(HM,VM)}const GM=new Map;function VM(n,e){let t=Ke[e];if(t===void 0){const i=GM.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}const WM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(n){return n.replace(WM,XM)}function XM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function qM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ng?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function YM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ws:case As:e="ENVMAP_TYPE_CUBE";break;case nl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $M(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function jM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hu:e="ENVMAP_BLENDING_MULTIPLY";break;case yg:e="ENVMAP_BLENDING_MIX";break;case Sg:e="ENVMAP_BLENDING_ADD";break}return e}function ZM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function KM(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=qM(t),c=YM(t),h=$M(t),f=jM(t),d=ZM(t),p=OM(t),g=kM(s),_=r.createProgram();let v,u,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),u.length>0&&(u+=`
`)):(v=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),u=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ir?NM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,zM("linearToOutputTexel",t.outputColorSpace),FM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),o=ru(o),o=kh(o,t),o=Bh(o,t),a=ru(a),a=kh(a,t),a=Bh(a,t),o=Hh(o),a=Hh(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",t.glslVersion===jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=m+v+o,y=m+u+a,M=Nh(r,r.VERTEX_SHADER,x),S=Nh(r,r.FRAGMENT_SHADER,y);r.attachShader(_,M),r.attachShader(_,S),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(A){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(_)||"",U=r.getShaderInfoLog(M)||"",k=r.getShaderInfoLog(S)||"",V=D.trim(),W=U.trim(),K=k.trim();let Y=!0,se=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,M,S);else{const he=Oh(r,M,"vertex"),xe=Oh(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+he+`
`+xe)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||K==="")&&(se=!1);se&&(A.diagnostics={runnable:Y,programLog:V,vertexShader:{log:W,prefix:v},fragmentShader:{log:K,prefix:u}})}r.deleteShader(M),r.deleteShader(S),C=new da(r,_),b=BM(r,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,IM)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}let JM=0;class QM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ey(e),t.set(e,i)),i}}class ey{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}}function ty(n,e,t,i,r,s,o){const a=new Ju,l=new QM,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,E,A,D,U){const k=D.fog,V=U.geometry,W=b.isMeshStandardMaterial?D.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),Y=K&&K.mapping===nl?K.image.height:null,se=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=he!==void 0?he.length:0;let Le=0;V.morphAttributes.position!==void 0&&(Le=1),V.morphAttributes.normal!==void 0&&(Le=2),V.morphAttributes.color!==void 0&&(Le=3);let at,vt,it,Q;if(se){const _t=ui[se];at=_t.vertexShader,vt=_t.fragmentShader}else at=b.vertexShader,vt=b.fragmentShader,l.update(b),it=l.getVertexShaderID(b),Q=l.getFragmentShaderID(b);const ne=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Oe=U.isInstancedMesh===!0,Re=U.isBatchedMesh===!0,nt=!!b.map,Jt=!!b.matcap,z=!!K,wt=!!b.aoMap,Ye=!!b.lightMap,Be=!!b.bumpMap,Te=!!b.normalMap,zt=!!b.displacementMap,we=!!b.emissiveMap,Ze=!!b.metalnessMap,nn=!!b.roughnessMap,Vt=b.anisotropy>0,L=b.clearcoat>0,w=b.dispersion>0,X=b.iridescence>0,J=b.sheen>0,ie=b.transmission>0,Z=Vt&&!!b.anisotropyMap,De=L&&!!b.clearcoatMap,fe=L&&!!b.clearcoatNormalMap,Ce=L&&!!b.clearcoatRoughnessMap,Pe=X&&!!b.iridescenceMap,le=X&&!!b.iridescenceThicknessMap,ve=J&&!!b.sheenColorMap,ke=J&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,me=!!b.specularColorMap,$e=!!b.specularIntensityMap,F=ie&&!!b.transmissionMap,ce=ie&&!!b.thicknessMap,de=!!b.gradientMap,Se=!!b.alphaMap,oe=b.alphaTest>0,ee=!!b.alphaHash,Ee=!!b.extensions;let qe=ir;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(qe=n.toneMapping);const Rt={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:vt,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Re,batchingColor:Re&&U._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&U.instanceColor!==null,instancingMorph:Oe&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Rs,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:Jt,envMap:z,envMapMode:z&&K.mapping,envMapCubeUVHeight:Y,aoMap:wt,lightMap:Ye,bumpMap:Be,normalMap:Te,displacementMap:d&&zt,emissiveMap:we,normalMapObjectSpace:Te&&b.normalMapType===Lg,normalMapTangentSpace:Te&&b.normalMapType===$u,metalnessMap:Ze,roughnessMap:nn,anisotropy:Vt,anisotropyMap:Z,clearcoat:L,clearcoatMap:De,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:w,iridescence:X,iridescenceMap:Pe,iridescenceThicknessMap:le,sheen:J,sheenColorMap:ve,sheenRoughnessMap:ke,specularMap:Ie,specularColorMap:me,specularIntensityMap:$e,transmission:ie,transmissionMap:F,thicknessMap:ce,gradientMap:de,opaque:b.transparent===!1&&b.blending===vs&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:oe,alphaHash:ee,combine:b.combine,mapUv:nt&&_(b.map.channel),aoMapUv:wt&&_(b.aoMap.channel),lightMapUv:Ye&&_(b.lightMap.channel),bumpMapUv:Be&&_(b.bumpMap.channel),normalMapUv:Te&&_(b.normalMap.channel),displacementMapUv:zt&&_(b.displacementMap.channel),emissiveMapUv:we&&_(b.emissiveMap.channel),metalnessMapUv:Ze&&_(b.metalnessMap.channel),roughnessMapUv:nn&&_(b.roughnessMap.channel),anisotropyMapUv:Z&&_(b.anisotropyMap.channel),clearcoatMapUv:De&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(b.sheenRoughnessMap.channel),specularMapUv:Ie&&_(b.specularMap.channel),specularColorMapUv:me&&_(b.specularColorMap.channel),specularIntensityMapUv:$e&&_(b.specularIntensityMap.channel),transmissionMapUv:F&&_(b.transmissionMap.channel),thicknessMapUv:ce&&_(b.thicknessMap.channel),alphaMapUv:Se&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Te||Vt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(nt||Se),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Le,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===Tt,decodeVideoTextureEmissive:we&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===Tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===di,flipSided:b.side===Tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ee&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&b.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function u(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)E.push(A),E.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(m(E,b),x(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function m(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function x(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const E=g[b.type];let A;if(E){const D=ui[E];A=Tv.clone(D.uniforms)}else A=b.uniforms;return A}function M(b,E){let A;for(let D=0,U=h.length;D<U;D++){const k=h[D];if(k.cacheKey===E){A=k,++A.usedTimes;break}}return A===void 0&&(A=new KM(n,E,b,s),h.push(A)),A}function S(b){if(--b.usedTimes===0){const E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function ny(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function iy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,g,_,v){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:v},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=v),e++,u}function a(f,d,p,g,_,v){const u=o(f,d,p,g,_,v);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):t.push(u)}function l(f,d,p,g,_,v){const u=o(f,d,p,g,_,v);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||iy),i.length>1&&i.sort(d||Vh),r.length>1&&r.sort(d||Vh)}function h(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function ry(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Wh,n.set(i,[o])):r>=s.length?(o=new Wh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Je};break;case"SpotLight":t={position:new B,direction:new B,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function oy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ay=0;function ly(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cy(n){const e=new sy,t=oy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,s=new bt,o=new bt;function a(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,v=0,u=0,m=0,x=0,y=0,M=0,S=0,T=0;c.sort(ly);for(let b=0,E=c.length;b<E;b++){const A=c[b],D=A.color,U=A.intensity,k=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=D.r*U,f+=D.g*U,d+=D.b*U;else if(A.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(A.sh.coefficients[W],U);T++}else if(A.isDirectionalLight){const W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const K=A.shadow,Y=t.get(A);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=A.shadow.matrix,m++}i.directional[p]=W,p++}else if(A.isSpotLight){const W=e.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(D).multiplyScalar(U),W.distance=k,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,i.spot[_]=W;const K=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,K.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[_]=K.matrix,A.castShadow){const Y=t.get(A);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=V,y++}_++}else if(A.isRectAreaLight){const W=e.get(A);W.color.copy(D).multiplyScalar(U),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),i.rectArea[v]=W,v++}else if(A.isPointLight){const W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){const K=A.shadow,Y=t.get(A);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=A.shadow.matrix,x++}i.point[g]=W,g++}else if(A.isHemisphereLight){const W=e.get(A);W.skyColor.copy(A.color).multiplyScalar(U),W.groundColor.copy(A.groundColor).multiplyScalar(U),i.hemi[u]=W,u++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==v||C.hemiLength!==u||C.numDirectionalShadows!==m||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=v,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=v,C.hemiLength=u,C.numDirectionalShadows=m,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=T,i.version=ay++)}function l(c,h){let f=0,d=0,p=0,g=0,_=0;const v=h.matrixWorldInverse;for(let u=0,m=c.length;u<m;u++){const x=c[u];if(x.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),f++}else if(x.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),p++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),o.identity(),s.copy(x.matrixWorld),s.premultiply(v),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),d++}else if(x.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:l,state:i}}function Xh(n){const e=new cy(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function uy(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Xh(n),e.set(r,[a])):s>=o.length?(a=new Xh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
}`;function dy(n,e,t){let i=new rl;const r=new tt,s=new tt,o=new Gt,a=new zv({depthPacking:Dg}),l=new Nv,c={},h=t.maxTextureSize,f={[ar]:Tn,[Tn]:ar,[di]:di},d=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:fy,fragmentShader:hy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new un;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Zt(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let u=this.type;this.render=function(S,T,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),D=n.state;D.setBlending(nr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=u!==Ci&&this.type===Ci,k=u===Ci&&this.type!==Ci;for(let V=0,W=S.length;V<W;V++){const K=S[V],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const se=Y.getFrameExtents();if(r.multiply(se),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,Y.mapSize.y=s.y)),Y.map===null||U===!0||k===!0){const xe=this.type!==Ci?{minFilter:Nn,magFilter:Nn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new lr(r.x,r.y,xe),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const he=Y.getViewportCount();for(let xe=0;xe<he;xe++){const Le=Y.getViewport(xe);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),D.viewport(o),Y.updateMatrices(K,xe),i=Y.getFrustum(),y(T,C,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===Ci&&m(Y,C),Y.needsUpdate=!1}u=this.type,v.needsUpdate=!1,n.setRenderTarget(b,E,A)};function m(S,T){const C=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new lr(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,C,d,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,C,p,_,null)}function x(S,T,C,b){let E=null;const A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)E=A;else if(E=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const D=E.uuid,U=T.uuid;let k=c[D];k===void 0&&(k={},c[D]=k);let V=k[U];V===void 0&&(V=E.clone(),k[U]=V,T.addEventListener("dispose",M)),E=V}if(E.visible=T.visible,E.wireframe=T.wireframe,b===Ci?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:f[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const D=n.properties.get(E);D.light=C}return E}function y(S,T,C,b,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Ci)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const U=e.update(S),k=S.material;if(Array.isArray(k)){const V=U.groups;for(let W=0,K=V.length;W<K;W++){const Y=V[W],se=k[Y.materialIndex];if(se&&se.visible){const he=x(S,se,b,E);S.onBeforeShadow(n,S,T,C,U,he,Y),n.renderBufferDirect(C,null,U,he,S,Y),S.onAfterShadow(n,S,T,C,U,he,Y)}}}else if(k.visible){const V=x(S,k,b,E);S.onBeforeShadow(n,S,T,C,U,V,null),n.renderBufferDirect(C,null,U,V,S,null),S.onAfterShadow(n,S,T,C,U,V,null)}}const D=S.children;for(let U=0,k=D.length;U<k;U++)y(D[U],T,C,b,E)}function M(S){S.target.removeEventListener("dispose",M);for(const C in c){const b=c[C],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const py={[xc]:_c,[Mc]:bc,[yc]:Ec,[Ts]:Sc,[_c]:xc,[bc]:Mc,[Ec]:yc,[Sc]:Ts};function my(n,e){function t(){let F=!1;const ce=new Gt;let de=null;const Se=new Gt(0,0,0,0);return{setMask:function(oe){de!==oe&&!F&&(n.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){F=oe},setClear:function(oe,ee,Ee,qe,Rt){Rt===!0&&(oe*=qe,ee*=qe,Ee*=qe),ce.set(oe,ee,Ee,qe),Se.equals(ce)===!1&&(n.clearColor(oe,ee,Ee,qe),Se.copy(ce))},reset:function(){F=!1,de=null,Se.set(-1,0,0,0)}}}function i(){let F=!1,ce=!1,de=null,Se=null,oe=null;return{setReversed:function(ee){if(ce!==ee){const Ee=e.get("EXT_clip_control");ee?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ce=ee;const qe=oe;oe=null,this.setClear(qe)}},getReversed:function(){return ce},setTest:function(ee){ee?ne(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(ee){de!==ee&&!F&&(n.depthMask(ee),de=ee)},setFunc:function(ee){if(ce&&(ee=py[ee]),Se!==ee){switch(ee){case xc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case Mc:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case bc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=ee}},setLocked:function(ee){F=ee},setClear:function(ee){oe!==ee&&(ce&&(ee=1-ee),n.clearDepth(ee),oe=ee)},reset:function(){F=!1,de=null,Se=null,oe=null,ce=!1}}}function r(){let F=!1,ce=null,de=null,Se=null,oe=null,ee=null,Ee=null,qe=null,Rt=null;return{setTest:function(_t){F||(_t?ne(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(_t){ce!==_t&&!F&&(n.stencilMask(_t),ce=_t)},setFunc:function(_t,bi,oi){(de!==_t||Se!==bi||oe!==oi)&&(n.stencilFunc(_t,bi,oi),de=_t,Se=bi,oe=oi)},setOp:function(_t,bi,oi){(ee!==_t||Ee!==bi||qe!==oi)&&(n.stencilOp(_t,bi,oi),ee=_t,Ee=bi,qe=oi)},setLocked:function(_t){F=_t},setClear:function(_t){Rt!==_t&&(n.clearStencil(_t),Rt=_t)},reset:function(){F=!1,ce=null,de=null,Se=null,oe=null,ee=null,Ee=null,qe=null,Rt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,p=[],g=null,_=!1,v=null,u=null,m=null,x=null,y=null,M=null,S=null,T=new Je(0,0,0),C=0,b=!1,E=null,A=null,D=null,U=null,k=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=K>=1):Y.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=K>=2);let se=null,he={};const xe=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),at=new Gt().fromArray(xe),vt=new Gt().fromArray(Le);function it(F,ce,de,Se){const oe=new Uint8Array(4),ee=n.createTexture();n.bindTexture(F,ee),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<de;Ee++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ce+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ee}const Q={};Q[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Ts),Be(!1),Te(Vf),ne(n.CULL_FACE),wt(nr);function ne(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Me(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Oe(F,ce){return f[F]!==ce?(n.bindFramebuffer(F,ce),f[F]=ce,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Re(F,ce){let de=p,Se=!1;if(F){de=d.get(ce),de===void 0&&(de=[],d.set(ce,de));const oe=F.textures;if(de.length!==oe.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ee=oe.length;ee<Ee;ee++)de[ee]=n.COLOR_ATTACHMENT0+ee;de.length=oe.length,Se=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Se=!0);Se&&n.drawBuffers(de)}function nt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const Jt={[wr]:n.FUNC_ADD,[rg]:n.FUNC_SUBTRACT,[sg]:n.FUNC_REVERSE_SUBTRACT};Jt[og]=n.MIN,Jt[ag]=n.MAX;const z={[lg]:n.ZERO,[cg]:n.ONE,[ug]:n.SRC_COLOR,[gc]:n.SRC_ALPHA,[gg]:n.SRC_ALPHA_SATURATE,[pg]:n.DST_COLOR,[hg]:n.DST_ALPHA,[fg]:n.ONE_MINUS_SRC_COLOR,[vc]:n.ONE_MINUS_SRC_ALPHA,[mg]:n.ONE_MINUS_DST_COLOR,[dg]:n.ONE_MINUS_DST_ALPHA,[vg]:n.CONSTANT_COLOR,[xg]:n.ONE_MINUS_CONSTANT_COLOR,[_g]:n.CONSTANT_ALPHA,[Mg]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(F,ce,de,Se,oe,ee,Ee,qe,Rt,_t){if(F===nr){_===!0&&(Me(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),F!==ig){if(F!==v||_t!==b){if((u!==wr||y!==wr)&&(n.blendEquation(n.FUNC_ADD),u=wr,y=wr),_t)switch(F){case vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wf:n.blendFunc(n.ONE,n.ONE);break;case Xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,x=null,M=null,S=null,T.set(0,0,0),C=0,v=F,b=_t}return}oe=oe||ce,ee=ee||de,Ee=Ee||Se,(ce!==u||oe!==y)&&(n.blendEquationSeparate(Jt[ce],Jt[oe]),u=ce,y=oe),(de!==m||Se!==x||ee!==M||Ee!==S)&&(n.blendFuncSeparate(z[de],z[Se],z[ee],z[Ee]),m=de,x=Se,M=ee,S=Ee),(qe.equals(T)===!1||Rt!==C)&&(n.blendColor(qe.r,qe.g,qe.b,Rt),T.copy(qe),C=Rt),v=F,b=!1}function Ye(F,ce){F.side===di?Me(n.CULL_FACE):ne(n.CULL_FACE);let de=F.side===Tn;ce&&(de=!de),Be(de),F.blending===vs&&F.transparent===!1?wt(nr):wt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Se=F.stencilWrite;a.setTest(Se),Se&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(F){E!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),E=F)}function Te(F){F!==Q0?(ne(n.CULL_FACE),F!==A&&(F===Vf?n.cullFace(n.BACK):F===eg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),A=F}function zt(F){F!==D&&(W&&n.lineWidth(F),D=F)}function we(F,ce,de){F?(ne(n.POLYGON_OFFSET_FILL),(U!==ce||k!==de)&&(n.polygonOffset(ce,de),U=ce,k=de)):Me(n.POLYGON_OFFSET_FILL)}function Ze(F){F?ne(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function nn(F){F===void 0&&(F=n.TEXTURE0+V-1),se!==F&&(n.activeTexture(F),se=F)}function Vt(F,ce,de){de===void 0&&(se===null?de=n.TEXTURE0+V-1:de=se);let Se=he[de];Se===void 0&&(Se={type:void 0,texture:void 0},he[de]=Se),(Se.type!==F||Se.texture!==ce)&&(se!==de&&(n.activeTexture(de),se=de),n.bindTexture(F,ce||Q[F]),Se.type=F,Se.texture=ce)}function L(){const F=he[se];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(F){at.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),at.copy(F))}function ke(F){vt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),vt.copy(F))}function Ie(F,ce){let de=c.get(ce);de===void 0&&(de=new WeakMap,c.set(ce,de));let Se=de.get(F);Se===void 0&&(Se=n.getUniformBlockIndex(ce,F.name),de.set(F,Se))}function me(F,ce){const Se=c.get(ce).get(F);l.get(ce)!==Se&&(n.uniformBlockBinding(ce,Se,F.__bindingPointIndex),l.set(ce,Se))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},se=null,he={},f={},d=new WeakMap,p=[],g=null,_=!1,v=null,u=null,m=null,x=null,y=null,M=null,S=null,T=new Je(0,0,0),C=0,b=!1,E=null,A=null,D=null,U=null,k=null,at.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:Me,bindFramebuffer:Oe,drawBuffers:Re,useProgram:nt,setBlending:wt,setMaterial:Ye,setFlipSided:Be,setCullFace:Te,setLineWidth:zt,setPolygonOffset:we,setScissorTest:Ze,activeTexture:nn,bindTexture:Vt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Pe,texImage3D:le,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:J,texSubImage3D:ie,compressedTexSubImage2D:Z,compressedTexSubImage3D:De,scissor:ve,viewport:ke,reset:$e}}function gy(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return p?new OffscreenCanvas(L,w):La("canvas")}function _(L,w,X){let J=1;const ie=Vt(L);if((ie.width>X||ie.height>X)&&(J=X/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(J*ie.width),De=Math.floor(J*ie.height);f===void 0&&(f=g(Z,De));const fe=w?g(Z,De):f;return fe.width=Z,fe.height=De,fe.getContext("2d").drawImage(L,0,0,Z,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+De+")."),fe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function v(L){return L.generateMipmaps}function u(L){n.generateMipmap(L)}function m(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,w,X,J,ie=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=w;if(w===n.RED&&(X===n.FLOAT&&(Z=n.R32F),X===n.HALF_FLOAT&&(Z=n.R16F),X===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.R8UI),X===n.UNSIGNED_SHORT&&(Z=n.R16UI),X===n.UNSIGNED_INT&&(Z=n.R32UI),X===n.BYTE&&(Z=n.R8I),X===n.SHORT&&(Z=n.R16I),X===n.INT&&(Z=n.R32I)),w===n.RG&&(X===n.FLOAT&&(Z=n.RG32F),X===n.HALF_FLOAT&&(Z=n.RG16F),X===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RG8UI),X===n.UNSIGNED_SHORT&&(Z=n.RG16UI),X===n.UNSIGNED_INT&&(Z=n.RG32UI),X===n.BYTE&&(Z=n.RG8I),X===n.SHORT&&(Z=n.RG16I),X===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),X===n.UNSIGNED_INT&&(Z=n.RGB32UI),X===n.BYTE&&(Z=n.RGB8I),X===n.SHORT&&(Z=n.RGB16I),X===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),X===n.UNSIGNED_INT&&(Z=n.RGBA32UI),X===n.BYTE&&(Z=n.RGBA8I),X===n.SHORT&&(Z=n.RGBA16I),X===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){const De=ie?Ia:mt.getTransfer(J);X===n.FLOAT&&(Z=n.RGBA32F),X===n.HALF_FLOAT&&(Z=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Z=De===Tt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(L,w){let X;return L?w===null||w===Br||w===co?X=n.DEPTH24_STENCIL8:w===pi?X=n.DEPTH32F_STENCIL8:w===lo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Br||w===co?X=n.DEPTH_COMPONENT24:w===pi?X=n.DEPTH_COMPONENT32F:w===lo&&(X=n.DEPTH_COMPONENT16),X}function M(L,w){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){const w=L.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function T(L){const w=L.target;w.removeEventListener("dispose",T),E(w)}function C(L){const w=i.get(L);if(w.__webglInit===void 0)return;const X=L.source,J=d.get(X);if(J){const ie=J[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(L),Object.keys(J).length===0&&d.delete(X)}i.remove(L)}function b(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const X=L.source,J=d.get(X);delete J[w.__cacheKey],o.memory.textures--}function E(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ie=0;ie<w.__webglFramebuffer[J].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[J][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)n.deleteFramebuffer(w.__webglFramebuffer[J]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=L.textures;for(let J=0,ie=X.length;J<ie;J++){const Z=i.get(X[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(X[J])}i.remove(L)}let A=0;function D(){A=0}function U(){const L=A;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),A+=1,L}function k(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function V(L,w){const X=i.get(L);if(L.isVideoTexture&&Ze(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(X,L,w);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function W(L,w){const X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Q(X,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function K(L,w){const X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Q(X,L,w);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function Y(L,w){const X=i.get(L);if(L.version>0&&X.__version!==L.version){ne(X,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}const se={[Ac]:n.REPEAT,[zr]:n.CLAMP_TO_EDGE,[Rc]:n.MIRRORED_REPEAT},he={[Nn]:n.NEAREST,[Pg]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},xe={[Ug]:n.NEVER,[Bg]:n.ALWAYS,[zg]:n.LESS,[mp]:n.LEQUAL,[Ng]:n.EQUAL,[kg]:n.GEQUAL,[Fg]:n.GREATER,[Og]:n.NOTEQUAL};function Le(L,w){if(w.type===pi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ti||w.magFilter===Sl||w.magFilter===Uo||w.magFilter===Nr||w.minFilter===ti||w.minFilter===Sl||w.minFilter===Uo||w.minFilter===Nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,se[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,se[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,se[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,he[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==Uo&&w.minFilter!==Nr||w.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function at(L,w){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));const J=w.source;let ie=d.get(J);ie===void 0&&(ie={},d.set(J,ie));const Z=k(w);if(Z!==L.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ie[Z].usedTimes++;const De=ie[L.__cacheKey];De!==void 0&&(ie[L.__cacheKey].usedTimes--,De.usedTimes===0&&b(w)),L.__cacheKey=Z,L.__webglTexture=ie[Z].texture}return X}function vt(L,w,X){return Math.floor(Math.floor(L/X)/w)}function it(L,w,X,J){const Z=L.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,X,J,w.data);else{Z.sort((le,ve)=>le.start-ve.start);let De=0;for(let le=1;le<Z.length;le++){const ve=Z[De],ke=Z[le],Ie=ve.start+ve.count,me=vt(ke.start,w.width,4),$e=vt(ve.start,w.width,4);ke.start<=Ie+1&&me===$e&&vt(ke.start+ke.count-1,w.width,4)===me?ve.count=Math.max(ve.count,ke.start+ke.count-ve.start):(++De,Z[De]=ke)}Z.length=De+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let le=0,ve=Z.length;le<ve;le++){const ke=Z[le],Ie=Math.floor(ke.start/4),me=Math.ceil(ke.count/4),$e=Ie%w.width,F=Math.floor(Ie/w.width),ce=me,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,$e,F,ce,de,X,J,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Q(L,w,X){let J=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=n.TEXTURE_3D);const ie=at(L,w),Z=w.source;t.bindTexture(J,L.__webglTexture,n.TEXTURE0+X);const De=i.get(Z);if(Z.version!==De.__version||ie===!0){t.activeTexture(n.TEXTURE0+X);const fe=mt.getPrimaries(mt.workingColorSpace),Ce=w.colorSpace===Ji?null:mt.getPrimaries(w.colorSpace),Pe=w.colorSpace===Ji||fe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let le=_(w.image,!1,r.maxTextureSize);le=nn(w,le);const ve=s.convert(w.format,w.colorSpace),ke=s.convert(w.type);let Ie=x(w.internalFormat,ve,ke,w.colorSpace,w.isVideoTexture);Le(J,w);let me;const $e=w.mipmaps,F=w.isVideoTexture!==!0,ce=De.__version===void 0||ie===!0,de=Z.dataReady,Se=M(w,le);if(w.isDepthTexture)Ie=y(w.format===fo,w.type),ce&&(F?t.texStorage2D(n.TEXTURE_2D,1,Ie,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ie,le.width,le.height,0,ve,ke,null));else if(w.isDataTexture)if($e.length>0){F&&ce&&t.texStorage2D(n.TEXTURE_2D,Se,Ie,$e[0].width,$e[0].height);for(let oe=0,ee=$e.length;oe<ee;oe++)me=$e[oe],F?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,ke,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,ve,ke,me.data);w.generateMipmaps=!1}else F?(ce&&t.texStorage2D(n.TEXTURE_2D,Se,Ie,le.width,le.height),de&&it(w,le,ve,ke)):t.texImage2D(n.TEXTURE_2D,0,Ie,le.width,le.height,0,ve,ke,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Ie,$e[0].width,$e[0].height,le.depth);for(let oe=0,ee=$e.length;oe<ee;oe++)if(me=$e[oe],w.format!==ni)if(ve!==null)if(F){if(de)if(w.layerUpdates.size>0){const Ee=yh(me.width,me.height,w.format,w.type);for(const qe of w.layerUpdates){const Rt=me.data.subarray(qe*Ee/me.data.BYTES_PER_ELEMENT,(qe+1)*Ee/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,qe,me.width,me.height,1,ve,Rt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,le.depth,ve,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,me.width,me.height,le.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,le.depth,ve,ke,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,me.width,me.height,le.depth,0,ve,ke,me.data)}else{F&&ce&&t.texStorage2D(n.TEXTURE_2D,Se,Ie,$e[0].width,$e[0].height);for(let oe=0,ee=$e.length;oe<ee;oe++)me=$e[oe],w.format!==ni?ve!==null?F?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,ke,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,ve,ke,me.data)}else if(w.isDataArrayTexture)if(F){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Ie,le.width,le.height,le.depth),de)if(w.layerUpdates.size>0){const oe=yh(le.width,le.height,w.format,w.type);for(const ee of w.layerUpdates){const Ee=le.data.subarray(ee*oe/le.data.BYTES_PER_ELEMENT,(ee+1)*oe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,ve,ke,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,ke,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,le.width,le.height,le.depth,0,ve,ke,le.data);else if(w.isData3DTexture)F?(ce&&t.texStorage3D(n.TEXTURE_3D,Se,Ie,le.width,le.height,le.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,ke,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,le.width,le.height,le.depth,0,ve,ke,le.data);else if(w.isFramebufferTexture){if(ce)if(F)t.texStorage2D(n.TEXTURE_2D,Se,Ie,le.width,le.height);else{let oe=le.width,ee=le.height;for(let Ee=0;Ee<Se;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Ie,oe,ee,0,ve,ke,null),oe>>=1,ee>>=1}}else if($e.length>0){if(F&&ce){const oe=Vt($e[0]);t.texStorage2D(n.TEXTURE_2D,Se,Ie,oe.width,oe.height)}for(let oe=0,ee=$e.length;oe<ee;oe++)me=$e[oe],F?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ve,ke,me):t.texImage2D(n.TEXTURE_2D,oe,Ie,ve,ke,me);w.generateMipmaps=!1}else if(F){if(ce){const oe=Vt(le);t.texStorage2D(n.TEXTURE_2D,Se,Ie,oe.width,oe.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,ke,le)}else t.texImage2D(n.TEXTURE_2D,0,Ie,ve,ke,le);v(w)&&u(J),De.__version=Z.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ne(L,w,X){if(w.image.length!==6)return;const J=at(L,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);const Z=i.get(ie);if(ie.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+X);const De=mt.getPrimaries(mt.workingColorSpace),fe=w.colorSpace===Ji?null:mt.getPrimaries(w.colorSpace),Ce=w.colorSpace===Ji||De===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Pe&&!le?ve[ee]=_(w.image[ee],!0,r.maxCubemapSize):ve[ee]=le?w.image[ee].image:w.image[ee],ve[ee]=nn(w,ve[ee]);const ke=ve[0],Ie=s.convert(w.format,w.colorSpace),me=s.convert(w.type),$e=x(w.internalFormat,Ie,me,w.colorSpace),F=w.isVideoTexture!==!0,ce=Z.__version===void 0||J===!0,de=ie.dataReady;let Se=M(w,ke);Le(n.TEXTURE_CUBE_MAP,w);let oe;if(Pe){F&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,$e,ke.width,ke.height);for(let ee=0;ee<6;ee++){oe=ve[ee].mipmaps;for(let Ee=0;Ee<oe.length;Ee++){const qe=oe[Ee];w.format!==ni?Ie!==null?F?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,qe.width,qe.height,Ie,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,$e,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,qe.width,qe.height,Ie,me,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,$e,qe.width,qe.height,0,Ie,me,qe.data)}}}else{if(oe=w.mipmaps,F&&ce){oe.length>0&&Se++;const ee=Vt(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,$e,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Ie,me,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$e,ve[ee].width,ve[ee].height,0,Ie,me,ve[ee].data);for(let Ee=0;Ee<oe.length;Ee++){const Rt=oe[Ee].image[ee].image;F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Rt.width,Rt.height,Ie,me,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,$e,Rt.width,Rt.height,0,Ie,me,Rt.data)}}else{F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ie,me,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$e,Ie,me,ve[ee]);for(let Ee=0;Ee<oe.length;Ee++){const qe=oe[Ee];F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Ie,me,qe.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,$e,Ie,me,qe.image[ee])}}}v(w)&&u(n.TEXTURE_CUBE_MAP),Z.__version=ie.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Me(L,w,X,J,ie,Z){const De=s.convert(X.format,X.colorSpace),fe=s.convert(X.type),Ce=x(X.internalFormat,De,fe,X.colorSpace),Pe=i.get(w),le=i.get(X);if(le.__renderTarget=w,!Pe.__hasExternalTextures){const ve=Math.max(1,w.width>>Z),ke=Math.max(1,w.height>>Z);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,Ce,ve,ke,w.depth,0,De,fe,null):t.texImage2D(ie,Z,Ce,ve,ke,0,De,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ie,le.__webglTexture,0,zt(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ie,le.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(L,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const J=w.depthTexture,ie=J&&J.isDepthTexture?J.type:null,Z=y(w.stencilBuffer,ie),De=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=zt(w);we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,L)}else{const J=w.textures;for(let ie=0;ie<J.length;ie++){const Z=J[ie],De=s.convert(Z.format,Z.colorSpace),fe=s.convert(Z.type),Ce=x(Z.internalFormat,De,fe,Z.colorSpace),Pe=zt(w);X&&we(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ce,w.width,w.height):we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const ie=J.__webglTexture,Z=zt(w);if(w.depthTexture.format===uo)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===fo)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function nt(L){const w=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=J}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const J=L.texture.mipmaps;J&&J.length>0?Re(w.__webglFramebuffer[0],L):Re(w.__webglFramebuffer,L)}else if(X){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=n.createRenderbuffer(),Oe(w.__webglDepthbuffer[J],L,!1);else{const ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}else{const J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Oe(w.__webglDepthbuffer,L,!1);else{const ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(L,w,X){const J=i.get(L);w!==void 0&&Me(J.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&nt(L)}function z(L){const w=L.texture,X=i.get(L),J=i.get(w);L.addEventListener("dispose",T);const ie=L.textures,Z=L.isWebGLCubeRenderTarget===!0,De=ie.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=w.version,o.memory.textures++),Z){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)X.__webglFramebuffer[fe][Ce]=n.createFramebuffer()}else X.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)X.__webglFramebuffer[fe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(De)for(let fe=0,Ce=ie.length;fe<Ce;fe++){const Pe=i.get(ie[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&we(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const Ce=ie[fe];X.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);const Pe=s.convert(Ce.format,Ce.colorSpace),le=s.convert(Ce.type),ve=x(Ce.internalFormat,Pe,le,Ce.colorSpace,L.isXRRenderTarget===!0),ke=zt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,ve,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Le(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)Me(X.__webglFramebuffer[fe][Ce],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else Me(X.__webglFramebuffer[fe],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);v(w)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let fe=0,Ce=ie.length;fe<Ce;fe++){const Pe=ie[fe],le=i.get(Pe);let ve=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,le.__webglTexture),Le(ve,Pe),Me(X.__webglFramebuffer,L,Pe,n.COLOR_ATTACHMENT0+fe,ve,0),v(Pe)&&u(ve)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),Le(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)Me(X.__webglFramebuffer[Ce],L,w,n.COLOR_ATTACHMENT0,fe,Ce);else Me(X.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,fe,0);v(w)&&u(fe),t.unbindTexture()}L.depthBuffer&&nt(L)}function wt(L){const w=L.textures;for(let X=0,J=w.length;X<J;X++){const ie=w[X];if(v(ie)){const Z=m(L),De=i.get(ie).__webglTexture;t.bindTexture(Z,De),u(Z),t.unbindTexture()}}}const Ye=[],Be=[];function Te(L){if(L.samples>0){if(we(L)===!1){const w=L.textures,X=L.width,J=L.height;let ie=n.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(L),fe=w.length>1;if(fe)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Ce=L.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const le=i.get(w[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,X,J,0,0,X,J,ie,n.NEAREST),l===!0&&(Ye.length=0,Be.length=0,Ye.push(n.COLOR_ATTACHMENT0+Pe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ye.push(Z),Be.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const le=i.get(w[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function zt(L){return Math.min(r.maxSamples,L.samples)}function we(L){const w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ze(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function nn(L,w){const X=L.colorSpace,J=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Rs&&X!==Ji&&(mt.getTransfer(X)===Tt?(J!==ni||ie!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=Jt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=we}function vy(n,e){function t(i,r=Ji){let s;const o=mt.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===Vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===up)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lp)return n.BYTE;if(i===cp)return n.SHORT;if(i===lo)return n.UNSIGNED_SHORT;if(i===Gu)return n.INT;if(i===Br)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Eo)return n.HALF_FLOAT;if(i===hp)return n.ALPHA;if(i===dp)return n.RGB;if(i===ni)return n.RGBA;if(i===uo)return n.DEPTH_COMPONENT;if(i===fo)return n.DEPTH_STENCIL;if(i===il)return n.RED;if(i===Xu)return n.RED_INTEGER;if(i===pp)return n.RG;if(i===qu)return n.RG_INTEGER;if(i===Yu)return n.RGBA_INTEGER;if(i===ca||i===ua||i===fa||i===ha)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ca)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ca)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cc||i===Pc||i===Ic||i===Dc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===Uc||i===zc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lc||i===Uc)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Kc||i===Jc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zc)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===eu||i===tu||i===nu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`;class My{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Tp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Bi({vertexShader:xy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new Xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yy extends Ls{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",v=new My,u={},m=t.getContextAttributes();let x=null,y=null;const M=[],S=[],T=new tt;let C=null;const b=new Bn;b.viewport=new Gt;const E=new Bn;E.viewport=new Gt;const A=[b,E],D=new Hv;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Vl,M[Q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Vl,M[Q]=ne),ne.getGripSpace()},this.getHand=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Vl,M[Q]=ne),ne.getHandSpace()};function V(Q){const ne=S.indexOf(Q.inputSource);if(ne===-1)return;const Me=M[ne];Me!==void 0&&(Me.update(Q.inputSource,Q.frame,c||o),Me.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",K);for(let Q=0;Q<M.length;Q++){const ne=S[Q];ne!==null&&(S[Q]=null,M[Q].disconnect(ne))}U=null,k=null,v.reset();for(const Q in u)delete u[Q];e.setRenderTarget(x),p=null,d=null,f=null,r=null,y=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",W),r.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Oe=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=m.stencil?fo:uo,Oe=m.stencil?co:Br);const nt={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(nt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new lr(d.textureWidth,d.textureHeight,{format:ni,type:_i,depthTexture:new tf(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new lr(p.framebufferWidth,p.framebufferHeight,{format:ni,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(Q){for(let ne=0;ne<Q.removed.length;ne++){const Me=Q.removed[ne],Oe=S.indexOf(Me);Oe>=0&&(S[Oe]=null,M[Oe].disconnect(Me))}for(let ne=0;ne<Q.added.length;ne++){const Me=Q.added[ne];let Oe=S.indexOf(Me);if(Oe===-1){for(let nt=0;nt<M.length;nt++)if(nt>=S.length){S.push(Me),Oe=nt;break}else if(S[nt]===null){S[nt]=Me,Oe=nt;break}if(Oe===-1)break}const Re=M[Oe];Re&&Re.connect(Me)}}const Y=new B,se=new B;function he(Q,ne,Me){Y.setFromMatrixPosition(ne.matrixWorld),se.setFromMatrixPosition(Me.matrixWorld);const Oe=Y.distanceTo(se),Re=ne.projectionMatrix.elements,nt=Me.projectionMatrix.elements,Jt=Re[14]/(Re[10]-1),z=Re[14]/(Re[10]+1),wt=(Re[9]+1)/Re[5],Ye=(Re[9]-1)/Re[5],Be=(Re[8]-1)/Re[0],Te=(nt[8]+1)/nt[0],zt=Jt*Be,we=Jt*Te,Ze=Oe/(-Be+Te),nn=Ze*-Be;if(ne.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(nn),Q.translateZ(Ze),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Re[10]===-1)Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Vt=Jt+Ze,L=z+Ze,w=zt-nn,X=we+(Oe-nn),J=wt*z/L*Vt,ie=Ye*z/L*Vt;Q.projectionMatrix.makePerspective(w,X,J,ie,Vt,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function xe(Q,ne){ne===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ne.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ne=Q.near,Me=Q.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),D.near=E.near=b.near=ne,D.far=E.far=b.far=Me,(U!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,k=D.far),D.layers.mask=Q.layers.mask|6,b.layers.mask=D.layers.mask&3,E.layers.mask=D.layers.mask&5;const Oe=Q.parent,Re=D.cameras;xe(D,Oe);for(let nt=0;nt<Re.length;nt++)xe(Re[nt],Oe);Re.length===2?he(D,b,E):D.projectionMatrix.copy(b.projectionMatrix),Le(Q,D,Oe)};function Le(Q,ne,Me){Me===null?Q.matrix.copy(ne.matrixWorld):(Q.matrix.copy(Me.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ne.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ho*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(Q){return u[Q]};let at=null;function vt(Q,ne){if(h=ne.getViewerPose(c||o),g=ne,h!==null){const Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Oe=!1;Me.length!==D.cameras.length&&(D.cameras.length=0,Oe=!0);for(let z=0;z<Me.length;z++){const wt=Me[z];let Ye=null;if(p!==null)Ye=p.getViewport(wt);else{const Te=f.getViewSubImage(d,wt);Ye=Te.viewport,z===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let Be=A[z];Be===void 0&&(Be=new Bn,Be.layers.enable(z),Be.viewport=new Gt,A[z]=Be),Be.matrix.fromArray(wt.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(wt.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),z===0&&(D.matrix.copy(Be.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Oe===!0&&D.cameras.push(Be)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const z=f.getDepthInformation(Me[0]);z&&z.isValid&&z.texture&&v.init(z,r.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let z=0;z<Me.length;z++){const wt=Me[z].camera;if(wt){let Ye=u[wt];Ye||(Ye=new Tp,u[wt]=Ye);const Be=f.getCameraImage(wt);Ye.sourceTexture=Be}}}}for(let Me=0;Me<M.length;Me++){const Oe=S[Me],Re=M[Me];Oe!==null&&Re!==void 0&&Re.update(Oe,ne,c||o)}at&&at(Q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}const it=new Cp;it.setAnimationLoop(vt),this.setAnimationLoop=function(Q){at=Q},this.dispose=function(){}}}const Mr=new Wn,Sy=new bt;function by(n,e){function t(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,yp(n)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,m,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(v,u):u.isMeshToonMaterial?(s(v,u),f(v,u)):u.isMeshPhongMaterial?(s(v,u),h(v,u)):u.isMeshStandardMaterial?(s(v,u),d(v,u),u.isMeshPhysicalMaterial&&p(v,u,y)):u.isMeshMatcapMaterial?(s(v,u),g(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),_(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(o(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,m,x):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,t(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,t(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Tn&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,t(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Tn&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,t(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,t(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);const m=e.get(u),x=m.envMap,y=m.envMapRotation;x&&(v.envMap.value=x,Mr.copy(y),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),v.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(Mr)),v.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,v.aoMapTransform))}function o(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,t(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,m,x){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*m,v.scale.value=x*.5,u.map&&(v.map.value=u.map,t(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,t(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function f(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function d(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function p(v,u,m){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Tn&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,u){u.matcap&&(v.matcap.value=u.matcap)}function _(v,u){const m=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ey(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,x){const y=x.program;i.uniformBlockBinding(m,y)}function c(m,x){let y=r[m.id];y===void 0&&(g(m),y=h(m),r[m.id]=y,m.addEventListener("dispose",v));const M=x.program;i.updateUBOMapping(m,M);const S=e.render.frame;s[m.id]!==S&&(d(m),s[m.id]=S)}function h(m){const x=f();m.__bindingPointIndex=x;const y=n.createBuffer(),M=m.__size,S=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function f(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){const x=r[m.id],y=m.uniforms,M=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,T=y.length;S<T;S++){const C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,E=C.length;b<E;b++){const A=C[b];if(p(A,S,b,M)===!0){const D=A.__offset,U=Array.isArray(A.value)?A.value:[A.value];let k=0;for(let V=0;V<U.length;V++){const W=U[V],K=_(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,D+k,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(m,x,y,M){const S=m.value,T=x+"_"+y;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{const C=M[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(m){const x=m.uniforms;let y=0;const M=16;for(let T=0,C=x.length;T<C;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,A=b.length;E<A;E++){const D=b[E],U=Array.isArray(D.value)?D.value:[D.value];for(let k=0,V=U.length;k<V;k++){const W=U[k],K=_(W),Y=y%M,se=Y%K.boundary,he=Y+se;y+=se,he!==0&&M-he<K.storage&&(y+=M-he),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=K.storage}}}const S=y%M;return S>0&&(y+=M-S),m.__size=y,m.__cache={},this}function _(m){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=48,x.storage=48):m.isMatrix4?(x.boundary=64,x.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),x}function v(m){const x=m.target;x.removeEventListener("dispose",v);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function u(){for(const m in r)n.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class Ty{constructor(e={}){const{canvas:t=sv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let v=null,u=null;const m=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=En;let S=0,T=0,C=null,b=-1,E=null;const A=new Gt,D=new Gt;let U=null;const k=new Je(0);let V=0,W=t.width,K=t.height,Y=1,se=null,he=null;const xe=new Gt(0,0,W,K),Le=new Gt(0,0,W,K);let at=!1;const vt=new rl;let it=!1,Q=!1;const ne=new bt,Me=new B,Oe=new Gt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function Jt(){return C===null?Y:1}let z=i;function wt(R,H){return t.getContext(R,H)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bu}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",oe,!1),z===null){const H="webgl2";if(z=wt(H,R),z===null)throw wt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ye,Be,Te,zt,we,Ze,nn,Vt,L,w,X,J,ie,Z,De,fe,Ce,Pe,le,ve,ke,Ie,me,$e;function F(){Ye=new z1(z),Ye.init(),Ie=new vy(z,Ye),Be=new R1(z,Ye,e,Ie),Te=new my(z,Ye),Be.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),zt=new O1(z),we=new ny,Ze=new gy(z,Ye,Te,we,Be,Ie,zt),nn=new P1(y),Vt=new U1(y),L=new Wv(z),me=new w1(z,L),w=new N1(z,L,zt,me),X=new B1(z,w,L,zt),le=new k1(z,Be,Ze),fe=new C1(we),J=new ty(y,nn,Vt,Ye,Be,me,fe),ie=new by(y,we),Z=new ry,De=new uy(Ye),Pe=new T1(y,nn,Vt,Te,X,p,l),Ce=new dy(y,X,Be),$e=new Ey(z,zt,Be,Te),ve=new A1(z,Ye,zt),ke=new F1(z,Ye,zt),zt.programs=J.programs,y.capabilities=Be,y.extensions=Ye,y.properties=we,y.renderLists=Z,y.shadowMap=Ce,y.state=Te,y.info=zt}F();const ce=new yy(y,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=Ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(W,K,!1))},this.getSize=function(R){return R.set(W,K)},this.setSize=function(R,H,$=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,K=H,t.width=Math.floor(R*Y),t.height=Math.floor(H*Y),$===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(W*Y,K*Y).floor()},this.setDrawingBufferSize=function(R,H,$){W=R,K=H,Y=$,t.width=Math.floor(R*$),t.height=Math.floor(H*$),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(xe)},this.setViewport=function(R,H,$,j){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,H,$,j),Te.viewport(A.copy(xe).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(Le)},this.setScissor=function(R,H,$,j){R.isVector4?Le.set(R.x,R.y,R.z,R.w):Le.set(R,H,$,j),Te.scissor(D.copy(Le).multiplyScalar(Y).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(R){Te.setScissorTest(at=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,$=!0){let j=0;if(R){let G=!1;if(C!==null){const ae=C.texture.format;G=ae===Yu||ae===qu||ae===Xu}if(G){const ae=C.texture.type,ge=ae===_i||ae===Br||ae===lo||ae===co||ae===Vu||ae===Wu,be=Pe.getClearColor(),_e=Pe.getClearAlpha(),Fe=be.r,He=be.g,ze=be.b;ge?(g[0]=Fe,g[1]=He,g[2]=ze,g[3]=_e,z.clearBufferuiv(z.COLOR,0,g)):(_[0]=Fe,_[1]=He,_[2]=ze,_[3]=_e,z.clearBufferiv(z.COLOR,0,_))}else j|=z.COLOR_BUFFER_BIT}H&&(j|=z.DEPTH_BUFFER_BIT),$&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Pe.dispose(),Z.dispose(),De.dispose(),we.dispose(),nn.dispose(),Vt.dispose(),X.dispose(),me.dispose(),$e.dispose(),J.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",oi),ce.removeEventListener("sessionend",Mf),hr.stop()};function de(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=zt.autoReset,H=Ce.enabled,$=Ce.autoUpdate,j=Ce.needsUpdate,G=Ce.type;F(),zt.autoReset=R,Ce.enabled=H,Ce.autoUpdate=$,Ce.needsUpdate=j,Ce.type=G}function oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){const H=R.target;H.removeEventListener("dispose",ee),Ee(H)}function Ee(R){qe(R),we.remove(R)}function qe(R){const H=we.get(R).programs;H!==void 0&&(H.forEach(function($){J.releaseProgram($)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,$,j,G,ae){H===null&&(H=Re);const ge=G.isMesh&&G.matrixWorld.determinant()<0,be=Sm(R,H,$,j,G);Te.setMaterial(j,ge);let _e=$.index,Fe=1;if(j.wireframe===!0){if(_e=w.getWireframeAttribute($),_e===void 0)return;Fe=2}const He=$.drawRange,ze=$.attributes.position;let rt=He.start*Fe,Et=(He.start+He.count)*Fe;ae!==null&&(rt=Math.max(rt,ae.start*Fe),Et=Math.min(Et,(ae.start+ae.count)*Fe)),_e!==null?(rt=Math.max(rt,0),Et=Math.min(Et,_e.count)):ze!=null&&(rt=Math.max(rt,0),Et=Math.min(Et,ze.count));const Ht=Et-rt;if(Ht<0||Ht===1/0)return;me.setup(G,j,be,$,_e);let Dt,At=ve;if(_e!==null&&(Dt=L.get(_e),At=ke,At.setIndex(Dt)),G.isMesh)j.wireframe===!0?(Te.setLineWidth(j.wireframeLinewidth*Jt()),At.setMode(z.LINES)):At.setMode(z.TRIANGLES);else if(G.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),Te.setLineWidth(Ne*Jt()),G.isLineSegments?At.setMode(z.LINES):G.isLineLoop?At.setMode(z.LINE_LOOP):At.setMode(z.LINE_STRIP)}else G.isPoints?At.setMode(z.POINTS):G.isSprite&&At.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ne=G._multiDrawStarts,Ot=G._multiDrawCounts,dt=G._multiDrawCount,wn=_e?L.get(_e).bytesPerElement:1,Vr=we.get(j).currentProgram.getUniforms();for(let An=0;An<dt;An++)Vr.setValue(z,"_gl_DrawID",An),At.render(Ne[An]/wn,Ot[An])}else if(G.isInstancedMesh)At.renderInstances(rt,Ht,G.count);else if($.isInstancedBufferGeometry){const Ne=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,Ne);At.renderInstances(rt,Ht,Ot)}else At.render(rt,Ht)};function Rt(R,H,$){R.transparent===!0&&R.side===di&&R.forceSinglePass===!1?(R.side=Tn,R.needsUpdate=!0,Do(R,H,$),R.side=ar,R.needsUpdate=!0,Do(R,H,$),R.side=di):Do(R,H,$)}this.compile=function(R,H,$=null){$===null&&($=R),u=De.get($),u.init(H),x.push(u),$.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),R!==$&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),u.setupLights();const j=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ae=G.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){const be=ae[ge];Rt(be,$,G),j.add(be)}else Rt(ae,$,G),j.add(ae)}),u=x.pop(),j},this.compileAsync=function(R,H,$=null){const j=this.compile(R,H,$);return new Promise(G=>{function ae(){if(j.forEach(function(ge){we.get(ge).currentProgram.isReady()&&j.delete(ge)}),j.size===0){G(R);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let _t=null;function bi(R){_t&&_t(R)}function oi(){hr.stop()}function Mf(){hr.start()}const hr=new Cp;hr.setAnimationLoop(bi),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(R){_t=R,ce.setAnimationLoop(R),R===null?hr.stop():hr.start()},ce.addEventListener("sessionstart",oi),ce.addEventListener("sessionend",Mf),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,C),u=De.get(R,x.length),u.init(H),x.push(u),ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),vt.setFromProjectionMatrix(ne,mi,H.reversedDepth),Q=this.localClippingEnabled,it=fe.init(this.clippingPlanes,Q),v=Z.get(R,m.length),v.init(),m.push(v),ce.enabled===!0&&ce.isPresenting===!0){const ae=y.xr.getDepthSensingMesh();ae!==null&&dl(ae,H,-1/0,y.sortObjects)}dl(R,H,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(se,he),nt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,nt&&Pe.addToRenderList(v,R),this.info.render.frame++,it===!0&&fe.beginShadows();const $=u.state.shadowsArray;Ce.render($,R,H),it===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=v.opaque,G=v.transmissive;if(u.setupLights(),H.isArrayCamera){const ae=H.cameras;if(G.length>0)for(let ge=0,be=ae.length;ge<be;ge++){const _e=ae[ge];Sf(j,G,R,_e)}nt&&Pe.render(R);for(let ge=0,be=ae.length;ge<be;ge++){const _e=ae[ge];yf(v,R,_e,_e.viewport)}}else G.length>0&&Sf(j,G,R,H),nt&&Pe.render(R),yf(v,R,H);C!==null&&T===0&&(Ze.updateMultisampleRenderTarget(C),Ze.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,H),me.resetDefaultState(),b=-1,E=null,x.pop(),x.length>0?(u=x[x.length-1],it===!0&&fe.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function dl(R,H,$,j){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||vt.intersectsSprite(R)){j&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const ge=X.update(R),be=R.material;be.visible&&v.push(R,ge,be,$,Oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||vt.intersectsObject(R))){const ge=X.update(R),be=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Oe.copy(ge.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(be)){const _e=ge.groups;for(let Fe=0,He=_e.length;Fe<He;Fe++){const ze=_e[Fe],rt=be[ze.materialIndex];rt&&rt.visible&&v.push(R,ge,rt,$,Oe.z,ze)}}else be.visible&&v.push(R,ge,be,$,Oe.z,null)}}const ae=R.children;for(let ge=0,be=ae.length;ge<be;ge++)dl(ae[ge],H,$,j)}function yf(R,H,$,j){const G=R.opaque,ae=R.transmissive,ge=R.transparent;u.setupLightsView($),it===!0&&fe.setGlobalState(y.clippingPlanes,$),j&&Te.viewport(A.copy(j)),G.length>0&&Io(G,H,$),ae.length>0&&Io(ae,H,$),ge.length>0&&Io(ge,H,$),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Sf(R,H,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new lr(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Eo:_i,minFilter:Nr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const ae=u.state.transmissionRenderTarget[j.id],ge=j.viewport||A;ae.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);const be=y.getRenderTarget(),_e=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(k),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),nt&&Pe.render($);const He=y.toneMapping;y.toneMapping=ir;const ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),it===!0&&fe.setGlobalState(y.clippingPlanes,j),Io(R,$,j),Ze.updateMultisampleRenderTarget(ae),Ze.updateRenderTargetMipmap(ae),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Et=0,Ht=H.length;Et<Ht;Et++){const Dt=H[Et],At=Dt.object,Ne=Dt.geometry,Ot=Dt.material,dt=Dt.group;if(Ot.side===di&&At.layers.test(j.layers)){const wn=Ot.side;Ot.side=Tn,Ot.needsUpdate=!0,bf(At,$,j,Ne,Ot,dt),Ot.side=wn,Ot.needsUpdate=!0,rt=!0}}rt===!0&&(Ze.updateMultisampleRenderTarget(ae),Ze.updateRenderTargetMipmap(ae))}y.setRenderTarget(be,_e,Fe),y.setClearColor(k,V),ze!==void 0&&(j.viewport=ze),y.toneMapping=He}function Io(R,H,$){const j=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ae=R.length;G<ae;G++){const ge=R[G],be=ge.object,_e=ge.geometry,Fe=ge.group;let He=ge.material;He.allowOverride===!0&&j!==null&&(He=j),be.layers.test($.layers)&&bf(be,H,$,_e,He,Fe)}}function bf(R,H,$,j,G,ae){R.onBeforeRender(y,H,$,j,G,ae),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,H,$,j,R,ae),G.transparent===!0&&G.side===di&&G.forceSinglePass===!1?(G.side=Tn,G.needsUpdate=!0,y.renderBufferDirect($,H,j,G,R,ae),G.side=ar,G.needsUpdate=!0,y.renderBufferDirect($,H,j,G,R,ae),G.side=di):y.renderBufferDirect($,H,j,G,R,ae),R.onAfterRender(y,H,$,j,G,ae)}function Do(R,H,$){H.isScene!==!0&&(H=Re);const j=we.get(R),G=u.state.lights,ae=u.state.shadowsArray,ge=G.state.version,be=J.getParameters(R,G.state,ae,H,$),_e=J.getProgramCacheKey(be);let Fe=j.programs;j.environment=R.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(R.isMeshStandardMaterial?Vt:nn).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",ee),Fe=new Map,j.programs=Fe);let He=Fe.get(_e);if(He!==void 0){if(j.currentProgram===He&&j.lightsStateVersion===ge)return Tf(R,be),He}else be.uniforms=J.getUniforms(R),R.onBeforeCompile(be,y),He=J.acquireProgram(be,_e),Fe.set(_e,He),j.uniforms=be.uniforms;const ze=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=fe.uniform),Tf(R,be),j.needsLights=Em(R),j.lightsStateVersion=ge,j.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=He,j.uniformsList=null,He}function Ef(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=da.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Tf(R,H){const $=we.get(R);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Sm(R,H,$,j,G){H.isScene!==!0&&(H=Re),Ze.resetTextureUnits();const ae=H.fog,ge=j.isMeshStandardMaterial?H.environment:null,be=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Rs,_e=(j.isMeshStandardMaterial?Vt:nn).get(j.envMap||ge),Fe=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,He=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ze=!!$.morphAttributes.position,rt=!!$.morphAttributes.normal,Et=!!$.morphAttributes.color;let Ht=ir;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ht=y.toneMapping);const Dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,At=Dt!==void 0?Dt.length:0,Ne=we.get(j),Ot=u.state.lights;if(it===!0&&(Q===!0||R!==E)){const mn=R===E&&j.id===b;fe.setState(j,R,mn)}let dt=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ot.state.version||Ne.outputColorSpace!==be||G.isBatchedMesh&&Ne.batching===!1||!G.isBatchedMesh&&Ne.batching===!0||G.isBatchedMesh&&Ne.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ne.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ne.instancing===!1||!G.isInstancedMesh&&Ne.instancing===!0||G.isSkinnedMesh&&Ne.skinning===!1||!G.isSkinnedMesh&&Ne.skinning===!0||G.isInstancedMesh&&Ne.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ne.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ne.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ne.instancingMorph===!1&&G.morphTexture!==null||Ne.envMap!==_e||j.fog===!0&&Ne.fog!==ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==fe.numPlanes||Ne.numIntersection!==fe.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==He||Ne.morphTargets!==ze||Ne.morphNormals!==rt||Ne.morphColors!==Et||Ne.toneMapping!==Ht||Ne.morphTargetsCount!==At)&&(dt=!0):(dt=!0,Ne.__version=j.version);let wn=Ne.currentProgram;dt===!0&&(wn=Do(j,H,G));let Vr=!1,An=!1,ks=!1;const kt=wn.getUniforms(),Fn=Ne.uniforms;if(Te.useProgram(wn.program)&&(Vr=!0,An=!0,ks=!0),j.id!==b&&(b=j.id,An=!0),Vr||E!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),kt.setValue(z,"projectionMatrix",R.projectionMatrix),kt.setValue(z,"viewMatrix",R.matrixWorldInverse);const Sn=kt.map.cameraPosition;Sn!==void 0&&Sn.setValue(z,Me.setFromMatrixPosition(R.matrixWorld)),Be.logarithmicDepthBuffer&&kt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&kt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,An=!0,ks=!0)}if(G.isSkinnedMesh){kt.setOptional(z,G,"bindMatrix"),kt.setOptional(z,G,"bindMatrixInverse");const mn=G.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),kt.setValue(z,"boneTexture",mn.boneTexture,Ze))}G.isBatchedMesh&&(kt.setOptional(z,G,"batchingTexture"),kt.setValue(z,"batchingTexture",G._matricesTexture,Ze),kt.setOptional(z,G,"batchingIdTexture"),kt.setValue(z,"batchingIdTexture",G._indirectTexture,Ze),kt.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&kt.setValue(z,"batchingColorTexture",G._colorsTexture,Ze));const On=$.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&le.update(G,$,wn),(An||Ne.receiveShadow!==G.receiveShadow)&&(Ne.receiveShadow=G.receiveShadow,kt.setValue(z,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Fn.envMap.value=_e,Fn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Fn.envMapIntensity.value=H.environmentIntensity),An&&(kt.setValue(z,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&bm(Fn,ks),ae&&j.fog===!0&&ie.refreshFogUniforms(Fn,ae),ie.refreshMaterialUniforms(Fn,j,Y,K,u.state.transmissionRenderTarget[R.id]),da.upload(z,Ef(Ne),Fn,Ze)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(da.upload(z,Ef(Ne),Fn,Ze),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&kt.setValue(z,"center",G.center),kt.setValue(z,"modelViewMatrix",G.modelViewMatrix),kt.setValue(z,"normalMatrix",G.normalMatrix),kt.setValue(z,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const mn=j.uniformsGroups;for(let Sn=0,pl=mn.length;Sn<pl;Sn++){const dr=mn[Sn];$e.update(dr,wn),$e.bind(dr,wn)}}return wn}function bm(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Em(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,$){const j=we.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),we.get(R.texture).__webglTexture=H,we.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const $=we.get(R);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const Tm=z.createFramebuffer();this.setRenderTarget=function(R,H=0,$=0){C=R,S=H,T=$;let j=!0,G=null,ae=!1,ge=!1;if(R){const _e=we.get(R);if(_e.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(_e.__webglFramebuffer===void 0)Ze.setupRenderTarget(R);else if(_e.__hasExternalTextures)Ze.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ze=R.depthTexture;if(_e.__boundDepthTexture!==ze){if(ze!==null&&we.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(R)}}const Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);const He=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[H])?G=He[H][$]:G=He[H],ae=!0):R.samples>0&&Ze.useMultisampledRTT(R)===!1?G=we.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?G=He[$]:G=He,A.copy(R.viewport),D.copy(R.scissor),U=R.scissorTest}else A.copy(xe).multiplyScalar(Y).floor(),D.copy(Le).multiplyScalar(Y).floor(),U=at;if($!==0&&(G=Tm),Te.bindFramebuffer(z.FRAMEBUFFER,G)&&j&&Te.drawBuffers(R,G),Te.viewport(A),Te.scissor(D),Te.setScissorTest(U),ae){const _e=we.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,_e.__webglTexture,$)}else if(ge){const _e=H;for(let Fe=0;Fe<R.textures.length;Fe++){const He=we.get(R.textures[Fe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Fe,He.__webglTexture,$,_e)}}else if(R!==null&&$!==0){const _e=we.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(R,H,$,j,G,ae,ge,be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e){Te.bindFramebuffer(z.FRAMEBUFFER,_e);try{const Fe=R.textures[be],He=Fe.format,ze=Fe.type;if(!Be.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-j&&$>=0&&$<=R.height-G&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be),z.readPixels(H,$,j,G,Ie.convert(He),Ie.convert(ze),ae))}finally{const Fe=C!==null?we.get(C).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,H,$,j,G,ae,ge,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(_e=_e[ge]),_e)if(H>=0&&H<=R.width-j&&$>=0&&$<=R.height-G){Te.bindFramebuffer(z.FRAMEBUFFER,_e);const Fe=R.textures[be],He=Fe.format,ze=Fe.type;if(!Be.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.bufferData(z.PIXEL_PACK_BUFFER,ae.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be),z.readPixels(H,$,j,G,Ie.convert(He),Ie.convert(ze),0);const Et=C!==null?we.get(C).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,Et);const Ht=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ov(z,Ht,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ae),z.deleteBuffer(rt),z.deleteSync(Ht),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,$=0){const j=Math.pow(2,-$),G=Math.floor(R.image.width*j),ae=Math.floor(R.image.height*j),ge=H!==null?H.x:0,be=H!==null?H.y:0;Ze.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,ge,be,G,ae),Te.unbindTexture()};const wm=z.createFramebuffer(),Am=z.createFramebuffer();this.copyTextureToTexture=function(R,H,$=null,j=null,G=0,ae=null){ae===null&&(G!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=G,G=0):ae=0);let ge,be,_e,Fe,He,ze,rt,Et,Ht;const Dt=R.isCompressedTexture?R.mipmaps[ae]:R.image;if($!==null)ge=$.max.x-$.min.x,be=$.max.y-$.min.y,_e=$.isBox3?$.max.z-$.min.z:1,Fe=$.min.x,He=$.min.y,ze=$.isBox3?$.min.z:0;else{const On=Math.pow(2,-G);ge=Math.floor(Dt.width*On),be=Math.floor(Dt.height*On),R.isDataArrayTexture?_e=Dt.depth:R.isData3DTexture?_e=Math.floor(Dt.depth*On):_e=1,Fe=0,He=0,ze=0}j!==null?(rt=j.x,Et=j.y,Ht=j.z):(rt=0,Et=0,Ht=0);const At=Ie.convert(H.format),Ne=Ie.convert(H.type);let Ot;H.isData3DTexture?(Ze.setTexture3D(H,0),Ot=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ze.setTexture2DArray(H,0),Ot=z.TEXTURE_2D_ARRAY):(Ze.setTexture2D(H,0),Ot=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);const dt=z.getParameter(z.UNPACK_ROW_LENGTH),wn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Vr=z.getParameter(z.UNPACK_SKIP_PIXELS),An=z.getParameter(z.UNPACK_SKIP_ROWS),ks=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Dt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Fe),z.pixelStorei(z.UNPACK_SKIP_ROWS,He),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ze);const kt=R.isDataArrayTexture||R.isData3DTexture,Fn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const On=we.get(R),mn=we.get(H),Sn=we.get(On.__renderTarget),pl=we.get(mn.__renderTarget);Te.bindFramebuffer(z.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,pl.__webglFramebuffer);for(let dr=0;dr<_e;dr++)kt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(R).__webglTexture,G,ze+dr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(H).__webglTexture,ae,Ht+dr)),z.blitFramebuffer(Fe,He,ge,be,rt,Et,ge,be,z.DEPTH_BUFFER_BIT,z.NEAREST);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||we.has(R)){const On=we.get(R),mn=we.get(H);Te.bindFramebuffer(z.READ_FRAMEBUFFER,wm),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,Am);for(let Sn=0;Sn<_e;Sn++)kt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,On.__webglTexture,G,ze+Sn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,On.__webglTexture,G),Fn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,mn.__webglTexture,ae,Ht+Sn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mn.__webglTexture,ae),G!==0?z.blitFramebuffer(Fe,He,ge,be,rt,Et,ge,be,z.COLOR_BUFFER_BIT,z.NEAREST):Fn?z.copyTexSubImage3D(Ot,ae,rt,Et,Ht+Sn,Fe,He,ge,be):z.copyTexSubImage2D(Ot,ae,rt,Et,Fe,He,ge,be);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ot,ae,rt,Et,Ht,ge,be,_e,At,Ne,Dt.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Ot,ae,rt,Et,Ht,ge,be,_e,At,Dt.data):z.texSubImage3D(Ot,ae,rt,Et,Ht,ge,be,_e,At,Ne,Dt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ae,rt,Et,ge,be,At,Ne,Dt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ae,rt,Et,Dt.width,Dt.height,At,Dt.data):z.texSubImage2D(z.TEXTURE_2D,ae,rt,Et,ge,be,At,Ne,Dt);z.pixelStorei(z.UNPACK_ROW_LENGTH,dt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Vr),z.pixelStorei(z.UNPACK_SKIP_ROWS,An),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ks),ae===0&&H.generateMipmaps&&z.generateMipmap(Ot),Te.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&Ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ze.setTextureCube(R,0):R.isData3DTexture?Ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ze.setTexture2DArray(R,0):Ze.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}function wy(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function qh(n,e,t,i){const r=n.min,s=n.max,o=new B;let a=t,l=i,c=0,h=0;for(const f of[r.x,s.x])for(const d of[r.y,s.y])for(const p of[r.z,s.z]){if(o.set(f,d,p).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const g=(o.x+1)*t/2,_=(o.y+1)*i/2;a=Math.min(a,Math.floor(g)-2),l=Math.min(l,Math.floor(_)-2),c=Math.max(c,Math.ceil(g)+2),h=Math.max(h,Math.ceil(_)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,h)-l)}}let et=96,Yh=Wt.crossing.id,Hn=new Uint8Array(et*et),Up=Float64Array.from({length:et*et},(n,e)=>Ue(e%et-48,Math.floor(e/et)-48));const Ay=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Ui=new Uint8Array(et*et),su=new Uint8Array(Ui.length),Ps=0,ou,$h;const lf=new WeakMap;let ds;function au(n){n?Hn.set(n):Hn.fill(0),ds=void 0}function zp(n,e,t){const i=lf.get(n);return i&&i.x===n.x&&i.z===n.z&&i.sign===t&&i.range===e&&i.generation===Ps?i:void 0}let pa=new Uint32Array(Ui.length),ma=new Uint8Array(Ui.length);function Np(n){Yh===n.id&&et===n.fog||(Yh=n.id,et=n.fog,Hn=new Uint8Array(et*et),Up=Float64Array.from({length:et*et},(e,t)=>Ue(t%et-et/2,Math.floor(t/et)-et/2)),Ui=new Uint8Array(et*et),su=new Uint8Array(et*et),pa=new Uint32Array(et*et),ma=new Uint8Array(et*et),ou=void 0,ds=void 0,Ps++)}function Ry(n,e,t){if(!(t!==void 0&&n===ou&&t===$h)){ou=n,$h=t,Ui.fill(0);for(const i of n)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-e,Math.ceil(i.z-i.d/2));r<e&&r<i.z+i.d/2;r++)for(let s=Math.max(-e,Math.ceil(i.x-i.w/2));s<e&&s<i.x+i.w/2;s++)Mi(O(s,r),i)&&(Ui[s+e+et*(r+e)]=1);Ui.some((i,r)=>i!==su[r])&&(Ps++,su.set(Ui))}}function Cy(n,e,t){Np(Xe(e));const i=et/2;Ry(e,i,t);const r=n.flatMap(s=>q(s).map(o=>({man:o,range:bu(s.vehicle?.kind),sign:o.port?.sign??0})));return ds?.generation===Ps&&ds.observers.length===r.length&&r.every(({man:s,range:o,sign:a},l)=>zp(s,o,a)===ds?.observers[l])?!1:(Py(n,i),ds={generation:Ps,observers:r.map(({man:s})=>lf.get(s))},!0)}function Py(n,e){for(let t=0;t<Hn.length;t++)Hn[t]=Hn[t]>50?108:48;for(const t of n)for(let i of q(t)){const r=bu(t.vehicle?.kind),s=i.port?.sign??0,o=zp(i,r,s);if(o){for(let c=0;c<o.cells.length;c++)Hn[o.cells[c]]=255;continue}let a=0;const l=Ue(i.x,i.z);for(const[c,h]of Ay)if(!(i.port&&(h*i.port.sign<=0||Math.abs(c)>=3*Math.abs(h))))for(let f=0;f<r;f++){let d=Math.round(i.x+f*c),p=Math.round(i.z+f*h);if(d<-e||d>=e||p<-e||p>=e)break;let g=d+e+et*(p+e);if(ma[g]||(ma[g]=1,pa[a++]=g,Hn[g]=255),Ui[g]&&(!i.port||f>1)||Up[g]>l+1.55)break}for(let c=0;c<a;c++)ma[pa[c]]=0;lf.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:Ps,cells:pa.slice(0,a)})}}let Oi=Wt.crossing;const Kt=new ef,Xt=new Bn(41,1,.3,230),yt=new Ty({antialias:!1});document.body.append(yt.domElement);Kt.background=new Je(14145216);Kt.fog=new Qu(14998212,.006);const cn=new Bv(16772559,2.35);cn.position.set(-32,47,-18);cn.castShadow=!0;Object.assign(cn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});cn.shadow.mapSize.set(2048,2048);cn.shadow.normalBias=.045;yt.shadowMap.enabled=!0;yt.shadowMap.autoUpdate=!1;yt.shadowMap.needsUpdate=!0;yt.shadowMap.type=tl;const Fp=new Fv(14872063,9606013,1.72),si=new ef;si.background=Kt.background;si.fog=Kt.fog;Kt.background=null;const Op=cn.clone();Op.castShadow=!1;Kt.add(Op,Fp);si.add(cn,Fp.clone());const Bt=new B(0,0,5);let ki=.27,Qt=46;function dn(n=0,e=1){ki+=n,Qt=rv.clamp(Qt*e,10,Oi.id==="crossing"?80:120),Bt.clampScalar(-Oi.bound,Oi.bound),Xt.position.set(Math.sin(ki)*.73,.69,Math.cos(ki)*.73).multiplyScalar(Qt).add(Bt),Xt.lookAt(Bt),Xt.updateMatrixWorld()}let kp=1;function Bp(n=1,e=1){kp=e;const t=e<=1?tg:tl;if(yt.shadowMap.type!==t){yt.shadowMap.type=t;const r=new Set;si.traverse(s=>{if(s instanceof Zt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;Ro()}const i=[512,1024,1536,2048][e];cn.shadow.mapSize.x!==i&&(cn.shadow.map?.dispose(),cn.shadow.map=null,cn.shadow.mapSize.set(i,i),yt.shadowMap.needsUpdate=!0,_s=""),yt.setPixelRatio(n),yt.setSize(innerWidth,innerHeight),Xt.aspect=innerWidth/innerHeight,Xt.updateProjectionMatrix(),dn()}const Ys=new Gv,Iy=new ji(new B(0,1,0),0);function bn(n,e){Ys.setFromCamera(new tt(n/innerWidth*2-1,1-e/innerHeight*2),Xt);const t=Ys.ray.intersectPlane(Iy,new B);for(let i=0;i<5;i++)Ys.ray.at((Ue(t.x,t.z)-Ys.ray.origin.y)/Ys.ray.direction.y,t);return t}const Ua=new lr(1,1);Ua.depthTexture=new tf(1,1);let _s="",za=0,so="";const Na=new ef;Na.background=si.background;Na.fog=si.fog;const zi=new Ep(Hn,et,et,il);zi.magFilter=zi.minFilter=ti;const Hp=new bt,Hr=new Zt(new Xn(2,2),new Bi({uniforms:{vision:{value:zi},fogSpan:{value:et},playableBound:{value:35.5},inverseVP:{value:Hp},img:{value:Ua.texture},depth:{value:Ua.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));Hr.frustumCulled=!1;Hr.renderOrder=-100;Kt.add(Hr);let Rr,Gp=96;function Dy(n){if(Oi.id===n.id&&zi.image.width===n.fog)return;Oi=n,Np(n),zi.dispose(),zi.image={data:Hn,width:et,height:et},zi.needsUpdate=!0,Hr.material.uniforms.fogSpan.value=et,Hr.material.uniforms.playableBound.value=n.bound+.5;const e=n.id==="crossing"?48:n.extent*4/3;Gp=e*2,Object.assign(cn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:n.id==="crossing"?140:n.extent*5}),cn.position.set(-32,47,-18).multiplyScalar(e/48),cn.shadow.camera.updateProjectionMatrix(),Xt.far=Math.max(230,n.extent*4),Xt.updateProjectionMatrix(),dn(),Ro()}function Ro(n){if(n&&_s&&!yt.shadowMap.needsUpdate){Rr=n,yt.shadowMap.needsUpdate=!0;return}Rr=void 0,_s="",yt.shadowMap.needsUpdate=!0}const cf=()=>[Bt.x,Bt.z,ki,Qt].join();function Vp(){so=cf(),za=0}function Ly(){return performance.now()<za||so!==cf()}let lu=!1;function Uy(){lu=!1;let{width:n,height:e}=yt.domElement;const t=cf(),i=performance.now();so&&t!==so&&(za=i+220),so=t;const r=i<za,s=[n,e,t].join();if(_s!==s||Rr||!r&&yt.shadowMap.needsUpdate){lu=!0;const a=Ua,l=1;a.setSize(Math.round(n*l),Math.round(e*l));const c=si.userData.cutaway?.();c&&(yt.shadowMap.needsUpdate=!0);const h=cn.shadow.map;if(Rr&&!r&&!c&&_s===s&&h){const d=4*Gp/h.width,p=qh(Rr,cn.shadow.camera,h.width,h.height);p&&(h.scissor.set(p.x,p.y,p.w,p.h),h.scissorTest=!0);const g=qh(wy(Rr,cn.position,d),Xt,a.width,a.height);g&&(a.scissor.set(g.x,g.y,g.w,g.h),a.scissorTest=!0)}Rr=void 0;const f=yt.shadowMap.needsUpdate;r&&(yt.shadowMap.needsUpdate=!1),yt.setRenderTarget(a),yt.render(si,Xt),a.scissorTest=!1,h&&(h.scissorTest=!1),yt.setRenderTarget(null),r&&(yt.shadowMap.needsUpdate=f),Hr.material.uniforms.img.value=a.texture,Hr.material.uniforms.depth.value=a.depthTexture,Hp.multiplyMatrices(Xt.matrixWorld,Xt.projectionMatrixInverse),_s=s}const o=yt.shadowMap.needsUpdate;return yt.shadowMap.needsUpdate=!1,yt.render(Kt,Xt),yt.shadowMap.needsUpdate=o,r}const Pi=document.createElementNS("http://www.w3.org/2000/svg","svg");Pi.id="fireArc";Pi.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let jh="",Zh=[],Kh;function zy(n,e,t,i,r){Pi.parentElement||document.getElementById("hud").prepend(Pi);const s=n?.mg?q(n):[],o=n&&fr(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(A=>A.route.length||A.walk>.2)){Pi.style.display="none";return}Pi.style.display="block",Pi.classList.toggle("ready",Tu(n));const a=[o.x,o.z,n.axis,o.port?.sign,t].join();(Kh!==e||a!==jh)&&(Kh=e,jh=a,Zh=$m(o,n.axis,e));const l=A=>A.x.toFixed(1)+" "+A.z.toFixed(1),c=A=>new B(A.x,Ue(A.x,A.z)+.18,A.z).applyMatrix4(Xt.matrixWorldInverse),h=A=>{const D=A.clone().applyMatrix4(Xt.projectionMatrix);return{x:(D.x+1)*i/2,z:(1-D.y)*r/2}},f=c(o),d=Zh.map(c),p=-Xt.near,g=(A,D)=>A.clone().lerp(D,(p-A.z)/(D.z-A.z)),_=[f,...d],v=[];let u=_[_.length-1];for(const A of _)A.z<=p!=u.z<=p&&v.push(g(u,A)),A.z<=p&&v.push(A),u=A;if(v.length<3){Pi.style.display="none";return}const m=(A,D)=>{const U=Pi.children[A];U.getAttribute("d")!==D&&U.setAttribute("d",D)};m(0,"M"+v.map(A=>l(h(A))).join("L")+"Z");const x=d[32];if(f.z>p&&x.z>p){m(1,""),m(2,"");return}const y=h(f.z>p?g(f,x):f),M=h(x.z>p?g(f,x):x),S=P(y,M);m(1,"M"+l(y)+"L"+l(M));const T=(M.x-y.x)/(S||1),C=(M.z-y.z)/(S||1),b=(A,D)=>l({x:y.x+T*A-C*D,z:y.z+C*A+T*D}),E=Math.min(S-3,58);m(2,S<22?"":"M"+b(E-11,6)+"L"+b(E,0)+"L"+b(E-11,-6))}function Fa(n){return n instanceof Uint8Array?n.slice():Array.isArray(n)?n.map(Fa):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Fa(t)])):n}function Ny(n,e){const{random:t,...i}=n;return Fa({schema:n.armies.includes(2)||n.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function Fy(n){const e=Wt[n.state?.worldId??"crossing"];if(!e||n.schema!==1&&n.schema!==2||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==e.fog*e.fog||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const t=Fa(n.state),i=new Du(t.blocks);Object.assign(i,t),ys(i.blocks,i.worldId),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let yr;function Wp(){if(yr)return yr;const n=new Promise((e,t)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,t(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{yr===n&&(yr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return yr=n,n.catch(()=>{yr===n&&(yr=void 0)}),n}async function Oy(n,e){const t=await Wp();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function ky(n){const e=await Wp();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const Jh=n=>document.getElementById(n);let $s=0;function Xp(n,e,t,i,r){return Oy(t,Ny(n,{x:Bt.x,z:Bt.z,yaw:ki,zoom:Qt,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Hn.slice()}))}function qp(n,e,t,i,r){const s=++$s,o=Jh("save");o&&(o.onclick=async()=>{try{await Xp(n,e,"manual",t,i),$s===s&&(o.textContent="Сохранено",qp(n,e,t,i,r))}catch{$s===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=Jh(a);ky(a).then(c=>{if(!c||$s!==s)return;l.hidden=!1;const h=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":Sa[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",f=Wt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",d=document.createElement("span"),p=document.createElement("span");d.className="saveSummary",d.textContent=h,p.className="saveWorld",p.textContent=f,l.replaceChildren(d,p),l.title=l.ariaLabel=h+" · "+f,l.onclick=()=>{try{r(Fy(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&$s===s&&(o.textContent="Нет доступа")})}}let mo=[];const uf=new Map,Co=new Map;let go=0,Fr=0,cu=[];function By(n,e){if(go!==n||Fr!==e){cu=[];const t=Math.max(70,(n-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=n-80;s+=t)cu.push(O(s,r))}go=n,Fr=e,mo=[],uf.clear(),Co.clear()}function na(n,e,t){mo.push({...n,w:e,h:t})}function Hy(n,e){mo.push({...n,w:e*1.35,h:e})}const ff=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],Gy=[...ff,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],Vy=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function Oa(n,e,t,i=ff){if(!(n.x<0||n.x>go||n.z<0||n.z>Fr-45))for(const[r,s]of i){const o=n.x+r,a=n.z+s;if(!(a<t+54||a>Fr-74||o<e/2||o>go-e/2)&&!(o<Math.min(153,Fr*.22+18)+e/2&&a<Fr*.22+48)&&!mo.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+t)/2+4))return mo.push({x:o,z:a,w:e,h:t}),O(o,a)}}function Wy(n,e,t){const i=Oa(O(e.x,e.z-13),t?107:50,23,Co.size?Gy:ff);return i&&uf.set(n,i),i}function Xy(n,e){return Oa(n,Math.max(48,e.length*7+10),14)}function qy(n,e){let t=Oa(e,132,30,Vy);if(!t&&e.x>=0&&e.x<=go&&e.z>=0&&e.z<=Fr-45){const i=cu.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);t=Oa(e,132,30,i)}return t&&Co.set(n,t),t}const Qh=.32;function Yp(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function Yy(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const d of[-1,1]){const p=o.id*2+(d===1?1:0),g=a.x+Math.cos(a.angle)*h*d,_=a.z-Math.sin(a.angle)*h*d,v=n.get(p),u={x:g,z:_,remaining:Qh};if(s.set(p,u),!v)continue;const m=g-v.x,x=_-v.z,y=Math.hypot(m,x);if(y>5)continue;let M=v.remaining;for(;M<=y;M+=Qh){const S=v.x+m*M/y,T=v.z+x*M/y;Yp(S,T)&&r({x:S,z:T,width:f,tire:c,angle:Math.atan2(m,x)})}u.remaining=M-y}}n=s}}}function $y(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}function jy(n,e,t,i,r){const s=n.createBufferSource(),o=n.createGain(),a=n.createStereoPanner();let l=!1;function c(h){l||(l=!0,s.onended=null,h&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(t),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let Un,vo;const Qi={},ed=new WeakSet,Jl=new WeakMap,td=new WeakMap,li=new Map,ka=new Set;let Ql=0,nd=-1;function hf(){if(!Un){let n;try{n=new AudioContext;const e=n.createGain();e.gain.value=0,e.connect(n.destination),Un=n,vo=e,Un.suspend().catch(console.warn)}catch(e){return n?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(t=>t.arrayBuffer()).then(t=>Un.decodeAudioData(t)).then(t=>Qi[e]=t).catch(console.warn)}return!0}function Zy(){hf()&&Un.resume().catch(console.warn)}function Ky(){if(Un){vo.gain.cancelScheduledValues(Un.currentTime),vo.gain.value=0;for(const n of ka)n.dispose();for(const n of li.values())n.dispose();li.clear(),Un.suspend().catch(console.warn)}}function uu(n,e){const t=jy(Un,n,vo,e,()=>ka.delete(t));return e||ka.add(t),t}function $p(n,e,t){const i=e.x-Bt.x,r=e.z-Bt.z,s=t/(1+Math.hypot(i,r,Qt*.25)*.075);n.gain.gain.setTargetAtTime(s,Un.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(ki)-r*Math.sin(ki))/Math.max(8,Qt*.43)))}function js(n,e,t,i=10){if(!Qi[n]||ka.size>=i)return;const r=uu(Qi[n],!1);$p(r,e,t)}function Jy(n,e,t,i){if(!Un)return;vo.gain.setTargetAtTime(i?0:1,Un.currentTime,.016),t<nd&&(Ql=0),nd=t;const r=new Set;if(!i){Qi.breeze&&(li.has(-1)||li.set(-1,uu(Qi.breeze,!0)),li.get(-1).gain.gain.setTargetAtTime(.33,Un.currentTime,.4),r.add(-1)),t>=Ql&&Qi.distant&&(js("distant",{x:-20,z:0},.5,5),Ql=t+18+6*Math.sin(t));for(const s of n)if(!ed.has(s)){if(ed.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";js(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&js("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&Qi.motor){const o=s.men[0];li.has(s.id)||li.set(s.id,uu(Qi.motor,!0));const a=li.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,$p(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&Jl.has(o)&&Jl.get(o)!==a&&js("stride",o,.095,3),Jl.set(o,a),o.reload>0&&o.reload>(td.get(o)??0)&&js("reload",o,.35,6),td.set(o,o.reload)}}}for(const[s,o]of li)r.has(s)||(o.dispose(),li.delete(s))}const Zi=new Si(new yi,new yn({color:16768914}),64);Zi.frustumCulled=!1;const cl=new Zt(new Ns(4.27,4.36,72),new yn({color:16766856,transparent:!0,opacity:.76}));cl.rotation.x=-Math.PI/2;cl.position.y=.21;Kt.add(Zi,cl);function Qy(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new sl(n)}const df=Qy(),ei=new Si(new Xn(2.4,2.4),new yn({transparent:!0,map:df,opacity:.87,depthWrite:!1}),100);ei.frustumCulled=!1;Kt.add(ei);const e2=new Je;let fu=100;function cs(n,e,t,i,r){ei.count>=fu||(xt.quaternion.copy(Xt.quaternion),xt.position.set(n,e,t),xt.scale.setScalar(i),xt.updateMatrix(),ei.setMatrixAt(ei.count,xt.matrix),ei.setColorAt(ei.count++,e2.setHex(r)))}const Cr=new Si(new yi,new yn({color:5982517}),96);Cr.frustumCulled=!1;Kt.add(Cr);const t2=[0,1].map(()=>{const n=new Zt(new Ns(_n-.17,_n,48),new yn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,Kt.add(n),n}),xt=new qt;function pf(n,e,t,i,r){Jy(n,i,r,e),Cr.count=0,ei.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const h=n[c].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:l}=$y(o);fu=100-o*a,r2(i,r),t2.forEach((c,h)=>{const f=t.find(d=>d.team===h&&d.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,Ue(f.from.x,f.from.z)+.1,f.from.z))});for(const c of t){if(c.kind==="barrage"){const p=c.duration-c.age;p<.55&&cs(c.to.x,Ue(c.to.x,c.to.z)+p*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,d=c.from.z+(c.to.z-c.from.z)*h;cs(f,Ue(f,d)+2-h+(c.kind==="mortar"?9:.7)*Math.sin(Math.PI*h),d,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const d=(r*.45+f/9)%1;cs(h.x+1.6*d,Ue(h.x,h.z)+1.6+d*4,h.z+.28*Math.sin(f),.25+d*.55,h.hp<=0&&d<.18?16748327:3552305)}}Zi.count=0;for(let c=s;c<n.length;c++){const h=n[c];let f=h.from,d=h.to;if(h.kind==="impact"||h.kind==="bounce"){fu+=a;const _=h.age;for(let v=0;v<l;v++){const u=Math.floor(v*9/l),m=.18+(2+u*.47)*_-6*_*_;m<=0||(xt.position.set(f.x+Math.cos(u*2.4)*_*3,Ue(f.x,f.z)+m,f.z+Math.sin(u*2.4)*_*3),xt.rotation.set(u+_*8,u-_*4,_*9),xt.scale.set(.12,.1,.27),xt.updateMatrix(),Cr.count<96&&Cr.setMatrixAt(Cr.count++,xt.matrix))}for(let v=0;v<a;v++){const u=a===10?v:v*2*Math.PI/a;cs(f.x+Math.cos(u)*Math.min(.25,_)*7+_,Ue(f.x,f.z)+.3+_*(u+2)*.28,f.z+Math.sin(u)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const _=4/Math.max(1,Math.hypot(f.x-d.x,f.z-d.z));cs(f.x+(d.x-f.x)*_,Ue(f.x,f.z)+2,f.z+(d.z-f.z)*_,.6-h.age*2,16760649);continue}let p=new B(f.x,Ue(f.x,f.z)+(h.muzzle??1.4),f.z),g=new B(d.x,Ue(d.x,d.z)+(h.chest??1),d.z);xt.position.copy(p).lerp(g,.17+h.age*4),xt.lookAt(g),xt.scale.set(.042,.042,p.distanceTo(g)*.23),xt.updateMatrix(),Zi.setMatrixAt(Zi.count++,xt.matrix),xt.position.copy(p).lerp(g,Math.min(1,1.3/Math.max(.01,p.distanceTo(g)))),xt.scale.setScalar(.17),xt.updateMatrix(),Zi.setMatrixAt(Zi.count++,xt.matrix)}Cr.instanceMatrix.needsUpdate=!0,ei.instanceMatrix.needsUpdate=!0,ei.instanceColor&&(ei.instanceColor.needsUpdate=!0),Zi.instanceMatrix.needsUpdate=!0}const Pr=new Si(new Xn(2.9,2.9),new yn({map:df,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);Pr.frustumCulled=!1;Kt.add(Pr);let id;function n2(n){if(!(Pr.count===n.length&&id===n.at(-1))){id=n.at(-1),Pr.count=0;for(const{x:e,z:t}of n)xt.rotation.set(-Math.PI/2+Math.atan((Ue(e,t-1)-Ue(e,t+1))*.5),Math.atan((Ue(e-1,t)-Ue(e+1,t))*.5),0),xt.position.set(e,Ue(e,t)+.055,t),xt.scale.set(1.15,.92,1),xt.updateMatrix(),Pr.setMatrixAt(Pr.count++,xt.matrix);Pr.instanceMatrix.needsUpdate=!0}}const Ir=new Si(new Xn(1,1),new yn({map:df,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function jp(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,h,f,d)=>{i.fillStyle="rgba(255,255,255,"+d+")",i.fillRect(l,c,h,f)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new Si(new Xn(1,.34),new yn({map:new sl(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,Kt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,Qp(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const Zp=jp(!1,640),Kp=jp(!0,240),Jp=Yy();Ir.frustumCulled=!1;Kt.add(Ir);let ga=-1;function i2(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Ue(n,e)+.055}function Qp(n,e,t,i,r){const s=Math.atan((Ue(n,e-1)-Ue(n,e+1))*.5),o=Math.atan((Ue(n+1,e)-Ue(n-1,e))*.5);return xt.position.set(n,i2(n,e),e),xt.rotation.set(s,0,o),xt.rotateY(t),xt.rotateX(-Math.PI/2),xt.scale.set(i,r,1),xt.updateMatrix(),xt.matrix}function hu(){Jp.reset(),Zp.clear(),Kp.clear(),ga=-1}function r2(n,e){(e<ga||ga<0)&&hu(),ga=e,Jp.update(n,e,t=>(t.tire?Kp:Zp).stamp(t)),Ir.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){Ir.count<160&&Ir.setMatrixAt(Ir.count++,Qp(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);Yp(o,a)&&cs(o,Ue(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}Ir.instanceMatrix.needsUpdate=!0}const Mt=n=>document.getElementById(n);function Ba(){const n=er?.armies[er.player]??0;return{heavy:"Тяжёлый "+Qe(n,"heavy").name,destroyer:"ПТ-САУ "+Qe(n,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",mortar:"Миномёт · "+Cd[n],infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const du=["infantry","mg","mortar","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function em(n){const e=Jn[n];return Ba()[n]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const rd=[7983871,16482405,16241034,10066312],sd=Array.from({length:11},(n,e)=>{const i=new Ns(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new Zt(i,new yn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Kt.add(r),r});let er,pu=[],ec;function s2(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?Nt(t,n.player,e)?0:3:1}function o2(n){Bt.set(n.x,0,n.z),dn(),Mt("hq").hidden=!0}function a2(n){Mt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps"></nav>
</section>`),Mt("openHQ").onclick=()=>{Mt("hq").hidden=!Mt("hq").hidden},Mt("closeHQ").onclick=()=>Mt("hq").hidden=!0;for(const e of du){const t=document.createElement("button"),i=Jn[e];t.id="buy-"+e,Pn(t,em(e)),t.onclick=()=>{const r=pu.length===1?er.squads[pu[0]]:void 0;if(e==="barrage"){const o=Qa(er,er.player,e);if(o){Mt("why").textContent=o;return}Mt("hq").hidden=!0,n();return}const s=xn(er,er.player,e,r);Mt("why").textContent=s||(e==="mortar"?`Заказ принят. Три бойца, установка ${Ut.setup} с. «Навесной огонь» — по видимой области, ${Ut.ammo} боеп. за мину.`:e==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":Ba()[e]+(i.time?" — заказ принят":" — выполнено"))},Mt("orders").append(t)}}function l2(n,e,t,i){er=n,pu=e;const r=n.supply;if(cl.visible=!r&&!n.annihilation,Mt("hud").classList.toggle("supply",!!r),Mt("openHQ").hidden=Mt("sites").hidden=!r,(i||!r||ec!==n)&&(Mt("hq").hidden=!0),ec!==n){ec=n,Mt("buy-heavy").hidden=!lc(n.armies[n.player],"heavy"),Mt("buy-destroyer").hidden=!lc(n.armies[n.player],"destroyer");for(const f of du)Pn(Mt("buy-"+f),em(f));if(Mt("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",Mt("jumps").replaceChildren(),r)for(const f of[r.nodes.length,...r.nodes.keys()]){const d=document.createElement("button");d.id="go-"+f,d.textContent=f===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][f]:zf(r)[f],d.onclick=()=>o2(f===r.nodes.length?ii(r)[n.player]:r.nodes[f]),Mt("jumps").append(d)}sd.forEach((f,d)=>{if(f.visible=!!r&&d<r.nodes.length+2,!r||!f.visible)return;f.geometry.dispose();const p=d>=r.nodes.length?5.95:4.4;f.geometry=new Ns(p-.15,p,64),f.geometry.rotateX(-Math.PI/2);const g=d>=r.nodes.length?ii(r)[d-r.nodes.length]:r.nodes[d];f.position.set(g.x,0,g.z);const _=f.geometry.attributes.position;for(let v=0;v<_.count;v++)_.setY(v,Ue(g.x+_.getX(v),g.z+_.getZ(v))+(d===3?.21:.12));_.needsUpdate=!0})}if(!r)return;const s=n.player,o=r.teams[s],a=Aa(r,s),l=Aa(r,1-s),c=o.queue;Pn(Mt("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),Pn(Mt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let h="";for(const f of[0,1]){const d=n.shells.find(g=>g.kind==="barrage"&&g.team===f);if(!d)continue;const p=Co.get(f);p&&(h+='<b class="incoming" style="left:'+p.x+"px;top:"+p.z+'px">'+(f===s?"Залп":"Обстрел")+" · "+Math.ceil(d.duration-d.age)+" с</b>")}if(sd.forEach((f,d)=>{if(!f.visible)return;const p=d>=r.nodes.length?ii(r)[d-r.nodes.length]:r.nodes[d],g=d>=r.nodes.length?d-r.nodes.length===s?0:1:s2(n,d);f.material.color.setHex(rd[g]);const _=t({x:p.x,z:p.z+(n.player?3.1:-3.1)},.3),v=r.nodes[d],u=v?Math.floor(Math.abs(v.progress)*100):0;let m=d>=r.nodes.length?"База":zf(r)[d];v?.contested?m+=" · бой":u>0&&u<100?m+=" "+u+"%":g===3&&(m+=" ×");const x=Xy(_,m);x&&(h+='<span style="left:'+x.x+"px;top:"+x.z+"px;color:#"+rd[g].toString(16)+'">'+m+"</span>")}),Pn(Mt("sites"),h),!Mt("hq").hidden){Mt("limit").textContent="Армия "+Nd(n,s)+" / "+zd,Mt("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),Mt("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",Mt("queue").textContent=c?Ba()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const f of du){const d=Qa(n,s,f,e.length===1?n.squads[e[0]]:void 0),p=Mt("buy-"+f);p.classList.toggle("unavailable",!!d),p.title=d||Ba()[f]}}}const rr=document.createElement("canvas");rr.width=rr.height=216;rr.id="mini";const ye=rr.getContext("2d");function c2(){document.getElementById("hud").append(rr),rr.onpointerdown=n=>{let e=rr.getBoundingClientRect();Bt.set(((n.clientX-e.left)/e.width-.5)*Oi.extent*2,0,((n.clientY-e.top)/e.height-.5)*Oi.extent*2),dn()}}const Ha=document.createElement("canvas");Ha.width=Ha.height=rr.width;const an=Ha.getContext("2d",{alpha:!1});let od,ad=-1,ld=-1;function u2(n,e,t){if(n===od&&e===ad&&t===ld)return;const i=Xe(n),r=i.extent,s=108/r;if(an.setTransform(s,0,0,s,108,108),an.fillStyle="#4b503e",an.fillRect(-r,-r,r*2,r*2),i.id!=="crossing"){an.strokeStyle="#938468",an.lineWidth=4;for(const[a,l,c,h]of i.roads)an.beginPath(),an.moveTo(a,l),an.lineTo(c,h),an.stroke()}an.fillStyle="#365761",i.river&&an.fillRect(-r,-3,r*2,6),an.fillStyle="#938468";for(let a of i.crossings)an.fillRect(a-3,-3,6,6);for(let a of n)an.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",an.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);const o=r/18;for(let a=0;a<36;a++)for(let l=0;l<36;l++){const c=-r+a*o,h=-r+l*o;let f=Hn[Math.floor(c+et/2)+Math.floor(h+et/2)*et];f!=255&&(an.fillStyle=f<60?"#111821bb":"#11182170",an.fillRect(c,h,o,o))}od=n,ad=e,ld=t}function f2(n,e,t,i,r,s,o,a,l,c){const h=Xe(n),f=h.extent,d=108/f,p=f/36;if(u2(n,l,c),ye.setTransform(1,0,0,1,0,0),ye.drawImage(Ha,0,0),ye.setTransform(d,0,0,d,108,108),ye.lineWidth=.64*p,i){for(let g of[0,1]){const _=i.nodes[g];ye.strokeStyle=g===t?"#8dbddb98":"#e0937998",ye.beginPath(),ye.moveTo(ii(i)[g].x,ii(i)[g].z),ye.lineTo(_.x,_.z);for(const v of Xe(n).links?[]:i.nodes.slice(2))ye.moveTo(_.x,_.z),ye.lineTo(v.x,v.z);ye.stroke()}for(const[g,_]of Xe(n).links??[]){const v=i.nodes[g],u=i.nodes[_];ye.strokeStyle=Nt(i,t,g)&&Nt(i,t,_)?"#77dcff":"#a79c7877",ye.beginPath(),ye.moveTo(v.x,v.z),ye.lineTo(u.x,u.z),ye.stroke()}i.nodes.forEach((g,_)=>{ye.strokeStyle=g.owner===-1||g.contested?"#ffdf93":g.owner===t?Nt(i,t,_)?"#77dcff":"#888":"#ff7055",ye.beginPath(),ye.arc(g.x,g.z,4*p,0,7),ye.stroke()})}else r||(ye.strokeStyle="#ffdf93",ye.beginPath(),ye.arc(0,0,4*p,0,7),ye.stroke());for(const g of o)ye.strokeStyle="#ffd3a4",ye.lineWidth=.85*p,ye.beginPath(),g.vehicle?ye.rect(g.x-2.4*p,g.z-2.4*p,4.8*p,4.8*p):ye.arc(g.x,g.z,2.5*p,0,Math.PI*2),ye.stroke();for(const g of e){if(g.team!==t||!a.includes(g.id))continue;const _=op(g);if(!_)continue;if(_.mover){ye.beginPath(),ye.moveTo(_.mover.x,_.mover.z);for(const x of _.path)ye.lineTo(x.x,x.z);ye.lineWidth=p,ye.strokeStyle="#b7ebff",ye.stroke()}const{x:v,z:u}=_.goal,m=2.8*p;ye.beginPath(),ye.moveTo(v,u-m),ye.lineTo(v+m,u),ye.lineTo(v,u+m),ye.lineTo(v-m,u),ye.closePath(),ye.fillStyle=_.pending?"#ffd68a":"#b7ebff",ye.fill(),ye.lineWidth=.6*p,ye.strokeStyle="#142326",ye.stroke()}for(let g of e){const _=re(g);ye.fillStyle=g.team==t?"#77dcff":"#ff7055",ye.beginPath(),ye.arc(_.x,_.z,2*p,0,7),ye.fill()}for(const g of[0,1]){const _=s.find(v=>v.kind==="barrage"&&v.team===g);_&&(ye.beginPath(),ye.arc(_.from.x,_.from.z,_n,0,Math.PI*2),ye.fillStyle=g===t?"#ffbb473f":"#ff462050",ye.strokeStyle=g===t?"#ffda82":"#ff5636",ye.lineWidth=1.1*p,ye.fill(),ye.stroke())}ye.lineWidth=.64*p,ye.strokeStyle="#ffffffa6",ye.beginPath();for(let[g,_]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let v=bn(g,_);ye.lineTo(v.x,v.z)}ye.closePath(),ye.stroke()}function h2(n,e,t,i=16){const r=n.index,s=n.getAttribute("position");if(![e,t,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*t*6||s.count!==(e+1)*(t+1))throw new Error("Некорректная сетка земли");const o=[],a=new B;for(let l=0;l<t;l+=i)for(let c=0;c<e;c+=i){const h=new un,f=[],d=new ln;for(const[p,g]of Object.entries(n.attributes))h.setAttribute(p,g);for(let p=l;p<Math.min(t,l+i);p++)for(let g=c;g<Math.min(e,c+i);g++)for(let _=0;_<6;_++){const v=r.getX((p*e+g)*6+_);f.push(v),d.expandByPoint(a.fromBufferAttribute(s,v))}h.setIndex(f),h.boundingBox=d,h.boundingSphere=d.getBoundingSphere(new Hi),o.push(h)}return o}function d2(n){const e=new Map,t=new ln;for(const[i,r]of n){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new ln;for(const o of r)s.union(t.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function p2(n,e,t=new Hi){return t.center.copy(e),t.radius=Math.hypot(Math.max(Math.abs(n.min.x-e.x),Math.abs(n.max.x-e.x)),Math.max(Math.abs(n.min.y-e.y),Math.abs(n.max.y-e.y)),Math.max(Math.abs(n.min.z-e.z),Math.abs(n.max.z-e.z)))+1e-4,t}function m2(n,e=0){const t=new WeakMap,i=new Map;return r=>{const s=hc(r);let o=t.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s]);o=i.get(a),o?i.delete(a):o={level:s,data:n(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:n(r)};t.set(r,o)}return o.data}}const g2=new yi,v2=new rf(.55),x2=new B(-32,47,-18).normalize(),_2=new yn({vertexColors:!0}),mu=new Zt(new un,_2);function M2(n){const e=[],t=[],i=[],r=new B,s=new B,o=new Je,a=new bt,l=new Wn;function c(f,d,p,g,_,v,u,m=0,x=g2){const y=e.length/3;a.makeRotationFromEuler(l.set(m,0,0)),o.setHex(u);const{position:M,normal:S}=x.attributes;for(let T=0;T<M.count;T++){r.fromBufferAttribute(M,T),r.set(r.x*g,r.y*_,r.z*v).applyMatrix4(a),e.push(r.x+f,r.y+d,r.z+p),s.fromBufferAttribute(S,T).applyMatrix4(a);const C=.64+.65*Math.max(0,s.dot(x2));t.push(o.r*C,o.g*C,o.b*C)}for(let T=0;T<(x.index?.count??M.count);T++)i.push(y+(x.index?.getX(T)??T))}for(const{x:f,z:d,w:p,d:g,kind:_,hp:v}of n){const u=Ue(f,d);if(v<=0){_!=="tree"&&c(f,u+.12,d,p,.36,g,7365201);continue}if(_==="house"){c(f,u+1.74,d,p,4.6,g,12298634);const m=(17123+(f+60)*541+(d+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const x of[-1,1]){v>130&&c(f,u+4.96,d+x*1.57,p+.65,.22,4.05,m,x*.53);for(let y=-1;y<=1;y++)c(f+y*p*.32,u+2,d+x*g/2,1,2.7,.13,4801593)}}else if(_==="tree")c(f,u+2.6,d,.45,5.4,.45,5718832),c(f,u+6,d,5,7,5,5660724,0,v2);else if(_==="wall"){const m=v>60?.94:.4;c(f,u+m/2-.12,d,p,m,g,9865843)}else c(f,u+.62,d,g>p?.14:p,.64,g>p?g:.14,8941132)}for(const f of Xe(n).bridges){c(f,.035,0,6.9,.13,7,7953732);for(const d of[-1,1])c(f+d*3.46,.78,0,.14,.16,7,5326136)}const h=new un;h.setAttribute("position",new It(e,3)),h.setAttribute("color",new It(t,3)),h.setIndex(i),mu.geometry.dispose(),mu.geometry=h}function y2(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let d=i()*6.28,p=i()*23,g=Math.floor(h+i()*64-32);e.fillStyle="rgb("+g+","+g+","+g+")",e.beginPath(),e.ellipse(l+Math.cos(d)*p,c+Math.sin(d)*p,2+i()*4,1+i()*2,d,0,7),e.fill()}}const r=new sl(n);return r.colorSpace=En,new of({map:r,alphaTest:.43,side:di})}const mf=6.9,tm=.13,nm=.465,Ga=.48,gu=7,im=.035,rm=im+tm/2,sm=gu*Ga+nm/2;function S2(n,e,t,i){return Math.abs(e)<=sm&&t.bridges.some(r=>Math.abs(n-r)<=mf/2)?Math.max(i,rm):i}let xo=23;const ct=()=>(xo=xo*16807%2147483647)/2147483647,Va=new Xn,b2=y2(),Dr=new yi,va=new nf(.55),us=new wo(.38,.55,1,7),om=new wp({roughness:.94,flatShading:!0});function ul(){return{parts:new Map,groups:new Map([Dr,us,Va,va].map(n=>[n,[]]))}}let vi=ul();const Zs=new qt,E2=m2(n=>{vi=ul(),T2(n);const e=d2(vi.parts),t=new ln;for(const i of e.values())t.union(i);return{...vi,bounds:t,byGeometry:e}},1024),tc=new Map,vu=new sf(.55);function Ii(n,e,t,i,r,s,o,a,l=0,c=0,h=0){Zs.position.set(t,i,r),Zs.rotation.set(l,c,h),Zs.scale.set(s,o,a),Zs.updateMatrix(),vi.parts.has(n)||vi.parts.set(n,[]),vi.parts.get(n).push({matrix:Zs.matrix.clone(),color:new Je(e)})}const ft=Ii.bind(null,Dr),_o=new fs;si.add(_o);function T2({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=vi.parts,a=vi.groups,l=a.get(Dr);xo=Math.abs(17123+(n+60)*541+(e+60)*173)||1;let c=Ue(n,e);if(s<=0){if(r==="tree"&&Ii(us,4863266,n,c+.27,e,.55,.85,.54),r==="house")for(let f=0;f<16;f++)ft(7759443,n+(ct()-.5)*t,c+.15,e+(ct()-.5)*i,1.4,.58,.42,ct(),ct()*3);const h=r==="tree"||r==="fence";for(let f=0;f<(r==="house"?85:16);f++)Ii(h?Dr:va,h?7888963:7497814,n+(ct()-.5)*t,c+.15,e+(ct()-.5)*i,h?.3+ct()*1.1:.7,h?.1:.65*ct(),h?.14:.65,ct(),ct());return}if(r==="fence"){const h=i>t,f=Math.max(t,i);for(let d=0;d<=f;d+=1.5){const p=h?n:n-t/2+d,g=h?e-i/2+d:e;ft(6377532,p,Ue(p,g)+.58,g,.13,1.25,.14)}for(let d of[.36,.91])ft(8941132,n,c+d,e,h?.08:t,.15,h?i:.08)}else if(r=="house"){c=yd({x:n,z:e,w:t,d:i})-.115,ft(6116679,n,c-.49,e,t,1.17,i);for(let d=0;d<12;d++)ft(d%3===0?8678736:9533785,n,c+.108,e-i/2+(d+.5)*i/12,t,.014,i/12-.025);for(const d of[-1,1]){for(const p of[-.32,0,.32])ft(12101513,n+p*t,c+.4,e+d*i/2,1.08,.13,.33);ft(5588021,n+d*(t/2-.2),c+.135,e,.47,.04,1.18)}for(const d of[-1,1])ft(9733224,n+d*t/2,c+.17,e,.18,.38,i),ft(9733224,n,c+.17,e+d*i/2,t,.38,.18);const h={start:o.get(Dr).length,end:0,cut:!1,bounds:new ln(new B(n-t/2-1.6,c-.5,e-i/2-1.6),new B(n+t/2+1.6,c+(s<=130?4.1:6),e+i/2+1.6))};l.push(h);const f=ct()>.45?8669491:5001296;ft(ct()>.4?12891285:10061938,n,c+1.74,e,t,4.6,i);for(let d of[-1,1]){if(s>130){ft(f,n,c+4.96,e+d*1.57,t+.65,.22,4.05,d*.53);for(let g=0;g<10;g++)ft(3747113,n,c+5.99-g*.203,e+d*(.07+g*.345),t+.72,.042,.065)}for(let g=-1;g<=1;g++)for(let _=0;_<2;_++){const v=n+g*t*.32,u=c+1.03+1.93*_,m=e+d*(i/2+.05);ft(2631977,v,u,m,.88,1.28,.12),ft(11708043,v,u-.67,m,1.19,.11,.36),ft(8550241,v,u,m,.07,1.32,.17);for(let x of[-1,1])ft(4543046,v+x*.68,u,m,.35,1.31,.1)}let p=n+d*(t/2+.035);ft(5060652,p,c+1.01,e,.12,2.19,1.22),ft(7561806,p+d*.23,c+.04,e,.64,.3,1.69),ft(6178102,p+d*.16,c+2.22,e,.49,.14,1.65);for(let g of[-1,1])ft(3223335,p,c+2.98,e+g*1.5,.11,1.15,.87),ft(12297866,p+d*.04,c+2.98,e+g*1.5,.13,1.15,.07),ft(12297866,p+d*.04,c+2.98,e+g*1.5,.13,.07,.87),ft(9668471,p+d*.04,c+2.37,e+g*1.5,.27,.1,1.1);if(s>130)for(let g=0;g<7;g++)ft(11903876,n+d*(t/2-.1),c+4+g*.29,e,.2,.32,6-g*.86)}if(s<=130){ft(4142123,n,c+4.06,e,t,.1,i),h.end=o.get(Dr).length;return}ft(8611410,n+1.9,c+5.8,e-.55,.74,2,.78),ft(4799281,n+1.9,c+6.82,e-.55,.88,.21,.88),h.end=o.get(Dr).length}else if(r=="wall"){let h=Math.ceil(Math.max(t,i));for(let f=0;f<h;f++)for(let d=0;d<(s<=60?2:4);d++){let p=f+.5-h/2+d%2*.18,g=n+(t>i?p:0),_=e+(i>t?p:0);ft([9865843,7958369,10853255][Math.floor(ct()*3)],g,Ue(g,_)+d*.28-.025,_,t>i?.99:.64,.29,i>t?.99:.64,0,ct()*.08)}}else{let h=5+ct()*3;const f=[Va,va,us].map(d=>{const p={start:o.get(d)?.length??0,end:0,cut:!1,bounds:new ln(new B(n-4.1,c+.4,e-4.1),new B(n+4.1,c+h+3.5,e+4.1))};return a.get(d).push(p),()=>{p.end=o.get(d).length}});Ii(us,5718832,n,c+h*.4,e,.56,h*.95,.56,.08);for(let d=0;d<42;d++){let p=d*2.4,g=Math.sqrt(ct())*2.35,_=ct()*2.6-g*.76,v=n+g*Math.sin(p),u=e+g*Math.cos(p);d<12&&Ii(va,3620900,v,c+h+_,u,1.8,1.7,1.8,p,_),d<8&&Ii(us,5522482,n+g*.4*Math.sin(p),c+h-1.9,e+g*.4*Math.cos(p),.18,2.7,.18,.65,p),Ii(Va,[8622913,7701564,9738322,7702321,8753475][d%5],v,c+h+_,u,3.2+ct(),3.7+ct(),1,-.6+ct()*.9,p)}for(const d of f)d();Ii(us,5718832,n,c+.2,e,.55,.6,.55)}}function w2(n){if(n.id==="railway")for(const e of[-16,-8,8,16]){for(let t=-88;t<=88;t+=1.6)ft(5325619,e,Ue(e,t)+.04,t,3.2,.09,.3);for(const t of[-.9,.9])for(let i=-88;i<88;i+=4)ft(9800053,e+t,Ue(e+t,i)+.12,i+2,.12,.12,4)}for(const e of n.bridges){for(let t=-gu;t<=gu;t++)ft(7953732,e,im,t*Ga,mf,tm,nm);for(let t of[-1,1]){ft(5326136,e+3.46*t,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)ft(6639932,e+t*3.46,.1,i,.24,1.85,.24)}}xo=714;for(let e=0;e<(n.id==="crossing"?2400:4500);e++){let t=n.id==="crossing"?ct()*86-43:(ct()*2-1)*(n.extent+4),i=n.id==="crossing"?ct()*80-40:(ct()*2-1)*(n.extent+4);if(n.id==="crossing"?Math.abs(t)<3||Math.abs(i)<3:n.roads.some(s=>Qd(t,i,s)<3)||n.river&&Math.abs(i)<3)continue;let r=ct()*.32;Ii(vu,e%2?8551485:6645550,t,Ue(t,i),i,.12+ct()*.33,r,.24)}}let $i=[],xu=0;function _u(n){const e=n.map(E2);if(e.length===$i.length&&e.every((f,d)=>f===$i[d]))return;const t=new ln;for(let f=0;f<Math.max(e.length,$i.length);f++)e[f]!==$i[f]&&($i[f]&&t.union($i[f].bounds),e[f]&&t.union(e[f].bounds));$i=e,M2(n);const i=new Map,r=new Map,s=new Map;for(let f=0;f<e.length;f++){const d=n[f],p=`${Math.floor(d.x/32)}/${Math.floor(d.z/32)}`;let g=i.get(p);g||(g=ul(),i.set(p,g),r.set(p,new ln),s.set(p,new Map)),r.get(p).union(e[f].bounds);for(const[_,v]of e[f].parts){const u=s.get(p);u.has(_)||u.set(_,new ln),u.get(_).union(e[f].byGeometry.get(_)),g.parts.has(_)||g.parts.set(_,[]);const m=g.parts.get(_);for(const x of e[f].groups.get(_))g.groups.get(_).push({...x,start:x.start+m.length,end:x.end+m.length});m.push(...v)}}for(const f of tc.values())f.visible=!1;const o=new Ku,a=new B,l=new bt().makeTranslation(0,-100,0),c=[];let h=!1;si.userData.cutaway=()=>{const f=Qt<26;if(!f&&!h)return!1;h=f,f&&(o.origin.copy(Bt),o.origin.y=Ue(Bt.x,Bt.z)+.9,o.direction.subVectors(Xt.position,o.origin).normalize());let d=!1;for(const p of c)p(f)&&(d=!0);return d};for(const[f,{parts:d,groups:p}]of i)for(const[g,_]of d){const v=g.uuid+"/"+f,u=tc.get(v),m=u&&u.instanceMatrix.count>=_.length?u:new Si(g,g===Va?b2:om,Math.ceil(_.length*1.2));m!==u&&(u&&(_o.remove(u),u.dispose()),m.castShadow=!0,m.receiveShadow=!0,tc.set(v,m),_o.add(m)),m.visible=!0,m.count=_.length,_.forEach((y,M)=>{m.setMatrixAt(M,y.matrix),m.setColorAt(M,y.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.boundingSphere=r.get(f).getBoundingSphere(new Hi),p2(s.get(f).get(g),m.boundingSphere.center,m.boundingSphere);const x=p.get(g);if(x?.length){const y=new ln;for(const S of x)y.union(S.bounds);let M=!1;c.push(S=>{const T=S&&(y.containsPoint(o.origin)||!!o.intersectBox(y,a));if(!T&&!M)return!1;M=!1;let C=!1;for(const b of x){const E=T&&(b.bounds.containsPoint(o.origin)||!!o.intersectBox(b.bounds,a)&&o.origin.distanceTo(a)<Qt);if(M||=E,E!==b.cut){b.cut=E,C=!0;for(let A=b.start;A<b.end;A++)m.setMatrixAt(A,E?l:_[A].matrix)}}return C&&(m.instanceMatrix.needsUpdate=!0),C})}}return xu++,t.isEmpty()?void 0:t}let cd,ud="",ia;const ps=new fs;ps.name="terrain-ground";si.add(ps);let os;const nc=[];function am(n){const e=Xe(n),t=G0(n);if(cd===e.id&&ud===t)return _u(n);if(cd=e.id,ud=t,ia){for(const u of ps.children)u.geometry.dispose();ps.clear(),ia.material.map?.dispose(),ia.material.dispose()}os&&(Na.remove(os),os.geometry.dispose(),os.material.dispose());for(const u of nc)_o.remove(u),u.dispose();nc.length=0,$i=[],xo=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let u=0;u<7e3;u++)r.fillStyle=u%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(ct()*e.span-o,ct()*e.span-o,ct()*2.3,0,7),r.fill();if(e.id==="farmland")for(let u=-100;u<=100;u+=40)for(let m of[-82,-34,22,70]){r.fillStyle=(u+m)%3?"#a68b4c":"#737d45",r.fillRect(u-14,m-10,28,20),r.fillStyle="#55452c55";for(let x=0;x<32;x++)r.fillRect(u-14+x*.88,m-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const u of[-16,-8,8,16]){r.fillStyle="#5c5650",r.fillRect(u-2.3,-90,4.6,180),r.fillStyle="#40332b";for(let m=-88;m<=88;m+=1.6)r.fillRect(u-1.6,m,3.2,.3);r.fillStyle="#c8bfaa";for(const m of[-.9,.9])r.fillRect(u+m,-90,.16,180)}}if(e.id==="crossing"){for(let u of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*u,20*u,30*u,19*u);for(let m=0;m<52;m++)r.fillStyle="#71583066",r.fillRect(u*(12+m*.57),20*u,.18,19*u)}for(let u=-10;u<=10;u++){r.lineWidth=u==0?4.9:.22,r.strokeStyle=u==0?"#bc9f72":Math.abs(u)==5?"#77543799":"#b09770aa",r.beginPath();for(let m=-65;m<=65;m++)r.lineTo(u*.24+1.32*Math.sin(m*.18)+ct()*.19,m);r.stroke();for(let m of[-1,1]){r.beginPath();for(let x=-50;x<50;x++)r.lineTo(x,m*(4.6+Math.sin(x*.21))+u*.168+ct()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[u,m]of e.villages){r.fillStyle="#99844f",r.fillRect(u-11,m-8,22,16),r.fillStyle="#645a3566";for(let x=0;x<18;x++)r.fillRect(u-11+x*1.25,m-8,.18,16)}for(const[u,m,x,y]of e.roads){for(const[C,b]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=C,r.strokeStyle=b,r.beginPath(),r.moveTo(u,m),r.lineTo(x,y),r.stroke();const M=Math.hypot(x-u,y-m),S=(y-m)/M,T=(u-x)/M;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const C of[-1,1])r.beginPath(),r.moveTo(u+S*C,m+T*C),r.lineTo(x+S*C,y+T*C),r.stroke()}}for(let u of n){let m=r.createRadialGradient(u.x,u.z,0,u.x,u.z,Math.max(u.w,u.d)*.6+1.8);m.addColorStop(0,"#1f2317bb"),m.addColorStop(1,"#34362200"),r.fillStyle=m,r.fillRect(u.x-8,u.z-8,16,16)}for(let u=0;u<(e.river?95:0);u++)r.fillStyle=u%2?"#d3dec414":"#39565e25",r.fillRect(-o,ct()*5.7-2.85,e.span,.14);const a=new Float32Array(2048);for(let u=0;u<a.length;u++)a[u]=Math.sin(u/(s*5.7));let l=r.getImageData(0,0,2048,2048),c=l.data,h=0;for(let u=0;u<c.length;u+=4){const m=u>>>13;(u&8191)===0&&(h=Math.sin(m/(s*6.3)));let x=Math.abs(m/s-o),y=u%8192/4/s-o,M=(ct()-.5)*42;if(e.river&&x<2.72+ct()*.27&&!e.crossings.some(S=>!e.bridges.includes(S)&&Math.abs(y-S)<=3))c[u]=68+M*.36,c[u+1]=97+M*.36,c[u+2]=95+M*.36;else{const S=a[(u&8191)>>>2]*h;c[u]+=M+S*7,c[u+1]+=M+S*9,c[u+2]+=M+S*5}}r.putImageData(l,0,0);const f=new sl(i);f.colorSpace=En,f.anisotropy=4;const d=new Xn(e.span,e.span,160,160);d.rotateX(-Math.PI/2);let p=d.attributes.position;for(let u=0;u<p.count;u++)p.setY(u,Ue(p.getX(u),p.getZ(u)));d.computeVertexNormals();const g=new of({map:f});for(const u of h2(d,160,160)){const m=new Zt(u,g);m.name="ground",m.receiveShadow=!0,ps.add(m)}ia=ps.children[0];const _=new Xn(e.span,e.span,48,48);_.rotateX(-Math.PI/2);const v=_.attributes.position;for(let u=0;u<v.count;u++)v.setY(u,Ue(v.getX(u),v.getZ(u)));os=new Zt(_,new yn({map:f,color:15392713})),Na.add(mu,os),vi=ul(),w2(e);for(const[u,m]of vi.parts){const x=new Map;for(const y of m){const M=y.matrix.elements,S=`${Math.floor(M[12]/32)}/${Math.floor(M[14]/32)}`;x.has(S)||x.set(S,[]),x.get(S).push(y)}for(const y of x.values()){const M=new Si(u,om,y.length);M.name=u===vu?"grass":"bridge",M.castShadow=u!==vu,M.receiveShadow=!0,y.forEach((S,T)=>{M.setMatrixAt(T,S.matrix),M.setColorAt(T,S.color)}),M.computeBoundingSphere(),_o.add(M),nc.push(M)}}_u(n)}const A2=2*Math.PI;function R2(n,e,t){const i=n/A2,r=Math.min(1,Math.max(0,e/.65)),s=Math.min(1,t),o=Math.max(0,t-1),a=.38-.12*s-.08*o,l=.19-.06*s-.08*o,c=(.5-.5*Math.cos(2*n))*r,h=.91-.37*s-.34*o+(.031-.022*o)*c,f=-.14*s-.08*o,d=r*(.07+.24*s)*(1-o);function p(g){const _=i+(g===1?0:.5),v=_-Math.floor(_),u=Math.max(0,2*v-1),m=v<.5?1-4*v:2*u*u*(3-2*u)-1,x=l*Math.sin(Math.PI*u)**2*r,y=g===1,M=(.485-(y?.035:.36)*s)*(1-o)+.124*o,S=(.065+(y?.24:-.08)*s)*(1-o)-.62*o,T=(y?.29:-.47)*s*(1-o)-1.04*o,C=(.49-.23*s)*(1-o)+.124*o,b=(.1+.04*s)*(1-o)-.62*o;return{kneeY:M+(C-M)*r+.66*x,kneeZ:S+(b-S+a*m*.6)*r+x*.46,footY:.095+x,footZ:T*(1-r)+(f-.82*o+a*m)*r,toe:.38*o+x*(.9-2*u)}}return{hip:h,back:f,lean:d,kneel:s,prone:o,leg:p}}const gf=.3,lm=.04,cm=.165,ic=gf/2;function C2(n,e,t,i,r){const s=Math.sin(i),o=Math.cos(i);function a(l,c){const h=e+l*o+c*s,f=t-l*s+c*o;return S2(h,f,n,Ue(h,f))}return(l,c,h)=>{const f=c+lm,d=a(l,f-ic),p=a(l,f+ic),g=-Math.atan2(p-d,gf),_=Math.abs(Math.sin(h))*ic+(Math.cos(h)-1)*(cm/2);return{lift:(d+p)/2-r-.045+_,pitch:h+g}}}const Zn=6,Or=10,Wa=(Zn+1)*(Or+1);function fd(n){const e=new un,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=Or;s++)for(let o=0;o<=Zn;o++){const a=Math.min(o,Zn-o),l=Math.min(s,Or-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<Zn&&s<Or){const h=r*Wa+s*(Zn+1)+o;i.push(h,h+Zn+1,h+1,h+1,h+Zn+1,h+Zn+2)}}return e.setAttribute("color",new It(t,4)),e.setAttribute("position",new Gn(new Float32Array(Wa*n*3),3).setUsage(Hg)),e.setIndex(i),e}function P2(n){let e=8,t=0;const i=new Zt(fd(e),new yn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r,s){if(t===e){const g=i.geometry;i.geometry=fd(e*=2),i.geometry.attributes.position.array.set(g.attributes.position.array),g.dispose()}const o=r.men[0],a=r.vehicle.kind,l=Math.sin(o.angle),c=Math.cos(o.angle),h=a==="heavy"?2.42:a==="scout"||a==="carrier"||a==="light"?1.76:2.08,f=a==="heavy"?3.8:a==="scout"||a==="light"?2.8:3.37,d=i.geometry.attributes.position;let p=t++*Wa;for(let g=0;g<=Or;g++)for(let _=0;_<=Zn;_++){const v=h*(2*_/Zn-1),u=f*(2*g/Or-1),m=o.x+v*c+u*l,x=o.z-v*l+u*c;d.setXYZ(p++,m,s(m,x)+.034,x)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*Zn*Or*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*Wa*3),r.needsUpdate=!0}}}function um(n,e,t=Wt.crossing){const i=Ue(n,e),r=sm-Math.abs(e);if(r<=-Ga/2)return i;let s=-1/0;for(const o of t.bridges)s=Math.max(s,Math.min(mf/2-Math.abs(n-o),r));return i+Math.max(0,rm-i)*Math.min(1,Math.max(0,.5+s/Ga))}function I2(n,e,t,i="armor",r=um){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,h=s?1.08:1,f=s?1.14:1,d=(o?1:l?1.04:a?1.06:1.19)*c,p=(o?1.4:a?1.6:l?1.9:2.16)*f,g=Math.sin(t),_=Math.cos(t),v=(D,U)=>r(n+D*_+U*g,e-D*g+U*_),u=[],m=[];let x=0,y=0,M=0;const S=p/3;for(let D=-3;D<=3;D++){const U=v(-d,D*S),k=v(d,D*S);u.push(U),m.push(k),x+=U+k,y+=k-U,M+=(U+k)*D}const T=x/14;y/=14*d,M/=56*S;const C=-Math.atan(M),b=Math.atan(y*Math.cos(C));for(const D of[-1,1]){const U=D<0?u:m;for(let k=0;k<7;k++){const V=U[k]-T-y*D*d-M*(k-3)*S;U[k]=Math.max(-.14,Math.min(.14,V/h))}}function E(D,U){const k=Math.max(0,Math.min(6,3+U*f/S)),V=Math.min(5,Math.floor(k)),W=D<0?u:m;return W[V]+(W[V+1]-W[V])*(k-V)}function A(D,U){const k=(1+Math.cos(U.angle))/2;if(k<1e-6)return;const V=(E(D,U.z+.1)-E(D,U.z-.1))/.2;U.y+=k*E(D,U.z),U.angle-=Math.atan(V)*k}return{y:T,pitch:C,roll:b,offset:E,flex:A}}function D2(n,e,t,i,r){return(n-t*1.19*i*e)/r}function fm(n,e,t,i){const r=2*n,s=Math.PI*e,o=2*(r+s);return{count:i,length:o,pitch:o/i,pose(a){let l=(a%o+o)%o;if(l<r)return{z:n-l,y:t-e,angle:0};if(l-=r,l<s){const h=l/e;return{z:-n-e*Math.sin(h),y:t-e*Math.cos(h),angle:h}}if(l-=s,l<r)return{z:l-n,y:t+e,angle:Math.PI};const c=(l-r)/e;return{z:n+e*Math.sin(c),y:t+e*Math.cos(c),angle:Math.PI+c}}}}const L2=fm(2.16,.47,.54,50),{count:U2,pitch:hd,pose:z2}=L2,ra=fm(1.73,.42,.46,42),Sr=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function N2(n,e,t,i,r=n.reload*uc/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-Sr(e/(Lr*.38)))*(1-Sr(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,h=s?1-Sr((e-.4)/(gs-.4))+Sr((e-gs)/(Cu-gs)):1,f=.2+(t-.148*a+.014*l-.2)*h,d=(i-.055*a-.027*n.kick)*h,p=Math.sin(c),g=Math.cos(c),_=1-Math.max(0,Math.min(1,r/uc)),v=(T,C)=>Sr((_-T)/(C-T)),u=(v(0,.15)-v(.81,1))*(1-a),m=(v(.18,.43)-v(.49,.74))*(1-a),x=(v(.04,.18)-v(.74,.9))*(1-a),y={x:-.05-.29*m,distance:.54-.235*m,up:-.09-.093*m,fresh:_>=.46||r<=0,lid:x};function M(T,C=0){return{y:f-T*p+C*g,z:d+T*g+C*p}}function S(T){const C=T>0,b=C?M(.26,-.105):M(.575+u*(y.distance-.575),-.063+u*(y.up+.063)),E={x:C?.11:.04+u*(y.x-.135-.04),...b},A=E.x-T*.2,D=E.y-t,U=E.z-i,k=Math.hypot(A,D,U),V=A/k,W=D/k,K=U/k,Y=T*(.55+.5*Sr(n.pose-1)),se=-1+.55*Sr(n.pose-1),he=V*Y+W*se,xe=Y-he*V,Le=se-he*W,at=-he*K,vt=Math.sqrt(Math.max(0,.343**2-k**2/4))/Math.hypot(xe,Le,at),it={x:T*.2+A/2+xe*vt,y:t+D/2+Le*vt,z:i+U/2+at*vt};return{hand:E,elbow:it}}return{y:f,z:d,lower:c,point:M,arm:S,box:y}}function F2(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/Lr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,f=Math.sin(n.angle),d=Math.cos(n.angle),p=Ue(n.x+c*d+h*f,n.z-c*f+h*d)-Ue(n.x,n.z)-.05,g=l+a*(p+.02-l);return{x:c,y:g,z:h,opened:a}}function Os(n,e=!1){const t=[],i=[],r=n[0].points.length;for(const a of n)for(const[l,c]of a.points)t.push(l,a.y,c);for(let a=0;a<n.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,h=a*r+(l+1)%r;i.push(c,c+r,h,h,c+r,h+r)}for(const a of[!1,!0]){const l=n[a?n.length-1:0],c=a?(n.length-1)*r:0,h=t.length/3;t.push(l.points.reduce((f,d)=>f+d[0],0)/r,l.y,l.points.reduce((f,d)=>f+d[1],0)/r);for(let f=0;f<r;f++){const d=c+f,p=c+(f+1)%r;i.push(...a?[h,p,d]:[h,d,p])}}const s=new un;s.setAttribute("position",new It(t,3)),s.setIndex(i);const o=e?s:s.toNonIndexed();return e||s.dispose(),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function O2(){return Os([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function k2(){return Os([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function B2(){const n=(e,t,i,r)=>({y:e,points:Array.from({length:16},(s,o)=>{const a=-Math.PI/2+o*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[t*c,l*(l>0?i:r)-.08]})});return Os([n(1.63,.87,.86,.95),n(1.89,1.12,1.09,1.19),n(2.28,1.01,.96,1.14),n(2.47,.77,.64,.94)],!0)}function H2(){return Os([{y:.61,points:[[-.64,-1.78],[.64,-1.78],[.82,-1.33],[.83,1.43],[.5,1.99],[-.5,1.99],[-.83,1.43],[-.82,-1.33]]},{y:1.03,points:[[-.71,-1.62],[.71,-1.62],[.92,-1.18],[.91,1.37],[.49,1.88],[-.49,1.88],[-.91,1.37],[-.92,-1.18]]},{y:1.46,points:[[-.48,-1.22],[.48,-1.22],[.65,-.92],[.64,.85],[.4,1.06],[-.4,1.06],[-.64,.85],[-.65,-.92]]}])}function G2(){return Os([{y:1.47,points:[[-.34,-.52],[.34,-.52],[.54,-.16],[.5,.36],[.28,.55],[-.28,.55],[-.5,.36],[-.54,-.16]]},{y:2.06,points:[[-.28,-.48],[.28,-.48],[.45,-.15],[.42,.33],[.24,.49],[-.24,.49],[-.42,.33],[-.45,-.15]]}])}function V2(){return Os([{y:1.58,points:[[-.65,-.68],[.56,-.68],[.72,.13],[.43,.78],[-.43,.78],[-.69,.19]]},{y:2.18,points:[[-.47,-.55],[.43,-.55],[.56,.12],[.32,.61],[-.33,.61],[-.51,.15]]}])}const rc=P2(Kt),Di=[new yi,new ol(.5,9,7),new wo(.46,.52,1,9),new al(.54,.023,5,26),O2(),k2(),B2(),H2(),G2(),V2()],W2=[Di[0],new ol(.5,6,4),new wo(.46,.52,1,5),new al(.54,.023,3,16),Di[4],Di[5],Di[6],Di[7],Di[8],Di[9]],hm=new rl,sc=new Hi,X2=new of,dm=new wp;let jt=!1;function sa(n,e,t){return sc.center.set(n,Ue(n,e)+1,e),sc.radius=t,hm.intersectsSphere(sc)}const Xa=Di.map((n,e)=>{let t=new Si(n,e===3?new yn:dm,2048);return t.castShadow=!1,t.frustumCulled=!1,Kt.add(t),t}),Ct=new qt,Ks=new qt,pm=new bt,dd=new Je;function N(n,e,t,i,r,s,o,a,l=0,c=0,h=0){Ks.position.set(t,i,r),Ks.scale.set(s,o,a),Ks.rotation.set(l,h,c,"YXZ"),Ks.updateMatrix();let f=Xa[n];if(f.count===f.instanceMatrix.count){const d=new Si(f.geometry,f.material,f.count*2);d.frustumCulled=!1,d.instanceMatrix.array.set(f.instanceMatrix.array),d.setColorAt(0,dd),d.instanceColor.array.set(f.instanceColor.array),d.count=f.count,Kt.remove(f),f.dispose(),Kt.add(d),f=Xa[n]=d}f.setMatrixAt(f.count,pm.multiplyMatrices(Ct.matrix,Ks.matrix)),f.setColorAt(f.count++,dd.setHex(e))}function br(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,h=a-r;N(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function q2(n,e){hm.setFromProjectionMatrix(pm.multiplyMatrices(Xt.projectionMatrix,Xt.matrixWorldInverse)),jt=Qt>54||Qt>30&&kp<=1;const t=jt&&yt.domElement.height/(Qt*.748)<16;Xa.forEach((i,r)=>{i.count=0,i.geometry=(jt?W2:Di)[r],r!==3&&(i.material=jt?X2:dm)}),rc.begin();for(const i of n)i.vehicle&&sa(i.men[0].x,i.men[0].z,5)&&(rc.add(i,mm),Y2(i,e.includes(i.id)));rc.finish();for(const i of n){if(!i.mortar||i.carrier!=null)continue;const r=q(i)[0];if(!r||!sa(r.x,r.z,3))continue;const s=i.mortar.setup>0,o=i.mortar.aim?Math.atan2(i.mortar.aim.x-r.x,i.mortar.aim.z-r.z):r.angle;Ct.position.set(r.x,Ue(r.x,r.z)+.06,r.z),Ct.rotation.set(0,o,0),Ct.updateMatrix();const a=Ae(i)===1?4870475:Ae(i)===2?5660987:6447174;if(s){N(2,a,0,.04,.65,.7,.09,.7),N(2,2962481,0,.56-r.kick*.05,.85,.15,1.15,.15,Math.PI/5);for(const l of[-1,1])br(a,.035,l*.42,.02,1.04,0,.65,.92);N(0,a,.64,.14,.5,.37,.28,.58)}else N(2,a,0,1.15,-.3,.16,1.12,.16,-.2),N(0,a,0,.95,-.44,.62,.09,.62,Math.PI/2)}for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=gs||!sa(r.x,r.z,1.65))){Ct.position.set(r.x,Ue(r.x,r.z)+.25,r.z),Ct.rotation.set(0,r.angle,0),Ct.updateMatrix(),N(0,3684658,.083,0,.43,.081,.104,.87),N(0,2698797,.083,0,.45,.15,.17,.48),N(0,6579007,-.05,-.09,.54,.18,.21,.26),N(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])br(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of q(i)){if(i.vehicle||!sa(r.x,r.z,1.65))continue;Ct.rotation.set(0,0,0,"XYZ");const s=r.port?.floor??Ue(r.x,r.z);Ct.position.set(r.x,s+.05,r.z),Ct.rotation.x=r.hit>0?-.13:0,Ct.rotation.y=r.angle,Ct.updateMatrix();const o=Ae(i)===1,a=Ae(i)===2;let l=a?7566922:o?5527894:8418375,c=a?4673330:o?3949380:4868657,h=3024159;const{prone:f,hip:d,back:p,lean:g,leg:_}=R2(r.phase,r.walk,r.pose),v=!jt&&!r.port&&r.hit<=0?C2(Oi,r.x,r.z,r.angle,s):void 0,u=i.retrieval&&r===i.men[i.gunner]&&i.setup<gs,m=!u&&i.mg&&i.strength>=2&&r===i.men[i.gunner],x=m&&!r.port&&f>.85&&i.setup>0,y=Math.sin(Math.PI*r.reload/2.6),M=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-gs)/.4):0,S=.14+f*1.14+g+M*(1-f)*1.14,T=d+.5*Math.cos(S),C=p+.5*Math.sin(S),b=m||u&&i.retrieval?.lifting&&i.setup>.4?N2(r,i.setup,T,C,i.beltTime,!!i.retrieval&&i.setup<Cu):void 0,E=b?.lower??(.5-.29*f)*y,A=b?0:.092*r.kick,D=b?.y??T,U=b?.z??C-A;e.includes(i.id)&&N(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const W of[-1,1]){const K=W===1,{kneeY:Y,kneeZ:se,footY:he,footZ:xe,toe:Le}=_(W),at=W*(.115+.09*f),vt=v?.(at,xe,Le),it=vt?.lift??0,Q=Y+it*.38;br(c,.2,W*.1,d,p,at,Q,se),br(c,.166,at,Q,se,at,he+it,xe),N(0,h,at,he+it,xe+lm,.17,cm,gf,vt?.pitch??Le);const ne=b?.arm(W),Me=K?.28:.61,Oe=ne?.hand.x??.077,Re=ne?.hand.z??C+Me*Math.cos(E)-A,nt=ne?.hand.y??T-Me*Math.sin(E)-.055,Jt=ne?.elbow.x??W*.3,z=ne?.elbow.y??T-.245-E*.16+.065*f,wt=ne?.elbow.z??C+(K?.04:.31);br(l,.174,W*.2,T,C,Jt,z,wt),br(l,.142,Jt,z,wt,Oe,nt,Re),!t&&(N(1,11765347,Oe,nt,Re,.13,.14,.15),N(0,5919029,.17*W,d+.105,p+.165,.146,.18,.09,S))}N(2,l,0,(d+T)/2,(p+C)/2,.505,.62,.37,S),t||N(2,h,0,d+.058,p,.51,.09,.39,S),N(0,c,0,T-.15*Math.cos(S)+.214*Math.sin(S),C-.15*Math.sin(S)-.214*Math.cos(S),.385,.41,.225,S);const k=T+.197-.068*f,V=C+.062+.139*f;if(N(1,11897960,-.025,k,V,.275,.37,.29),N(1,c,-.025,k+.13,V-.025,.406,.279,.413),t||N(2,c,-.025,k+.083,V,.42,.05,.445),!(u&&i.retrieval?.lifting)&&!(i.mortar&&r===q(i)[0])){if(N(0,m?3684658:5256479,.083,D-.43*Math.sin(E),U+.43*Math.cos(E),.081,.104,.87,E),b){if(!t){const Y=b.point(.26,-.09);N(0,3156e3,.083,Y.y,Y.z,.072,.16,.065,E-.16);const{y:se,z:he}=b.point(.8,-.025);N(0,2435362,.083,se,he,.128,.095,.087,E);for(const xe of[-1,1]){const Le=F2(r,xe,x?i.setup:0,se,he,E);br(2501414,.035,.083+xe*.032,se,he,Le.x,Le.y,Le.z),Le.opened>.5&&N(0,1514777,Le.x,Le.y,Le.z,.076,.034,.1)}N(0,1777180,.083,b.point(.99,.09).y,b.point(.99,.09).z,.034,.097,.041,E)}N(0,2698797,.083,b.point(.45).y,b.point(.45).z,.15,.17,.48,E);const W=b.box,K=b.point(W.distance,W.up);if(N(0,W.fresh?6579007:4736817,W.x,K.y,K.z,.18,.21,.26,E),!t){const Y=b.point(.66,.09),se=E+W.lid*1.12;N(0,4475202,.083,Y.y+.135*Math.sin(se),Y.z-.135*Math.cos(se),.155,.034,.27,se);const he=b.point(W.distance,W.up+.103);if(N(0,3685416,W.x,he.y,he.z,.19,.026,.27,E),W.fresh)for(let xe=0;xe<Math.min(4,i.belt);xe++){const Le=b.point(W.distance,W.up+.13+.013*xe);N(0,11766595,W.x-.055+.038*xe,Le.y,Le.z,.029,.03,.13,E)}}N(2,3684918,.083,b.point(.87,.022).y,b.point(.87,.022).z,.09,.54,.09,Math.PI/2+E)}N(2,2631202,.083,D+.022-.94*Math.sin(E),U+.94*Math.cos(E),.047,.48,.047,Math.PI/2+E)}}for(let i of Xa)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}const mm=(n,e)=>um(n,e,Oi);function Y2(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=Ae(n)===1,o=Ae(n)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,h=I2(t.x,t.z,t.angle,i.kind,mm);Ct.scale.setScalar(1),Ct.position.set(t.x,h.y+(i.kind==="light"?.03:.008),t.z),Ct.rotation.set(h.pitch,t.angle,h.roll,"YXZ"),Ct.updateMatrix();function f(){Ct.rotateY(i.turret-t.angle),r&&(Ct.rotateX(.18),Ct.rotateZ(.16)),Ct.updateMatrix()}function d(u,m,x){const y=t.phase-u*t.angle;for(let M=0;M<x;M++){const S=m+M*.22+(-y%.22+.22)%.22;N(0,l,u,.1+h.offset(u,S),S,.48,.15,.13)}}if(e&&!r&&N(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const u=s?.33:0;N(0,l,0,.62,0,1.73,.54,4.76),N(0,a,0,.92,-.6,2.1,.38,3.8),N(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),N(0,l,0,1.02,2.53,1.55,.61,.09);for(let m=-4;m<=4;m++)N(0,a,m*.16,1.04,2.59,.07,.53,.06);N(0,a,0,1.51,.94,2,.75,.19,-.36),N(0,a,0,1.39,-2.46,2.02,.92,.16,.12),N(0,l,0,1.13,-.98,1.89,.1,2.75);for(const m of[-1,1]){const x=m*1.04;N(0,a,x,1.42,-.75,.14,.95,3.55,0,m*u),N(0,l,m*.47,1.65,.99,.59,.13,.09,-.36),N(0,a,x,1.04,1.68,.56,.11,1.32),N(1,13547653,m*.79,1.31,2.31,.24,.21,.23),N(0,5654328,m*.68,1.24,-1.07,.42,.18,2.48),N(0,a,x*1.08,.96,-.84,.5,.1,3.07);for(const y of[.075,.78])N(0,c,x,y,-.85,.44,.14,2.78);jt||d(x,-2.18,13);for(const y of[-2,-1.41,-.82,-.23,.36,1.76]){const M=y>1?.97:.66,S=(y>1?.48:.42)+h.offset(m,y);N(2,c,x,S,y,M,.41,M,0,Math.PI/2),N(2,a,x+m*.22,S,y,M*.71,.05,M*.71,0,Math.PI/2),N(2,l,x+m*.26,S,y,.19,.07,.19,0,Math.PI/2),jt||N(0,l,x+m*.25,S+.16*Math.cos((t.phase-x*t.angle)*2/M),y+.16*Math.sin((t.phase-x*t.angle)*2/M),.04,.07,.07)}}if(!jt){for(const m of[-1,1]){N(0,l,1.14*m,1.55,.65,.045,.36,.15),N(0,a,1.06*m,1.89,-.75,.11,.08,3.55),N(0,l,m*.93,.93,-2.47,.15,.22,.12),N(0,8535085,m*.93,.99,-2.54,.12,.08,.05);for(let x=0;x<3;x++){const y=-1.98+x*.47;N(0,6709833,m*1.14,1.34,y,.21,.53,.42),N(0,l,m*1.26,1.33,y,.025,.54,.055),N(0,l,m*1.26,1.33,y,.025,.048,.42)}for(let x=0;x<8;x++)N(1,9932145,1.14*m,1.73,.79-x*.42,.044,.044,.044);N(0,l,m*.86,1.04,2.52,.11,.07,.29),N(2,l,m*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}N(2,l,-.94,2.69,-2.01,.028,1.93,.028),N(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const m of[-1,1])N(0,l,m*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let m=0;m<(i.riders??0);m++){const x=m%2?.63:-.63,y=-.31-.7*Math.floor(m/2);if(N(0,s?5527894:8418375,x,1.59,y,.43,.57,.45),N(1,11766377,x,1.9,y,.28,.31,.28),!jt){const M=Math.sign(x),S=s?5527894:8418375;for(const T of[-1,1])N(2,S,x-M*.14,1.61,y+T*.22,.15,.43,.15,0,-M*.49),N(2,4537904,x-M*.28,1.46,y+T*.11,.17,.42,.17,0,Math.PI/2);N(0,5849902,x-M*.22,1.82,y+.16,.065,.83,.09,-.22),N(2,l,x-M*.22,2.31,y+.05,.041,.32,.041,-.22),N(2,s?4014654:5461559,x,1.96,y,.43,.04,.43)}N(1,s?4014654:5461559,x,2.01,y,.42,.27,.42)}N(0,l,0,1.92,0,.09,.83,.09),f(),N(0,l,0,2.28,.08,.21,.19,.68),N(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&N(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const u=i.kind==="scout",m=u?1.39:1.55;N(0,l,0,.68,0,1.52,.62,3.8),o&&u?(N(7,a,0,0,0,1,1,1),N(0,l,0,1.37,.97,.58,.11,.06,-.48),jt||N(0,a,0,1.46,.93,.71,.045,.17)):o?(N(4,a,0,.17,0,.84,.88,.84),N(0,a,-.37,1.46,.93,.55,.1,.48,-.16),N(0,l,-.37,1.52,1.11,.24,.055,.08)):(N(0,a,0,m-.34,-.16,u?1.88:2.08,.67,3.58),N(0,a,0,m-.5,1.78,u?1.88:2.08,.86,.27,-.7),N(0,a,0,m-.37,-1.92,1.77,.62,.22,.38));for(const M of[-1,1]){const S=M*(u?1:1.06);if(o&&u)for(const C of[-1.28,1.28])N(0,a,S,.96,C,.48,.095,1.25);else N(0,a,S,1.01,0,.49,.11,4.14);if(!u)if(o&&!jt&&Qt<31){const C=t.phase-S*t.angle;for(let b=0;b<ra.count;b++){const E=ra.pose(b*ra.pitch+C);h.flex(M,E),N(0,i.tracks&&M===1&&b%10===0?6766375:l,S,E.y,E.z,.46,.1,ra.pitch*.88,E.angle)}}else{for(const C of[.04,.87])N(0,c,S,C,0,.46,.14,3.73);!o&&!jt&&d(S,-1.85,17)}const T=u?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const C of T){const b=u?.94:s||o?.82:.68,E=(u?.47:b*.5+.075)+h.offset(M,C),A=o&&u&&C>0&&!jt&&!r?e0(i,S):0,D=Math.cos(A),U=Math.sin(A),k=(V,W,K,Y)=>N(2,V,S+W*D,E,C-W*U,K,Y,K,0,Math.PI/2,A);if(k(c,0,b,.41),k(a,M*.217,b*.68,.055),k(l,M*.257,.22,.08),!jt)for(let V=0;V<4;V++){const W=2*(t.phase-S*t.angle)/b+V*Math.PI/2,K=M*.25,Y=.21*Math.sin(W);N(0,l,S+K*D+Y*U,E+.21*Math.cos(W),C-K*U+Y*D,.04,.054,.054,0,0,A)}}N(1,14863509,M*.74,m-.14,1.64,.18,.18,.15),N(0,l,M*.47,m+.02,1.11,.44,.07,.29),N(0,a,M*.93,m-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)N(0,l,0,m+.015,-1.05-M*.13,1.15,.048,.077);f();const x=o&&!u?.16:0;o&&u?(N(8,a,0,0,0,1,1,1),N(0,l,0,2.065,-.035,.54,.025,.64),N(0,l,0,m+.43,.49,.2,.18,.37)):o?(N(9,a,x,0,0,1,1,1),N(0,a,x,2.2,-.18,.72,.065,.68),N(0,l,x,m+.43,.69,.45,.32,.26),jt||N(2,l,x-.42,2.43,-.4,.027,.58,.027)):(N(2,l,0,m+.06,0,1.58,.14,1.58),N(u||!s?2:0,a,0,m+.43,0,1.47,.66,1.53),u?(N(2,c,0,m+.77,0,1.15,.045,1.18),N(1,a,.29,m+.84,-.15,.38,.32,.38),N(0,l,0,m+.94,.37,.11,.14,.95)):(N(2,l,.26,m+.79,-.26,.62,.11,.62),N(2,a,.26,m+.89,-.26,.58,.11,.58),N(0,a,0,m+.43,-.69,1.18,.54,.42)),N(2,l,-.56,m+1.24,-.39,.027,1.65,.027),N(0,l,0,m+.43,.75,.66,.42,.26));const y=o?u?.65:1.7:s?1.29:1.67;N(2,a,x,m+.43,.78+y/2-i.recoil,.13,y,.13,Math.PI/2),N(2,l,x,m+.43,.78+y-i.recoil,.15,.22,.15,Math.PI/2);return}const p=i.kind==="heavy",g=p&&!o,_=i.kind==="destroyer";p&&(Ct.scale.set(1.16,1.08,1.14),Ct.updateMatrix()),N(0,l,0,.78,0,2,.85,4.8),o?N(4,a,0,0,0,1,1,1):(N(0,a,0,1.23,-.12,2.56,.68,4.47),N(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let u of[-1,1]){let m=u*1.19;const x=D2(t.phase,t.angle,u,Ct.scale.x,Ct.scale.z),y=!jt&&Qt<31;if(N(0,c,m,.94,0,.54,.15,4.5),!y)N(0,c,m,.08,0,.54,.15,4.5);else for(let S=0;S<6;S++){const T=-2.16+.72*S,C=h.offset(u,T),b=h.offset(u,T+.72);N(0,c,m,.08+(C+b)/2,T+.36,.54,.12,Math.hypot(.72,b-C)+.008,-Math.atan2(b-C,.72))}let M=o?p?6:5:s?8:6;for(let S=0;S<M;S++){const T=-1.69+3.38*S/(M-1),C=o||g?.79:s?.48:.64;g&&(m=u*(S%2?1.25:1.13));const b=x*2/C,E=C*.5+.112+h.offset(u,T);if(N(2,c,m,E,T,C,.5,C,0,Math.PI/2),y)for(const A of[-1,1])N(0,l,m+u*.292,E+A*C*.26*Math.cos(b),T+A*C*.26*Math.sin(b),.04,.066,.066,b);N(2,a,m+u*.26,E,T,C*.76,.05,C*.76,0,Math.PI/2),N(2,l,m+u*.29,E,T,.19,.06,.19,0,Math.PI/2)}m=u*1.19;for(let S of[-1,1]){const T=.54+.5*h.offset(u,S*2.16);N(2,c,m,T,2.16*S,.97,.53,.97,0,Math.PI/2),N(2,a,m+.26*u,T,2.16*S,.74,.07,.74,0,Math.PI/2)}if(m=u*1.19,y)for(let S=0;S<U2;S++){const T=z2(S*hd+x);h.flex(u,T);const C=i.tracks&&u===1&&S%10===0;N(0,C?6766375:S%3===0?4933952:l,m,T.y,T.z,.606,.108,hd*.86,T.angle)}if(N(0,a,m,1.08,0,.66,.12,5.04),N(1,13942937,u*.93,1.43,2.18,.21,.21,.16),N(0,l,u*.97,1.64,-1.85,.42,.3,.59),g){N(2,l,.64*u,1.26,-2.46,.36,.95,.36),N(2,a,.64*u,1.76,-2.46,.41,.07,.41),N(0,a,u*1.49,1.06,0,.18,.32,4.52);for(let S=0;S<6;S++)N(0,l,u*1.59,1.06,-1.86+.74*S,.04,.25,.042)}else if(s)for(let S=0;S<4;S++)N(0,a,u*1.54,1,-1.58+S*1.03,.08,.95,1)}for(let u=0;u<8;u++)N(0,l,0,1.58,-1.19-u*.14,1.44,.045,.076);if(!jt&&Qt<31){const u=r?l:s?11903094:7502162;for(const m of[-1,1]){o||(N(2,l,m*.59,1.58,1.54,.64,.06,.65),N(2,a,m*.59,1.64,1.54,.59,.08,.61),N(0,u,m*.59,1.72,1.66,.25,.12,.15),N(0,c,m*.59,1.73,1.742,.18,.052,.025)),N(0,l,m*.93,1.55,2.18,.34,.043,.24),N(0,l,m*1.36,1.16,-.54,.25,.08,1.5);for(const x of[-1.12,-.07])N(0,u,m*1.36,1.23,x,.29,.066,.087);if(g){N(2,l,m*.45,1.63,-1.7,.78,.1,.78),N(2,a,m*.45,1.69,-1.7,.32,.08,.32);for(let x=0;x<5;x++)N(0,u,m*.45,1.69,-1.94+x*.12,.58,.04,.039)}}if(!s){N(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const m of[-1,1])N(2,4209198,.45*m,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&N(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){_||(N(0,l,-.48,1.37,1.84,.68,.065,.61,.59),N(0,a,-.48,1.41,1.81,.59,.055,.53,.59),N(0,l,-.48,1.6,1.61,.32,.1,.07,.59),N(1,l,.68,1.36,1.84,.23,.22,.24));for(const m of[-1,1]){N(2,a,m*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const x of[-1.97,-.67])N(2,l,m*1.23,1.51,x,.43,.055,.43,Math.PI/2);if(!jt)for(const x of[-1.73,-.91])N(2,l,m*1.23,1.51,x,.45,.045,.45,Math.PI/2)}if(_)N(0,a,0,1.93,.22,2.08,.82,2.7),N(0,a,0,2.01,1.52,2.02,.77,.22,-.34),N(0,l,-.55,2.37,-.32,.62,.08,.6),N(2,a,.53,2.4,-.3,.52,.08,.52),f(),N(1,l,0,2.03,1.45,.86,.76,.43);else{if(f(),N(p?6:5,a,0,0,0,1,1,1),p)N(2,l,-.43,2.48,-.45,.58,.19,.58),N(2,a,-.43,2.61,-.45,.62,.075,.62),N(2,a,.43,2.47,-.12,.54,.06,.54),N(1,a,0,2.03,.98,1.05,.7,.69);else{for(const m of[-1,1])N(2,l,m*.36,2.305,-.16,.51,.04,.55),N(2,a,m*.36,2.34,-.16,.46,.04,.49);N(0,a,0,2.02,.91,.88,.48,.33)}if(!jt){N(0,l,-.37,p?2.67:2.39,.17,.2,.12,.11),N(2,l,.47,p?2.48:2.3,-.56,.035,.47,.035);for(const m of[-1,1]){N(0,l,m*(p?1.01:.85),2.02,-.19,.04,.055,.63);for(const x of[-.46,.08])N(0,a,m*(p?1.01:.85),1.96,x,.06,.15,.055)}}}const u=p?3.8:_?3.55:2.85;if(N(2,a,0,2.03,1.14+u/2-i.recoil,p?.24:.18,u,p?.24:.18,Math.PI/2),p){const m=1.14+u-i.recoil;N(0,l,0,2.03,m+.1,.39,.31,.5);for(const x of[-1,1])for(const y of[-.04,.2])N(0,1316370,x*.198,2.03,m+y,.012,.17,.13)}else N(2,l,0,2.03,1.14+u-i.recoil,.23,.2,.23,Math.PI/2);N(2,1382163,0,2.03,1.14+u+(p?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),Ct.scale.setScalar(1);return}if(f(),N(2,l,0,1.66,0,1.92,.23,1.92),_){N(2,c,0,1.79,0,1.84,.08,1.88),N(0,a,0,2.1,.88,1.9,.84,.22,-.26),N(0,l,0,2,1.08,.88,.71,.45,-.14);for(const u of[-1,1])N(0,a,u*.94,2.08,-.07,.16,.83,1.93,0,u*.27),N(0,a,u*.54,2.15,-1.08,.92,.69,.48),N(0,l,u*.55,2.5,-1.09,.8,.05,.39),r||(N(1,4474930,u*.48,2.11,-.18,.53,.6,.45),N(1,11305823,u*.48,2.43,-.15,.29,.33,.3),N(1,4343857,u*.48,2.57,-.15,.41,.28,.43));N(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),N(2,l,-.65,2.77,-1,.06,.61,.06),N(0,l,-.65,3.05,-.7,.12,.14,1.28),N(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(g){N(2,a,0,2.07,0,2.12,.95,2.19),N(0,a,0,2.05,-1.1,1.88,.72,.57),N(0,l,0,2.44,-1.1,1.9,.045,.55),N(2,l,.48,2.6,-.42,.77,.24,.77),N(2,a,.48,2.76,-.42,.81,.11,.81),N(2,a,-.42,2.58,.04,.59,.08,.59),N(0,a,0,2.04,.93,1.66,.81,.45);for(let u of[-1,1])for(let m=-1;m<=1;m++)N(0,l,u*1.04,2.13,m*.24,.14,.55,.18);N(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),N(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else N(s?0:2,a,0,2,-.02,1.92,.85,2.19),N(0,a,0,2.02,-1.04,1.5,.69,.55),N(2,l,.48,2.44,-.31,.76,.2,.76),N(2,a,.48,2.58,-.31,.8,.12,.8),N(2,l,-.45,2.44,-.15,.57,.08,.57),N(2,l,-.79,3.01,-.73,.026,1.8,.026),N(0,l,0,2.01,1.02,.97,.6,.32);if(!jt&&Qt<31){if(_)for(const u of[-1,1]){N(0,l,u*.79,2.29,-.47,.15,.19,.66);for(let m=0;m<4;m++)N(2,11571797,u*.79,2.4,-.68+m*.137,.085,.12,.085)}else{const u=g?2.82:2.64,m=g?-.42:-.31;N(0,l,.48,u,m,.24,.078,.073);for(let x=0;x<8;x++){const y=x*Math.PI/4;N(2,a,.48+.338*Math.cos(y),u-.146,m+.338*Math.sin(y),.092,.147,.092)}}N(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let v=g?3.72:_?3.68:s?3.24:2.76;N(2,a,0,2,1+v/2-i.recoil,.18,v,.18,Math.PI/2),N(2,l,0,2,1+v-i.recoil,.23,.24,.23,Math.PI/2),N(2,1447446,0,2,1.13+v-i.recoil,.14,.03,.14,Math.PI/2),Ct.scale.setScalar(1)}function $2(n,e,t,i){let r=new Map,s=!1,o=!1,a;const l=yt.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&t(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let h=r.get(c.pointerId);if(!h)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const f=[...r.values()].find(d=>d!==h);if(f){let d=f.clientX,p=f.clientY,g=v=>Math.atan2(v.clientY-p,v.clientX-d),_=v=>Math.max(10,Math.hypot(v.clientY-p,v.clientX-d));dn(g(c)-g(h),_(h)/_(c))}else{if(!s&&Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY)<7)return;s=!0,Bt.add(bn(h.clientX,h.clientY).sub(bn(c.clientX,c.clientY))),dn()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&n(c.clientX,c.clientY),o=!1,t(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,t(),r.delete(c.pointerId),s=!0},l.onwheel=c=>dn(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>Bp(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&dn(c.key=="q"?-.15:.15)}}let ut=-1,ot=-1,Yt=!1,Mo=!0,fl=!1,We=Sd(),yo=0;am(We);const gm=q0();let I=new Du(We,0,1,Math.random,!0),ue=[0],sr=mc(),Ms=Pa(),Ve=!0,zn=!1,ci=gm.muted,Qs=gm.quality,Li=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button><button id="antiTank" hidden>ПТ</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const te=n=>document.getElementById(n),xa=te("menu");c2();a2(Q2);const eo=n=>n.vehicle?Qe(Ae(n),n.vehicle.kind).name:n.mortar?"Миномёт "+Cd[Ae(n)]:n.mg?"ПЛ"+(n.id-4):n.id<4?["А","Б"][n.id%2]:"П"+(n.id-4);function Mu(){const n=xu;Dy(Xe(We)),am(We),xu!==n&&Ro()}let qa=15;function vf(){Li&&I.winner<0&&Xp(I,ue,"auto",sr,Ms).catch(()=>{Lt="Автосохранение недоступно",pt=I.time+3})}function Po(){Ky(),on=void 0,Ya=void 0,lt=!1,ut=-1,ot=-1,Yt=!1,Mo=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])te(s).textContent=o;Ve=!0,xa.hidden=!1,xa.setAttribute("aria-labelledby","menuTitle"),xa.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${I.armies[I.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1 id="menuTitle">${I.winner<0?Li?"Пауза":"Переправа":I.winner===2?"Ничья":I.winner==I.player?"Победа":"Поражение"}</h1><p id="brief">${I.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(I.time)+" с боя · Выжило "+I.squads.filter(s=>s.team===I.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(I.supply?" бойцов · Захватов "+I.supply.teams[I.player].captured:" из 10")}</p><p id="mapBrief" hidden></p>${K0(I)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${ci?"Без звука":"Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${Li&&I.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${Li?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${Li&&I.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,te("help").onclick=Y0,qp(I,ue,sr,Ms,(s,o)=>{I=s,We=I.blocks,yo=I.revision,Mu(),hu(),te("cards").replaceChildren(),Pt=void 0,au(o.fog),Gr=-1,oo=0,ue=o.selected,sr=mc(o.groups),Ms=Pa(o.reports),Li=!0,zn=Ft=lt=!1,pt=0,te("group").className="",Bt.set(o.x,0,o.z),dn(o.yaw-ki,o.zoom/Qt),Vp(),qa=I.time+15,oc()});for(let[s,o]of[["side",I.armies[I.player]],["mode",W0(I)],["level",I.level],["quality",Qs]])te(s).selectedIndex=o;const n=te("mapSelect");n.value=I.worldId;const e=te("mode"),t=te("lesson");t.value=X0(I);const i=te("brief").textContent;function r(){const s=e.selectedIndex===4;if(n.disabled=s,s&&(n.value="crossing"),j2(),t.hidden=!s,te("level").hidden=s,t.parentElement.hidden=!s,te("level").parentElement.hidden=s,I.winner>=0)return;te("theatre").textContent="РУБЕЖ 1944",Li||(te("menuTitle").textContent=Wt[n.value].name);const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};te("brief").textContent=s?o[t.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+Qe(te("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=V0(te("side").selectedIndex,e.selectedIndex,Wt[n.value].allies);a&&(te("brief").textContent+=" "+a);const l=te("mapBrief");if(l.hidden=n.value==="crossing",n.value!=="crossing"){n.value==="valley"&&(te("brief").textContent=te("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода."));const c=Wt[n.value];l.textContent=c.description??(c.id==="valley"?"144 × 144 м · Два моста, центральный брод и шесть деревень.":"192 × 192 м · Три направления наступления и восемь деревень."),Wt[n.value].links&&[2,5].includes(e.selectedIndex)&&(te("brief").textContent="Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника."),Wt[n.value].river||(te("brief").textContent=te("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел"))}}te("side").onchange=te("level").onchange=r,e.onchange=t.onchange=n.onchange=r,r(),te("mute").onclick=()=>{ci=!ci,ci||hf(),Bf({quality:Qs,muted:ci}),te("mute").textContent=ci?"Без звука":"Звук вкл."},te("quality").onchange=()=>{Qs=te("quality").selectedIndex,Bf({quality:Qs,muted:ci}),hl()},te("new").onclick=()=>{hu(),We=ku(e.selectedIndex===4?"crossing":n.value),pt=0,Mu(),yo=0,I=ep(We,te("side").selectedIndex,te("level").selectedIndex,e.selectedIndex,t.value),qa=15,te("cards").replaceChildren(),Pt=void 0,au(),Gr=-1,oo=0,ue=[I.player*2],sr=mc(),Ms=Pa(),Li=!0,zn=!1,pt=0,Ft=lt=!1,te("group").className="",vm(I.player),oc()},te("resume")&&(te("resume").onclick=oc)}let In=innerWidth,Dn=innerHeight;function hl(){In=innerWidth,Dn=innerHeight;const n=Qs;Bp(J0(n,innerWidth,innerHeight,devicePixelRatio),n),Mo=!0}function vm(n){Bt.set(0,0,(n?-1:1)*(Xe(We).hub-4)),dn(.27+Math.PI*n-ki,46/Qt),Vp()}function j2(){Li||(We=ku(te("mode").selectedIndex===4?"crossing":te("mapSelect").value),I=ep(We,te("side").selectedIndex,te("level").selectedIndex,te("mode").selectedIndex,te("lesson").value),yo=I.revision,Mu(),ue=[I.player*2],Ms=Pa(),au(),Gr=-1,_a=0,te("cards").replaceChildren(),vm(I.player),Mo=!0)}function oc(){fl||(Ma=0,ya=performance.now(),$a=performance.now(),ci||Zy(),xa.hidden=!0,Ve=!1)}function xm(n){ut=-1,ot=-1,Yt=!1,I.armorCourse?.step===0&&n.id===I.armorCourse.unit&&(I.armorCourse.step=1),I.supplyCourse?.step===3&&n.id===I.supplyCourse.unit&&(I.supplyCourse.step=4),I.recoveryCourse?.step===0&&n.id===I.recoveryCourse.infantry&&(I.recoveryCourse.step=1),I.recoveryCourse?.step===4&&n.id===I.recoveryCourse.armor&&(I.recoveryCourse.step=5),I.transportCourse?.step===0&&n.id===I.transportCourse.infantry&&(I.transportCourse.step=1),I.tutorial===0&&!I.armorCourse&&!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse&&(I.tutorial=1,I.trainee=n.id),Ft=lt=!1,zn?ue.includes(n.id)&&ue.length>1?ue=ue.filter(e=>e!=n.id):ue.includes(n.id)||ue.push(n.id):ue=[n.id]}const Z2=new B;function sn(n,e=0){let t=Z2.set(n.x,Ue(n.x,n.z)+e,n.z).project(Xt);return O((t.x+1)*In/2,(1-t.y)*Dn/2)}let Kn=[],Pt,pd=0,Gr=-1,_a=0,md;function K2(){const n=I.side(I.player);I.time>=Gr&&(Cy(n,We,I.revision)&&(pd++,zi.needsUpdate=!0),Gr=I.time+.3);const e=I.contacts(I.player),t=j0(Ms,e,n,We,I.time);Kn=[...n,...e],ue=[...new Set(ue.map(M=>I.squads[M].carrier??M))].filter(M=>q(I.squads[M]).length),!ue.length&&n.length&&(ue=[n[0].id],Ft=lt=!1);for(const[M,S]of gd.entries()){const T=sp(I,sr[M]);if(S.hidden=!zn&&!T.length,S.hidden)continue;const C=(zn?T.length?"↻ ":"+ ":"")+(M+1);S.textContent!==C&&(S.textContent=C),S.title=(zn?"Назначить группу ":"Выбрать группу ")+(M+1),S.classList.toggle("active",T.length===ue.length&&T.every(b=>ue.includes(b)))}(I.time>=_a||md!==We||I.time<_a-.1)&&(f2(We,Kn,I.player,I.supply,I.annihilation,I.shells,t,ue,I.revision,pd),_a=I.time+.1,md=We);const i=I.armies.map(M=>M===1?"ГЕР":Sa[M]);I.annihilation?Pn(te("score"),"<span>"+i[I.player]+"　"+n.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-I.player]+"　видно "+e.length+"</span>"):I.supply||Pn(te("score"),`<span>${i[I.player]}　${Math.ceil(I.score[I.player])}</span><small>${Xe(We).river?"МОСТ":"УЗЕЛ"}　${I.zone==0?"◇":i[I.zone>0?0:1]+" "+Math.round(Math.abs(I.zone)*100)+"%"}</small><span>${Math.ceil(I.score[1-I.player])}　${i[1-I.player]}</span>`);const r=Kn.filter(M=>M.team!==I.player).flatMap(q);for(let M of n){let S="s"+M.id;if(!te(S)){let D=document.createElement("button");D.id=S,te("cards").append(D),D.onclick=()=>{if(!Ve){if(ue.includes(M.id)&&!zn){let U=re(M);Bt.set(U.x,0,U.z),dn()}xm(M)}}}let T=te(S),C=M.vehicle?[]:q(M).map(D=>kd(D,M.team,r,We)),b=C.filter(Boolean).length,E=C.filter(D=>D>=.5).length;T.classList.toggle("active",ue.includes(M.id));const A=String(ue.includes(M.id));if(T.getAttribute("aria-pressed")!==A&&T.setAttribute("aria-pressed",A),M.vehicle){const D=M.vehicle,U=[D.tracks?"Ходовая":"",D.engine?"Мотор":"",D.gun?"Орудие":""].filter(Boolean);T.title=U.length?"Повреждения: "+U.join(", ")+". Требуется ремонт.":"",Pn(T,eo(M)+(D.passenger!=null?" + "+eo(I.squads[D.passenger]):"")+(M.marchContact?" · Бой":"")+" · "+Math.ceil(M.men[0].hp)+"%"+(D.repair?" · Ремонт":D.traffic?" · Уступает":"")+'<i style="background:linear-gradient(90deg,#91caa2 '+M.men[0].hp+'%,#454b47 0)"></i>'+(U.length?'<small class="spirit faults">'+U.join(" · ")+"</small>":""));continue}Pn(T,eo(M)+(M.marchContact?" · Бой":"")+"　"+q(M).length+"/"+M.men.length+"　"+(M.house!=null?M.inside?"В доме":"К дому":M.boarding!=null?"Посадка":M.mortar?o0(I,M):M.stress>.5?"Подавлен":M.mg?q(M).length<2?"Один":M.retrieval&&M.setup<Cu?"Подбор":M.beltTime>0?"Лента "+Math.ceil(M.beltTime):Tu(M)?"Готов":M.setup>0?"Установка":"Перенос":M.bounding?"Рывок":M.morale<.38?"Дух низок":b?E?"Тяж. "+E+(b>E?" + "+(b-E):""):"Лёгк. "+b:q(M).some(D=>D.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+q(M).reduce((D,U)=>D+U.hp,0)/M.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(M.morale*100)+"%　Опыт "+M.xp+(Ea(M)?" · "+["","I","II"][Ea(M)]:"")+"</small>")}for(let M of[...te("cards").children])n.some(S=>"s"+S.id==M.id)||M.remove();$0(te("cards"),ue);const s=ue.length===1?I.squads[ue[0]]:void 0,o=te("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg||q(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==ut)&&(ut=-1),o.hidden||(o.textContent=ut>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",ut>=0||s?.vehicle?.facing!=null),zy(o.hidden?void 0:s,We,I.revision,In,Dn);const a=te("antiTank");if(a.hidden=!s||!Zd(I,s),(a.hidden||s?.id!==ot)&&(ot=-1),!a.hidden&&s){const M=Ou[Ae(s)],S=Math.ceil((s.nextAntiTank??0)-I.time),T=ot>=0?"Отмена":S>0?`ПТ · ${S} с`:"ПТ";a.textContent!==T&&(a.textContent=T),a.title=M+(I.supply?` · ${Fu} боеп.`:""),a.setAttribute("aria-label",ot>=0?"Отменить противотанковый приказ":a.title)}a.classList.toggle("active",ot>=0);const l=te("stance"),c=te("house");c.hidden=!s||!!s.mortar||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!wd(I,s),!c.hidden&&s&&(c.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),l.hidden=s?.house!=null||!s||!!s.vehicle||!!s.mortar||s.boarding!=null,!l.hidden&&s&&(l.textContent=["Поза · авто","С колена","Лёжа "+q(s).filter(M=>M.pose>1.8).length+"/"+q(s).length][s.stance],l.classList.toggle("active",s.stance>0));const h=te("bounds");h.hidden=l.hidden||!s||q(s).length<2,!h.hidden&&s&&(h.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",h.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.mortar&&!s.vehicle&&n.some(M=>M.vehicle?.kind==="carrier"&&M.vehicle.passenger==null);te("bomb").hidden=s?.house!=null||!s?.vehicle&&!s?.mortar&&!f||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&bs(Ae(s),s.vehicle.kind);const d=s?.mortar?"Навесной огонь":f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";te("bomb").textContent!==d&&(te("bomb").textContent=d),te("bomb").classList.toggle("ride",!!f&&!s?.vehicle),te("bomb").classList.toggle("active",lt||!!s?.vehicle?.aim||!!s?.mortar?.aim),te("bomb").title=s?.mortar?`${Ut.minimum}–${Ut.range} м · ${Ut.ammo} боеп. за мину · только видимая область`:"",te("repair").hidden=te("reverse").hidden=!s?.vehicle;const p=te("repair"),g=!!s?.vehicle?.repair;if(p.classList.toggle("active",g),s?.vehicle){const M=I.supply&&!g?Qa(I,I.player,"repair",s):"",S=I.supply?Jn.repair.fuel+" топлива":"Без затрат",T=g?"ремонт":M==="Нужна база или связанный сектор"?"К базе":M==="Ремонт не требуется"?"Не нужен":M==="Не хватает топлива"?"Нет топлива":M?"Недоступен":S,C=g?"Прервать ремонт"+(I.supply?". Топливо не возвращается":""):"Ремонт · "+S+". "+(M||"Машина остановится до завершения ремонта");Pn(p,(g?"Прервать":"Ремонт")+"<small>"+T+"</small>"),p.title=C,p.setAttribute("aria-label",C),p.dataset.unavailable=String(!!M)}if(te("reverse").classList.toggle("active",Ft&&!!s?.vehicle),te("hint").hidden=!!I.supply||Ve||I.time>5||Dn<450||!!s?.vehicle,te("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",By(In,Dn),I.tutorial>=0&&!Ve){na(O(In/2,80),In*.8,64);const M=te("lessonTarget");M.hidden||na(O(parseFloat(M.style.left),parseFloat(M.style.top)),155,60)}if(gd.some(M=>!M.hidden)){const M=te("squadsBar").getBoundingClientRect();na(O(M.x+M.width/2,M.y+M.height/2),M.width,M.height)}if(I.shells.some(M=>M.kind==="barrage"))for(const M of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const S=te(M).getBoundingClientRect();S.width&&S.height&&na(O(S.x+S.width/2,S.y+S.height/2),S.width,S.height)}for(const M of[0,1]){const S=I.shells.find(T=>T.kind==="barrage"&&T.team===M);if(S){const T=sn(S.from,.6);qy(M,O(T.x,T.z-32))}}for(const M of Kn)if(M.vehicle){const S=re(M);Hy(sn(S,1.2),Math.min(160,Dn*3.1/Qt))}const _=ue.length===1?I.squads[ue[0]]:void 0,v=_?.team===I.player?op(_)?.pending:void 0,u=v&&sn(v.goal),m=u&&u.x>=65&&u.x<=In-65&&u.z>=65&&u.z<=Dn-80,x=ot>=0?I.squads[ot]:void 0,y=x&&!el(I,x);Pn(te("tags"),(Co.size?[...Kn].sort((M,S)=>+!!S.vehicle-+!!M.vehicle):Kn).map(M=>{const S=Wy(M.id,sn(re(M),M.inside?6.5:M.vehicle?3.3:2.25),!!M.vehicle);if(!S)return"";const T=y&&M.vehicle&&Kd(I,x,M);return`<div class="tag ${M.team!=I.player?"enemy":ue.includes(M.id)?"sel":""}${T?" antiTankTarget":""}" style="left:${S.x}px;top:${S.z+13}px">${eo(M)}　${M.vehicle?Math.ceil(M.men[0].hp)+"%":q(M).length}</div>`}).join("")+t.map(M=>{const S=sn(M,1.5);if(S.x<16||S.x>In-16||S.z<64||S.z>Dn-58)return"";const T=Math.min(1,(rp-I.time+M.time)/3);return`<div class="memory ${M.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(S.x)}px;top:${Math.round(S.z)}px;opacity:${T.toFixed(1)}"><b>?</b></div>`}).join("")+(v&&m?`<div class="tag pendingOrder" style="left:${u.x}px;top:${u.z}px">${v.caption}</div>`:Pt&&!v?'<div class="tag" style="left:'+sn(Pt).x+"px;top:"+sn(Pt).z+'px">⌖</div>':""))}let Ya,on;function xf(n){return ue.length===n.length&&n.every((e,t)=>I.squads[ue[t]]===e)}function J2(){const n=te("slotsPreview");if(!on||Ve||!xf(on.squads)||Yt||ut>=0){on=void 0,Pn(n,"");return}const e=Kn.filter(s=>s.team!==I.player).flatMap(q);n.classList.toggle("multiple",on.squads.length>1);const t=Bd(on.squads,on.p,We,e,I.squads);if(Pn(n,t?.map(({dest:s,quality:o,squad:a})=>{const l=sn(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!t)return"Здесь нельзя построиться";const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(t.length-i-r)}let Ft=!1,lt=!1,Lt="",pt=0;te("turn").onclick=()=>{Ve||(ot=-1,Yt=lt=Ft=!1,ut=ut<0?ue[0]:-1,pt=0)};function Q2(){ut=-1,ot=-1,Yt=!0,lt=Ft=!1}te("antiTank").onclick=()=>{const n=ue.length===1?I.squads[ue[0]]:void 0;if(Ve||!n)return;if(ot===n.id){ot=-1;return}ut=-1,Yt=lt=Ft=!1,on=void 0;const e=el(I,n);if(e){Lt=e,pt=I.time+2.5;return}ot=n.id,pt=0};te("bomb").onclick=()=>{ut=-1,ot=-1,Yt=!1;const n=I.squads[ue[0]];if(!(!n||Ve)){if(n.mortar){lt=!lt,Ft=!1;return}if(!(n.vehicle?.kind==="scout"&&bs(Ae(n),"scout"))){if(!n.vehicle||n.vehicle.kind==="carrier"){lt=Ft=!1;const e=I.side(I.player).sort((i,r)=>P(re(i),re(n))-P(re(r),re(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of q(n))i.route=[];Lt="Посадка отменена"}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;Lt=Pu(I,t),Lt||(ue=[i],Lt="Отряд высажен")}else{const i=n.vehicle?e.find(r=>!r.vehicle&&r.boarding==null&&r.house==null):n;Lt=i?Ld(I,t,i)||"К машине · "+eo(i):"Нет свободного отряда"}pt=I.time+2.5;return}lt=!lt,Ft=!1}}};te("repair").onclick=()=>{ut=-1,ot=-1,Yt=!1;const n=I.squads[ue[0]];if(!(Ve||!n?.vehicle)){if(lt=!1,I.supply&&!n.vehicle.repair){const e=xn(I,I.player,"repair",n);e&&(Lt=e,pt=I.time+2);return}n.marchContact=void 0,ur(n),n.vehicle.facing=void 0,n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],Ft=lt=!1}};te("reverse").onclick=()=>{ut=-1,ot=-1,Yt=!1,lt=!1,Ft=!Ft};function _m(n,e,t=!1){const i=t?Kn.filter(r=>r.team!==I.player&&r.vehicle):Kn;return i.find(r=>{let s=uf.get(r.id);return s&&Math.abs(s.x-n)<(r.vehicle?43:25)&&Math.abs(s.z-e)<17})??i.find(r=>[sn(re(r),r.vehicle?3.6:2.6),...q(r).map(s=>sn(s,1))].some(s=>P(O(n,e),s)<22))}function Mm(n,e){if(on){const{squads:o,p:a}=on;!Ve&&xf(o)&&Bd(o,a,We,[],I.squads)&&(Of(o,a,We,I.squads),Pt=a,pt=0);return}if(Ve)return;if(ut>=0){const o=I.squads[ut];if(ut=-1,ot=-1,o.vehicle){D0(o,bn(n,e))?(xl(I,o.id,"hull",bn(n,e)),Pt=void 0,Lt="Разворот корпуса"):Lt="Укажите точку дальше от машины",pt=I.time+1.5;return}if(ba(o,bn(n,e))){o.marchContact=void 0,Mn(o);for(const a of q(o))a.route=[];o.goal=re(o),o.target=-1,Pt=void 0}else Lt=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",pt=I.time+2;return}if(Yt){const o=bn(n,e);ut=-1,ot=-1,Yt=!1,Lt=xn(I,I.player,"barrage",void 0,O(o.x,o.z))||"Батарея открывает огонь",pt=I.time+2;return}if(lt&&ue.length===1&&(I.squads[ue[0]].vehicle||I.squads[ue[0]].mortar)){const o=I.squads[ue[0]];if(lt=!1,o.mortar){Lt=fc(I,o,bn(n,e))||"Миномёт: огонь по области · Стоп для прекращения",Pt=o.mortar.aim,pt=I.time+3;return}P0(o,bn(n,e),We)?(Pt=o.vehicle.aim,xl(I,o.id,"fire",bn(n,e))):(Lt="Цель вне допустимой дальности",pt=I.time+2);return}const t=_m(n,e,ot>=0);if(ot>=0){const o=I.squads[ot],a=t&&I.squads[t.id],l=Jd(I,o,a);l||(ot=-1),Lt=l||`${Ou[Ae(o)]} · ${a?.vehicle?.engine?"двигатель повреждён":"машина поражена"}`,pt=I.time+2.5;return}if(t?.team===I.player){xm(t);return}let i=bn(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>Xe(We).bound)return;if(!t&&ue.length===1){const o=I.squads[ue[0]],a=We.find(l=>l.kind==="house"&&l.hp>0&&Mi(i,l));if(a&&!o.vehicle&&o.house==null){Lt=Au(I,o,a)||"К боковому входу",Pt=o.goal,pt=I.time+2;return}}const r=ue.map(o=>I.squads[o]);if(!t&&I.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){Pt=O(i.x,i.z);const o=ip(r,Pt,We,I.squads);Ft=lt=!1,o?(Lt="Машинам тесно. Выберите другую точку",pt=I.time+2.5):pt=0;return}if(!t&&I.tutorial<0&&Iu(r)){Pt=O(i.x,i.z),Of(r,Pt,We,I.squads),Ft=lt=!1,pt=0;return}const s=I.tutorial<0?bo(r,I.squads):[];for(let[o,a]of ue.entries()){let l=I.squads[a];if(t){if(l.mortar){Lt=fc(I,l,re(t))||"Миномёт: огонь по области",pt=I.time+2;continue}if(l.marchContact=void 0,l.vehicle&&(ur(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),Mn(l),l.target=t.id,l.mg&&!t.vehicle&&q(l).length>=2){const c=fr(l),h=q(t).find(f=>P(c,f)<Ja.range&&ht(c,f,We));if(h&&ba(l,h)){q(l).forEach(f=>f.route=[]),l.goal=re(l);continue}}P(re(l),re(t))<(l.vehicle?Qe(Ae(l),l.vehicle.kind).range-.5:t.vehicle?8:16)?q(l).forEach(c=>c.route=[]):(gt(l,re(t),We,!1,s),l.target=t.id)}else{if(I.tutorial<=1&&I.tutorial>=0&&!I.armorCourse&&!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse){const c=I.player?-1:1;l.byRush&&P(i,O(-6*c,6*c))<3.8?(I.tutorial=1,I.lesson=2,I.trainee=l.id):I.tutorial=2}pt=0,Pt=O(i.x,i.z),gt(l,O(i.x+3*o,i.z),We,l.byRush,s),l.vehicle&&(l.vehicle.reverse=Ft,Ft&&xl(I,l.id,"reverse",i))}}Ft=lt=!1}$2(Mm,(n,e)=>{if(on){if(Ve||!xf(on.squads)||Yt||ot>=0||ut>=0)return!1;const i=bn(n,e);return on.p=O(i.x,i.z),!0}if(Ve||ue.length!==1||!I.squads[ue[0]]?.vehicle&&!I.squads[ue[0]]?.mortar||!lt&&ut!==ue[0])return!1;const t=bn(n,e);return Ya=O(t.x,t.z),!0},()=>{Ya=void 0,on=void 0},(n,e)=>{const t=ue.map(r=>I.squads[r]);if(Ve||I.tutorial>=0||Yt||ot>=0||ut>=0||!Iu(t)||_m(n,e))return!1;const i=bn(n,e);return We.some(r=>r.hp>0&&r.kind==="house"&&Mi(i,r))?!1:(on={squads:t,p:O(i.x,i.z)},!0)});te("house").onclick=()=>{ut=-1,ot=-1;const n=I.squads[ue[0]];if(Ve||!n||n.vehicle||ue.length!==1)return;if(n.house!=null){Es(n,We);return}const e=wd(I,n);e&&(Lt=Au(I,n,e)||"К боковому входу",pt=I.time+2,Pt=n.goal)};te("bounds").onclick=()=>{const n=I.squads[ue[0]];if(!(Ve||!n||n.vehicle||ue.length!==1)){if(ut=-1,ot=-1,Yt=!1,n.bounding){Mn(n);return}n.byRush=!n.byRush,n.marchContact&&(n.marchContact.rush=n.byRush,n.marchContact.bounds=n.byRush),n.byRush||(pt=0),n.byRush&&I.tutorial<0&&(Lt="Укажите цель перебежек",pt=I.time+2)}};te("stance").onclick=()=>{ut=-1,ot=-1;const n=I.squads[ue[0]];Ve||!n||n.vehicle||ue.length!==1||(n.stance=(n.stance+1)%3)};function ym(n,e){if(Ve||I.winner>=0)return;const t=sp(I,e?ue:sr[n]);if(t.length){if(e)sr[n]=t,Lt="Группа "+(n+1)+" сохранена",pt=I.time+2;else{if(t.length===ue.length&&t.every(i=>ue.includes(i))){const i=t.map(r=>re(I.squads[r]));Bt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),dn()}ue=t,pt=0}ut=-1,ot=-1,Yt=Ft=lt=zn=!1,te("group").classList.remove("active")}}const gd=sr.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>ym(e,zn),te("squadsBar").append(t),t});addEventListener("keydown",n=>{Ve||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),ym(Number(n.key)-1,n.ctrlKey))});te("group").onclick=()=>{ut=-1,ot=-1,Yt=!1,Ve||(zn=!zn,Ft=lt=!1,Lt="Выберите отряды и номер · ↻ заменить",pt=zn?I.time+4:0,te("group").classList.toggle("active",zn))};te("stop").onclick=()=>{if(on){on=void 0;return}if(Yt||lt||ut>=0||ot>=0){lt=!1,ut=-1,ot=-1,Yt=!1;return}if(!Ve)for(let n of ue){Pt=void 0,I.squads[n].inside||Es(I.squads[n],We),I.squads[n].retrieval&&ri(I.squads[n]),Pd(I.squads[n]),I.squads[n].marchContact=void 0,Mn(I.squads[n]),I.squads[n].boarding=void 0,I.squads[n].target=-1,lt=Ft=!1;const e=I.squads[n].vehicle;e&&(ur(I.squads[n]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),q(I.squads[n]).forEach(t=>t.route=[])}};te("back").onclick=()=>{if(Ve)return;ut=-1,ot=-1,Yt=lt=Ft=!1,on=void 0,pt=0;const n=ue.map(t=>I.squads[t]),e=(I.player?-1:1)*(Xe(We).base-5);if(I.tutorial<0&&n.length>1&&n.some(t=>t.vehicle)){Pt=O(0,e),ip(n,Pt,We,I.squads,!0)&&(Lt="Часть техники ждёт свободного места",pt=I.time+2.5);return}for(const t of n)gt(t,O(t.id%2*4,e),We),t.forceMarch=!0};te("pause").onclick=()=>{Ve||Po()};function _f(){Ve||(pf([],!0,[],[],I.time),vf(),Po())}document.addEventListener("visibilitychange",()=>{document.hidden&&_f()});document.addEventListener("freeze",_f);window.addEventListener("pagehide",_f);yt.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),fl=!0,Ve||(vf(),Po()),pf([],!0,[],[],I.time)});yt.domElement.addEventListener("webglcontextrestored",()=>{fl=!1,Ro(),zi.needsUpdate=!0,Gr=-1,hl()});onresize=hl;hl();Po();ci||hf();let $a=performance.now(),oo=0,Ma=0,ya=$a,ac;function ai(n){const e=n?te(n):void 0;e!==ac&&(ac?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),ac=e,n?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function eS(){const n=te("lessonTarget");n.hidden=!0;const e=te("hint");if(e.classList.toggle("practice",I.tutorial>=0),te("hqLesson").hidden=!0,(Ve||!I.supplyCourse&&!I.transportCourse&&!I.recoveryCourse)&&ai(),Ve||I.tutorial<0)return;e.hidden=!1;const t=I.squads[ue[0]],i=I.player?-1:1,r=I.recoveryCourse;if(r){const l=r,c=I.squads[l.infantry],h=I.squads[l.armor],f=te("hq");if(l.step<9&&(!c.men.some(g=>g.hp>0)||!q(h).length)){ai(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const d=l.step<=3?c:h,p=ue.length===1&&t?.id===d.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(h.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(f.hidden=!0),l.step===0||l.step===4||l.step<9&&!p){f.hidden=!0,ai("s"+d.id),l.step>0&&l.step!==4&&(e.textContent=d===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(ai(l.step===3?f.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!f.hidden&&(te("hqLesson").hidden=!1,te("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&f.hidden){const g=wa(I,l.step===1?"infantry":"armor"),_=sn(g,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="К складу",n.style.left=Math.max(70,Math.min(In-90,_.x))+"px",n.style.top=Math.max(119,Math.min(Dn-184,_.z))+"px",n.onclick=()=>{Ve||ue.length!==1||ue[0]!==d.id||(gt(d,g,We),Pt=g,Bt.set(g.x,0,g.z+4*i),dn())}}return}const s=I.transportCourse;if(s){const l=I.squads[s.infantry],c=I.squads[s.carrier];if(!l.men.some(d=>d.hp>0)||!q(c).length){ai(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const d=ue.length===1&&t?.id===c.id;ai(d?"bomb":"s"+c.id),e.textContent=d?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const h=s.step<=2?l:c,f=ue.length===1&&t?.id===h.id;if(ai(s.step===0||!f&&s.step<6?"s"+h.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!f){e.textContent=h===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&f){const d=Id(I),p=sn(d);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Позиция",n.style.left=Math.max(70,Math.min(In-90,p.x))+"px",n.style.top=Math.max(119,Math.min(Dn-184,p.z))+"px",n.onclick=()=>{Ve||ue.length!==1||ue[0]!==c.id||(gt(c,d,We),Pt=d,Bt.set(d.x,0,d.z+4*i),dn())}}return}const o=I.supplyCourse;if(o){const l=o,c=te("hq");if(l.step===0&&!c.hidden&&(l.step=1),ai(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const h=te("hqLesson");h.hidden=!1,h.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!q(I.squads[l.unit]).length){ai(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const h=I.squads[l.unit];if(!h||!q(h).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(ue.length!==1||t?.id!==l.unit)ai("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const f=I.supply.nodes[3],d=sn(f,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Мост",n.style.left=Math.max(70,Math.min(In-90,d.x))+"px",n.style.top=Math.max(119,Math.min(Dn-184,d.z))+"px",n.onclick=()=>{Ve||ue.length!==1||ue[0]!==l.unit||(gt(h,f,We),Pt=f,Bt.set(f.x,0,f.z+4*i),dn())}}}return}const a=I.armorCourse;if(a&&a.step<7){if(I.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||ue.length!==1||t?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&ut===a.unit?"hull":a.step===3&&Ft?"reverse":a.step===5&&lt?"fire":void 0;if(c){const h=no(I,c),f=sn(h);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",n.style.left=Math.max(70,Math.min(In-90,f.x))+"px",n.style.top=Math.max(119,Math.min(Dn-184,f.z))+"px",n.onclick=()=>{if(Ve||ue.length!==1||ue[0]!==a.unit)return;const d=sn(h);Mm(d.x,d.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(I.tutorial===1&&t){if(t.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(ue.length!==1||q(t).length<2)e.textContent="Выберите один полный отряд";else{const l=O(-6*i,6*i);t.id!==I.trainee&&(I.trainee=t.id,I.lesson=0),I.lesson===0&&t.stance===1&&(I.lesson=1),I.lesson===2&&P(re(t),l)<2.7&&!t.bounding&&(I.lesson=3);const c=I.lesson===3?4:I.lesson===2?3:t.byRush?2:I.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],I.lesson===2&&!t.bounding&&P(re(t),l)>=2.7&&(I.lesson=1),c===2||c===4){const h=c===2?l:O(0,0),f=sn(h,.6);n.hidden=!1,n.classList.toggle("wallTarget",c===2),n.textContent=c===2?"Стена":"Мост",n.style.left=Math.max(50,Math.min(In-76,f.x+(c===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(Dn-184,f.z))+"px",n.onclick=()=>{Ve||(gt(t,h,We,c===2),Pt=h,c===2?I.lesson=2:I.tutorial=2,Bt.set(h.x,0,h.z+4*i),dn())}}}return}e.textContent=I.tutorial===0?"1 / 6　Выберите карточку стрелков":I.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const Tr=new URLSearchParams(location.search).has("profile"),yu=[];Tr&&Object.assign(window,{frameCosts:yu});let vd=!0,xd=!1;function Su(n){if(fl||Ve&&!Mo&&!xd&&!Ly()){requestAnimationFrame(Su);return}const e=Tr?performance.now():0;for(Mo=!1,Ve||(oo+=Math.max(0,Math.min(.5,(n-$a)/1e3))),$a=n;oo>=.05;)I.step(),oo-=.05;!Ve&&I.time>=qa&&(qa=I.time+15,vf()),I.winner>=0&&!Ve&&Po(),Pt&&!ue.some(d=>I.squads[d].vehicle?.aim||I.squads[d].mortar?.aim||I.squads[d].vehicle?.traffic||I.squads[d].marchContact||q(I.squads[d]).some(p=>p.route.length))&&(Pt=void 0);const t=Tr?performance.now():0;let i=-1;I.revision!==yo&&(Ro(_u(We)),yo=I.revision,Tr&&(i=performance.now()-t),Gr=-1),n2(I.craters),K2(),l2(I,ue,sn,Ve),eS();const r=Z0(!Ve&&ue.length===1&&(lt||ut===ue[0])?I.squads[ue[0]]:void 0,lt,Ya,We,sn,I),s=J2();te("hint").classList.toggle("direction",ut>=0||ot>=0||lt||!!s),!Ve&&ut>=0?(te("hint").hidden=!1,te("hint").textContent=I.squads[ut].vehicle?"Укажите направление лобовой брони":"Коснитесь карты для поворота · 90° / 23 м"):!Ve&&ot>=0?(te("hint").hidden=!1,te("hint").textContent=I.time<pt?Lt:`${Ou[Ae(I.squads[ot])]} · выберите машину в пределах ${$d} м`):!Ve&&(Yt||lt||I.time<pt)&&(te("hint").hidden=!1,te("hint").textContent=Yt?"Укажите видимую точку · Стоп для отмены":lt?I.squads[ue[0]]?.mortar?`Видимая область · ${Ut.minimum}–${Ut.range} м · ${Ut.ammo} боеп. за мину`:"Ведите прицел · 3–"+Qe(I.squads[ue[0]]?.army??I.armies[I.player],I.squads[ue[0]]?.vehicle?.kind).range+" м":Lt),r&&(te("hint").textContent=r),s&&(te("hint").hidden=!1,te("hint").textContent=s);const o=Tr?performance.now():0,a=I.side(I.player),l=I.squads.filter(d=>d.vehicle&&!q(d).length&&(d.team===I.player||gi(d.men[0],a,We))),c=l.length?[...Kn,...l]:Kn;q2(c,ue),pf(I.shots.filter(d=>gi(d.from,a,We)),ci||Ve,I.shells.filter(d=>d.kind==="barrage"||gi(d.from,a,We)),c,I.time);const h=Tr?performance.now():0,f=Uy();xd=f,vd&&(vd=!1,window.dispatchEvent(new Event("game-ready"))),Tr&&!Ve&&yu.length<1e3&&yu.push([t-e,o-t,h-o,performance.now()-h,i,I.time,n,Number(f),Number(lu)]),Ma++,n-ya>=1500&&(te("fps").textContent=(Ma*1e3/(n-ya)).toFixed(1)+" кадр/с",Ma=0,ya=n),requestAnimationFrame(Su)}requestAnimationFrame(Su);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Автономная загрузка",n));
