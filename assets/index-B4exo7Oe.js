(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ta=["США","Германия","СССР"];function _e(n){return n.army??n.team}function hc(n,e){return n===2||e===(n===1?"heavy":"destroyer")}const Lm=["Южный склад","Северный склад","Брод З","Мост","Брод В"],Um=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],Xt={farmland:Pf("farmland",120,72),railway:Pf("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:Lm},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function Pf(n,e,t){const i=e-24,r=e===120?52:68;return{id:n,name:n==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:n==="farmland",crossings:[-t,0,t],bridges:n==="farmland"?[-t,t]:[],allies:2,roads:[[0,-e+8,0,e-8],[-t,-i,-t,i],[t,-i,t,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-t,0,t,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-t-15,r],[t+15,-r],[-t+20,-r],[t-20,r],[-22,i-7],[22,-i+7],[-t-15,-22],[t+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-t,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:t,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:Um.map(([s,o])=>[s,o]),description:n==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const bd=new WeakMap,He=n=>bd.get(n)??Xt.crossing;function bs(n,e){return bd.set(n,typeof e=="string"?Xt[e]:e),n}const Us=(n,e)=>bs(e,He(n)),zm=n=>[{x:0,z:n.base},{x:0,z:-n.base}];class Nm{items=[];serial=0;get length(){return this.items.length}less(e,t){return e.value.f<t.value.f||e.value.f===t.value.f&&e.serial<t.serial}push(e){const t={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(t);r>0;){const s=r-1>>1;if(!this.less(t,i[s]))break;i[r]=i[s],r=s}i[r]=t}pop(){const e=this.items,t=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let s=r*2+1;if(s+1<e.length&&this.less(e[s+1],e[s])&&s++,!this.less(e[s],i))break;e[r]=e[s],r=s}e[r]=i}return t.value}}const k=(n,e)=>({x:n,z:e}),R=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Le(n,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(n*.19)*Math.sin(e*.22)+2*Math.exp(-((n+22)**2+(e-18)**2)/130))}function Ed(n,e,t=0,i=Xt.crossing){return i.river&&Math.abs(e)<2.7+t&&!i.crossings.some(r=>Math.abs(n-r)<=(i.bridges.includes(r)?3.4:3)-t)}function Td(n){let e=Le(n.x,n.z);for(const t of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Le(n.x+t*n.w/2,n.z+i*n.d/2));return e+.12}function wd(){let n=[];function e(t,i,r,s,o,a){n.push({kind:t,x:i,z:r,w:s,d:o,hp:a})}for(let t of[-1,1]){e("fence",14*t,20*t,8,.32,42),e("fence",-12*t,20*t,5,.32,42);for(let[i,r,s,o]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*t,r*t,s,o,300);for(let[i,r,s,o]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*t,r*t,s,o,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*t,r*t,1,1,65)}return n}const Si=(n,e,t=0)=>Math.abs(n.x-e.x)<e.w/2+t&&Math.abs(n.z-e.z)<e.d/2+t;function ct(n,e,t){const i=n.port,r=e.port,s=e.x-n.x,o=e.z-n.z;for(const h of t){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||i&&t[i.index]===h&&(e.z-n.z)*i.sign>0&&Math.abs(e.x-n.x)<3*Math.abs(e.z-n.z)||r&&t[r.index]===h&&(n.z-e.z)*r.sign>0&&Math.abs(n.x-e.x)<3*Math.abs(n.z-e.z))continue;const f=h.x-n.x,d=h.z-n.z,p=h.w/2,m=h.d/2;if(!s&&Math.abs(f)>=p||!o&&Math.abs(d)>=m)continue;const _=s?(f-Math.sign(s)*p)/s:0,v=s?(f+Math.sign(s)*p)/s:1,u=o?(d-Math.sign(o)*m)/o:0,g=o?(d+Math.sign(o)*m)/o:1;if(Math.max(0,_,u)<Math.min(1,v,g))return!1}if(Math.min(n.x,e.x)>-7||Math.max(n.z,e.z)<3)return!0;const a=Math.ceil(R(n,e)*2),l=Le(n.x,n.z)+1.5,c=Le(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(Le(n.x+f*s,n.z+f*o)>l+(c-l)*f)return!1}return!0}const If=new WeakMap,Fm=[];function Ja(n,e,t){if(t>2||e.length<12)return e;let i=If.get(e);if(!i||i.length!==e.length){const r=new Map;for(const s of e)for(let o=Math.floor((s.x-s.w/2-2)/6);o<=Math.floor((s.x+s.w/2+2)/6);o++)for(let a=Math.floor((s.z-s.d/2-2)/6);a<=Math.floor((s.z+s.d/2+2)/6);a++){const l=o+a*256;r.has(l)||r.set(l,[]),r.get(l).push(s)}i={cells:r,length:e.length},If.set(e,i)}return i.cells.get(Math.floor(n.x/6)+Math.floor(n.z/6)*256)??Fm}function _t(n,e,t=.32){return Math.max(Math.abs(n.x),Math.abs(n.z))<=He(e).bound&&!Ed(n.x,n.z,t,He(e))&&!Ja(n,e,t).some(i=>i.hp>0&&Si(n,i,t))}function Qa(n,e){return e.some(t=>R(t,n)<(t.clearance??.95))}function ur(n,e,t=[],i=.32,r){const s=Math.round(n.x),o=Math.round(n.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;const f=k(s+c,o+h);_t(f,e,i)&&!Qa(f,t)&&(!l||R(f,n)<R(l,n)||r&&R(f,n)===R(l,n)&&R(f,r)<R(l,r))&&(l=f)}if(l)return l}return n}function _i(n,e,t,i=.32,r=1/0){const s=p=>p.z*1024+p.x,o=ur(n,t,[],i),a=r===1/0?0:R(n,o);if(a>r)return[];e=ur(e,t,[],i);const l=new Nm,c=new Map,h=new Map([[s(o),a]]);let f=o;for(l.push({p:o,g:a,f:a});l.length;){const{p,g:m}=l.pop();if(!(m>h.get(s(p)))){if(R(p,e)<R(f,e)&&(f=p),R(f,e)<.72||i<1&&m>R(n,e)+22&&R(f,e)<6)break;for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++){const u=k(p.x+_,p.z+v),g=m+Math.hypot(_,v);r!==1/0&&g+R(u,e)>r||(h.get(s(u))??1/0)<=g||!_t(u,t,i)||_*v&&(!_t(k(p.x,u.z),t,i)||!_t(k(u.x,p.z),t,i))||(c.set(s(u),p),h.set(s(u),g),l.push({p:u,g,f:g+R(u,e)}))}}}let d=[];for(;c.has(s(f));)d.unshift(f),f=c.get(s(f));return R(n,o)>.42&&d.unshift(o),d}function km(n,e,t,i){const r=n.route.length>0&&!n.covering;n.fatigue=Math.min(1,Math.max(0,n.fatigue+i*(n.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const s=e.mg&&e.men[e.gunner]===n&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let o=0;if(e.inside)o=1;else if((e.mortar&&e.mortar.setup>0||e.atGun&&e.atGun.setup>0)&&!r)o=1;else if(r)o=e.stress>.27||e.stance!==0?.55:0;else if((s||e.stance||e.stress>.16||n.alert>0)&&(o=Ja(n,t,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&Si(n,c,1.25))?1:e.stance||(s||e.stress>.57?2:1),o===2)){const c=Math.sin(n.angle),h=Math.cos(n.angle);e.men.some(f=>f!==n&&f.hp>0&&Math.abs((f.x-n.x)*h-(f.z-n.z)*c)<.48&&Math.abs((f.x-n.x)*c+(f.z-n.z)*h)<1.85)&&(o=1);for(const f of[-1,-.5,.5])if(!_t(k(n.x+f*c,n.z+f*h),t,.22)){o=1;break}}n.alert=Math.max(0,n.alert-i);const a=i*(r?4:2.55+.28*Math.sin(n.phase));n.pose+=Math.max(-a,Math.min(a,o-n.pose))}function Ad(n){return(n.walk?.8:1)*(1-.085*Math.min(n.pose,1)-.165*Math.max(0,n.pose-1))}function Om(n){return 1.43-.37*Math.min(1,n)-.64*Math.max(0,n-1)}function so(n){return Om(n.pose)+(n.port?n.port.floor-Le(n.x,n.z):0)}function dc(n){return n.port?{...k(n.x,n.z),port:n.port}:k(n.x,n.z)}const Oi=9,el=79,Wn={min:.74,width:.55},Es=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],Bm=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],Gm=n=>n===1?"heavy":"destroyer",Ts=(n,e)=>e==="carrier"||n===2&&e==="scout",Hm={armor:Bm,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function Qe(n,e="armor"){return n===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:n===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:Hm[e][n]}const Au=n=>n==="scout"?40:30,Ve=n=>n==="heavy"?1.83:n==="destroyer"?1.59:n==="scout"?1.26:n==="light"?1.38:n==="carrier"?1.45:1.64,Rr={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4,mortar:4,atGun:5},Ru={atGun:{splash:1.4,damage:20,blast:32},mortar:{splash:3,damage:52,blast:48},heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},pi={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},bn=pi.spread+Ru.barrage.splash,Vm={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},Wm=1.2;function _l(n,e,t,i){const r=e-n;if(Math.abs(r)<1e-12)return n>t&&n<i?[-1/0,1/0]:[1,0];const s=(t-n)/r,o=(i-n)/r;return[Math.min(s,o),Math.max(s,o)]}function sr(n,e,t,i,r=()=>!1){const s=He(t);if(Math.max(Math.abs(e.x),Math.abs(e.z))>s.bound)return!1;if(s.river){const[f,d]=_l(n.z,e.z,-2.7-i,2.7+i),p=Math.max(0,f),m=Math.min(1,d);if(m>p+1e-10){const _=n.x+(e.x-n.x)*p,v=n.x+(e.x-n.x)*m;if(!s.crossings.some(u=>{const g=(s.bridges.includes(u)?3.4:3)-i;return Math.abs(_-u)<=g&&Math.abs(v-u)<=g}))return!1}}const o=Math.min(n.x,e.x),a=Math.max(n.x,e.x),l=Math.min(n.z,e.z),c=Math.max(n.z,e.z),h=Ja(k((n.x+e.x)/2,(n.z+e.z)/2),t,i+R(n,e)/2);for(const f of h){if(f.hp<=0||a<=f.x-f.w/2-i||o>=f.x+f.w/2+i||c<=f.z-f.d/2-i||l>=f.z+f.d/2+i)continue;const[d,p]=_l(n.x,e.x,f.x-f.w/2-i,f.x+f.w/2+i),[m,_]=_l(n.z,e.z,f.z-f.d/2-i,f.z+f.d/2+i);if(Math.min(1,p,_)>Math.max(0,d,m)+1e-10)return!1}return!r(n,e)}function Xm(n,e,t,i,r,s=()=>!1){for(;e.length&&R(n,e[0])<.19&&(!e[1]||sr(n,e[1],i,r));)e.shift();const o=Math.min(5,2.2+Math.abs(t)*.45);let a=0;for(let l=1;l<Math.min(e.length,7)&&!(R(n,e[l])>o);l++)a=l;for(let l=a;l>0;l--)if(sr(n,e[l],i,r,s)){e.splice(0,l);break}return e[0]}function qm(n,e,t,i,r=i){const s=Math.abs(t);return s>=1.4?0:Math.min(n*Math.cos(s)**2,Math.sqrt(8*Math.max(0,r-.02)),e*i/(2*Math.max(.05,Math.sin(s))))}function Ym(n,e){if(!e.length)return 0;let t=n,i=0;const r=e[0].x-n.x,s=e[0].z-n.z,o=Math.hypot(r,s);for(const a of e){const l=a.x-t.x,c=a.z-t.z,h=Math.hypot(l,c);if(i&&(l*r+c*s<=0||Math.abs(l*s-c*r)>.06*h*o))break;i+=h,t=a}return i}function $m(n,e,t){const i=t.x-e.x,r=t.z-e.z,s=Math.max(0,Math.min(1,((n.x-e.x)*i+(n.z-e.z)*r)/(i*i+r*r||1)));return Math.hypot(n.x-e.x-i*s,n.z-e.z-r*s)}function Rd(n="armor",e){const t=Vm[n];return e.kind==="fence"&&t>=1||e.kind==="tree"&&t>=2&&Math.max(e.w,e.d)<=Wm}const Df=new WeakMap;function dr(n,e="armor"){let t=Df.get(n);(!t||t.length!==n.length)&&(t={length:n.length,types:new Map},Df.set(n,t));let i=t.types.get(e);return i||(i=Us(n,n.filter(r=>!Rd(e,r))),t.types.set(e,i)),i}function Mi(n,e,t,i,r,s=1/0){const o=dr(t,i),a=_i(n,e,o,r,s),l=ur(n,o,[],r);if(R(n,l)>.19&&(!a.length||R(a[0],l)>.001)&&R(n,l)<=s&&a.unshift(l),a.length&&!sr(n,a[0],o,r-.12)){const c=a[0],f=[k(n.x,c.z),k(c.x,n.z)].find(d=>R(n,d)>.001&&sr(n,d,o,r-.12)&&sr(d,c,o,r-.12));f&&a.unshift(f)}if(s!==1/0){let c=n,h=0;for(const f of a)h+=R(c,f),c=f;if(h>s+1e-8)return[]}return a}function ca(n,e){if(!e)return n;const t=n.x-e.origin.x,i=n.z-e.origin.z;return k(t*e.forward.z-i*e.forward.x,t*e.forward.x+i*e.forward.z)}function jm(n,e){return k(e.origin.x+n.x*e.forward.z+n.z*e.forward.x,e.origin.z-n.x*e.forward.x+n.z*e.forward.z)}function Lf(n){const e=n.men[0],t=e.route.find(r=>R(e,r)>1)??e.route.at(-1);if(!t)return;const i=R(e,t);return i>.1?k((t.x-e.x)/i,(t.z-e.z)/i):void 0}function Ml(n,e,t){const i=n.men[0],r=Lf(n),s=n.vehicle;if(!r)return!1;const o=e.find(S=>{if(S===n||S.team!==n.team||!S.vehicle||S.vehicle.traffic||S.vehicle.repair||(S.vehicle.trafficDelay??0)>0||S.men[0].hp<=0)return!1;const T=S.men[0],C=Lf(S),b=R(i,T),E=Ve(s.kind)+Ve(S.vehicle.kind);return!!C&&b<E+3&&b>.1&&r.x*C.x+r.z*C.z<-.85&&((T.x-i.x)*r.x+(T.z-i.z)*r.z)/b>.85&&Math.abs((T.x-i.x)*r.z-(T.z-i.z)*r.x)<Math.min(Ve(s.kind),Ve(S.vehicle.kind))&&(n.goal.x-T.x)*r.x+(n.goal.z-T.z)*r.z>1});if(!o)return!1;const a=n.id>o.id?n:o,l=a===n?o:n,c=a.men[0],h=l.men[0],f=Ve(a.vehicle.kind),d=R(c,h),p={origin:k((c.x+h.x)/2,(c.z+h.z)/2),forward:k((c.x-h.x)/d,(c.z-h.z)/d)},m=e.filter(S=>S!==a&&S!==l&&S.team===n.team&&S.vehicle),_=Us(t,[...t,...m.map(S=>({x:S.men[0].x,z:S.men[0].z,w:2*(Ve(S.vehicle.kind)+.24),d:2*(Ve(S.vehicle.kind)+.24),kind:"hull",hp:1}))]),v=Math.ceil(f+Ve(l.vehicle.kind)+.7);let u,g=[],x=1/0;const y=S=>_t(S,dr(t,a.vehicle.kind),f)&&!e.some(T=>T.team===n.team&&!T.vehicle&&T.carrier==null&&T.men.some(C=>C.hp>0&&R(C,S)<f+.5))&&!m.some(T=>R(S,T.men[0])<f+Ve(T.vehicle.kind)+.3||T.vehicle.traffic&&R(S,T.vehicle.traffic.bay)<f+Ve(T.vehicle.kind)+.3);for(const S of[-1,1])for(const T of[4,8,12,16,20]){const C=jm(k(S*v,T),p);if(!y(C))continue;const b=Mi(c,C,_,a.vehicle.kind,f,28),E=b.at(-1);if(!E||!y(E)||R(E,C)>.5||b.some(P=>ca(P,p).z<-.1))continue;const I=b.length+R(c,C);I<x&&(u={...E},g=b,x=I)}if(!u)return a.vehicle.trafficDelay=1,!1;a.vehicle.traffic={other:l.id,lane:0,goal:{...a.goal},bay:u,sign:1,reverse:a.vehicle.reverse,phase:"back",elapsed:0,frame:p},c.route=g;const M=g[0]??u;return a.vehicle.reverse=(M.x-c.x)*Math.sin(c.angle)+(M.z-c.z)*Math.cos(c.angle)<0,n===l}function pr(n){const e=n.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function Uf(n,e,t){return Us(e,[...e,...t.filter(i=>i!==n&&i.team===n.team&&i.vehicle).map(i=>{const r=i.men[0],s=Ve(i.vehicle.kind);return{x:r.x,z:r.z,w:s*2,d:s*2,kind:"hull",hp:1}})])}function zf(n,e,t){pr(n),n.vehicle.recovery={...n.goal},n.men[0].route=t??Mi(n.men[0],n.goal,e,n.vehicle.kind,Ve(n.vehicle.kind))}function Km(n,e,t,i,r){const s=n.vehicle,o=n.men[0],a=Ve(s.kind),l=o.z>=0?1:-1,c=Math.ceil(a+Ve(e.vehicle.kind)+.7),h=r.filter(u=>u!==n&&u!==e&&u.team===n.team&&u.vehicle),f=Us(t,[...t,...h.map(u=>({x:u.men[0].x,z:u.men[0].z,w:2*Ve(u.vehicle.kind),d:2*Ve(u.vehicle.kind),kind:"hull",hp:1}))]),d=u=>h.some(g=>{const x=a+Ve(g.vehicle.kind)+.3;return R(u,g.men[0])<x||g.vehicle.traffic&&R(u,g.vehicle.traffic.bay)<x});let p,m=[],_=1/0;for(const u of[-1,1])for(const g of[5,7,9,11]){const x=k(i+u*c,l*g);if(d(x)||!_t(x,dr(t,s.kind),a))continue;const y=Mi(o,x,f,s.kind,a);if(R(y.at(-1)??o,x)>.5||y.some(S=>S.z*l<0))continue;const M=y.length+R(o,x);M<_&&(_=M,p=x,m=y)}if(!p)return!1;s.traffic={other:e.id,lane:i,goal:{...n.goal},bay:p,sign:l,reverse:s.reverse,phase:"back",elapsed:0},o.route=m;const v=m[0]??p;return s.reverse=(v.x-o.x)*Math.sin(o.angle)+(v.z-o.z)*Math.cos(o.angle)<0,!0}function Zm(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Ve(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(R(r.recovery,n.goal)>.1||R(s,n.goal)<.75?r.recovery=void 0:!s.route.length&&!n.marchContact&&!r.repair&&r.trafficDelay<=0&&(s.route=Mi(s,n.goal,Uf(n,t,e),r.kind,o),r.trafficDelay=1));const a=r.traffic;if(a){const p=e.find(m=>m.id===a.other&&m.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,R(n.goal,a.goal)>.1||!p||p.men[0].hp<=0||r.repair||a.elapsed>28)return zf(n,t),r.trafficDelay=2,!1;if(a.phase==="back"&&R(s,a.bay)<.4&&(a.phase="wait",s.route=[]),a.phase==="wait"){const m=ca(p.men[0],a.frame).z*a.sign>=ca(a.bay,a.frame).z*a.sign+Ve(p.vehicle.kind)-.1;if(a.retry<=0&&(m||!p.men[0].route.length)&&R(s,p.men[0])>o+Ve(p.vehicle.kind)+.3){a.retry=.35;const _=Mi(s,n.goal,Uf(n,t,e),r.kind,o),v=_.find(u=>Math.abs(ca(u,a.frame).z)<3);if(v&&(a.frame||Math.abs(v.x-a.lane)<3)&&R(_.at(-1)??s,n.goal)<.75)return zf(n,t,_),!1}return!0}return!1}if(e.find(p=>p.men[0].hp>0&&p.vehicle?.traffic?.other===n.id&&p.vehicle.traffic.phase==="back"))return!0;if(!s.route.length||r.repair||r.trafficDelay>0)return!1;if(Math.abs(s.z)>7)return Ml(n,e,t);const c=He(t).crossings.find(p=>Math.abs(s.x-p)<2);if(c==null)return Ml(n,e,t);const h=e.find(p=>p!==n&&p.team===n.team&&p.vehicle&&!p.vehicle.traffic&&(p.vehicle.trafficDelay??0)<=0&&!p.vehicle.repair&&p.men[0].hp>0&&p.men[0].route.length&&Math.abs(p.men[0].x-c)<2&&p.men[0].z*s.z<0&&s.z*n.goal.z<0&&p.men[0].z*p.goal.z<0&&(n.goal.z-s.z)*(p.goal.z-p.men[0].z)<0&&R(s,p.men[0])<o+Ve(p.vehicle.kind)+3);if(!h)return Ml(n,e,t);const f=n.id>h.id?n:h,d=f===n?h:n;return Km(f,d,t,c,e)?n===d:(f.vehicle.trafficDelay=1,!1)}const Jm=2.56,Cd=new WeakMap;function Nf(n,e,t){const i=Math.abs(t)<1e-5?0:e*Math.sign(t)/Math.max(.06,Math.abs(t));Cd.set(n,Math.max(-.25,Math.min(.25,i)))}function Qm(n,e){const t=Cd.get(n)??0;return Math.atan2(Jm*t,1-e*t)}function e0(n,e,t,i,r=!0,s=i){const o=e.vehicle,a=e.men[0];if(n.level!==2)return o.coverMove=void 0,!1;const l=t.filter(x=>x.vehicle&&Qe(_e(x),x.vehicle.kind).penetration>0),c=x=>l.some(y=>{const M=y.men[0],S=Ve(o.kind)+.4;return[x,k(x.x+S,x.z),k(x.x-S,x.z),k(x.x,x.z+S),k(x.x,x.z-S)].some(T=>ct(T,M,n.blocks))}),h=o.coverMove;if(h){if(!h.service&&h.until>n.time&&n.blocks[h.block]?.hp>0&&R(e.goal,h.point)<1.3&&s(h.point)&&!a.route.some(x=>n.shells.some(y=>y.kind==="barrage"&&y.age>0&&R(x,y.from)<bn+1))&&!c(h.point)&&(a.route.length||R(a,h.point)<1.5))return e.target=-1,!0;o.coverMove=void 0}if(!r||n.time<(o.coverAfter??0))return!1;const f=Qe(_e(e),o.kind),d=f.penetration*(Wn.min+Wn.width*.5),p=l.filter(x=>{const y=x.men[0],M=Qe(_e(x),x.vehicle.kind);return y.hp>f.damage&&R(a,y)<M.range+2&&ct(a,y,n.blocks)&&M.armor[zs(y,a)]>d}).sort((x,y)=>R(a,x.men[0])-R(a,y.men[0]))[0];if(!p)return!1;o.coverAfter=n.time+5;const m=n.blocks.map((x,y)=>({b:x,index:y})).filter(({b:x})=>x.kind==="house"&&x.hp>0&&R(a,x)<24).sort((x,y)=>R(a,x.b)-R(a,y.b)).slice(0,6),_=[];for(const{b:x,index:y}of m){const M=[];for(const T of[Ve(o.kind)+1.5,Ve(o.kind)+4])for(const C of[-1,0,1])for(const b of[-1,0,1])(C||b)&&M.push(k(x.x+C*(x.w/2+T),x.z+b*(x.d/2+T)));const S=R(x,p.men[0]);if(S>.1)for(const T of[1.5,4,7]){const C=Math.hypot(x.w,x.d)*.5+Ve(o.kind)+T;M.push(k(x.x+(x.x-p.men[0].x)*C/S,x.z+(x.z-p.men[0].z)*C/S))}for(const T of M){const C=k(Math.round(T.x),Math.round(T.z)),b=R(a,C);b<2||b>22||R(C,p.men[0])<8||c(C)||!s(C)||t.some(E=>!E.vehicle&&G(E).some(I=>R(C,I)<Oi+1.5))||_.push({point:C,block:y,cost:b+R(C,e.goal)*.15})}}_.sort((x,y)=>x.cost-y.cost);let v=0,u=!1;const g=_.slice(0,3).find(x=>{const y=Mi(a,x.point,n.blocks,o.kind,Ve(o.kind),24);if(!y.length||R(y.at(-1),x.point)>.1)return!1;let M=0,S=0,T=0,C=a.angle,b=a;const E=Math.cos(Math.atan2(y[0].x-a.x,y[0].z-a.z)-a.angle)<-.5;for(const I of y){const P=Math.atan2(I.x-b.x,I.z-b.z)+(E?Math.PI:0),U=Math.abs(un(P-C));if(C=P,T+=U/f.turn,U>.1&&S++,M+=R(b,I),b=I,R(I,p.men[0])<Math.min(R(a,p.men[0]),8)-.25||n.shells.some(O=>O.kind==="barrage"&&O.age>0&&R(I,O.from)<bn+1))return!1}return v=Math.max(8,4+M/(f.speed*(E?.53:1))+T+S*.6),u=E,M<=24&&v<=22});return g?(ht(e,g.point,n.blocks),o.reverse=u,o.coverMove={point:{...e.goal},block:g.block,until:n.time+v},o.coverAfter=n.time+v+10,!0):!1}function wa(n,e,t){const i=e.vehicle,r=G(e)[0];if(!n.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const s=r.hp<45||i.engine||i.tracks||i.gun;if(s&&!i.coverMove)return!1;const o=Qe(_e(e),i.kind),a=Ve(i.kind),l=dr(n.blocks,i.kind),c=n.shells.filter(g=>g.kind==="barrage"&&g.age>0).map(g=>g.from),h=g=>_t(g,l,a)&&!c.some(x=>R(g,x)<bn+1)&&!n.squads.some(x=>x!==e&&(x.vehicle?R(g,x.men[0])<a+Ve(x.vehicle.kind)+.3:G(x).some(y=>R(g,y)<a+.5))),f=g=>{if(!h(g))return!1;const x=Math.ceil(R(r,g)*2);for(let y=1;y<=x;y++){const M=k(r.x+(g.x-r.x)*y/x,r.z+(g.z-r.z)*y/x);if(!_t(M,l,a)||c.some(S=>R(M,S)<bn+1))return!1}return!0};if(e0(n,e,t,f,!s,h))return!0;if(s)return!1;const d=t.filter(g=>{const x=G(g)[0];if(!g.vehicle||!x||!ct(r,x,n.blocks)||R(r,x)>o.range+3)return!1;const y=Qe(_e(g),g.vehicle.kind);return y.penetration>0&&y.armor[zs(x,r)]<=o.penetration*(Wn.min+Wn.width)}).sort((g,x)=>R(r,g.men[0])-R(r,x.men[0]))[0];if(!d)return!1;const p=d.men[0],m=R(r,p),_=o.range-1;if(m<.1)return!1;let v,u=!1;if(m<_-2){const g=Math.min(6,_-m);v=k(r.x+(r.x-p.x)*g/m,r.z+(r.z-p.z)*g/m),u=!0}else m>o.range-.8&&(v=k(p.x+(r.x-p.x)*_/m,p.z+(r.z-p.z)*_/m));if(v&&f(v))(R(e.goal,v)>1.3||!r.route.length)&&ht(e,v,n.blocks),i.reverse=u;else{if(m>o.range)return!1;r.route=[],e.goal=k(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(p.x-r.x,p.z-r.z),e.target=d.id,!0}function Aa(n,e,t){return t.find(i=>i.vehicle&&R(ie(i),e)<Qe(_e(i),i.vehicle.kind).range&&ct(ie(i),e,n.blocks))}function Cu(n,e,t,i=[]){const r=[...i];for(const s of[-3,0,3])for(const o of[-3,0,3])r.push(k(e.x+s,e.z+o));return t.filter(s=>s.vehicle&&r.some(o=>R(ie(s),o)<Qe(_e(s),s.vehicle.kind).range&&ct(ie(s),o,n.blocks)))}function Pu(n,e,t){const i=e.fordTask;if(!i||!n.supply)return;const r=i.index>=5?Cu(n,n.supply.nodes[i.index],t,G(e))[0]:Aa(n,n.supply.nodes[i.index],t);if(r){const o=ie(r);i.last={...k(o.x,o.z),id:r.id,until:n.time+9};return}const s=i.last;s&&(s.until<=n.time||t.some(o=>o.id===s.id)||oi(s,n.side(e.team),n.blocks))&&(i.last=void 0)}function Ra(n){return n.xp>=12?2:n.xp>=5?1:0}function t0(n,e,t=!1){const i=n.men.filter(l=>l.hp>0).length,r=Math.max(0,n.strength-i);n.strength=i;const s=Ra(n),o=n.stress<.18&&!n.men.some(l=>l.hp>0&&l.alert>0),a=t?.085:o?n.inside?.05:.03:n.stress>.62?-.062:0;n.morale=Math.min(1,Math.max(0,n.morale-r*(.175-.025*s)+e*a)),n.stress=Math.max(0,n.stress-e*(t?.42:.095)*(1+.12*s)*(.72+.28*n.morale))}function n0(n){return(1+.045*Ra(n))*(.7+.3*n.morale)}function vn(n){n.byRush=!1,n.bounding=!1,n.leg=0;for(const e of n.men)e.covering=!1}function i0(n,e){const t=n.men.filter(r=>r.hp>0),i=t.filter(r=>r.route.length);if(!n.bounding||n.house!=null||n.boarding!=null||t.length<2||!i.length){vn(n);return}n.leg||(n.wave=0,t.forEach((r,s)=>r.fireteam=s%2)),(n.leg>=1.65||!i.some(r=>r.fireteam===n.wave))&&(n.wave=1-n.wave,n.leg=0),n.leg+=e;for(const r of t)r.covering=r.fireteam!==n.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&R(r,n.goal)>.1&&(r.angle=Math.atan2(n.goal.x-r.x,n.goal.z-r.z)))}function pc(n){return n.hp<=0?0:n.kind==="house"&&n.hp<=130||n.kind==="wall"&&n.hp<=60?1:2}function r0(n,e,t=108){for(const i of n.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const s=pc(i);i.hp=Math.max(0,i.hp-t*(1-r/3.4)),s!==pc(i)&&n.revision++}!Ed(e.x,e.z,0,He(n.blocks))&&(!He(n.blocks).river||Math.abs(e.z)>3.6)&&!n.craters.some(i=>R(e,i)<1.45)&&(n.craters.push(k(e.x,e.z)),n.craters.length>96&&n.craters.shift())}function tl(n,e,t){const i=Math.ceil(R(n,e)*6);for(let r=1;r<=i;r++){let s=r/i,o=k(n.x+s*(e.x-n.x),n.z+s*(e.z-n.z));if(t.some(a=>a.hp>0&&a.kind!=="fence"&&Si(o,a,.06))||Le(o.x,o.z)>Le(n.x,n.z)*(1-s)+Le(e.x,e.z)*s+1.4)return o}return k(e.x,e.z)}function Pd(n,e,t){const i=n.vehicle,r=n.men[0];if(!i||Ts(_e(n),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>He(t).bound)return;const s=tl(r,e,t),o=R(r,s);return{hit:s,distance:o,blocked:R(s,e)>.01,valid:o>=3&&o<=Qe(_e(n),i.kind).range}}function s0(n,e,t){const i=n.vehicle,r=n.men[0],s=Pd(n,e,t);if(!i||!s?.valid)return!1;const{hit:o}=s;return n.marchContact=void 0,pr(n),i.facing=void 0,i.coverMove=void 0,i.aim=o,i.repair=i.reverse=!1,n.target=-1,r.route=[],!0}function o0(n,e,t,i){const r=ie(e);let s,o=1/0;for(const a of n.blocks){if(a.kind!=="wall"||a.hp<=0||R(r,a)>8||R(a,i)>12)continue;const l=a.w>a.d?k(a.x,a.z+Math.sign(r.z-a.z)):k(a.x+Math.sign(r.x-a.x),a.z);if(!_t(l,n.blocks)||!ct(l,t,n.blocks)||R(l,t)>Es[_e(e)].range-1||fo(l,t,n.blocks)<.35)continue;const c=R(r,l)+R(l,i)*.4;c<o&&(s=a,o=c)}return s}function yl(n,e,t,i,r=!1){if(!n.level||!t.length||e.vehicle)return!1;const s=ie(e);let o,a=1/0;for(const h of t){const f=ie(h),d=R(s,f);if(d>(h.vehicle?8:15)||!G(e).some(m=>ct(m,f,n.blocks)))continue;const p=d+(h.vehicle?-5:G(h).length);p<a&&(a=p,o=h)}if(!o)return!1;const l=ie(o);if(!r&&n.time<e.holdUntil)return e.target=o.id,!0;if(!r&&(n.time<e.nextHold||R(s,i)<3.4))return!1;const c=o.vehicle?void 0:o0(n,e,l,i);if(c)ht(e,c,n.blocks);else{if(o.vehicle&&R(l,s)>7)return!1;for(const h of G(e))h.route=[];e.goal=s}return e.target=o.id,e.holdUntil=n.time+(c?6:3),e.nextHold=e.holdUntil+4,!0}function Id(n,e,t){const i=tl(e.men[0],t,n.blocks);return n.side(e.team).some(r=>r!==e&&!r.vehicle&&G(r).some(s=>R(s,i)<3.4))}function mc(n,e,t,i){if(!n.level||e.vehicle||e.mg||e.house!=null)return!1;const r=ie(e),s=e.team?-1:1;if(R(r,i)>13||r.z*s<-2)return!1;const o=G(e),a=o[0],l=t.filter(_=>{if(!_.vehicle)return!1;const v=_.men[0],u=Qe(_e(_),_.vehicle.kind).range;return R(v,i)<u&&ct(v,i,n.blocks)||o.some(g=>R(g,v)<u&&ct(g,v,n.blocks))});if(!l.length)return!1;const c=l.filter(_=>Qe(_e(_),_.vehicle.kind).armor[zs(_.men[0],a)]<el*(Wn.min+Wn.width)),h=c.find(_=>R(a,_.men[0])<=Oi&&ct(a,_.men[0],n.blocks));if(h&&a.cool<=.5){vn(e);for(const _ of o)_.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&R(a,c[0].men[0])<Oi+4&&R(i,c[0].men[0])<Oi-1)return!1;let f,d=-1/0;for(const _ of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const v of[14,18,22]){const u=k(Math.sign(i.x)*_,s*v);if(!_t(u,n.blocks,1.5))continue;const x=Math.min(...l.map(y=>{const M=y.men[0],S=R(M,u);return S+(ct(M,u,n.blocks)?S>Qe(_e(y),y.vehicle.kind).range?12:0:30)}))-R(u,r)*1.1;x>d&&(f=u,d=x)}if(!f)return!1;ht(e,f,n.blocks),e.regroupUntil=n.time+5;const p=i.x<0?2:4,m=n.supply?.nodes[e.team];return m?.owner===e.team&&!m.contested&&n.supply?.nodes[p].owner!==e.team&&o.length>=3&&e.fordTask?.index!==p&&(e.fordTask={index:p,until:n.time+22}),Pu(n,e,t),!0}function Ca(n,e,t,i,r="armor",s=n){const o=Ni(n,t,i,e,!1,s);return o.men=[{...o.men[0],x:t,z:i}],o.vehicle={kind:r,speed:0,turret:o.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},o}function un(n){return Math.atan2(Math.sin(n),Math.cos(n))}function ua(n,e,t){return n+Math.max(-t,Math.min(t,e-n))}function a0(n,e){const t=n.vehicle,i=n.men[0];return!t||i.hp<=0||R(i,e)<.75?!1:(n.marchContact=void 0,pr(n),t.coverMove=void 0,i.route=[],n.goal=k(i.x,i.z),n.target=-1,t.aim=void 0,t.reverse=t.repair=!1,t.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function l0(n,e,t,i){const r=n.vehicle,s=n.men[0],o=Qe(_e(n),r.kind),a=s.angle,l=r.kind==="scout"&&_e(n)===2;r.recoil=Math.max(0,r.recoil-i*1.6),s.hit=Math.max(0,s.hit-i),s.cool-=i,r.repair&&s.hit<=0&&Math.abs(r.speed)<.05&&(s.hp=Math.min(100,s.hp+i*4),s.hp>=100&&(r.tracks=r.engine=r.gun=r.repair=!1));const c=Zm(n,t,e,i),h=dr(e,r.kind),f=Ve(r.kind);let d=Xm(s,s.route,r.speed,h,f-.12,(g,x)=>t.some(y=>y!==n&&y.vehicle&&$m(y.men[0],g,x)<f+Ve(y.vehicle.kind)+.16)),p=0;if(!d&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(s.angle=ua(s.angle,s.angle+un(r.facing-s.angle),o.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(un(r.facing-s.angle))<1e-6&&(r.facing=void 0),d&&!c){const g=Math.atan2(d.x-s.x,d.z-s.z)+(r.reverse?Math.PI:0),x=un(g-s.angle);s.angle=ua(s.angle,s.angle+x,o.turn*i*(r.tracks?.42:1));const y=o.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);p=qm(y,o.turn*(r.tracks?.42:1),x,R(s,d),Ym(s,s.route))*(r.reverse?-1:1)}_e(n)===2&&r.kind==="destroyer"&&(r.turret=s.angle+Math.max(-.14,Math.min(.14,un(r.turret-s.angle)))),r.speed=ua(r.speed,p,i*(Math.abs(p)>Math.abs(r.speed)?2.2:6));const m=Math.sign(r.speed)*Math.min(Math.abs(r.speed*i),d?R(s,d):1/0),_=k(s.x+Math.sin(s.angle)*m,s.z+Math.cos(s.angle)*m),v=t.find(g=>g!==n&&g.vehicle&&R(g.men[0],_)<f+Ve(g.vehicle.kind)+.12&&R(g.men[0],_)<R(g.men[0],s));if(s.walk=0,!sr(s,_,h,f-.12)||v){if(r.speed=0,l&&Nf(r,0,0),++r.blocked>=6&&!n.marchContact){const g=v?Us(e,[...e,{...k(v.men[0].x,v.men[0].z),w:2*(Ve(v.vehicle.kind)+.24),d:2*(Ve(v.vehicle.kind)+.24),kind:"hull",hp:1}]):e;v&&(r.recovery={...n.goal}),s.route=Mi(s,r.traffic?.phase==="back"?r.traffic.bay:n.goal,g,r.kind,f),r.blocked=0}return[]}r.blocked=0;const u=[];if(Math.abs(m)>1e-4)for(const g of e)g.hp>0&&Rd(r.kind,g)&&Si(_,g,f-.12)&&(g.hp=0,u.push(g));return Object.assign(s,_),s.walk=Math.abs(r.speed),s.phase+=m,l&&Nf(r,s.angle-a,m),u}function zs(n,e){const t=Math.cos(Math.atan2(e.x-n.x,e.z-n.z)-n.angle);return t>.64?0:t<-.64?2:1}function Dd(n,e,t,i,r){const s=n.men[0],o=n.vehicle,a=Qe(_e(n),o.kind).armor[zs(s,e)];if(t*(Wn.min+r()*Wn.width)<a)return!1;s.hp=Math.max(0,s.hp-i),s.hit=.45,o.repair=!1;let l=r();return l<.14?o.engine=!0:l<.28?o.tracks=!0:l<.42&&(o.gun=!0),s.hp||(o.speed=0,s.route=[]),!0}const Ld=n=>Math.max(.1,n/55);function Ud(n,e,t=!1){const i=e.walk*(t?-1:1),r=Math.sin(e.angle)*i,s=Math.cos(e.angle)*i;let o=e;for(let a=0;a<3;a++){const l=Ld(R(n,o));o=k(e.x+r*l,e.z+s*l)}return o}function c0(n,e,t){const i=e.vehicle,r=e.men[0],s=Qe(_e(e),i.kind);if(i.repair)return;const o=Ts(_e(e),i.kind),a=_e(e)===2&&i.kind==="destroyer";let l,c,h=1/0,f;for(const v of n.side(1-e.team))for(const u of G(v)){if(o&&v.vehicle)continue;const g=R(r,u),x=g-(v.vehicle?18:0)-(v.id===e.target?40:0);g<s.range&&x<h&&ct(r,u,n.blocks)&&(h=x,f=u,l=u,c=v)}if(i.aim?f=i.aim:l&&!o&&l.walk>.1&&(f=Ud(r,l,(c?.vehicle?.speed??0)<0)),!f)return;const d=Math.atan2(f.x-r.x,f.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=d),i.turret=r.angle+Math.max(-.14,Math.min(.14,un(i.turret-r.angle))));const p=un(d-i.turret);if(i.turret=ua(i.turret,i.turret+p,s.slew*t*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,un(i.turret-r.angle)))),Math.abs(a?un(d-i.turret):p)>.07||r.cool>0)return;if(o&&c&&l){const v=fo(l,r,n.blocks),u=n.random()<(r.walk>.2?.24:.51)*(1-v)*Ad(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-v)),u&&(l.hp-=s.damage,l.hit=.16),n.shots.push({from:k(r.x,r.z),to:k(l.x,l.z),muzzle:1.98,chest:so(l)-.1,age:0,hit:u}),r.cool=s.delay*(i.gun?1.7:1);return}const m=(.012+r.walk*.012)*R(r,f);let _=k(f.x+m*(n.random()*2-1),f.z+m*(n.random()*2-1));if(!(!i.aim&&Id(n,e,_))){if(i.aim){if(r.walk>.1)return;_=i.aim,i.aim=void 0}_=tl(r,_,n.blocks),i.recoil=.37,r.cool=s.delay*(i.gun?1.7:1),n.shells.push({from:k(r.x,r.z),to:_,age:0,kind:i.kind,duration:Ld(R(r,_)),team:e.team,army:_e(e)}),n.shots.push({from:k(r.x,r.z),to:_,hit:!1,age:0,kind:"cannon"})}}function u0(n,e){const{from:t,to:i,team:r}=e,s=e.kind==="barrage"||e.kind==="mortar",o=Ru[e.kind??"armor"],a=e.kind==="atGun"?gr[e.army??n.armies[r]]:Qe(e.army??n.armies[r],s?void 0:e.kind);let l=!1;for(let h of n.squads)for(let f of G(h)){const d=R(f,i);h.vehicle?s&&d<(e.kind==="mortar"?2:pi.armorRadius)?(f.hp=Math.max(0,f.hp-Math.round(e.kind==="mortar"?6*(1-d/2):pi.armorDamage*(1-d/pi.armorRadius))),f.hit=.45,h.vehicle.repair=!1,e.kind!=="mortar"&&d<pi.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!s&&d<Ve(h.vehicle.kind)+.04&&(l=!Dd(h,t,a.penetration,a.damage,n.random)):d<o.splash&&ct(i,f,n.blocks)&&(f.hp-=(1-d/o.splash)*o.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=n.revision;r0(n,i,o.blast),n.shots.push({breakage:n.revision!==c,from:i,to:t,kind:l?"bounce":"impact",age:0,hit:!l})}function f0(n,e){const t=e.vehicle,i=e.men[0],r=e.team?-1:1,s=n.side(1-e.team).filter(l=>n.seen(l,e.team)),o=n.level>0&&i.hp<35&&n.side(e.team).length>1;if(wa(n,e,s))return;const a=o?k(0,r*(He(n.blocks).hub+3)):k(0,r*(n.side(e.team).length===1||n.time>42?1:7));if(o&&R(i,a)<3){t.repair=!0,i.route=[];return}R(e.goal,a)>1.2&&(ht(e,a,n.blocks),t.reverse=o),e.target=s.find(l=>l.vehicle)?.id??-1}const nl={range:23,damage:15,mag:24,delay:1.75},kr=1.6,gc=3.7;function mr(n){const e=n.men[n.gunner];return e?.hp>0?e:n.men.find(t=>t.hp>0)}function Iu(n){return n.setup>=kr&&n.beltTime<=0&&n.men[n.gunner]?.hp>0}function ai(n){if(n.retrieval){const e=n.men[n.gunner];e&&(e.route=[]),n.retrieval=void 0}n.setup=0,n.burst=0}function h0(n,e){if(!n.mg||(n.beltTime=Math.max(0,n.beltTime-e),n.retrieval&&!n.retrieval.lifting))return;const t=n.men.filter(s=>s.hp>0),i=mr(n),r=i?n.men.indexOf(i):-1;if(r!==n.gunner&&(ai(n),n.gunner=r),!i||t.length<2||n.carrier!=null||n.boarding!=null||n.bounding||t.some(s=>s.route.length||s.walk>.2)){ai(n);return}if(n.setup<kr){const s=i,o=n.axis-s.angle;s.angle+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e/Math.max(e,kr-n.setup))}return n.setup=Math.min(kr,n.setup+e),n.setup>=kr&&(n.retrieval=void 0),Iu(n)?i:void 0}const zd=Math.PI/4;function ws(n,e,t){const i=R(e,t);return i>0&&(t.x-e.x)*Math.sin(n)+(t.z-e.z)*Math.cos(n)>=i*Math.cos(zd)-1e-9}function Pa(n,e){const t=n.men.filter(a=>a.hp>0),i=mr(n);if(!i||!n.mg||t.length<2||n.carrier!=null||n.boarding!=null||!n.inside&&n.house!=null||R(i,e)<.25)return!1;const r=e.x-i.x,s=e.z-i.z;if(i.port&&(s*i.port.sign<=0||Math.abs(r)>=3*Math.abs(s)))return!1;const o=Math.atan2(r,s);return(n.retrieval||Math.cos(o-n.axis)<.999999)&&ai(n),n.axis=o,!0}function d0(n,e,t,i=nl.range){const r=[];for(let s=-32;s<=32;s++){const o=e+s*zd/32,a=Math.sin(o),l=Math.cos(o),c=f=>k(n.x+f*a,n.z+f*l);let h=i;if(!ct(n,c(h),t)){let f=0;for(let d=0;d<9;d++){const p=(f+h)/2;ct(n,c(p),t)?f=p:h=p}h=f}r.push(c(h))}return r}function Nd(n){return _e(n)===2&&n.vehicle?.kind==="destroyer"}function p0(n,e,t){const i=G(e),r=e.mg&&i.length>=2?mr(e):void 0;let s,o=1/0;for(const a of n.side(1-e.team))for(const l of G(a))for(const c of i){if(t&&c.cool>.2)continue;const h=c===r,f=e.vehicle?Qe(_e(e),e.vehicle.kind).range:h?nl.range:Es[_e(e)].range,d=R(c,l);if(e.vehicle&&a.vehicle&&Ts(_e(e),e.vehicle.kind)||d>=f||a.vehicle&&!e.vehicle&&(e.mg||c!==i[0]||d>Oi||Qe(_e(a),a.vehicle.kind).armor[zs(l,c)]>el*(Wn.min+Wn.width)))continue;const p=d-(a.id===e.target?e.vehicle?40:35:0)-(e.vehicle&&a.vehicle?18:0);p>=o||!ct(c,l,n.blocks)||e.vehicle&&!Ts(_e(e),e.vehicle.kind)&&Id(n,e,l)||(o=p,s={unit:a,point:l})}return s}function m0(n,e){const t=n.vehicle,i=n.men[0],r=e.point,s=Qe(_e(n),t.kind);if(Nd(n))return!0;const o=Math.abs(un(Math.atan2(r.x-i.x,r.z-i.z)-t.turret));if(o<.12)return!1;const a=o/(s.slew*(t.gun?.36:1)),l=e.unit.vehicle?.speed??r.walk,c=r.x+Math.sin(r.angle)*l*a-(i.x+Math.sin(i.angle)*t.speed*a),h=r.z+Math.cos(r.angle)*l*a-(i.z+Math.cos(i.angle)*t.speed*a);return Math.hypot(c,h)>s.range||Math.abs(un(Math.atan2(c,h)-t.turret))>o*1.45+.03}function Sl(n,e,t){const i=e.marchContact;i&&(ht(e,i.goal,n.blocks,i.bounds),e.byRush=i.rush,e.vehicle&&(e.vehicle.reverse=i.reverse),e.target=i.target,e.nextMarchFire=n.time+t)}function g0(n){if(!(n.tutorial>=0&&n.tutorial<3))for(const e of n.squads){if(e.atGun){e.marchContact=void 0;continue}if(e.mortar){e.marchContact=void 0;continue}if(e.bounding)continue;let t=e.marchContact;const i=G(e),r=e.vehicle;if(!i.length){e.marchContact=void 0;continue}if(t&&R(e.goal,t.goal)>.1){e.marchContact=void 0;continue}if(e.forceMarch||e.carrier!=null||e.boarding!=null||e.house!=null||e.retrieval||r?.repair||r?.aim){e.marchContact=void 0;continue}if(n.shells.some(a=>a.kind==="barrage"&&a.age>0&&i.some(l=>R(l,a.from)<bn+(r?.passenger!=null?6.5:0)))||n.time<e.regroupUntil||e.stress>.75||e.morale<.35||!!r?.coverMove||!!r&&i[0].hp<35){t&&Sl(n,e,.5);continue}if(r&&(r.traffic||n.squads.some(a=>a.vehicle?.traffic?.other===e.id))){e.marchContact=void 0,e.nextMarchFire=n.time+.5;continue}if(t)for(const a of i)a.route=[],a.walk=0;if(!t&&(!i.some(a=>a.route.length)||n.time<(e.nextMarchFire??0)))continue;if(t&&n.time>=t.until){Sl(n,e,.75);continue}if(t&&n.time<t.checkAfter)continue;const o=p0(n,e,!t);if(!o){t?(t.checkAfter=n.time+.2,n.time-t.lastSeen>=.35&&Sl(n,e,.15)):e.nextMarchFire=n.time+.2;continue}if(!t){if(r&&!m0(e,o)){e.nextMarchFire=n.time+.2;continue}if(!i.some(l=>l.cool<=.2)){e.nextMarchFire=n.time+.2;continue}t={goal:{...e.goal},bounds:e.bounding,rush:e.byRush,reverse:r?.reverse??!1,target:e.target,until:n.time+8,lastSeen:n.time,checkAfter:n.time+.2},vn(e);for(const l of i)l.route=[],l.walk=0;e.marchContact=t}if(t.lastSeen=n.time,t.checkAfter=n.time+.2,e.target=o.unit.id,r&&Nd(e))r.facing=Math.atan2(o.point.x-i[0].x,o.point.z-i[0].z);else if(!r&&e.mg){const a=mr(e);a&&!ws(e.axis,a,o.point)&&Pa(e,o.point)}}}const Fd=["81-мм M1","81-мм GrW 34","82-мм миномёт"],zt={minimum:10,range:44,setup:2.5,reload:5.5,ammo:3,spread:2.2,splash:Ru.mortar.splash};function v0(n,e,t,i,r){const s=Ni(n,e,t,i,!1,r);return s.men=s.men.slice(0,3),s.strength=3,s.mortar={setup:0,cooldown:0},s}function kd(n){n.mortar&&(n.mortar.setup=0,n.mortar.aim=void 0)}function wo(n,e,t){if(!e.mortar||n.winner>=0||!n.supply)return"Миномёт недоступен";if(!Number.isFinite(t.x+t.z)||Math.max(Math.abs(t.x),Math.abs(t.z))>He(n.blocks).bound)return"За границей карты";if(e.carrier!=null||e.boarding!=null||e.house!=null)return"Сначала высадите расчёт";if(G(e).length<2)return"Нужны два бойца";const i=R(G(e)[0],t);return i<zt.minimum?"Слишком близко":i>zt.range?"Вне дальности":oi(t,n.side(e.team),n.blocks)?e.stress>=.75?"Расчёт подавлен":n.supply.teams[e.team].ammo<zt.ammo?"Не хватает боеприпасов":"":"Нужна видимая область"}function vc(n,e,t){const i=wo(n,e,t);if(i)return i;e.marchContact=void 0,vn(e),e.target=-1,e.goal=ie(e);for(const r of G(e))r.route=[];return e.mortar.aim=k(t.x,t.z),""}function x0(n,e){const t=e.mortar;return G(e).length<2?"Нужны два бойца":e.boarding!=null?"Посадка":G(e).some(i=>i.route.length||i.walk>.2)?"Перенос":e.stress>=.75?"Подавлен":t.setup<zt.setup?"Установка "+Math.ceil(zt.setup-t.setup)+" с":t.aim?wo(n,e,t.aim)||(t.cooldown>0?"Заряжание "+Math.ceil(t.cooldown)+" с":"Огонь"):"Готов"}function _0(n,e,t){const i=e.mortar,r=G(e);i.cooldown=Math.max(0,i.cooldown-t);for(const f of r)f.hit=Math.max(0,f.hit-t),f.kick=Math.max(0,f.kick-t*5),f.reload=f===r[1]&&i.aim&&i.setup>=zt.setup?Math.min(2.6,i.cooldown):0;if(r.length<2||e.carrier!=null||e.boarding!=null||e.house!=null||r.some(f=>f.route.length||f.walk>.2)){i.setup=0;return}if(e.stress>=.75){i.setup=0;return}const s=e.men.indexOf(r[0]);if(e.gunner!==s&&(e.gunner=s,i.setup=0),i.setup=Math.min(zt.setup,i.setup+t),!i.aim||i.setup<zt.setup||i.cooldown>0||wo(n,e,i.aim))return;const o=r[0],a=n.random()*Math.PI*2,l=Math.sqrt(n.random())*zt.spread,c=He(n.blocks).bound,h=k(Math.max(-c,Math.min(c,i.aim.x+Math.cos(a)*l)),Math.max(-c,Math.min(c,i.aim.z+Math.sin(a)*l)));n.supply.teams[e.team].ammo-=zt.ammo,i.cooldown=zt.reload*(1+e.stress),o.angle=Math.atan2(i.aim.x-o.x,i.aim.z-o.z),o.kick=1,n.shells.push({kind:"mortar",army:_e(e),team:e.team,from:k(o.x,o.z),to:h,age:0,duration:1.8+R(o,h)/35}),n.shots.push({from:k(o.x,o.z),to:k(o.x,o.z),kind:"cannon",age:0,hit:!1,muzzle:.8})}function Du(n,e,t=n.contacts(e.team)){const i=G(e)[0];if(!i||e.carrier!=null||e.boarding!=null)return;if(t.find(h=>R(i,ie(h))<14)||G(e).length<2){const h=e.team?-1:1,f=k(i.x,Math.min(He(n.blocks).bound-2,Math.max(-He(n.blocks).bound+2,i.z+h*12)));!i.route.length&&_t(f,n.blocks)&&ht(e,f,n.blocks),kd(e);return}const s=t.filter(h=>!h.vehicle).flatMap(G).filter(h=>!wo(n,e,h)&&!n.side(e.team).some(f=>G(f).some(d=>R(d,h)<zt.splash+zt.spread))).sort((h,f)=>R(i,h)-R(i,f))[0];if(s){(!e.mortar.aim||R(e.mortar.aim,s)>2)&&vc(n,e,s);return}if(e.mortar.aim=void 0,i.route.length)return;const o=n.side(e.team).filter(h=>h!==e&&!h.mortar&&!h.atGun&&!h.mg&&h.carrier==null).sort((h,f)=>R(i,ie(h))-R(i,ie(f)))[0];if(!o)return;const a=ie(o),l=k(a.x,a.z+(e.team?-18:18));if(R(i,l)<6||!_t(l,n.blocks)||Math.max(Math.abs(l.x),Math.abs(l.z))>He(n.blocks).bound||t.some(h=>R(l,ie(h))<18))return;const c=_i(i,l,n.blocks);c.length&&R(c.at(-1),l)<1&&ht(e,l,n.blocks)}function Od(n){return k(0,n.player?-12:12)}function M0(n){const e=Ca(n.player,n.squads.length,0,n.player?-30:30,"carrier",n.armies[n.player]);n.squads.push(e),n.transportCourse={step:0,infantry:n.player*2,carrier:e.id},n.tutorial=0,n.level=0}function y0(n){const e=n.transportCourse;if(!e||e.step===0||e.step===6)return;const t=n.squads[e.infantry],i=n.squads[e.carrier],r=i.vehicle;if(!G(i).length||!t.men.some(o=>o.hp>0))return;e.step===1&&t.boarding===i.id&&(e.step=2),e.step===2&&(t.carrier===i.id?e.step=3:t.boarding==null&&(e.step=1));const s=Od(n);if(e.step===3||e.step===4){if(r.passenger!==t.id){e.step=1;return}e.step===3&&R(i.goal,s)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=R(i.men[0],s)<.8?5:3)}e.step===5&&r.passenger===t.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||R(i.men[0],s)>=.8)&&(e.step=3),e.step===5&&t.carrier==null&&r.passenger==null&&R(ie(t),s)<8&&(e.step=6,n.tutorial=2)}function oo(n,e){const t=n.player?-1:1,i=e==="hull"?k(-6,9):e==="reverse"?k(5,18):k(-2,11);return k(i.x*t,i.z*t)}function S0(n){const e=n.squads.find(i=>i.team===n.player&&i.vehicle),t=e.men[0];t.x=0,t.z=n.player?-14:14,e.goal=k(t.x,t.z),n.armorCourse={step:0,unit:e.id},n.tutorial=0,n.level=0}function bl(n,e,t,i){const r=n.armorCourse,s=t==="hull"?1:t==="reverse"?3:5;r?.unit===e&&r.step===s&&R(i,oo(n,t))<2&&r.step++}function b0(n){const e=n.armorCourse;if(!e||e.step===0||e.step===7)return;const t=n.squads[e.unit],i=t.vehicle,r=t.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const s=oo(n,"hull");e.step=Math.abs(un(Math.atan2(s.x-r.x,s.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=R(r,oo(n,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(n.shells.some(s=>s.team===n.player&&R(s.from,r)<1&&R(s.to,oo(n,"fire"))<2)?(e.step=7,n.tutorial=2):e.step=5)}}const xs=.62,Lu=1.06;function E0(n,e,t){if(!n.mg||n.retrieval||n.setup<=0||n.house!=null||n.boarding!=null||n.carrier!=null||n.bounding)return;const i=n.men[n.gunner];if(!i||i.hp>0||i.port)return;const r=n.men.filter(s=>s.hp>0);if(!(r.length<2||r.some(s=>s.route.length||s.walk>.2)))for(const s of r.sort((o,a)=>R(i,o)-R(i,a))){const o=R(i,s);if(o>3.5)break;const a=Math.max(1,Math.ceil(o/.15));let l=!0;for(let c=0;c<=a;c++){const h=k(s.x+(i.x-s.x)*c/a,s.z+(i.z-s.z)*c/a);if(!_t(h,e,.25)||t.some(f=>f.vehicle&&R(f.men[0],h)<1.85)){l=!1;break}}if(l){ai(n),n.gunner=n.men.indexOf(s),n.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},s.route=[k(i.x,i.z)];return}}}function T0(n,e){const t=n.retrieval;if(!t)return;const i=n.men[n.gunner];if(t.lifting||(t.left-=e),!i||i.hp<=0||n.men.filter(r=>r.hp>0).length<2||n.house!=null||n.boarding!=null||t.left<=0){i&&(i.route=[]),ai(n);return}if(R(i,t)>.16){(!i.route.length||t.lifting)&&ai(n);return}i.route=[],i.walk=0,t.lifting||(i.angle=t.angle),t.lifting=!0}function Bd(n,e){const t=ie(e);return n.blocks.filter(i=>i.kind==="house"&&i.hp>0&&R(t,i)<17).sort((i,r)=>R(t,i)-R(t,r))[0]}function Or(n,e){return k(n.x+e*(n.w/2+1),n.z)}function Uu(n,e,t){const i=n.blocks.indexOf(t);if(i<0||t.kind!=="house"||t.hp<=0||e.vehicle||e.mortar||e.atGun||e.carrier!=null||e.house!=null||!G(e).length)return"Вход недоступен";if(n.squads.some(l=>l.house===i&&G(l).length&&l.team===e.team))return"Дом занят";const r=ie(e),s=[1,-1].filter(l=>_t(Or(t,l),n.blocks)).sort((l,c)=>R(r,Or(t,l))-R(r,Or(t,c)))[0];if(!s)return"Вход закрыт";const o=Or(t,s),a=G(e).map(l=>_i(l,o,n.blocks));return a.some((l,c)=>R(l.at(-1)??G(e)[c],o)>1.3)?"Нет пути":(vn(e),e.mg&&ai(e),e.boarding=void 0,e.house=i,e.entry=s,e.goal=o,e.target=-1,e.deadline=n.time+30,G(e).forEach((l,c)=>l.route=a[c]),"")}function As(n,e,t){if(n.house==null)return;n.mg&&ai(n);const i=e[n.house],r=n.inside;n.house=void 0,n.inside=!1;const s=[];if(i&&t&&r){const o=t.x>i.x?1:-1;_t(Or(i,o),e)&&(n.entry=o)}for(const o of G(n))if(o.route=[],o.port=void 0,!(!r||!i))if(i.hp<=0)o.hp=Math.max(0,o.hp-36),o.hit=.4,n.stress=1,o.cool=Math.max(2,o.cool);else{const a=ur(Or(i,n.entry),e,s);s.push(a),Object.assign(o,a),o.cool=Math.max(1,o.cool)}n.goal=ie(n)}function Ff(n){for(const e of n.squads){if(e.house==null)continue;const t=n.blocks[e.house],i=G(e);if(!t||t.hp<=0||!i.length){As(e,n.blocks);continue}if(e.inside)continue;const r=i.every(s=>R(s,e.goal)<1.9);if(n.time>=e.deadline||r&&n.squads.some(s=>s.inside&&s.house===e.house&&G(s).length)){As(e,n.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((s,o)=>{const a=(o<3?1:-1)*(e.team?1:-1);s.port={index:e.house,sign:a,floor:Td(t)},s.x=t.x+[0,-1,1,-1,1][o]*.32*t.w,s.z=t.z+a*(t.d/2-.18),s.walk=0,s.route=[],s.angle=a>0?0:Math.PI,e.mg&&o===0&&(e.axis=s.angle),s.pose=1,s.cool=Math.max(s.cool,1.1)}),e.goal=ie(e))}}function w0(n,e,t,i){if(n.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return n.blocks[e.house].hp>130&&n.time<e.holdUntil&&(!e.inside||t.some(o=>G(e).some(a=>G(o).some(l=>R(a,l)<17&&ct(a,l,n.blocks)))))?!0:(As(e,n.blocks),e.nextHold=n.time+5,!1);if(!t.length||n.time<e.nextHold||e.stress>.6||G(e).length<3)return!1;const r=ie(e);if(R(i,r)<4.4)return!1;for(const[s,o]of n.blocks.entries()){if(o.kind!=="house"||o.hp<=130||R(o,i)>13||R(r,o)>8||![1,-1].some(c=>R(r,Or(o,c))<4.2))continue;const a=e.team?1:-1,l={x:o.x,z:o.z+a*(o.d/2-.18),port:{index:s,sign:a}};if(t.some(c=>!c.vehicle&&G(c).some(h=>R(l,h)<15&&ct(l,h,n.blocks)))&&!Uu(n,e,o))return e.holdUntil=n.time+9,e.nextHold=n.time+16,!0}return!1}function Gd(n,e,t){const i=Math.ceil(R(n,e)/.24);for(let r=1;r<i;r++){const s=r/i;if(!_t(k(n.x+(e.x-n.x)*s,n.z+(e.z-n.z)*s),t,.18))return!1}return!0}function Hd(n,e,t){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==t.team||!G(e).length||t.house!=null||t.vehicle||t.atGun||!G(t).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(n.squads.some(s=>s!==t&&s.boarding===e.id))return"Уже идёт посадка";if(t.stress>.75)return"Отряд подавлен";const r=e.men[0];return e.marchContact=void 0,r.route=[],e.goal=k(r.x,r.z),i.reverse=!1,ht(t,k(r.x,r.z),n.blocks),t.boarding=e.id,t.deadline=n.time+24,""}function zu(n,e){const t=e.vehicle;if(t?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,s=n.squads[t.passenger];if(!r&&(Math.abs(t.speed)>.1||i.route.length))return"Сначала остановитесь";const o=s.men.filter(c=>c.hp>0),a=[],l=n.squads.filter(c=>c!==e&&c!==s);for(let c=2.7;c<=6.5&&a.length<o.length;c+=.9)for(let h=0;h<20&&a.length<o.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,d=k(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!_t(d,n.blocks,.32)||!Gd(i,d,n.blocks)||a.some(p=>R(p,d)<.96)||l.some(p=>p.vehicle?R(p.men[0],d)<Ve(p.vehicle.kind)+.45:G(p).some(m=>R(m,d)<.88))||a.push(d)}return!r&&a.length<o.length?"Нет места для высадки":(delete t.passenger,delete t.riders,s.carrier=void 0,s.stress=r?1:Math.max(s.stress,.15),o.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),s.goal=ie(s),"")}function kf(n){for(const e of n.squads){if(e.boarding!=null){const r=n.squads[e.boarding],s=r?.vehicle;if(!s||!G(r).length||!G(e).length||s.passenger!=null||s.repair||n.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of G(e))a.route=[];continue}const o=r.men[0];if(Math.abs(s.speed)>.1||e.stress>.75||!G(e).every(a=>R(a,o)<4.3&&Gd(a,o,n.blocks)))continue;s.riders=G(e).length,s.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const t=n.squads[e.carrier],i=t.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&zu(n,t)}}function A0(n,e){const t=n.contacts(e),i=e?-1:1,r=He(n.blocks),s=n.side(e),o=s.find(a=>a.vehicle);for(const[a,l]of s.entries()){if(l.atGun){Ou(n,l,t);continue}if(l.mortar){Du(n,l,t);continue}const c=ie(l),h=p=>R(ie(p),c)-(p.vehicle&&l.vehicle?18:0)+(p.vehicle&&!l.vehicle?6:0),f=t.slice().sort((p,m)=>h(p)-h(m))[0],d=r.id==="crossing"?[k(0,i*2),k(0,-i*19),k(20,-i*23),k(23,0),k(20,i*24),k(0,i*28),k(-24,i*23),k(-23,0),k(-23,-i*22),k(-3,-i*30)]:[k(0,i*2),k(0,-i*r.hub),k(r.crossings[2],-i*(r.hub+6)),k(r.crossings[2],0),k(r.crossings[2],i*r.hub),k(0,i*(r.base-2)),k(r.crossings[0],i*r.hub),k(r.crossings[0],0),k(r.crossings[0],-i*r.hub),k(0,-i*r.base)];if(!(l.vehicle?.coverMove&&wa(n,l,t))){if(n.level>0&&Qe(n.armies[e]).penetration<Qe(n.armies[1-e]).penetration&&n.time<40&&l.vehicle&&c.z*i>-8&&(!f||R(c,ie(f))>Qe(_e(l),l.vehicle?.kind).range)){const p=k(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(R(l.goal,p)>1||!G(l)[0].route.length)&&ht(l,p,n.blocks);continue}if(f){if(wa(n,l,t))continue;l.target=f.id;const p=ie(f),m=l.vehicle?Qe(_e(l),l.vehicle?.kind).range:f.vehicle?9:Es[_e(l)].range,_=R(c,p),u=(!l.vehicle&&f.vehicle?G(l).slice(0,1):G(l)).some(g=>G(f).some(x=>R(g,x)<m&&ct(g,x,n.blocks)));if(!l.vehicle&&n.level>0&&a===1&&_>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const g=k(c.x<0?r.crossings[0]:r.crossings[2],-i*12);R(l.goal,g)>2&&ht(l,g,n.blocks);continue}if(n.level>0&&!l.vehicle&&a===0&&o&&n.time<23&&_>19&&(R(c,ie(o))>6||t.some(g=>g.vehicle&&g.men[0].hp>45))){for(const g of G(l))g.route=[];l.goal=c;continue}if(u&&_<m+1){for(const g of G(l))g.route=[];l.goal=c}else{const g=l.vehicle&&n.level>0&&n.time<80?k(p.x+(c.x-p.x)*.46,p.z+(c.z-p.z)*.46):p;(R(g,l.goal)>3||!G(l).some(x=>x.route.length))&&ht(l,g,n.blocks),l.target=f.id}}else G(l).some(p=>p.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),ht(l,d[l.patrol%d.length],n.blocks),l.patrol++)}}}function Ia(n,e){const t=n.player?-1:1;return e==="infantry"?k(-t,15*t):k(4*t,14*t)}function R0(n){const e=n.squads[n.player*2],t=n.squads[4+n.player],i=n.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=ie(e),t.men[0].hp=60,t.vehicle.engine=!0,n.recoveryCourse={step:0,infantry:e.id,armor:t.id,replacements:n.supply.teams[n.player].replaced,repairStarted:!1},n.tutorial=0,n.level=0}function Fo(n,e,t){return Ft(n.supply,n.player,n.player)&&e.carrier==null&&e.house==null&&!G(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&R(ie(e),Ia(n,t))<(t==="infantry"?1.8:.8)}function C0(n){const e=n.recoveryCourse;if(!e||!n.supply||e.step===9)return;const t=n.squads[e.infantry],i=n.squads[e.armor],r=i.vehicle;if(!(!t.men.some(s=>s.hp>0)||!G(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&R(t.goal,Ia(n,"infantry"))<1&&(e.step=2),e.step===2&&(Fo(n,t,"infantry")?e.step=3:G(t).some(s=>s.route.length)||(e.step=1)),e.step===3&&(Fo(n,t,"infantry")?G(t).length===t.men.length&&n.supply.teams[n.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&R(i.goal,Ia(n,"armor"))<1&&(e.step=6),e.step===6&&(Fo(n,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!Fo(n,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,n.tutorial=2;return}e.step=r.repair?8:7}}function P0(n){n.supplyCourse={step:0,firstNew:n.squads.length,unit:-1,enemyScore:n.score[1-n.player]},n.tutorial=0,n.level=0}function I0(n){const e=n.supplyCourse,t=n.supply;if(!e||!t||e.step===7)return;const i=t.teams[n.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const o=n.squads.find(a=>a.id>=e.firstNew&&a.team===n.player&&!a.vehicle&&!a.mg&&G(a).length);o&&(e.unit=o.id,e.step=3)}const r=n.squads[e.unit],s=t.nodes[3];!r||!G(r).length||(e.step===4&&R(r.goal,s)<2&&(e.step=5),e.step===5&&Ft(t,n.player,3)&&G(r).some(o=>R(o,s)<=4.4)&&(e.enemyScore=n.score[1-n.player],e.step=6),e.step===6&&(Ft(t,n.player,3)?n.score[1-n.player]<e.enemyScore-1&&(e.step=7,n.tutorial=2):e.step=5))}const Of=n=>Xt[n?.worldId??"crossing"].sites,si=n=>zm(Xt[n?.worldId??"crossing"]),Vd=4.4,Wd=30,ei={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},mortar:{men:140,ammo:0,fuel:0,time:14},atGun:{men:160,ammo:0,fuel:0,time:16},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function $r(n,e,t=-1){return{x:n,z:e,owner:t,progress:t===-1?0:t===0?1:-1,contested:!1}}function Bf(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function D0(n="crossing"){const e=Xt[n];return{worldId:n,nodes:e.sectors?.map((t,i)=>({...$r(t.x,t.z,i<2?i:-1),resource:t.resource}))??[$r(0,e.hub,0),$r(0,-e.hub,1),$r(e.crossings[0],0),$r(0,0),$r(e.crossings[2],0)],teams:[Bf(),Bf()]}}function Ft(n,e,t){const i=Xt[n.worldId??"crossing"].links;if(i){const o=new Set,a=[e];for(const l of a){const c=n.nodes[l];if(!(!c||c.owner!==e||c.contested||o.has(l))){o.add(l);for(const[h,f]of i){const d=h===l?f:f===l?h:-1;d>=0&&!o.has(d)&&a.push(d)}}}return o.has(t)}const r=n.nodes[e];if(r.owner!==e||r.contested)return!1;const s=n.nodes[t];return s.owner!==e||s.contested?!1:t===e||t>=2||n.nodes.slice(2).some(o=>o.owner===e&&!o.contested)}function Jn(n,e,t){return R(t,si(n)[e])<=6||n.nodes.some((i,r)=>Ft(n,e,r)&&R(i,t)<=Vd+1)}function fa(n,e){return Xt[n.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function Da(n,e){let t=1,i=.1,r=.08,s=0;return n.nodes.forEach((o,a)=>{if(Ft(n,e,a))if(a<2)t+=1.1,i+=.22,r+=.2;else{const l=fa(n,a);(!Xt[n.worldId??"crossing"].links||l==="victory")&&s++,t+=.4,i+=l==="ammo"?1.15:.28,r+=l==="fuel"?1.05:.19}}),{men:t,ammo:i,fuel:r,flags:s}}function Xd(n,e){const t=n.supply?.teams[e].queue;return n.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?Rr[r.vehicle.kind??"armor"]:r.atGun?Rr.atGun:r.mortar?Rr.mortar:r.mg?Rr.mg:Rr.infantry),0)+(t?Rr[t.unit]:0)}function il(n,e,t,i){if(!n.supply||n.winner>=0)return"Бой завершён";const r=n.supply.teams[e],s=ei[t];if(t==="heavy"||t==="destroyer"||t==="carrier"||t==="armor"||t==="mg"||t==="mortar"||t==="atGun"||t==="infantry"||t==="scout"||t==="light"){if((t==="heavy"||t==="destroyer")&&!hc(n.armies[e],t))return"Другая армия";if(r.queue)return"Штаб занят";if(Xd(n,e)+Rr[t]>Wd)return"Лимит армии";if(t!=="mg"&&t!=="mortar"&&t!=="atGun"&&t!=="infantry"&&n.side(e).filter(o=>o.vehicle).length>=2)return"Максимум две машины"}if(t==="replace"||t==="repair"){if(!i||i.team!==e||!G(i).length)return"Выберите подразделение";if(t==="replace"&&i.house!=null)return"Покиньте дом";if(t==="replace"&&(i.vehicle||G(i).length===i.men.length))return"Нужен неполный отряд";if(t==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(!Jn(n.supply,e,ie(i)))return"Нужна база или связанный сектор"}return t==="barrage"&&(r.nextBarrage??0)>n.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-n.time)+" с":t==="rally"&&r.nextRally>n.time?"Связь восстанавливается":t==="drill"&&r.trained?"Подготовка завершена":r.men<s.men?"Не хватает резервов":r.ammo<s.ammo?"Не хватает боеприпасов":r.fuel<s.fuel?"Не хватает топлива":""}function cn(n,e,t,i,r){const s=il(n,e,t,i);if(s)return s;const o=n.supply.teams[e],a=ei[t];if(t==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>He(n.blocks).bound||!oi(r,n.side(e),n.blocks))return"Нужна видимая цель";o.nextBarrage=n.time+pi.cooldown,o.fireSeed||(o.fireSeed=(n.seed+(e+1)*7879)%2147483646+1);const l=()=>(o.fireSeed=o.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<pi.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*pi.spread;n.shells.push({kind:"barrage",team:e,from:k(r.x,r.z),to:k(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:pi.delay+c*pi.interval})}}if(o.men-=a.men,o.ammo-=a.ammo,o.fuel-=a.fuel,(t==="heavy"||t==="destroyer"||t==="carrier"||t==="mg"||t==="mortar"||t==="atGun"||t==="infantry"||t==="armor"||t==="light"||t==="scout")&&(o.queue={unit:t,due:n.time+a.time}),t==="drill"&&(o.trained=!0),t==="rally"){o.nextRally=n.time+35,o.rallyUntil=n.time+9;for(const l of n.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(t==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=ur(ie(i),n.blocks,n.squads.flatMap(G));i.mg&&i.men[i.gunner]?.hp<=0&&(ai(i),i.gunner=i.men.indexOf(mr(i))),i.men[l]={...Ni(e,c.x,c.z,i.id,!1,n.armies[e]).men[l],...c,arrivedAt:n.time,cool:1.5},i.strength=G(i).length,i.morale=Math.min(1,i.morale+.08),o.replaced++}return t==="repair"&&i?.vehicle&&(i.marchContact=void 0,pr(i),i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.vehicle.aim=void 0,i.vehicle.repair=!0,i.men[0].route=[]),""}function L0(n,e){const t=n.supply.teams[e],i=t.queue;if(!i||n.time<i.due)return;const r=e?-1:1,s=n.squads.length;for(const o of[0,-5,4,-10,12,-14,16]){const a=k(o*r,si(n.supply)[e].z),l=i.unit==="atGun"?H0(e,a.x,a.z,s,n.armies[e]):i.unit==="mortar"?v0(e,a.x,a.z,s,n.armies[e]):i.unit!=="infantry"&&i.unit!=="mg"?Ca(e,s,a.x,a.z,i.unit,n.armies[e]):Ni(e,a.x,a.z,s,i.unit==="mg",n.armies[e]);if(l.men.every(c=>_t(c,n.blocks,l.vehicle?Ve(l.vehicle.kind):l.atGun&&c===l.men[0]?Et.radius:.32))&&!n.squads.some(c=>c.men.some(h=>(h.hp>0||c.vehicle)&&l.men.some(f=>R(f,h)<(l.vehicle?Ve(l.vehicle.kind)+.06:l.atGun&&f===l.men[0]?Et.radius:.45)+(c.vehicle?Ve(c.vehicle.kind)+.06:c.atGun&&h===G(c)[0]?Et.radius:.45))))){n.squads.push(l),t.queue=null,t.produced++;return}}}function U0(n,e){const t=n.supply,i=[0,1].map(o=>n.side(o).flatMap(G));for(const o of t.nodes){const[a,l]=i.map(h=>h.some(f=>R(o,f)<=Vd));if(o.contested=a&&l,a===l)continue;const c=a?0:1;o.progress=Math.max(-1,Math.min(1,o.progress+(a?1:-1)*e/5)),o.owner!==-1&&o.owner!==c&&(a?o.progress>=0:o.progress<=0)&&(o.owner=-1),o.progress===(c===0?1:-1)&&o.owner!==c&&(o.owner=c,t.teams[c].captured++)}const r=[Da(t,0),Da(t,1)];for(const o of[0,1]){const a=t.teams[o],l=r[o];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel),L0(n,o);for(const h of n.side(o))h.vehicle?.repair&&!Jn(t,o,ie(h))&&(h.vehicle.repair=!1);const c=r[1-o].flags-l.flags;c>0&&(n.score[o]=Math.max(0,n.score[o]-e*c))}I0(n),C0(n),n.zone=t.nodes[3].progress;const s=[0,1].map(o=>n.score[o]<=0||!n.side(o).length&&!t.teams[o].queue);(s[0]||s[1])&&(n.winner=s[0]&&s[1]?2:s[0]?1:0)}function z0(n,e,t){const i=e.vehicle,r=G(e)[0],s=i?.coverMove,o=n.supply;if(!i||!s)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(n.level!==2||i.kind!=="armor"||!o||!a||i.repair||o.teams[e.team].fuel<ei.repair.fuel||Jn(o,e.team,r))return s.service&&(i.coverMove=void 0),!1;const l=Ve(i.kind),c=dr(n.blocks,i.kind),h=[...n.squads.filter(u=>u!==e&&u.team===e.team),...t],f=u=>{if(!_t(u,c,l)||n.shells.some(x=>x.kind==="barrage"&&x.age>0&&R(u,x.from)<bn+1)||h.some(x=>x.vehicle&&R(u,x.men[0])<l+Ve(x.vehicle.kind)+.3))return!1;const g=[u,k(u.x+l+.4,u.z),k(u.x-l-.4,u.z),k(u.x,u.z+l+.4),k(u.x,u.z-l-.4)];return!t.some(x=>{const y=x.vehicle&&Qe(_e(x),x.vehicle.kind);return y&&y.penetration<=0?!1:G(x).some(M=>R(u,M)<(y?y.range+2:Oi+1.5)&&g.some(S=>ct(S,M,n.blocks)))})},d=u=>{let g=r,x=0;if(!f(g))return!1;for(const y of u){if(x+=R(g,y),x>40)return!1;const M=Math.ceil(R(g,y)*2);for(let S=1;S<=M;S++)if(!f(k(g.x+(y.x-g.x)*S/M,g.z+(y.z-g.z)*S/M)))return!1;g=y}return!0},p=u=>f(u)&&!h.some(g=>!g.vehicle&&G(g).some(x=>R(u,x)<l+.5));if(s.service)return s.until>n.time&&R(e.goal,s.point)<1.3&&Jn(o,e.team,s.point)&&p(s.point)&&d(r.route)&&(r.route.length||i.traffic||R(r,s.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(s.until<=n.time||R(r,s.point)>1.5||R(e.goal,s.point)>1.3||(s.serviceAfter??0)>n.time)return!1;s.serviceAfter=n.time+5;const _=[si(o)[e.team],...o.nodes.filter((u,g)=>Ft(o,e.team,g))].flatMap(u=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([g,x])=>k(u.x+g,u.z+x))).filter(u=>R(r,u)<=40&&Jn(o,e.team,u)&&p(u)).sort((u,g)=>R(r,u)-R(r,g)),v=Qe(_e(e),i.kind);for(const u of _.slice(0,4)){const g=Mi(r,u,n.blocks,i.kind,l,40);if(!g.length||R(g.at(-1),u)>.1||!d(g))continue;const x=Math.cos(Math.atan2(g[0].x-r.x,g[0].z-r.z)-r.angle)<-.5;let y=0,M=0,S=r.angle,T=r;for(const b of g){y+=R(T,b);const E=Math.atan2(b.x-T.x,b.z-T.z)+(x?Math.PI:0);M+=Math.abs(un(E-S))/(v.turn*(i.tracks?.42:1)),S=E,T=b}const C=Math.max(8,6+y/(v.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(x?.53:1))+M);if(!(y>40||C>40))return ht(e,u,n.blocks),i.reverse=x,i.coverMove={...s,point:{...e.goal},until:n.time+C,service:!0},!0}return!1}function El(n,e,t,i){const r=n.supply.nodes[e],s=n.supply.nodes[t],o=s.x-r.x,a=s.z-r.z,l=Math.hypot(o,a);return l>.1?k(r.x+o*i/l,r.z+a*i/l):k(r.x,r.z)}function qd(n,e,t,i){const r=n.supply,s=He(n.blocks),o=G(e),a=r?.nodes[i];if(n.level!==2||!r||!s.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||o.length<3||e.stress>.65||e.morale<.35||!Ft(r,e.team,e.team))return!1;const l=ie(e);if(R(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=Cu(n,a,t,o);if(!c.length)return!1;const h=o[0],f=c.find(M=>R(h,M.men[0])<=Oi&&h.cool<=.5&&ct(h,M.men[0],n.blocks)&&Qe(_e(M),M.vehicle.kind).armor[zs(M.men[0],h)]<el*(Wn.min+Wn.width));if(f){vn(e);for(const M of o)M.route=[];return e.goal=l,e.target=f.id,!0}const d=[...n.squads.filter(M=>M!==e&&M.team===e.team),...t],p=bs([...n.blocks,...d.filter(M=>M.vehicle&&(M.team!==e.team||M.men[0].walk<.1)).map(M=>({x:M.men[0].x,z:M.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],s.id),m=n.shells.filter(M=>M.kind==="barrage"&&M.age>0).map(M=>M.from),_=M=>!m.some(S=>R(S,M)<bn+1),v=M=>_(M)&&c.every(S=>R(M,S.men[0])>Qe(_e(S),S.vehicle.kind).range+1||!ct(M,S.men[0],n.blocks)),u=r.nodes[e.team],g=Math.atan2(u.x-l.x,u.z-l.z),x=[l];for(const M of[0,-.6,.6,-1.2,1.2])for(const S of[6,10,14,18])x.push(k(l.x+Math.sin(g+M)*S,l.z+Math.cos(g+M)*S));const y=x.filter(M=>_t(M,p,1.7)&&v(M)).sort((M,S)=>R(l,M)-R(l,S));for(const M of y.slice(0,2)){const S=d.filter(b=>!b.vehicle).flatMap(G).map(b=>({...k(b.x,b.z),clearance:.9})),T=Bu(e,M,n.blocks,S),C=[];for(const{m:b,dest:E}of T){if(!v(E)||!_t(E,p))break;const I=_i(b,E,p,.32,28),P=I.at(-1)??b;if(R(P,E)>.75||!v(P))break;let U=b,O=!0;for(const W of I){const X=Math.max(1,Math.ceil(R(U,W)*2));for(let Z=1;Z<=X;Z++){const Y=k(U.x+(W.x-U.x)*Z/X,U.z+(W.z-U.z)*Z/X);if(!_t(Y,p)||!_(Y)||c.some(se=>ct(Y,se.men[0],n.blocks)&&R(Y,se.men[0])<R(b,se.men[0])-1.5)){O=!1;break}}if(!O)break;U=W}if(!O)break;C.push({m:b,route:I})}if(C.length===o.length){vn(e),e.goal=k(M.x,M.z),e.target=-1;for(const{m:b,route:E}of C)b.route=E;return e.regroupUntil=n.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:n.time+22}),Pu(n,e,t),!0}}return!1}const Gf=new WeakMap;function N0(n,e){let t=Gf.get(n);return(!t||t.time!==n.time||t.used.has(e))&&(t={time:n.time,used:new Set,contacts:[0,1].map(i=>n.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(s=>s.arrivedAt!==n.time).map(s=>({...s}))})).filter(r=>r.men.length))},Gf.set(n,t)),t.used.add(e),t.contacts[e]}function F0(n,e,t,i,r){const s=n.supply,o=e.team,a=o?-1:1;if(!n.level||!Ft(s,o,o)||!e.vehicle&&!e.fordTask)return;const l=_=>_.fordTask&&_.fordTask.until>n.time&&_.house==null&&_.boarding==null&&G(_).length>=3&&s.nodes[_.fordTask.index].owner!==o,c=e.vehicle,h=c?t.filter(_=>l(_)&&!r.has(_.fordTask.index)).sort((_,v)=>R(ie(e),s.nodes[_.fordTask.index])-R(ie(e),s.nodes[v.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,d=s.nodes[f],p=f>=5?Cu(n,d,i,G(h))[0]:Aa(n,d,i),m=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||R(ie(e),d)>25)return;if(r.add(f),p){const _=ie(p);return R(_,ie(e))<Qe(_e(e),c.kind).range-.4&&ct(_,ie(e),n.blocks)?(e.men[0].route=[],e.goal=ie(e),{index:f,target:p.id}):{index:f,point:f>=5?El(n,f,o,6):k(d.x,a*6),target:p.id}}return{index:f,point:f>=5?El(n,f,o,m?8:1.5):k(d.x,a*(m?8:1.5))}}if(p){if(f>=5){if(!qd(n,e,i,f)&&R(e.goal,d)<5){for(const _ of G(e))_.route=[];e.goal=ie(e)}return{index:f}}if(R(e.goal,d)<5&&!mc(n,e,i,d)){for(const _ of G(e))_.route=[];e.goal=ie(e)}return{index:f}}return m?{index:f}:e.stress>.55?{index:f}:{index:f,point:f>=5?El(n,f,o,1.1):k(d.x,a*1.1)}}function Yd(n,e){if(!n.supply||!n.breakthrough||!n.level||n.time>=14)return"bridge";const t=n.supply.teams[e];if(!t.opening){const i=(Math.imul(n.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;t.opening=i<.34?"bridge":i<.67?"screen":"flank"}return t.opening}function k0(n,e){const t=e.team,i=n.supply;if(!i||e.id!==t*2||e.vehicle||e.house!=null||!Ft(i,t,t)||e.stress>.45)return;const r=Yd(n,t),s=t?-1:1;if(r==="screen"&&n.time<8){const o=He(n.blocks).id==="crossing"?n.blocks.find(a=>a.kind==="wall"&&a.x===-6*s&&a.z===6*s&&a.hp>60):n.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*s>0&&a.z*s<He(n.blocks).hub).sort((a,l)=>R(a,k(0,s*10))-R(l,k(0,s*10)))[0];if(o)return{point:o,index:3}}if(r==="flank"){const o=t?2:4,a=i.nodes[o];if(a.owner!==t&&!a.contested)return{point:a,index:o}}}function $d(n,e,t,i){const r=t.length?t.reduce((s,o)=>R(s,n)<=R(o,n)?s:o):k(n.x,n.z+(e?5:-5));return fo(n,r,i)}function Ao(n,e){const t=[];for(const i of e)if(!(i.team!==n[0]?.team||n.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],s=r.hp>0?r.route.at(-1)??r:r,o=Math.max(2,Ve(i.vehicle.kind)+.5);t.push({...k(s.x,s.z),clearance:o}),s!==r&&t.push({...k(r.x,r.z),clearance:o})}else for(const r of G(i)){const s=r.route.at(-1)??r;t.push({...k(s.x,s.z),clearance:s===r?.82:.95})}return t}function jd(n,e,t,i,r=[]){const s=Array.isArray(n)?n:[n];if(!Nu(s)||Math.max(Math.abs(e.x),Math.abs(e.z))>He(t).bound||t.some(a=>a.hp>0&&a.kind==="house"&&Si(e,a)))return;const o=Ao(s,r);return s.flatMap((a,l)=>Bu(a,Kd(a,e,l,t),t,o).map(({dest:c})=>({squad:a.id,dest:c,quality:$d(c,a.team,i,t)})))}function Nu(n){return n.length>0&&n.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&G(e).length>0)}function Kd(n,e,t,i){if(t===0||i.some(l=>l.kind==="wall"&&l.hp>0&&R(l,e)<3.8))return e;const r=ie(n).z-e.z,s=Math.abs(r)>1?Math.sign(r):n.team?-1:1,o=Math.abs(e.z)<3?3:2,a=e.z+s*o*t;return Math.abs(a)<=He(i).bound?k(e.x,a):k(e.x,e.z-s*o*t)}function Hf(n,e,t,i=[]){const r=Ao(n,i);n.forEach((s,o)=>ht(s,Kd(s,e,o,t),t,s.byRush,r))}function O0(n){const e=new Map;for(const t of n.shells)t.kind==="barrage"&&t.age>0&&e.set(`${t.from.x}/${t.from.z}`,t.from);return[...e.values()]}function B0(n,e,t){const i=ie(e),r=bn+(e.vehicle?.passenger!=null?6.5:0),s=t.reduce((p,m)=>!p||R(i,m)<R(i,p)?m:p,void 0);if(!n.level||!s||R(i,s)>=r)return!1;const o=p=>t.every(m=>R(p,m)>r),a=e.vehicle?Ve(e.vehicle.kind):.32,l=e.vehicle?dr(n.blocks,e.vehicle.kind):n.blocks;if(!e.vehicle?.repair&&G(e).every(p=>{const m=p.route.at(-1)??p;return o(m)&&_t(m,l,a)}))return!0;const c=Ao([e],n.squads),h=c.map(p=>({...p,clearance:(p.clearance??.95)+(e.vehicle?a:0)})),f=Math.atan2(i.x-s.x,i.z-s.z),d=[];for(const p of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let m=0;m<16;m++){const _=f+m*Math.PI/8,v=k(Math.round(s.x+p*Math.sin(_)),Math.round(s.z+p*Math.cos(_)));o(v)&&_t(v,l,a)&&!Qa(v,h)&&d.push(v)}d.sort((p,m)=>R(i,p)-R(i,m));for(const p of d.slice(0,8)){const m=_i(i,p,l,a);if(!(!m.length||R(m.at(-1),p)>.01))return ht(e,p,n.blocks,!1,[...c,...t.map(_=>({..._,clearance:bn+.25}))]),!0}return e.vehicle&&(ht(e,i,n.blocks),e.men[0].route=[]),!0}function Tl(n){const e=n.vehicle;return n.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function Zd(n,e,t,i){const r=n.nodes[i];return i>=2&&r.z*(t?-1:1)>0&&r.owner!==t&&!r.contested&&e.some(([s,o])=>s===i&&Ft(n,t,o)||o===i&&Ft(n,t,s))}function Jd(n,e){return k(n.x,n.z+e*1.1)}function Vf(n,e,t){const i=n.supply,r=e.team,s=r?-1:1,{links:o}=He(n.blocks),a=ie(e);if(!o)return k(i.nodes[2].owner!==r?i.nodes[2].x:i.nodes[4].x,s*5);const l=i.nodes.filter((c,h)=>Zd(i,o,r,h)).sort((c,h)=>R(a,c)-R(a,h));for(const c of l){const h=Jd(c,s);if(t.some(d=>R(d,h)<.01))continue;const f=Mi(a,h,n.blocks,"carrier",Ve("carrier"));if(f.length&&R(f.at(-1),h)<1.5)return h}}function G0(n,e){const t=n.supply,i=t.teams[e],r=n.side(e),s=e?-1:1,o=N0(n,e);Yd(n,e);const a=r.filter(u=>u.vehicle),l=r.filter(u=>!u.vehicle&&!u.mortar&&!u.atGun),c=(r.some(u=>u.mortar)?zt.ammo*3:0)+(r.some(u=>u.atGun)?Et.ammo*3:0);if(n.level>0&&i.ammo>=ei.barrage.ammo+c&&(i.nextBarrage??0)<=n.time){const u=o.flatMap(G),g=r.flatMap(G),x=u.filter(y=>y.walk<.35&&!g.some(M=>R(y,M)<bn+.2)).map(y=>({m:y,count:u.filter(M=>R(y,M)<4&&M.walk<.35).length})).sort((y,M)=>M.count-y.count)[0];x&&x.count>=4&&cn(n,e,"barrage",void 0,x.m)}if(!i.queue&&n.level>0&&a.length===1&&l.length>=2&&i.produced===0){const u=(Math.imul(n.seed^e*9973,48271)>>>0)%3,g=o.some(y=>y.vehicle)?"light":["carrier","light","scout"][u],x=!Ft(t,e,e)||a[0].men[0].hp<70||Tl(a[0])?ei.repair.fuel:0;i.fuel-ei[g].fuel>=x?cn(n,e,g):i.fuel-ei.scout.fuel>=x&&cn(n,e,"scout")}if(!i.queue&&n.level&&a.length===1&&l.length>=2&&l.some(u=>R(ie(u),si(t)[e])<11)&&i.produced>0&&cn(n,e,"carrier"),i.queue||n.level>0&&n.time>30&&l.length>=2&&i.ammo>=Et.ammo*3&&o.some(u=>u.vehicle)&&!n.squads.some(u=>u.team===e&&u.atGun&&u.men.some(g=>g.hp>0))&&cn(n,e,"atGun"),!i.queue){const u=n.level>0&&!a.length&&l.length>=2,g=u&&i.fuel>48&&Ft(t,e,4)&&l.length>=3;if(!(u&&(n.breakthrough||o.some(y=>y.vehicle))&&!cn(n,e,Gm(n.armies[e])))&&(!u||cn(n,e,"armor")&&!g)){const y=n.level>0&&l.length>=2&&!n.squads.some(S=>S.team===e&&S.mg&&S.men.some(T=>T.hp>0))&&o.some(S=>!S.vehicle),M=n.level>0&&n.time>35&&i.ammo>=30&&l.some(S=>S.mg)&&o.some(S=>!S.vehicle)&&!r.some(S=>S.mortar);cn(n,e,y?"mg":M?"mortar":"infantry")}}n.level&&r.some(u=>u.stress>.6||u.morale<.35)&&cn(n,e,"rally"),n.level&&l.length>=3&&i.ammo>60&&cn(n,e,"drill");const h=O0(n),f=new Set(r.filter(u=>B0(n,u,h)).map(u=>u.id)),d=new Map;for(const u of r.filter(g=>g.atGun))f.has(u.id)||(G(u).length<u.men.length&&Jn(t,e,ie(u))&&cn(n,e,"replace",u),Ou(n,u,o));for(const u of r.filter(g=>g.mortar))f.has(u.id)||(G(u).length<u.men.length&&Jn(t,e,ie(u))&&cn(n,e,"replace",u),Du(n,u,o));const{links:p}=He(n.blocks),m=a.filter(u=>u.vehicle?.kind==="carrier");for(const u of m){if(f.has(u.id))continue;const g=ie(u),x=p?m.filter(S=>S!==u&&!f.has(S.id)&&n.time<S.holdUntil&&(S.vehicle.passenger!=null||l.some(T=>T.boarding===S.id&&n.time<T.deadline))).map(S=>S.goal):[],y=u.vehicle.passenger;if(y!=null){const S=o.some(T=>R(g,ie(T))<13);if(p&&!S&&n.time<u.holdUntil){const T=t.nodes.findIndex((C,b)=>b>=2&&C.z*s>0&&R(u.goal,Jd(C,s))<.01);if(T>=0&&!Zd(t,p,e,T)){const C=Vf(n,u,x);if(C){ht(u,C,n.blocks);continue}u.holdUntil=n.time}}if(S||R(g,u.goal)<4||n.time>=u.holdUntil){if(u.men[0].route=[],!zu(n,u)&&S){const T=n.squads[y],C=ie(T);h.every(b=>R(C,b)>bn+8)&&yl(n,T,o,C,!0)}}else u.men[0].route.length||ht(u,u.goal,n.blocks);continue}const M=l.find(S=>!f.has(S.id)&&R(ie(S),g)<11&&R(g,si(t)[e])<10&&S.boarding==null&&(!n.level||G(S).length>(S.mg?1:2)));if(M&&!l.some(S=>S.boarding===u.id)){const S=Vf(n,u,x);if(S&&!Hd(n,u,M)){u.goal=S;const T=Qe(_e(u),"carrier").speed;u.holdUntil=n.time+(p?Math.max(32,24+R(g,S)/T*1.8):32)}}}const _=new Set;for(const u of l){const g=u.fordTask;g&&Pu(n,u,o),g&&(g.until<=n.time||t.nodes[g.index].owner===e||!Ft(t,e,e)||u.boarding!=null||u.house!=null||G(u).length<3)&&(g.until<=n.time&&(u.fordAvoid={index:g.index,until:n.time+10}),u.fordTask=void 0)}let v=!1;for(const u of[...l,...a]){let g=function(I){(u.vehicle?.traffic||u.marchContact)&&R(u.goal,I)<1.35||(R(u.goal,I)>1.35||!G(u).some(P=>P.route.length)&&R(x,I)>4.3)&&ht(u,I,n.blocks,n.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&G(u).length>=3&&R(x,I)>7&&o.length>0&&!n.shells.some(P=>P.kind==="barrage"&&P.age>0&&R(x,P.from)<bn))};if(f.has(u.id)||u.boarding!=null||u.vehicle?.passenger!=null||l.some(I=>I.boarding===u.id))continue;u.vehicle&&(u.vehicle.facing=void 0);const x=ie(u),y=o.slice().sort((I,P)=>R(x,ie(I))-R(x,ie(P)))[0];n.level&&Jn(t,e,x)&&(!u.vehicle&&G(u).length<u.men.length&&cn(n,e,"replace",u),u.vehicle&&(u.men[0].hp<64||Tl(u))&&cn(n,e,"repair",u));const M=!u.vehicle&&G(u).length<=(u.mg?1:2);if(n.level&&r.length>1&&M&&u.house==null&&Jn(t,e,x)){vn(u);for(const I of G(u))I.route=[];u.goal=x;continue}if(u.vehicle?.repair||z0(n,u,o)||n.level&&u.stress>.65&&Jn(t,e,x)&&G(u).length<3)continue;if(n.level&&r.length>1&&(u.vehicle?(u.men[0].hp<32||Tl(u)&&(!y||R(x,ie(y))>Qe(_e(u),u.vehicle.kind).range+2))&&i.fuel>=ei.repair.fuel:M)&&!Jn(t,e,x)){u.marchContact=void 0,g(t.nodes[e].owner===e&&!t.nodes[e].contested?t.nodes[e]:si(t)[e]),u.forceMarch=!0,u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&n.level&&u.boarding==null&&u.house==null&&G(u).length>=2){const I=mr(u),P=o.find(U=>!U.vehicle&&G(U).some(O=>R(I,O)<22.5&&ct(I,O,n.blocks)));if(P){for(const O of G(u))O.route=[];vn(u),u.goal=x,u.target=P.id;const U=G(P).filter(O=>R(I,O)<22.5&&ct(I,O,n.blocks));U.some(O=>ws(u.axis,I,O))||Pa(u,U[0]);continue}}if(wa(n,u,o))continue;if(n.level&&u.vehicle?.kind==="heavy"){const I=o.filter(P=>P.vehicle?.kind==="destroyer"&&ct(x,ie(P),n.blocks)).sort((P,U)=>R(x,ie(P))-R(x,ie(U)))[0];if(I){const P=ie(I),U=R(x,P),O=Qe(_e(u),"heavy").range-5;U>O+.5?ht(u,k(P.x+(x.x-P.x)*O/U,P.z+(x.z-P.z)*O/U),n.blocks):(u.men[0].route=[],u.goal=x),u.vehicle.facing=Math.atan2(P.x-x.x,P.z-x.z),u.target=I.id;continue}}if(u.vehicle?.kind==="destroyer"){const I=o.filter(P=>P.vehicle&&ct(x,ie(P),n.blocks)).sort((P,U)=>R(x,ie(P))-R(x,ie(U)))[0];if(I){const P=ie(I),U=R(x,P);if(U>.1&&U<Qe(_e(u),"destroyer").range+2){const O=Qe(_e(u),"destroyer").range-.8;U<O-1.1?(g(k(x.x+(x.x-P.x)*(O-U)/U,x.z+(x.z-P.z)*(O-U)/U)),u.vehicle.reverse=!0):U<=O+.6?(u.men[0].route=[],u.goal=x):ht(u,k(P.x+(x.x-P.x)*O/U,P.z+(x.z-P.z)*O/U),n.blocks),u.target=I.id;continue}}}if(u.id===4+e&&u.vehicle&&(v||n.breakthrough&&n.level&&n.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&Ft(t,e,e)&&l.some(I=>I.house==null&&I.boarding==null&&!I.mg&&I.stress<=.45&&G(I).length>=3&&R(I.goal,t.nodes[3])<7))){g(k(-s*2,s*10));continue}if(n.time<u.regroupUntil&&Ft(t,e,e))continue;const S=F0(n,u,l,o,_);if(S){S.point&&g(S.point),S.target!=null&&(u.target=S.target),d.set(S.index,(d.get(S.index)??0)+1);continue}if(n.level&&!u.vehicle&&!u.mg&&u.house==null&&Ft(t,e,e)&&G(u).length>=3){const I=t.nodes.find((P,U)=>(U===2||U===4)&&P.owner===e&&R(P,x)<5.5&&Aa(n,P,o));if(I){const P=t.nodes.indexOf(I);d.set(P,(d.get(P)??0)+1);const U=Aa(n,I,o),O=G(u)[0];if(R(O,ie(U))<=Oi&&ct(O,ie(U),n.blocks)){vn(u);for(const W of G(u))W.route=[];u.goal=x,u.target=U.id}else g(k(I.x,s*2.7));continue}}const T=k0(n,u);if(T){if(T.index!==3&&mc(n,u,o,T.point))continue;T.index===3&&(v=!0),d.set(T.index,(d.get(T.index)??0)+1),(T.index===3||R(x,T.point)<7||!yl(n,u,o,T.point))&&g(T.point);continue}let C=-1/0,b=3;t.nodes.forEach((I,P)=>{let U=0;P===e?U=Ft(t,e,P)?-30:100:P===1-e?U=n.level===2&&t.nodes.slice(2).filter(W=>W.owner===e).length>=2&&I.owner!==e?35:-50:(U=I.owner===e?4:I.owner===-1?32:40,u.vehicle?.kind==="scout"&&P!==3&&(U+=10),P===3&&(U+=n.level?5:14),n.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&P===3&&I.owner===-1&&l.some(W=>R(W.goal,I)<7)&&(U+=12),fa(t,P)==="fuel"&&!a.length&&(U+=6),n.level===2&&P!==3&&Math.sign(I.x)===Math.sign(x.x)&&Math.abs(x.x)>3&&(U+=5),n.level===2&&fa(t,P)==="ammo"&&i.ammo<25&&(U+=5),n.level===2&&I.owner===e&&o.some(W=>R(ie(W),I)<10)&&(U+=21),u.vehicle&&l.some(W=>R(W.goal,I)<7)&&!a.some(W=>W!==u&&R(W.goal,I)<8)&&(U+=n.level?20:0));const O=He(n.blocks).links;if(O&&I.owner!==e&&P>=2){const W=O.some(([X,Z])=>X===P&&Ft(t,e,Z)||Z===P&&Ft(t,e,X));U+=W?22:-18,fa(t,P)==="victory"&&(U+=8)}I.contested&&(U+=13),u.fordAvoid?.index===P&&u.fordAvoid.until>n.time&&(U-=100),U-=R(I,x)*.51,U-=(d.get(P)??0)*(n.level?24:11),n.level===2&&(U-=o.filter(W=>R(ie(W),I)<8).length*3),R(u.goal,I)<4.5&&(U+=7),U>C&&(C=U,b=P)}),d.set(b,(d.get(b)??0)+1);const E=t.nodes[b];(b===2||b===4)&&mc(n,u,o,E)||qd(n,u,o,b)||w0(n,u,o,E)||yl(n,u,o,E)||(u.vehicle&&b>=2&&l.some(I=>R(I.goal,E)<7)&&E.owner!==1-e?g(k(E.x,E.z+s*6)):g(k(E.x+s*(d.get(b)-1)*1.5,E.z+s*1.1)),y&&(u.target=o.find(I=>I.vehicle&&u.vehicle)?.id??y.id))}}function fo(n,e,t){const i=n.port;if(i){const s=t[i.index];if(s?.hp>0&&(e.z-n.z)*i.sign>0)return s.hp>130?.76:.48}let r=R(n,e);if(!r)return 0;for(let s=.25;s<=Math.min(2,r);s+=.25){let o=k(n.x+s*(e.x-n.x)/r,n.z+s*(e.z-n.z)/r);for(let a of Ja(o,t,.08))if(Si(o,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function oi(n,e,t){return e.some(i=>G(i).some(r=>R(r,n)<Au(i.vehicle?.kind)&&ct(r,n,t)))}class Fu{constructor(e,t=0,i=1,r=Math.random,s=!1,o=!1,a=!1,l=[0,1],c=He(e).id){this.blocks=e,this.player=t,this.level=i,this.mechanized=s,this.breakthrough=a,this.armies=l,this.worldId=c,bs(e,c);const h=He(e);for(const f of this.squads){const p=(f.team?-1:1)*(h.hub+(f.id%2?7:4)),m=p-f.men[0].z;for(const _ of f.men)_.z+=m;f.goal.z=p,f.army=l[f.team];for(const _ of f.men)_.ammo=Es[f.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(o||a)&&(this.supply=D0(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(Ca(0,4,4,h.hub+5,a?"destroyer":"armor",l[0]),Ca(1,5,-4,-h.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[Ni(0,0,19,0),Ni(0,-5,22,1),Ni(1,0,-19,2),Ni(1,5,-22,3)];side(e){return this.squads.filter(t=>t.team==e&&G(t).length)}contacts(e){const t=this.side(e);return this.side(1-e).map(i=>({...i,men:G(i).filter(r=>oi(r,t,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&oi(i.retrieval,t,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,t){return G(e).some(i=>oi(i,this.side(t),this.blocks))}think(e){if(this.annihilation)return A0(this,e);if(this.supply)return G0(this,e);let t=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[s,o]of i.entries()){if(o.atGun){Ou(this,o,t);continue}if(o.mortar){Du(this,o,t);continue}if(o.vehicle){f0(this,o);continue}let a=ie(o),l=t.slice().sort((f,d)=>R(ie(f),a)-R(ie(d),a))[0],c=!1,h=k(0,r*1.6);this.level&&s>0&&(h=k(-6*r,6*r)),this.level&&s===0&&this.time<4&&(h=k(1*r,5*r)),s>0&&this.level&&l&&G(o).length<=2&&i.length>1&&this.time<36?(h=k(0,r*(He(this.blocks).hub+3)),c=!0):this.level==2&&l&&s>0&&this.time<30&&fo(ie(l),a,this.blocks)>0?h=k(He(this.blocks).crossings[2]*r,-r*5):s>0&&(this.zone*r<-.3||this.time>=36)&&(h=k(2*r,r*2)),c&&(o.marchContact=void 0),!(o.marchContact&&R(o.goal,h)<1.1)&&(R(o.goal,h)>1.1||!G(o).some(f=>f.route.length)&&R(a,h)>3)&&ht(o,h,this.blocks),c&&(o.forceMarch=!0),l&&(o.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(s=>(s.age+=e)<(s.kind==="impact"||s.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),g0(this);for(const s of Y0(this.squads,this.blocks,e))this.revision++,this.shots.push({from:k(s.x,s.z),to:k(s.x,s.z),kind:"impact",age:0,hit:!1,breakage:!0});Ff(this),kf(this),this.shells=this.shells.filter(s=>(s.age+=e)<s.duration?!0:(u0(this,s),!1)),Ff(this);const t=Math.round(this.time*20)%2;for(let s of[...this.side(t),...this.side(1-t)]){if(s.vehicle){G(s).length&&c0(this,s,e);continue}if(t0(s,e,(this.supply?.teams[s.team].rallyUntil??0)>this.time),s.atGun){q0(this,s,e);continue}if(s.mortar){_0(this,s,e);continue}j0(this,s),s.mg&&(E0(s,this.blocks,this.squads),T0(s,e));const o=h0(s,e),a=this.side(1-s.team).map(l=>({f:l,men:G(l)}));for(let l of G(s)){const c=l===o,h=c?nl:Es[_e(s)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||s.mg&&l===s.men[s.gunner]&&s.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,d,p;for(let{f:g,men:x}of a)for(let y of x){if(y.hp<=0||c&&!ws(s.axis,l,y))continue;let M=R(l,y),S=M-(s.target==g.id?35:0);g.vehicle&&(s.mg||l!==G(s)[0]||M>Oi)||M<h.range&&S<f&&ct(l,y,this.blocks)&&(f=S,d=y,p=g)}if(!d||!p){c&&(s.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let m=d;if(l.angle=Math.atan2(m.x-l.x,m.z-l.z),p.vehicle){const g=Dd(p,l,el,29,this.random);this.shots.push({from:dc(l),to:k(m.x,m.z),kind:"rocket",muzzle:so(l),age:0,hit:g}),g&&(s.xp+=2),l.cool=6;continue}let _=fo(m,l,this.blocks),v=(this.supply?.teams[s.team].trained?1.12:1)*(.84-.021*R(l,m))*(1-.62*s.stress)*(1-_)*Ad(m)*(1-.12*l.fatigue)*n0(s)*(c?.69:1),u=this.random()<v;if(m.alert=3.5,p.stress=Math.min(1,p.stress+(c?.108:.062)*(1-_)),u&&(m.hp-=h.damage*(1-_*.52),m.hit=.18,s.xp++),this.shots.push({from:dc(l),muzzle:so(l),chest:so(m)-.1,to:k(m.x+(u?0:this.random()*2-1),m.z),age:0,hit:u}),c){s.burst++,l.cool=.15,s.burst>=4&&(s.burst=0,l.cool=h.delay*(1+s.stress)),--s.belt<=0&&(s.belt=h.mag,s.burst=0,l.reload=2.6,s.beltTime=l.cool=gc);continue}l.cool=(h.delay+this.random()*.5)*(1+s.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if(kf(this),y0(this),b0(this),this.supply)return U0(this,e);if(this.annihilation){const s=this.side(0).length,o=this.side(1).length;(!s||!o)&&(this.winner=s?0:o?1:2);return}this.tutorial===2&&this.side(this.player).some(s=>G(s).some(o=>Math.hypot(o.x,o.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(s=>this.side(s).flatMap(G).filter(o=>Math.hypot(o.x,o.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let s of[0,1])this.zone==(s?1:-1)&&(this.score[s]=Math.max(0,this.score[s]-e));const r=[0,1].map(s=>!this.side(s).length||this.score[s]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}const gr=[{name:"57-мм M1",range:31,penetration:106,damage:44,reload:4.6},{name:"PaK 40",range:32,penetration:124,damage:52,reload:5.2},{name:"ЗиС-3",range:31,penetration:112,damage:49,reload:5}],Et={setup:2.8,minimum:3,ammo:2,radius:1.05,speed:.52,turn:1.05};function H0(n,e,t,i,r){const s=Ni(n,e,t,i,!1,r);return s.men=s.men.slice(0,3),s.men.forEach((o,a)=>Object.assign(o,k(e+(a?a===1?-.8:.8:0),t+(a?(n?-1:1)*1.2:0)))),s.strength=3,s.atGun={setup:0,cooldown:0},s}function V0(n,e,t){const i=_i(n,e,t,Et.radius,R(n,e)+80);if(!i.length||R(i.at(-1),e)>1)return[];const r=ur(n,t,[],Et.radius);return i.length&&R(n,r)>.05&&R(i[0],r)>.01&&i.unshift(r),i}function ku(n,e){const t=G(n)[0];if(!n.atGun||!t||!Number.isFinite(e.x+e.z)||n.carrier!=null||n.boarding!=null||R(t,e)<.25)return!1;const i=Math.atan2(e.x-t.x,e.z-t.z);return(Math.abs(un(i-n.axis))>.01||G(n).some(r=>r.route.length))&&(n.atGun.setup=0),n.axis=i,n.target=-1,n.marchContact=void 0,vn(n),G(n).forEach(r=>r.route=[]),n.goal=ie(n),!0}function W0(n,e,t){return n.winner>=0||!e.atGun||G(e).length<2?"Нужны два бойца":!t.vehicle||t.team===e.team||!n.seen(t,e.team)?"Нужна видимая вражеская машина":ku(e,t.men[0])?(e.target=t.id,""):"Приказ недоступен"}function X0(n,e){const t=e.atGun;return G(e).some(i=>i.route.length||i.walk>.2)?"Перекатка":G(e).length<2?"Нужны два бойца":G(e).filter(i=>R(i,G(e)[0])<3.5).length<2?"Ожидание расчёта":e.stress>=.75?"Подавлен":R(G(e)[0],e.goal)>2?"Нет пути":t.setup<Et.setup?"Установка "+Math.ceil(Et.setup-t.setup)+" с":(n.supply?.teams[e.team].ammo??0)<Et.ammo?"Нет боеприпасов":t.cooldown>0?"Заряжание "+Math.ceil(t.cooldown)+" с":"Сектор готов"}function q0(n,e,t){const i=e.atGun,r=G(e),s=r[0];i.cooldown=Math.max(0,i.cooldown-t);for(const m of r)m.hit=Math.max(0,m.hit-t),m.kick=Math.max(0,m.kick-t*5),m.reload=m===r[1]&&i.setup>=Et.setup?Math.min(2.6,i.cooldown):0;if(!s||r.length<2||r.filter(m=>R(m,s)<3.5).length<2||e.carrier!=null||e.boarding!=null||e.house!=null||e.stress>=.75||r.some(m=>m.route.length||m.walk>.2)){i.setup=0;return}const o=e.men.indexOf(s);if(e.gunner!==o&&(e.gunner=o,i.setup=0),i.setup<Et.setup){const m=un(e.axis-s.angle);if(s.angle+=Math.max(-1.05*t,Math.min(Et.turn*t,m)),Math.abs(un(e.axis-s.angle))>.08||(i.setup=Math.min(Et.setup,i.setup+t),i.setup<Et.setup))return}if(!n.supply||i.cooldown>0||n.supply.teams[e.team].ammo<Et.ammo)return;const a=gr[_e(e)],c=n.side(1-e.team).filter(m=>m.vehicle&&R(s,m.men[0])>=Et.minimum&&R(s,m.men[0])<=a.range&&ws(e.axis,s,m.men[0])&&ct(s,m.men[0],n.blocks)&&oi(m.men[0],n.side(e.team),n.blocks)).sort((m,_)=>R(s,m.men[0])-(m.id===e.target?100:0)-(R(s,_.men[0])-(_.id===e.target?100:0)))[0];if(!c)return;const h=Ud(s,c.men[0],(c.vehicle.speed??0)<0);if(!ws(e.axis,s,h)||R(s,h)>a.range||R(s,h)<Et.minimum)return;const f=un(Math.atan2(h.x-s.x,h.z-s.z)-s.angle);if(s.angle+=Math.max(-1.05*t,Math.min(Et.turn*t,f)),Math.abs(f)>.08)return;const d=R(s,h)*.006,p=tl(s,k(h.x+d*(n.random()*2-1),h.z+d*(n.random()*2-1)),n.blocks);n.side(e.team).some(m=>m!==e&&G(m).some(_=>{const v=p.x-s.x,u=p.z-s.z,g=v*v+u*u,x=Math.max(0,Math.min(1,((_.x-s.x)*v+(_.z-s.z)*u)/g));return R(_,k(s.x+v*x,s.z+u*x))<(m.vehicle?2:1.2)}))||(n.supply.teams[e.team].ammo-=Et.ammo,i.cooldown=a.reload*(1+e.stress),s.kick=1,n.shells.push({kind:"atGun",army:_e(e),team:e.team,from:k(s.x,s.z),to:p,age:0,duration:Math.max(.1,R(s,p)/55)}),n.shots.push({kind:"cannon",from:k(s.x,s.z),to:p,age:0,hit:!1}))}function Ou(n,e,t=n.contacts(e.team)){const i=G(e)[0];if(!i)return;const r=e.team?-1:1;if(G(e).length<2||t.some(h=>!h.vehicle&&R(i,ie(h))<12)){const h=k(i.x,Math.max(-He(n.blocks).bound+2,Math.min(He(n.blocks).bound-2,i.z+r*12)));!i.route.length&&_t(h,n.blocks,Et.radius)&&ht(e,h,n.blocks);return}const s=gr[_e(e)],o=t.filter(h=>h.vehicle&&R(i,h.men[0])<=s.range&&ct(i,h.men[0],n.blocks)).sort((h,f)=>R(i,h.men[0])-R(i,f.men[0]))[0];if(o){(i.route.length||!ws(e.axis,i,o.men[0]))&&ku(e,o.men[0]),e.target=o.id;return}if(i.route.length)return;const a=n.side(e.team).filter(h=>h!==e&&!h.atGun&&!h.mortar&&h.carrier==null).sort((h,f)=>R(i,ie(h))-R(i,ie(f)))[0];if(!a)return;const l=ie(a),c=k(l.x,l.z+r*10);R(i,c)>7&&_t(c,n.blocks,Et.radius)&&!t.some(h=>R(c,ie(h))<14)&&ht(e,c,n.blocks)}function Ni(n,e,t,i,r=!1,s=n){return{team:n,army:s,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,mortar:void 0,atGun:void 0,id:i,goal:k(e,t),target:-1,marchContact:void 0,nextMarchFire:0,nextAntiTank:void 0,forceMarch:!1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:n?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(o,a)=>({x:e+(n?-1:1)*(a%3-1)*1.35,z:t+(n?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:n?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:Es[s].mag,hit:0,reload:0,kick:0}))}}const G=n=>n.carrier!=null?[]:n.men.filter(e=>e.hp>0);function ie(n){let e=G(n);return e.length?e.reduce((t,i)=>k(t.x+i.x/e.length,t.z+i.z/e.length),k(0,0)):n.goal}function ht(n,e,t,i=!1,r=[]){if(n.carrier==null){if(n.mortar&&(n.mortar.aim=void 0,n.mortar.setup=0,i=!1),n.atGun){n.atGun.setup=0,i=!1;const s=G(n)[0];s&&R(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(n.marchContact=void 0,n.nextMarchFire=0,n.forceMarch=!1,e=k(e.x,e.z),n.mg){ai(n);const s=ie(n);R(s,e)>.25&&(n.axis=Math.atan2(e.x-s.x,e.z-s.z))}if(As(n,t,e),vn(n),n.bounding=i&&!n.vehicle&&G(n).length>1,n.boarding=void 0,n.goal=e,n.target=-1,n.vehicle){pr(n),n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.facing=void 0,n.vehicle.reverse=n.vehicle.repair=!1,n.men[0].route=Mi(n.men[0],e,t,n.vehicle.kind,Ve(n.vehicle.kind));return}if(n.atGun){const s=G(n),o=s[0];if(!o)return;o.route=V0(o,e,t);for(const[a,l]of s.entries()){if(!a)continue;const c=k(e.x+(a===1?-.8:.8),e.z+(n.team?-1:1)*1.2);l.route=o.route.length?_i(l,c,t):[]}return}for(const{m:s,dest:o}of Bu(n,e,t,r))s.route=_i(s,o,t)}}function Bu(n,e,t,i=[]){const r=t.find(o=>o.hp>0&&o.kind=="wall"&&R(e,o)<3.8),s=ie(n);return G(n).map((o,a)=>{let l=k(e.x+(n.team?-1:1)*(a%3-1)*1.3,e.z+(n.team?-1:1)*Math.floor(a/3)*(n.stance===2?2.45:1.45));if(r){const c=a-(n.mg?1:2),h=r.w>r.d,f=(h?s.z-r.z:s.x-r.x)>0?1:-1;l=h?k(r.x+c,r.z+f):k(r.x+f,r.z+c);for(let d=0;d<6&&Qa(l,i);d++)l=h?k(l.x,l.z+f):k(l.x+f,l.z)}return l=ur(l,t,i),i.push(l),{m:o,dest:l}})}function Y0(n,e,t){const i=[];for(const o of n)o.vehicle&&G(o).length&&i.push(...l0(o,e,n,t));for(const o of n)o.bounding&&i0(o,t);const r=n.filter(o=>o.vehicle).map(o=>o.men[0]);let s=n.filter(o=>!o.vehicle).flatMap(G);for(let o of n)for(let a of G(o)){if(o.vehicle)continue;const l=!!o.atGun&&a===G(o)[0],c=l?Et.radius:.24;if(km(a,o,e,t),o.inside||a.covering)continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const g of r)if(R(a,g)<1.72){let y=Math.atan2(a.x-g.x,a.z-g.z),M=k(a.x+Math.sin(y)*.24,a.z+Math.cos(y)*.24);_t(M,e,l?c:.22)&&(!l||sr(a,M,e,c))&&Object.assign(a,M)}for(;a.route.length&&R(a,a.route[0])<(l?.05:a.route.length>1?.34:.13);)a.route.shift();const h=a.route[0];if(h&&a.detour!==h&&r.some(g=>g.walk<.1&&R(g,h)<1.76+(l?Et.radius:0))){const g=r.filter(M=>M.walk<.1).map(M=>({x:M.x,z:M.z,kind:"hull",hp:1,w:2.96,d:2.96})),x=a.route.at(-1),y=_i(a,x,Us(e,[...e,...g]),l?Et.radius:.32);y.length&&R(y.at(-1),x)<.01&&(a.route=y),a.detour=a.route[0]}const f=a.route[0];if(a.walk=0,!f)continue;const d=R(a,f);let p=(f.x-a.x)/d,m=(f.z-a.z)/d;for(let g of s)if(g!==a){let x=R(a,g);x<.82&&x>.001&&(p+=(a.x-g.x)*(.82-x)*1.7/x,m+=(a.z-g.z)*(.82-x)*1.7/x)}const _=(p*(f.x-a.x)+m*(f.z-a.z))/d;_<.48&&(p+=(.48-_)*(f.x-a.x)/d+(f.z-a.z)*.35/d,m+=(.48-_)*(f.z-a.z)/d-(f.x-a.x)*.35/d);let v=(2.85+.14*Math.cos(a.phase))*(1-.72*o.stress)*(1-.21*a.fatigue)*(o.atGun?Et.speed*(G(o).length<2?.5:1):1)*(o.bounding?1.19:o.stance?.78:1),u=k(a.x+p*v*t,a.z+m*v*t);if((!_t(u,e,c)||R(u,f)>=d)&&(u=k(a.x+(f.x-a.x)/d*Math.min(v*t,d),a.z+(f.z-a.z)/d*Math.min(v*t,d))),l&&(!sr(a,u,e,c)||r.some(g=>R(u,g)<1.72+c))){a.walk=0;continue}if(!_t(u,e,l?c:.21)){a.route=_i(a,a.route.at(-1)??o.goal,e,l?c:.32);continue}a.walk=R(a,u)/t,a.phase+=a.walk*t*4.1,a.angle=Math.atan2(p,m),Object.assign(a,u)}return i}const Qd=7,Gu=20,$0=20,xc=18,ep=70,Hu=["Липкая граната","Фаустпатрон","Граната РПГ-43"];function tp(n,e){return n.winner<0&&n.tutorial<0&&(n.mechanized||n.squads.some(t=>!!t.vehicle))&&!e.vehicle&&!e.mg&&!e.mortar&&!e.atGun&&e.house==null&&e.carrier==null&&e.boarding==null&&G(e).length>0}function rl(n,e){if(!tp(n,e))return"Приказ недоступен этому отряду";if(e.stress>=.75)return"Отряд подавлен";if((e.nextAntiTank??0)>n.time)return"ПТ-приказ восстанавливается";const t=n.supply?.teams[e.team];if(t&&t.ammo<Gu)return"Не хватает боеприпасов"}function np(n,e,t){const i=t.men[0];if(!t.vehicle||t.team===e.team||i.hp<=0)return;let r,s=Qd;for(const o of G(e)){const a=R(o,i);a>s||r&&a===s||!ct(o,i,n.blocks)||(r=o,s=a)}return r}function ip(n,e,t){const i=rl(n,e);if(i)return i;const r=t?.vehicle,s=t?.men[0];if(!t||!s||!r||t.team===e.team||s.hp<=0)return"Выберите вражескую машину";const o=np(n,e,t);if(!o)return"Машина вне дальности или за преградой";e.nextAntiTank=n.time+$0;const a=n.supply?.teams[e.team];a&&(a.ammo-=Gu),o.alert=3.5,o.kick=1,o.cool=Math.max(o.cool,.8),o.angle=Math.atan2(s.x-o.x,s.z-o.z),s.hp=Math.max(0,s.hp-xc),s.hit=.45,r.repair=!1,s.hp>0&&s.hp<=ep&&(r.engine=!0),s.hp===0&&(r.speed=0,s.route=[]);const l=dc(o),c=k(s.x,s.z);_e(e)===1&&n.shots.push({from:l,to:c,kind:"rocket",muzzle:so(o),age:0,hit:!0}),n.shots.push({from:c,to:c,kind:"impact",age:0,hit:!0}),e.xp+=2}function j0(n,e){if(!(e.team===n.player||n.level<2||rl(n,e))){for(const t of n.side(1-e.team))if(t.vehicle&&!t.vehicle.engine&&t.men[0].hp<=ep+xc&&t.men[0].hp>xc&&!ip(n,e,t))return}}function rp(n,e,[t,i,r,s]){const o=r-t,a=s-i,l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/(o*o+a*a)));return Math.hypot(n-t-l*o,e-i-l*a)}function K0(n){if(n==="crossing")return[];const e=[];for(const t of Xt[n].crossings)for(const i of[-1,1]){const r=n==="railway"&&t===0?20:0;e.push({x:t+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:t+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:t+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const Z0=n=>JSON.stringify(n.map(({kind:e,x:t,z:i,w:r,d:s})=>[e,t,i,r,s]));function Vu(n="crossing"){if(n==="crossing")return bs(wd(),n);const e=Xt[n],t=bs([],n);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723}[n];const r=()=>(i=i*16807%2147483647)/2147483647,s=(f,d,p=4.5)=>e.roads.some(m=>rp(f,d,m)<p),o=(f,d)=>n==="railway"&&Math.abs(f)<25&&Math.abs(d)<94||!!e.sectors?.some(p=>Math.hypot(p.x-f,p.z-d)<9)||Math.abs(f)<12&&Math.abs(d)>e.hub-4&&Math.abs(d)<e.base+2||Math.hypot(f,d-e.hub)<8||Math.hypot(f,d+e.hub)<8||Math.hypot(f,d-e.base)<10||Math.hypot(f,d+e.base)<10||e.crossings.some(p=>Math.hypot(f-p,d)<7),a=(f,d,p,m,_,v)=>t.push({...k(d,p),kind:f,w:m,d:_,hp:v});for(const[f,d]of e.villages)for(const[p,m]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const _=f+p,v=d+m;s(_,v,7)||o(_,v)||Math.max(Math.abs(_),Math.abs(v))>e.bound-7||(a("house",_,v,6+Math.floor(r()*3),5+Math.floor(r()*3),300),s(_,v+6,3)||a("wall",_,v+6,6,.6,105),s(_-6,v,3)||a("fence",_-6,v,.32,7,42))}const l=K0(n),c=l.filter(f=>f.kind==="house");for(let f=t.length-1;f>=0;f--){const d=t[f];(d.kind==="wall"||d.kind==="fence")&&c.some(p=>Math.abs(p.x-d.x)<(p.w+d.w)/2+2&&Math.abs(p.z-d.z)<(p.d+d.d)/2+2)&&t.splice(f,1)}t.push(...l);const h={valley:190,forest:330,farmland:250,railway:420}[n];for(let f=0,d=0;f<h&&d<8e3;d++){const p=Math.round((r()*2-1)*(e.bound-3)),m=Math.round((r()*2-1)*(e.bound-3));s(p,m)||o(p,m)||e.river&&Math.abs(m)<7||t.some(_=>Si(k(p,m),_,2.4))||(a("tree",p,m,1,1,65),f++)}return t}function J0(n,e,t=0){return e===4?"":n===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?n?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?n?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(t===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":n?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function Q0(n){return n.breakthrough?5:n.tutorial>=0?4:n.annihilation?3:n.supply?2:n.mechanized?0:1}function eg(n){return n.recoveryCourse?"recovery":n.transportCourse?"transport":n.supplyCourse?"supply":n.armorCourse?"armor":"infantry"}function sp(n,e,t,i,r){const s=i===4;s&&He(n).id!=="crossing"&&(n=Vu("crossing"));const o=e===1?1:0,a=new Fu(n,o,t,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?He(n).allies:0,1]);return a.annihilation=i===3,a.tutorial=s?0:-1,s&&(a.level=0,r==="armor"&&S0(a),r==="supply"&&P0(a),r==="transport"&&M0(a),r==="recovery"&&R0(a)),a}const op="rubezh.preferences.v1",ap=()=>localStorage;function tg(n=ap){const e={quality:1,muted:!1};try{const t=JSON.parse(n().getItem(op)??"null");t&&typeof t=="object"&&!Array.isArray(t)&&(Number.isInteger(t.quality)&&t.quality>=0&&t.quality<=4&&(e.quality=t.quality===4?1:t.quality),typeof t.muted=="boolean"&&(e.muted=t.muted))}catch{}return e}function Wf(n,e=ap){try{e().setItem(op,JSON.stringify({quality:n.quality,muted:n.muted}))}catch{}}function ng(){const n=document.createElement("dialog");n.id="controlsGuide",n.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Пехота против техники","Выберите стрелков, нажмите «ПТ» и коснитесь видимой вражеской машины в пределах 7 м. Попадание может повредить двигатель уже подбитой машины. Приказ восстанавливается 20 секунд, в боях со снабжением он расходует 20 боеприпасов. «Стоп» отменяет выбор цели."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Миномётный расчёт","Закажите миномёт в штабе. Три бойца переносят орудие, для огня нужны хотя бы двое и 2,5 с на установку после остановки. Выберите «Навесной огонь» и видимую своей стороной область в пределах 10–44 м: преграды между расчётом и целью не мешают навесному огню. Каждая мина расходует 3 боеприпаса. При потере видимости или боеприпасов огонь ждёт; новый приказ движения и «Стоп» прекращают обстрел. В домах миномёт не размещается. Посадить расчёт можно через выбранный БТР."],["Противотанковая пушка","Закажите ПТ-пушку в штабе. Расчёт из трёх бойцов медленно перекатывает орудие; для огня нужны двое и 2,8 с после остановки. «Сектор» задаёт направление на 90°, касание видимой вражеской машины выбирает приоритетную цель. Пушка автоматически стреляет по видимой технике в секторе прямой наводкой, за 2 боеприпаса. Дома и рельеф блокируют выстрел; пехота может обойти позицию с фланга. Пушка не садится в БТР и не занимает дом. «Стоп» останавливает перекатку, после установки расчёт снова прикрывает сектор."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];n.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([t,i])=>"<dt>"+t+"</dt><dd>"+i+"</dd>").join("")+"</dl>",n.addEventListener("close",()=>n.remove(),{once:!0}),document.body.append(n),n.showModal()}const Xf=new WeakMap;function ig(n,e){const t=Xf.get(n),i=n.clientWidth,r=e.length!==t?.ids.length||e.some((m,_)=>m!==t?.ids[_]),s=r?(t?e.find(m=>!t.ids.includes(m)):void 0)??e[0]:t?Number(t.target.id.slice(1)):e[0],o=n.querySelector("#s"+s);if(!o)return;const a=o.offsetWidth,l=o.offsetLeft,c=document.activeElement,h=c instanceof HTMLElement&&n.contains(c),f=h&&!e.includes(Number(c.id.slice(1)));if(!r&&t?.width===i&&t.target===o&&t.targetWidth===a&&t.targetOffset===l&&!f)return;(r||f)&&h&&o.focus({preventScroll:!0}),Xf.set(n,{ids:[...e],width:i,target:o,targetWidth:a,targetOffset:l});const d=o.getBoundingClientRect(),p=n.getBoundingClientRect();d.left<p.left?n.scrollLeft+=d.left-p.left:d.right>p.right&&(n.scrollLeft+=d.right-p.right)}function lp(n,e,t,i=[],r=!1){const s=Ao(n,i),o=n.filter(d=>!d.vehicle),a=n.filter(d=>d.vehicle),l=[...o,...a],c=l.length?ie(l[0]).z-e.z:0,h=r?n[0]?.team?1:-1:Math.abs(c)>1?Math.sign(c):n[0]?.team?-1:1;let f=0;for(const[d,p]of l.entries()){if(!G(p).length)continue;const m=p.vehicle?(o.length?(o.length-1)*3+5:0)+(d-o.length)*4.5:d*3,_=e.z+h*m,v=k(e.x,Math.abs(_)<=He(t).bound?_:e.z-h*m);if(!p.vehicle){ht(p,v,t,!r&&p.byRush,s),r&&(p.forceMarch=!0);continue}const u=Ve(p.vehicle.kind),g=dr(t,p.vehicle.kind),x=Math.max(2,u+.5),y=s.map(S=>({...S,clearance:(S.clearance??.95)+u})),M=ur(v,g,y,u,ie(p));if(_t(M,g,u)&&!Qa(M,y))ht(p,M,t),r&&(p.forceMarch=!0),s.push({...M,clearance:x});else{f++;const S=p.men[0];s.push({...k(S.x,S.z),clearance:x});const T=S.route.at(-1);T&&s.push({...T,clearance:x})}}return f}const cp=9;function La(n=[]){return new Map(n.map(e=>[e.id,{...e}]))}function rg(n,e,t,i,r){const s=new Set;for(const a of e){if(!a.men.length)continue;s.add(a.id);const l=ie(a),c=a.men.reduce((h,f)=>R(h,l)<=R(f,l)?h:f);n.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const o=[];for(const[a,l]of n)s.has(a)||(r<l.time||r-l.time>=cp||oi(l,t,i)?n.delete(a):o.push(l));return o}const tr=document.createElementNS("http://www.w3.org/2000/svg","svg");tr.id="sight";tr.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const Vs=(n,e,t)=>k(n.x+e*Math.sin(t),n.z+e*Math.cos(t)),Yn=n=>n.x.toFixed(1)+" "+n.z.toFixed(1);function _r(n,e){const t=tr.children[n];t.getAttribute("d")!==e&&t.setAttribute("d",e)}function sg(n,e,t,i,r,s){if(!n?.vehicle&&!n?.mortar&&!n?.atGun||!G(n).length){tr.style.display="none";return}tr.parentNode||document.getElementById("hud").prepend(tr),tr.style.display="block";const o=n.mortar||n.atGun?G(n)[0]:n.men[0],a=n.vehicle,l=n.atGun?gr[_e(n)].range:n.mortar?zt.range:Qe(_e(n),a?.kind).range,c=g=>r(g,.22),h=c(o),f=(g,x=0,y=Math.PI,M=96)=>{let S="",T=!1;for(let C=0;C<=M;C++){const b=Vs(o,g,x+y*(2*C/M-1)),E=c(b);if(!Number.isFinite(E.x+E.z)||Math.abs(E.z)>innerHeight*4||Math.abs(E.x)>innerWidth*4||Math.max(Math.abs(b.x),Math.abs(b.z))>He(i).bound){T=!1;continue}S+=(T?"L":"M")+Yn(E),T=!0}return S};_r(0,e?f(l):""),_r(1,e?f(n.mortar?zt.minimum:3,0,Math.PI,36):"");const d=Vs(o,4,o.angle);_r(2,n.mortar?"":f(3.35,o.angle,Math.acos(.64),24)+"M"+Yn(c(Vs(o,3.35,o.angle-.18)))+"L"+Yn(c(d))+"L"+Yn(c(Vs(o,3.35,o.angle+.18)))),_r(3,e&&a?"M"+Yn(h)+"L"+Yn(c(Vs(o,6,a.turret))):"");const p=t&&e&&!n.mortar?Pd(n,t,i):void 0,m=t&&n.mortar&&s?wo(s,n,t):"",_=!!t&&(n.mortar?!!m:e?!p?.valid:R(o,t)<.75);tr.dataset.state=_?"invalid":p?.blocked?"blocked":"clear";const v=t&&c(p?.hit??t);return _r(4,v?"M"+Yn(h)+"L"+Yn(v):""),_r(5,p?.blocked&&v&&t?"M"+Yn(v)+"L"+Yn(c(t)):""),_r(6,v?"M"+Yn(v)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),t?n.mortar?m||`Навесной огонь · ${R(o,t).toFixed(1)} м · ${zt.ammo} боеп.`:e?p?(_?p.distance<3?"Слишком близко":"Вне дальности":p.blocked?"Преграда":"До цели")+" · "+p.distance.toFixed(1)+" м":"За границей карты":_?"Слишком близко":"Отпустите для разворота":void 0}function _c(n){return Array.from({length:3},(e,t)=>Array.isArray(n?.[t])?[...n[t]]:[])}function up(n,e){const t=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=n.squads[i];if(!r||r.team!==n.player||!r.men.some(o=>o.hp>0))continue;const s=n.squads[r.carrier??i];s?.team===n.player&&G(s).length&&t.add(s.id)}return[...t]}function og(n){if(n.winner<0)return"";const e=n.supply?.teams[1-n.player].opening,t=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(o,a)=>"<tr><th>"+o+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(o=>(n.supply?.teams[o].replaced??0)+n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),s=[0,1].map(o=>n.squads.filter(a=>a.team===o&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+Ta[n.armies[0]]+"</td><td>"+(n.armies[1]===1?"ГЕР":Ta[n.armies[1]])+"</td></tr></thead><tbody>"+(n.annihilation?"":i("Очки",n.score.map(Math.ceil)))+(n.supply?i("Захваты",n.supply.teams.map(o=>o.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",s)+(n.squads.some(o=>o.vehicle)?i("Потери техники",[0,1].map(o=>n.squads.filter(a=>a.team===o&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+t+"</small>":"")+"</section>"}function fp(n){if(n.carrier!=null||n.inside||n.boarding!=null||n.retrieval||!n.men.some(s=>s.hp>0))return;const e=n.marchContact?{goal:n.marchContact.goal,caption:"После боя"}:n.vehicle?.traffic?{goal:n.vehicle.traffic.goal,caption:"После разъезда"}:void 0,t=n.men.find(s=>s.hp>0&&s.route.length),i=e?.goal??t?.route.at(-1);if(!i)return;const r=t?t.route:[];return{goal:i,mover:t,path:r,pending:e}}function ag(n,e,t,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][n],Math.sqrt([38e4,85e4,16e5,26e5][n]/(e*t)))}const qf=new WeakMap;function Dn(n,e){qf.get(n)!==e&&(qf.set(n,e),n.innerHTML=e)}const Wu="180",lg=0,Yf=1,cg=2,ug=0,sl=1,fg=2,Ii=3,fr=0,An=1,mi=2,or=0,_s=1,$f=2,jf=3,Kf=4,hg=5,Ir=100,dg=101,pg=102,mg=103,gg=104,vg=200,xg=201,_g=202,Mg=203,Mc=204,yc=205,yg=206,Sg=207,bg=208,Eg=209,Tg=210,wg=211,Ag=212,Rg=213,Cg=214,Sc=0,bc=1,Ec=2,Rs=3,Tc=4,wc=5,Ac=6,Rc=7,Xu=0,Pg=1,Ig=2,ar=0,Dg=1,Lg=2,Ug=3,zg=4,Ng=5,Fg=6,kg=7,hp=300,Cs=301,Ps=302,Cc=303,Pc=304,ol=306,Ic=1e3,Br=1001,Dc=1002,Fn=1003,Og=1004,ko=1005,ii=1006,wl=1007,Gr=1008,yi=1009,dp=1010,pp=1011,ho=1012,qu=1013,Wr=1014,gi=1015,Ro=1016,Yu=1017,$u=1018,po=1020,mp=35902,gp=35899,vp=1021,xp=1022,ri=1023,mo=1026,go=1027,al=1028,ju=1029,_p=1030,Ku=1031,Zu=1033,ha=33776,da=33777,pa=33778,ma=33779,Lc=35840,Uc=35841,zc=35842,Nc=35843,Fc=36196,kc=37492,Oc=37496,Bc=37808,Gc=37809,Hc=37810,Vc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,$c=37816,jc=37817,Kc=37818,Zc=37819,Jc=37820,Qc=37821,eu=36492,tu=36494,nu=36495,iu=36283,ru=36284,su=36285,ou=36286,Bg=3200,Gg=3201,Ju=0,Hg=1,nr="",wn="srgb",Is="srgb-linear",Ua="linear",At="srgb",jr=7680,Zf=519,Vg=512,Wg=513,Xg=514,Mp=515,qg=516,Yg=517,$g=518,jg=519,Jf=35044,Kg=35048,Qf="300 es",vi=2e3,za=2001;class Ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let eh=1234567;const ao=Math.PI/180,vo=180/Math.PI;function Fs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function Zg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Jg(n,e,t){return n!==e?(t-n)/(e-n):0}function lo(n,e,t){return(1-t)*n+t*e}function Qg(n,e,t,i){return lo(n,e,1-Math.exp(-t*i))}function ev(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function tv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function nv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function iv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function rv(n,e){return n+Math.random()*(e-n)}function sv(n){return n*(.5-Math.random())}function ov(n){n!==void 0&&(eh=n);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function av(n){return n*ao}function lv(n){return n*vo}function cv(n){return(n&n-1)===0&&n!==0}function uv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function fv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hv(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const dv={DEG2RAD:ao,RAD2DEG:vo,generateUUID:Fs,clamp:st,euclideanModulo:Qu,mapLinear:Zg,inverseLerp:Jg,lerp:lo,damp:Qg,pingpong:ev,smoothstep:tv,smootherstep:nv,randInt:iv,randFloat:rv,randFloatSpread:sv,seededRandom:ov,degToRad:av,radToDeg:lv,isPowerOfTwo:cv,ceilPowerOfTwo:uv,floorPowerOfTwo:fv,setQuaternionFromProperEuler:hv,normalize:Mn,denormalize:fs};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Co{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],m=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=_;return}if(f!==_||l!==d||c!==p||h!==m){let v=1-a;const u=l*d+c*p+h*m+f*_,g=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const M=Math.sqrt(x),S=Math.atan2(M,u*g);v=Math.sin(v*S)/M,a=Math.sin(a*S)/M}const y=a*g;if(l=l*v+d*y,c=c*v+p*y,h=h*v+m*y,f=f*v+_*y,v===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*p-c*d,e[t+1]=l*m+h*d+c*f-a*p,e[t+2]=c*m+h*p+a*d-l*f,e[t+3]=h*m-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"YXZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"ZXY":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"ZYX":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"YZX":this._x=d*h*f+c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f-d*p*m;break;case"XZY":this._x=d*h*f-c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Al=new B,th=new Co;class je{constructor(e,t,i,r,s,o,a,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],m=i[8],_=r[0],v=r[3],u=r[6],g=r[1],x=r[4],y=r[7],M=r[2],S=r[5],T=r[8];return s[0]=o*_+a*g+l*M,s[3]=o*v+a*x+l*S,s[6]=o*u+a*y+l*T,s[1]=c*_+h*g+f*M,s[4]=c*v+h*x+f*S,s[7]=c*u+h*y+f*T,s[2]=d*_+p*g+m*M,s[5]=d*v+p*x+m*S,s[8]=d*u+p*y+m*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,p=c*s-o*l,m=t*f+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rl=new je;function yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pv(){const n=Na("canvas");return n.style.display="block",n}const nh={};function xo(n){n in nh||(nh[n]=!0,console.warn(n))}function mv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const ih=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gv(){const n={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?Ua:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Is]:{primaries:e,whitePoint:i,transfer:Ua,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}const gt=gv();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Kr;class vv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Kr===void 0&&(Kr=Na("canvas")),Kr.width=e.width,Kr.height=e.height;const r=Kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Kr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Na("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Bi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xv=0;class ef{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Cl(r[o].image)):s.push(Cl(r[o]))}else s=Cl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Cl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _v=0;const Pl=new B;class xn extends Ns{constructor(e=xn.DEFAULT_IMAGE,t=xn.DEFAULT_MAPPING,i=Br,r=Br,s=ii,o=Gr,a=ri,l=yi,c=xn.DEFAULT_ANISOTROPY,h=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=Fs(),this.name="",this.source=new ef(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ic:e.x=e.x-Math.floor(e.x);break;case Br:e.x=e.x<0?0:1;break;case Dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ic:e.y=e.y-Math.floor(e.y);break;case Br:e.y=e.y<0?0:1;break;case Dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=hp;xn.DEFAULT_ANISOTROPY=1;class Vt{constructor(e=0,t=0,i=0,r=1){Vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],m=l[9],_=l[2],v=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(p+1)/2,M=(u+1)/2,S=(h+d)/4,T=(f+_)/4,C=(m+v)/4;return x>y&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=S/i,s=T/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=C/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=T/s,r=C/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-_)/g,this.z=(d-h)/g,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mv extends Ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new xn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ef(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hr extends Mv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Sp extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yv extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),Bo.subVectors(this.max,Ws),Zr.subVectors(e.a,Ws),Jr.subVectors(e.b,Ws),Qr.subVectors(e.c,Ws),Xi.subVectors(Jr,Zr),qi.subVectors(Qr,Jr),Mr.subVectors(Zr,Qr);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-Mr.z,Mr.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,Mr.z,0,-Mr.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-Mr.y,Mr.x,0];return!Il(t,Zr,Jr,Qr,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Zr,Jr,Qr,Bo))?!1:(Go.crossVectors(Xi,qi),t=[Go.x,Go.y,Go.z],Il(t,Zr,Jr,Qr,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wi=[new B,new B,new B,new B,new B,new B,new B,new B],$n=new B,Oo=new fn,Zr=new B,Jr=new B,Qr=new B,Xi=new B,qi=new B,Mr=new B,Ws=new B,Bo=new B,Go=new B,yr=new B;function Il(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){yr.fromArray(n,s);const a=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),l=e.dot(yr),c=t.dot(yr),h=i.dot(yr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Sv=new fn,Xs=new B,Dl=new B;class Wi{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Sv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);const t=Xs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Xs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Dl)),this.expandByPoint(Xs.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ai=new B,Ll=new B,Ho=new B,Yi=new B,Ul=new B,Vo=new B,zl=new B;class tf{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ll.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Ll);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ho),a=Yi.dot(this.direction),l=-Yi.dot(Ho),c=Yi.lengthSq(),h=Math.abs(1-o*o);let f,d,p,m;if(h>0)if(f=o*l-a,d=o*a-l,m=s*h,f>=0)if(d>=-m)if(d<=m){const _=1/h;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ll).addScaledVector(Ho,d),p}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);const i=Ai.dot(this.direction),r=Ai.dot(Ai)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,r,s){Ul.subVectors(t,e),Vo.subVectors(i,e),zl.crossVectors(Ul,Vo);let o=this.direction.dot(zl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);const l=a*this.direction.dot(Vo.crossVectors(Yi,Vo));if(l<0)return null;const c=a*this.direction.dot(Ul.cross(Yi));if(c<0||l+c>o)return null;const h=-a*Yi.dot(zl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,t,i,r,s,o,a,l,c,h,f,d,p,m,_,v){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,d,p,m,_,v)}set(e,t,i,r,s,o,a,l,c,h,f,d,p,m,_,v){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=m,u[11]=_,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/es.setFromMatrixColumn(e,0).length(),s=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*h,p=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,p=l*f,m=c*h,_=c*f;t[0]=d+_*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,p=l*f,m=c*h,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,p=o*f,m=a*h,_=a*f;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*f,t[8]=m*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+m,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=o*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bv,e,Ev)}lookAt(e,t,i){const r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),$i.crossVectors(i,Pn),$i.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),$i.crossVectors(i,Pn)),$i.normalize(),Wo.crossVectors(Pn,$i),r[0]=$i.x,r[4]=Wo.x,r[8]=Pn.x,r[1]=$i.y,r[5]=Wo.y,r[9]=Pn.y,r[2]=$i.z,r[6]=Wo.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],m=i[2],_=i[6],v=i[10],u=i[14],g=i[3],x=i[7],y=i[11],M=i[15],S=r[0],T=r[4],C=r[8],b=r[12],E=r[1],I=r[5],P=r[9],U=r[13],O=r[2],W=r[6],X=r[10],Z=r[14],Y=r[3],se=r[7],he=r[11],xe=r[15];return s[0]=o*S+a*E+l*O+c*Y,s[4]=o*T+a*I+l*W+c*se,s[8]=o*C+a*P+l*X+c*he,s[12]=o*b+a*U+l*Z+c*xe,s[1]=h*S+f*E+d*O+p*Y,s[5]=h*T+f*I+d*W+p*se,s[9]=h*C+f*P+d*X+p*he,s[13]=h*b+f*U+d*Z+p*xe,s[2]=m*S+_*E+v*O+u*Y,s[6]=m*T+_*I+v*W+u*se,s[10]=m*C+_*P+v*X+u*he,s[14]=m*b+_*U+v*Z+u*xe,s[3]=g*S+x*E+y*O+M*Y,s[7]=g*T+x*I+y*W+M*se,s[11]=g*C+x*P+y*X+M*he,s[15]=g*b+x*U+y*Z+M*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],m=e[3],_=e[7],v=e[11],u=e[15];return m*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+_*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+v*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*h-i*c*h)+u*(-r*a*h-t*l*f+t*a*d+r*o*f-i*o*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],m=e[12],_=e[13],v=e[14],u=e[15],g=f*v*c-_*d*c+_*l*p-a*v*p-f*l*u+a*d*u,x=m*d*c-h*v*c-m*l*p+o*v*p+h*l*u-o*d*u,y=h*_*c-m*f*c+m*a*p-o*_*p-h*a*u+o*f*u,M=m*f*l-h*_*l-m*a*d+o*_*d+h*a*v-o*f*v,S=t*g+i*x+r*y+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=g*T,e[1]=(_*d*s-f*v*s-_*r*p+i*v*p+f*r*u-i*d*u)*T,e[2]=(a*v*s-_*l*s+_*r*c-i*v*c-a*r*u+i*l*u)*T,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*T,e[4]=x*T,e[5]=(h*v*s-m*d*s+m*r*p-t*v*p-h*r*u+t*d*u)*T,e[6]=(m*l*s-o*v*s-m*r*c+t*v*c+o*r*u-t*l*u)*T,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*p+t*l*p)*T,e[8]=y*T,e[9]=(m*f*s-h*_*s-m*i*p+t*_*p+h*i*u-t*f*u)*T,e[10]=(o*_*s-m*a*s+m*i*c-t*_*c-o*i*u+t*a*u)*T,e[11]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*p-t*a*p)*T,e[12]=M*T,e[13]=(h*_*r-m*f*r+m*i*d-t*_*d-h*i*v+t*f*v)*T,e[14]=(m*a*r-o*_*r-m*i*l+t*_*l+o*i*v-t*a*v)*T,e[15]=(o*f*r-h*a*r+h*i*l-t*f*l-o*i*d+t*a*d)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,d=s*c,p=s*h,m=s*f,_=o*h,v=o*f,u=a*f,g=l*c,x=l*h,y=l*f,M=i.x,S=i.y,T=i.z;return r[0]=(1-(_+u))*M,r[1]=(p+y)*M,r[2]=(m-x)*M,r[3]=0,r[4]=(p-y)*S,r[5]=(1-(d+u))*S,r[6]=(v+g)*S,r[7]=0,r[8]=(m+x)*T,r[9]=(v-g)*T,r[10]=(1-(d+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=es.set(r[0],r[1],r[2]).length();const o=es.set(r[4],r[5],r[6]).length(),a=es.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);const c=1/s,h=1/o,f=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=vi,l=!1){const c=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===vi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===za)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=vi,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===vi)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===za)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const es=new B,jn=new Tt,bv=new B(0,0,0),Ev=new B(1,1,1),$i=new B,Wo=new B,Pn=new B,sh=new Tt,oh=new Co;class Xn{constructor(e=0,t=0,i=0,r=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oh.setFromEuler(this),this.setFromQuaternion(oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class nf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tv=0;const ah=new B,ts=new Co,Ri=new Tt,Xo=new B,qs=new B,wv=new B,Av=new Co,lh=new B(1,0,0),ch=new B(0,1,0),uh=new B(0,0,1),fh={type:"added"},Rv={type:"removed"},ns={type:"childadded",child:null},Nl={type:"childremoved",child:null};class Yt extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new B,t=new Xn,i=new Co,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new je}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xo.copy(e):Xo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(qs,Xo,this.up):Ri.lookAt(Xo,qs,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),ts.setFromRotationMatrix(Ri),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rv),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Av,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Yt.DEFAULT_UP=new B(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new B,Ci=new B,Fl=new B,Pi=new B,is=new B,rs=new B,hh=new B,kl=new B,Ol=new B,Bl=new B,Gl=new Vt,Hl=new Vt,Vl=new Vt;class ti{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Kn.subVectors(e,t),r.cross(Kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Kn.subVectors(r,t),Ci.subVectors(i,t),Fl.subVectors(e,t);const o=Kn.dot(Kn),a=Kn.dot(Ci),l=Kn.dot(Fl),c=Ci.dot(Ci),h=Ci.dot(Fl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Gl.setScalar(0),Hl.setScalar(0),Vl.setScalar(0),Gl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,i),Vl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Gl,s.x),o.addScaledVector(Hl,s.y),o.addScaledVector(Vl,s.z),o}static isFrontFacing(e,t,i,r){return Kn.subVectors(i,t),Ci.subVectors(e,t),Kn.cross(Ci).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Kn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ti.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;is.subVectors(r,i),rs.subVectors(s,i),kl.subVectors(e,i);const l=is.dot(kl),c=rs.dot(kl);if(l<=0&&c<=0)return t.copy(i);Ol.subVectors(e,r);const h=is.dot(Ol),f=rs.dot(Ol);if(h>=0&&f<=h)return t.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(is,o);Bl.subVectors(e,s);const p=is.dot(Bl),m=rs.dot(Bl);if(m>=0&&p<=m)return t.copy(s);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(rs,a);const v=h*m-p*f;if(v<=0&&f-h>=0&&p-m>=0)return hh.subVectors(s,r),a=(f-h)/(f-h+(p-m)),t.copy(r).addScaledVector(hh,a);const u=1/(v+_+d);return o=_*u,a=d*u,t.copy(i).addScaledVector(is,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=Qu(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Wl(o,s,e+1/3),this.g=Wl(o,s,e),this.b=Wl(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=wn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){const i=bp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return gt.workingToColorSpace(mn.copy(this),e),Math.round(st(mn.r*255,0,255))*65536+Math.round(st(mn.g*255,0,255))*256+Math.round(st(mn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(mn.copy(this),t);const i=mn.r,r=mn.g,s=mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=wn){gt.workingToColorSpace(mn.copy(this),e);const t=mn.r,i=mn.g,r=mn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(qo);const i=lo(ji.h,qo.h,t),r=lo(ji.s,qo.s,t),s=lo(ji.l,qo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Je;Je.NAMES=bp;let Cv=0;class ks extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=_s,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=yc,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==fr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mc&&(i.blendSrc=this.blendSrc),this.blendDst!==yc&&(i.blendDst=this.blendDst),this.blendEquation!==Ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class En extends ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new B,Yo=new tt;let Pv=0;class Vn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),i=Mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),i=Mn(i,this.array),r=Mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Mn(t,this.array),i=Mn(i,this.array),r=Mn(r,this.array),s=Mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jf&&(e.usage=this.usage),e}}class Ep extends Vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Tp extends Vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Lt extends Vn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Iv=0;const Bn=new Tt,Xl=new Yt,ss=new B,In=new fn,Ys=new fn,sn=new B;class dn extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?Tp:Ep)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(In.min,Ys.min),In.expandByPoint(sn),sn.addVectors(In.max,Ys.max),In.expandByPoint(sn)):(In.expandByPoint(Ys.min),In.expandByPoint(Ys.max))}In.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(sn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(ss.fromBufferAttribute(e,c),sn.add(ss)),r=Math.max(r,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new B,l[C]=new B;const c=new B,h=new B,f=new B,d=new tt,p=new tt,m=new tt,_=new B,v=new B;function u(C,b,E){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,E),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,b),m.fromBufferAttribute(s,E),h.sub(c),f.sub(c),p.sub(d),m.sub(d);const I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(I),v.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),a[C].add(_),a[b].add(_),a[E].add(_),l[C].add(v),l[b].add(v),l[E].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let C=0,b=g.length;C<b;++C){const E=g[C],I=E.start,P=E.count;for(let U=I,O=I+P;U<O;U+=3)u(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new B,y=new B,M=new B,S=new B;function T(C){M.fromBufferAttribute(r,C),S.copy(M);const b=a[C];x.copy(b),x.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(S,b);const I=y.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,b=g.length;C<b;++C){const E=g[C],I=E.start,P=E.count;for(let U=I,O=I+P;U<O;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let p=0,m=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let u=0;u<h;u++)d[m++]=c[p++]}return new Vn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dh=new Tt,Sr=new tf,$o=new Wi,ph=new B,jo=new B,Ko=new B,Zo=new B,ql=new B,Jo=new B,mh=new B,Qo=new B;class Zt extends Yt{constructor(e=new dn,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Jo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(ql.fromBufferAttribute(f,e),o?Jo.addScaledVector(ql,h):Jo.addScaledVector(ql.sub(t),h))}t.add(Jo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),Sr.copy(e.ray).recast(e.near),!($o.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere($o,ph)===null||Sr.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(dh.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(dh),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const v=d[m],u=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=g,M=x;y<M;y+=3){const S=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);r=ea(this,u,e,i,c,h,f,S,T,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=m,u=_;v<u;v+=3){const g=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);r=ea(this,o,e,i,c,h,f,g,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const v=d[m],u=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=g,M=x;y<M;y+=3){const S=y,T=y+1,C=y+2;r=ea(this,u,e,i,c,h,f,S,T,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=m,u=_;v<u;v+=3){const g=v,x=v+1,y=v+2;r=ea(this,o,e,i,c,h,f,g,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Dv(n,e,t,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===fr,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:n}}function ea(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,jo),n.getVertexPosition(l,Ko),n.getVertexPosition(c,Zo);const h=Dv(n,e,t,i,jo,Ko,Zo,mh);if(h){const f=new B;ti.getBarycoord(mh,jo,Ko,Zo,f),r&&(h.uv=ti.getInterpolatedAttribute(r,a,l,c,f,new tt)),s&&(h.uv1=ti.getInterpolatedAttribute(s,a,l,c,f,new tt)),o&&(h.normal=ti.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new B,materialIndex:0};ti.getNormal(jo,Ko,Zo,d.normal),h.face=d,h.barycoord=f}return h}class bi extends dn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(f,2));function m(_,v,u,g,x,y,M,S,T,C,b){const E=y/T,I=M/C,P=y/2,U=M/2,O=S/2,W=T+1,X=C+1;let Z=0,Y=0;const se=new B;for(let he=0;he<X;he++){const xe=he*I-U;for(let Ue=0;Ue<W;Ue++){const lt=Ue*E-P;se[_]=lt*g,se[v]=xe*x,se[u]=O,c.push(se.x,se.y,se.z),se[_]=0,se[v]=0,se[u]=S>0?1:-1,h.push(se.x,se.y,se.z),f.push(Ue/T),f.push(1-he/C),Z+=1}}for(let he=0;he<C;he++)for(let xe=0;xe<T;xe++){const Ue=d+xe+W*he,lt=d+xe+W*(he+1),vt=d+(xe+1)+W*(he+1),it=d+(xe+1)+W*he;l.push(Ue,lt,it),l.push(lt,vt,it),Y+=6}a.addGroup(p,Y,b),p+=Y,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ds(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function yn(n){const e={};for(let t=0;t<n.length;t++){const i=Ds(n[t]);for(const r in i)e[r]=i[r]}return e}function Lv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const Uv={clone:Ds,merge:yn};var zv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zv,this.fragmentShader=Nv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Lv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ap extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new B,gh=new tt,vh=new tt;class Gn extends Ap{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,gh,vh),t.subVectors(vh,gh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ao*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const os=-90,as=1;class Fv extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(os,as,e,t);r.layers=this.layers,this.add(r);const s=new Gn(os,as,e,t);s.layers=this.layers,this.add(s);const o=new Gn(os,as,e,t);o.layers=this.layers,this.add(o);const a=new Gn(os,as,e,t);a.layers=this.layers,this.add(a);const l=new Gn(os,as,e,t);l.layers=this.layers,this.add(l);const c=new Gn(os,as,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Rp extends xn{constructor(e=[],t=Cs,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kv extends hr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Rp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bi(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:or});s.uniforms.tEquirect.value=t;const o=new Zt(r,s),a=t.minFilter;return t.minFilter===Gr&&(t.minFilter=ii),new Fv(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class ps extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ov={type:"move"};class Yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,i),u=this._getHandJoint(c,_);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ov)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ps;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class rf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new rf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sf extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cp extends xn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Fn,h=Fn,f,d){super(null,o,a,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xh extends Vn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ls=new Tt,_h=new Tt,ta=[],Mh=new fn,Bv=new Tt,$s=new Zt,js=new Wi;class Ei extends Zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Bv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ls),Mh.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(Mh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ls),js.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(i),e.ray.intersectsSphere(js)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ls),_h.multiplyMatrices(i,ls),$s.matrixWorld=_h,$s.raycast(e,ta);for(let o=0,a=ta.length;o<a;o++){const l=ta[o];l.instanceId=s,l.object=this,t.push(l)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cp(new Float32Array(r*this.count),r,this.count,al,gi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $l=new B,Gv=new B,Hv=new je;class Qi{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=$l.subVectors(i,t).cross(Gv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta($l),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hv.getNormalMatrix(e),r=this.coplanarPoint($l).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const br=new Wi,Vv=new tt(.5,.5),na=new B;class ll{constructor(e=new Qi,t=new Qi,i=new Qi,r=new Qi,s=new Qi,o=new Qi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],p=s[7],m=s[8],_=s[9],v=s[10],u=s[11],g=s[12],x=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-o,p-h,u-m,M-g).normalize(),r[1].setComponents(c+o,p+h,u+m,M+g).normalize(),r[2].setComponents(c+a,p+f,u+_,M+x).normalize(),r[3].setComponents(c-a,p-f,u-_,M-x).normalize(),i)r[4].setComponents(l,d,v,y).normalize(),r[5].setComponents(c-l,p-d,u-v,M-y).normalize();else if(r[4].setComponents(c-l,p-d,u-v,M-y).normalize(),t===vi)r[5].setComponents(c+l,p+d,u+v,M+y).normalize();else if(t===za)r[5].setComponents(l,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);const t=Vv.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cl extends xn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class of extends xn{constructor(e,t,i=Wr,r,s,o,a=Fn,l=Fn,c,h=mo,f=1){if(h!==mo&&h!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ef(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Pp extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Po extends dn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],d=[],p=[];let m=0;const _=[],v=i/2;let u=0;g(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(p,2));function g(){const y=new B,M=new B;let S=0;const T=(t-e)/i;for(let C=0;C<=s;C++){const b=[],E=C/s,I=E*(t-e)+e;for(let P=0;P<=r;P++){const U=P/r,O=U*l+a,W=Math.sin(O),X=Math.cos(O);M.x=I*W,M.y=-E*i+v,M.z=I*X,f.push(M.x,M.y,M.z),y.set(W,T,X).normalize(),d.push(y.x,y.y,y.z),p.push(U,1-E),b.push(m++)}_.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){const E=_[b][C],I=_[b+1][C],P=_[b+1][C+1],U=_[b][C+1];(e>0||b!==0)&&(h.push(E,I,U),S+=3),(t>0||b!==s-1)&&(h.push(I,P,U),S+=3)}c.addGroup(u,S,0),u+=S}function x(y){const M=m,S=new tt,T=new B;let C=0;const b=y===!0?e:t,E=y===!0?1:-1;for(let P=1;P<=r;P++)f.push(0,v*E,0),d.push(0,E,0),p.push(.5,.5),m++;const I=m;for(let P=0;P<=r;P++){const O=P/r*l+a,W=Math.cos(O),X=Math.sin(O);T.x=b*X,T.y=v*E,T.z=b*W,f.push(T.x,T.y,T.z),d.push(0,E,0),S.x=W*.5+.5,S.y=X*.5*E+.5,p.push(S.x,S.y),m++}for(let P=0;P<r;P++){const U=M+P,O=I+P;y===!0?h.push(O,O+1,U):h.push(O+1,O,U),C+=3}c.addGroup(u,C,y===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Io extends dn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Lt(s,3)),this.setAttribute("normal",new Lt(s.slice(),3)),this.setAttribute("uv",new Lt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const x=new B,y=new B,M=new B;for(let S=0;S<t.length;S+=3)p(t[S+0],x),p(t[S+1],y),p(t[S+2],M),l(x,y,M,g)}function l(g,x,y,M){const S=M+1,T=[];for(let C=0;C<=S;C++){T[C]=[];const b=g.clone().lerp(y,C/S),E=x.clone().lerp(y,C/S),I=S-C;for(let P=0;P<=I;P++)P===0&&C===S?T[C][P]=b:T[C][P]=b.clone().lerp(E,P/I)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){const E=Math.floor(b/2);b%2===0?(d(T[C][E+1]),d(T[C+1][E]),d(T[C][E])):(d(T[C][E+1]),d(T[C+1][E+1]),d(T[C+1][E]))}}function c(g){const x=new B;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(g),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const g=new B;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const y=v(g)/2/Math.PI+.5,M=u(g)/Math.PI+.5;o.push(y,1-M)}m(),f()}function f(){for(let g=0;g<o.length;g+=6){const x=o[g+0],y=o[g+2],M=o[g+4],S=Math.max(x,y,M),T=Math.min(x,y,M);S>.9&&T<.1&&(x<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),M<.2&&(o[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function p(g,x){const y=g*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function m(){const g=new B,x=new B,y=new B,M=new B,S=new tt,T=new tt,C=new tt;for(let b=0,E=0;b<s.length;b+=9,E+=6){g.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),M.copy(g).add(x).add(y).divideScalar(3);const I=v(M);_(S,E+0,g,I),_(T,E+2,x,I),_(C,E+4,y,I)}}function _(g,x,y,M){M<0&&g.x===1&&(o[x]=g.x-1),y.x===0&&y.z===0&&(o[x]=M/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.vertices,e.indices,e.radius,e.details)}}class af extends Io{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new af(e.radius,e.detail)}}class lf extends Io{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lf(e.radius,e.detail)}}class cf extends Io{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cf(e.radius,e.detail)}}class qn extends dn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=t/l,p=[],m=[],_=[],v=[];for(let u=0;u<h;u++){const g=u*d-o;for(let x=0;x<c;x++){const y=x*f-s;m.push(y,-g,0),_.push(0,0,1),v.push(x/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<a;g++){const x=g+c*u,y=g+c*(u+1),M=g+1+c*(u+1),S=g+1+c*u;p.push(x,y,S),p.push(y,M,S)}this.setIndex(p),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Os extends dn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const d=(t-e)/r,p=new B,m=new tt;for(let _=0;_<=r;_++){for(let v=0;v<=i;v++){const u=s+v/i*o;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}f+=d}for(let _=0;_<r;_++){const v=_*(i+1);for(let u=0;u<i;u++){const g=u+v,x=g,y=g+i+1,M=g+i+2,S=g+1;a.push(x,y,S),a.push(y,M,S)}}this.setIndex(a),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ul extends dn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new B,d=new B,p=[],m=[],_=[],v=[];for(let u=0;u<=i;u++){const g=[],x=u/i;let y=0;u===0&&o===0?y=.5/t:u===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){const S=M/t;f.x=-e*Math.cos(r+S*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+S*s)*Math.sin(o+x*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),v.push(S+y,1-x),g.push(c++)}h.push(g)}for(let u=0;u<i;u++)for(let g=0;g<t;g++){const x=h[u][g+1],y=h[u][g],M=h[u+1][g],S=h[u+1][g+1];(u!==0||o>0)&&p.push(x,y,S),(u!==i-1||l<Math.PI)&&p.push(y,M,S)}this.setIndex(p),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fl extends dn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new B,f=new B,d=new B;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){const _=m/r*s,v=p/i*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(_),f.y=(e+t*Math.cos(v))*Math.sin(_),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){const _=(r+1)*p+m-1,v=(r+1)*(p-1)+m-1,u=(r+1)*(p-1)+m,g=(r+1)*p+m;o.push(_,v,g),o.push(v,u,g)}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ip extends ks{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uf extends ks{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wv extends ks{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xv extends ks{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Dp extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qv extends Dp{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const jl=new Tt,yh=new B,Sh=new B;class Yv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),Sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sh),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Lp extends Ap{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $v extends Yv{constructor(){super(new Lp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jv extends Dp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new $v}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Kv extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const bh=new Tt;class Zv{constructor(e,t,i=0,r=1/0){this.ray=new tf(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new nf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,i=[]){return au(e,this,i,t),i.sort(Eh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)au(e[r],this,i,t);return i.sort(Eh),i}}function Eh(n,e){return n.distance-e.distance}function au(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)au(s[o],e,t,!0)}}function Th(n,e,t,i){const r=Jv(i);switch(t){case vp:return n*e;case al:return n*e/r.components*r.byteLength;case ju:return n*e/r.components*r.byteLength;case _p:return n*e*2/r.components*r.byteLength;case Ku:return n*e*2/r.components*r.byteLength;case xp:return n*e*3/r.components*r.byteLength;case ri:return n*e*4/r.components*r.byteLength;case Zu:return n*e*4/r.components*r.byteLength;case ha:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:case Nc:return Math.max(n,16)*Math.max(e,8)/4;case Lc:case zc:return Math.max(n,8)*Math.max(e,8)/2;case Fc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case iu:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*8;case su:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jv(n){switch(n){case yi:case dp:return{byteLength:1,components:1};case ho:case pp:case Ro:return{byteLength:2,components:1};case Yu:case $u:return{byteLength:2,components:4};case Wr:case qu:case gi:return{byteLength:4,components:1};case mp:case gp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wu);function Up(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Qv(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<f.length;p++){const m=f[d],_=f[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,m=f.length;p<m;p++){const _=f[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
	
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#endif`,Jx=`struct PhysicalMaterial {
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
}`,Qx=`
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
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
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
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
#endif`,U_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,O_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,x1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,T1=`#define TOON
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
}`,w1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,D1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:rx,alphatest_pars_fragment:sx,aomap_fragment:ox,aomap_pars_fragment:ax,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:ux,beginnormal_vertex:fx,bsdfs:hx,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:xx,color_fragment:_x,color_pars_fragment:Mx,color_pars_vertex:yx,color_vertex:Sx,common:bx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Tx,displacementmap_pars_vertex:wx,displacementmap_vertex:Ax,emissivemap_fragment:Rx,emissivemap_pars_fragment:Cx,colorspace_fragment:Px,colorspace_pars_fragment:Ix,envmap_fragment:Dx,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Ux,envmap_pars_vertex:zx,envmap_physical_pars_fragment:qx,envmap_vertex:Nx,fog_vertex:Fx,fog_pars_vertex:kx,fog_fragment:Ox,fog_pars_fragment:Bx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:Yx,lights_toon_pars_fragment:$x,lights_phong_fragment:jx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Zx,lights_physical_pars_fragment:Jx,lights_fragment_begin:Qx,lights_fragment_maps:e_,lights_fragment_end:t_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:s_,map_fragment:o_,map_pars_fragment:a_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:f_,morphinstance_vertex:h_,morphcolor_vertex:d_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:v_,normal_fragment_maps:x_,normal_pars_fragment:__,normal_pars_vertex:M_,normal_vertex:y_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:w_,opaque_fragment:A_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:P_,dithering_fragment:I_,dithering_pars_fragment:D_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:U_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:N_,shadowmap_vertex:F_,shadowmask_pars_fragment:k_,skinbase_vertex:O_,skinning_pars_vertex:B_,skinning_vertex:G_,skinnormal_vertex:H_,specularmap_fragment:V_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:$_,uv_pars_fragment:j_,uv_pars_vertex:K_,uv_vertex:Z_,worldpos_vertex:J_,background_vert:Q_,background_frag:e1,backgroundCube_vert:t1,backgroundCube_frag:n1,cube_vert:i1,cube_frag:r1,depth_vert:s1,depth_frag:o1,distanceRGBA_vert:a1,distanceRGBA_frag:l1,equirect_vert:c1,equirect_frag:u1,linedashed_vert:f1,linedashed_frag:h1,meshbasic_vert:d1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:v1,meshmatcap_frag:x1,meshnormal_vert:_1,meshnormal_frag:M1,meshphong_vert:y1,meshphong_frag:S1,meshphysical_vert:b1,meshphysical_frag:E1,meshtoon_vert:T1,meshtoon_frag:w1,points_vert:A1,points_frag:R1,shadow_vert:C1,shadow_frag:P1,sprite_vert:I1,sprite_frag:D1},pe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},di={basic:{uniforms:yn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:yn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:yn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:yn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:yn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:yn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:yn([pe.points,pe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:yn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:yn([pe.common,pe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:yn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:yn([pe.sprite,pe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:yn([pe.common,pe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:yn([pe.lights,pe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};di.physical={uniforms:yn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ia={r:0,b:0,g:0},Er=new Xn,L1=new Tt;function U1(n,e,t,i,r,s,o){const a=new Je(0);let l=s===!0?0:1,c,h,f=null,d=0,p=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1;const M=m(x);M===null?u(a,l):M&&M.isColor&&(u(M,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,y){const M=m(y);M&&(M.isCubeTexture||M.mapping===ol)?(h===void 0&&(h=new Zt(new bi(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Ds(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Er.copy(y.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Er)),h.material.toneMapped=gt.getTransfer(M.colorSpace)!==At,(f!==M||d!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Zt(new qn(2,2),new Vi({name:"BackgroundMaterial",uniforms:Ds(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=gt.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,y){x.getRGB(ia,wp(n)),i.buffers.color.setClear(ia.r,ia.g,ia.b,y,o)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(a,l)},render:_,addToRenderList:v,dispose:g}}function z1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(E,I,P,U,O){let W=!1;const X=f(U,P,I);s!==X&&(s=X,c(s.object)),W=p(E,U,P,O),W&&m(E,U,P,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(E,I,P,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function f(E,I,P){const U=P.wireframe===!0;let O=i[E.id];O===void 0&&(O={},i[E.id]=O);let W=O[I.id];W===void 0&&(W={},O[I.id]=W);let X=W[U];return X===void 0&&(X=d(l()),W[U]=X),X}function d(E){const I=[],P=[],U=[];for(let O=0;O<t;O++)I[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:U,object:E,attributes:{},index:null}}function p(E,I,P,U){const O=s.attributes,W=I.attributes;let X=0;const Z=P.getAttributes();for(const Y in Z)if(Z[Y].location>=0){const he=O[Y];let xe=W[Y];if(xe===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(xe=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(xe=E.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;X++}return s.attributesNum!==X||s.index!==U}function m(E,I,P,U){const O={},W=I.attributes;let X=0;const Z=P.getAttributes();for(const Y in Z)if(Z[Y].location>=0){let he=W[Y];he===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(he=E.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),O[Y]=xe,X++}s.attributes=O,s.attributesNum=X,s.index=U}function _(){const E=s.newAttributes;for(let I=0,P=E.length;I<P;I++)E[I]=0}function v(E){u(E,0)}function u(E,I){const P=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;P[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),O[E]!==I&&(n.vertexAttribDivisor(E,I),O[E]=I)}function g(){const E=s.newAttributes,I=s.enabledAttributes;for(let P=0,U=I.length;P<U;P++)I[P]!==E[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function x(E,I,P,U,O,W,X){X===!0?n.vertexAttribIPointer(E,I,P,O,W):n.vertexAttribPointer(E,I,P,U,O,W)}function y(E,I,P,U){_();const O=U.attributes,W=P.getAttributes(),X=I.defaultAttributeValues;for(const Z in W){const Y=W[Z];if(Y.location>=0){let se=O[Z];if(se===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){const he=se.normalized,xe=se.itemSize,Ue=e.get(se);if(Ue===void 0)continue;const lt=Ue.buffer,vt=Ue.type,it=Ue.bytesPerElement,Q=vt===n.INT||vt===n.UNSIGNED_INT||se.gpuType===qu;if(se.isInterleavedBufferAttribute){const ne=se.data,ye=ne.stride,ke=se.offset;if(ne.isInstancedInterleavedBuffer){for(let Re=0;Re<Y.locationSize;Re++)u(Y.location+Re,ne.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Re=0;Re<Y.locationSize;Re++)v(Y.location+Re);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Re=0;Re<Y.locationSize;Re++)x(Y.location+Re,xe/Y.locationSize,vt,he,ye*it,(ke+xe/Y.locationSize*Re)*it,Q)}else{if(se.isInstancedBufferAttribute){for(let ne=0;ne<Y.locationSize;ne++)u(Y.location+ne,se.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ne=0;ne<Y.locationSize;ne++)v(Y.location+ne);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let ne=0;ne<Y.locationSize;ne++)x(Y.location+ne,xe/Y.locationSize,vt,he,xe*it,xe/Y.locationSize*ne*it,Q)}}else if(X!==void 0){const he=X[Z];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(Y.location,he);break;case 3:n.vertexAttrib3fv(Y.location,he);break;case 4:n.vertexAttrib4fv(Y.location,he);break;default:n.vertexAttrib1fv(Y.location,he)}}}}g()}function M(){C();for(const E in i){const I=i[E];for(const P in I){const U=I[P];for(const O in U)h(U[O].object),delete U[O];delete I[P]}delete i[E]}}function S(E){if(i[E.id]===void 0)return;const I=i[E.id];for(const P in I){const U=I[P];for(const O in U)h(U[O].object),delete U[O];delete I[P]}delete i[E.id]}function T(E){for(const I in i){const P=i[I];if(P[E.id]===void 0)continue;const U=P[E.id];for(const O in U)h(U[O].object),delete U[O];delete P[E.id]}}function C(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:v,disableUnusedAttributes:g}}function N1(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];t.update(p,i,1)}function l(c,h,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*d[_];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function F1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==ri&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===Ro&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==yi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gi&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function k1(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Qi,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){const m=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,u=n.get(f);if(!r||m===null||m.length===0||s&&!v)s?h(null):c();else{const g=s?0:i,x=g*4;let y=u.clippingState||null;l.value=y,y=h(m,d,x,p);for(let M=0;M!==x;++M)y[M]=t[M];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,m){const _=f!==null?f.length:0;let v=null;if(_!==0){if(v=l.value,m!==!0||v===null){const u=p+_*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<u)&&(v=new Float32Array(u));for(let x=0,y=p;x!==_;++x,y+=4)o.copy(f[x]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function O1(n){let e=new WeakMap;function t(o,a){return a===Cc?o.mapping=Cs:a===Pc&&(o.mapping=Ps),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Cc||a===Pc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kv(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const ms=4,wh=[.125,.215,.35,.446,.526,.582],Dr=20,Kl=new Lp,Ah=new Je;let Zl=null,Jl=0,Ql=0,ec=!1;const Cr=(1+Math.sqrt(5))/2,cs=1/Cr,Rh=[new B(-Cr,cs,0),new B(Cr,cs,0),new B(-cs,0,Cr),new B(cs,0,Cr),new B(0,Cr,-cs),new B(0,Cr,cs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],B1=new B;class Ch{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=B1}=s;Zl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zl,Jl,Ql),this._renderer.xr.enabled=ec,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Ro,format:ri,colorSpace:Is,depthBuffer:!1},r=Ph(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(s)),this._blurMaterial=H1(s,e,t)}return r}_compileMaterial(e){const t=new Zt(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,i,r,s){const l=new Gn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Ah),f.toneMapping=ar,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const _=new En({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),v=new Zt(new bi,_);let u=!1;const g=e.background;g?g.isColor&&(_.color.copy(g),e.background=null,u=!0):(_.color.copy(Ah),u=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));const M=this._cubeSize;ra(r,y*M,x>2?M:0,M,M),f.setRenderTarget(r),u&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Cs||e.mapping===Ps;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ra(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Kl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rh[(r-s-1)%Rh.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Zt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Dr-1),_=s/m,v=isFinite(s)?1+Math.floor(h*_):Dr;v>Dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Dr}`);const u=[];let g=0;for(let T=0;T<Dr;++T){const C=T/_,b=Math.exp(-C*C/2);u.push(b),T===0?g+=b:T<v&&(g+=2*b)}for(let T=0;T<u.length;T++)u[T]=u[T]/g;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;const y=this._sizeLods[r],M=3*y*(r>x-ms?r-x+ms:0),S=4*(this._cubeSize-y);ra(t,M,S,3*y,2*y),l.setRenderTarget(t),l.render(f,Kl)}}function G1(n){const e=[],t=[],i=[];let r=n;const s=n-ms+1+wh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ms?l=wh[o-n+ms-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,_=3,v=2,u=1,g=new Float32Array(_*m*p),x=new Float32Array(v*m*p),y=new Float32Array(u*m*p);for(let S=0;S<p;S++){const T=S%3*2/3-1,C=S>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];g.set(b,_*m*S),x.set(d,v*m*S);const E=[S,S,S,S,S,S];y.set(E,u*m*S)}const M=new dn;M.setAttribute("position",new Vn(g,_)),M.setAttribute("uv",new Vn(x,v)),M.setAttribute("faceIndex",new Vn(y,u)),e.push(M),r>ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ph(n,e,t){const i=new hr(n,e,t);return i.texture.mapping=ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ra(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function H1(n,e,t){const i=new Float32Array(Dr),r=new B(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ff(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Ih(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ff(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Dh(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function ff(){return`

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
	`}function V1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Cc||l===Pc,h=l===Cs||l===Ps;if(c||h){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ch(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Ch(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function W1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function X1(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(f){const d=[],p=f.index,m=f.attributes.position;let _=0;if(p!==null){const g=p.array;_=p.version;for(let x=0,y=g.length;x<y;x+=3){const M=g[x+0],S=g[x+1],T=g[x+2];d.push(M,S,S,T,T,M)}}else if(m!==void 0){const g=m.array;_=m.version;for(let x=0,y=g.length/3-1;x<y;x+=3){const M=x+0,S=x+1,T=x+2;d.push(M,S,S,T,T,M)}}else return;const v=new(yp(d)?Tp:Ep)(d,1);v.version=_;const u=s.get(f);u&&e.remove(u),s.set(f,v)}function h(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function q1(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,d*o,m),t.update(p,i,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,m);let v=0;for(let u=0;u<m;u++)v+=p[u];t.update(v,i,1)}function f(d,p,m,_){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],_[u]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,m);let u=0;for(let g=0;g<m;g++)u+=p[g]*_[g];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Y1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $1(n,e,t){const i=new WeakMap,r=new Vt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var p=E;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),_===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*S*4*f),C=new Sp(T,M,S,f);C.type=gi,C.needsUpdate=!0;const b=y*4;for(let I=0;I<f;I++){const P=u[I],U=g[I],O=x[I],W=M*S*4*I;for(let X=0;X<P.count;X++){const Z=X*b;m===!0&&(r.fromBufferAttribute(P,X),T[W+Z+0]=r.x,T[W+Z+1]=r.y,T[W+Z+2]=r.z,T[W+Z+3]=0),_===!0&&(r.fromBufferAttribute(U,X),T[W+Z+4]=r.x,T[W+Z+5]=r.y,T[W+Z+6]=r.z,T[W+Z+7]=0),v===!0&&(r.fromBufferAttribute(O,X),T[W+Z+8]=r.x,T[W+Z+9]=r.y,T[W+Z+10]=r.z,T[W+Z+11]=O.itemSize===4?r.w:1)}}d={count:f,texture:C,size:new tt(M,S)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function j1(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const zp=new xn,Lh=new of(1,1),Np=new Sp,Fp=new yv,kp=new Rp,Uh=[],zh=[],Nh=new Float32Array(16),Fh=new Float32Array(9),kh=new Float32Array(4);function Bs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Uh[r];if(s===void 0&&(s=new Float32Array(r),Uh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hl(n,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function K1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Z1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function J1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Q1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function eM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;kh.set(i),n.uniformMatrix2fv(this.addr,!1,kh),nn(t,i)}}function tM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Fh.set(i),n.uniformMatrix3fv(this.addr,!1,Fh),nn(t,i)}}function nM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Nh.set(i),n.uniformMatrix4fv(this.addr,!1,Nh),nn(t,i)}}function iM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function sM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function oM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function aM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function cM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function uM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function fM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Lh.compareFunction=Mp,s=Lh):s=zp,t.setTexture2D(e||s,r)}function hM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Fp,r)}function dM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||kp,r)}function pM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Np,r)}function mM(n){switch(n){case 5126:return K1;case 35664:return Z1;case 35665:return J1;case 35666:return Q1;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return rM;case 35668:case 35672:return sM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return lM;case 36295:return cM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}function gM(n,e){n.uniform1fv(this.addr,e)}function vM(n,e){const t=Bs(e,this.size,2);n.uniform2fv(this.addr,t)}function xM(n,e){const t=Bs(e,this.size,3);n.uniform3fv(this.addr,t)}function _M(n,e){const t=Bs(e,this.size,4);n.uniform4fv(this.addr,t)}function MM(n,e){const t=Bs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yM(n,e){const t=Bs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SM(n,e){const t=Bs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bM(n,e){n.uniform1iv(this.addr,e)}function EM(n,e){n.uniform2iv(this.addr,e)}function TM(n,e){n.uniform3iv(this.addr,e)}function wM(n,e){n.uniform4iv(this.addr,e)}function AM(n,e){n.uniform1uiv(this.addr,e)}function RM(n,e){n.uniform2uiv(this.addr,e)}function CM(n,e){n.uniform3uiv(this.addr,e)}function PM(n,e){n.uniform4uiv(this.addr,e)}function IM(n,e,t){const i=this.cache,r=e.length,s=hl(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||zp,s[o])}function DM(n,e,t){const i=this.cache,r=e.length,s=hl(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Fp,s[o])}function LM(n,e,t){const i=this.cache,r=e.length,s=hl(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||kp,s[o])}function UM(n,e,t){const i=this.cache,r=e.length,s=hl(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Np,s[o])}function zM(n){switch(n){case 5126:return gM;case 35664:return vM;case 35665:return xM;case 35666:return _M;case 35674:return MM;case 35675:return yM;case 35676:return SM;case 5124:case 35670:return bM;case 35667:case 35671:return EM;case 35668:case 35672:return TM;case 35669:case 35673:return wM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return UM}}class NM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}}class FM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zM(t.type)}}class kM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const tc=/(\w+)(\])?(\[|\.)?/g;function Oh(n,e){n.seq.push(e),n.map[e.id]=e}function OM(n,e,t){const i=n.name,r=i.length;for(tc.lastIndex=0;;){const s=tc.exec(i),o=tc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Oh(t,c===void 0?new NM(a,n,e):new FM(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new kM(a),Oh(t,f)),t=f}}}class ga{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);OM(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Bh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const BM=37297;let GM=0;function HM(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Gh=new je;function VM(n){gt._getMatrix(Gh,gt.workingColorSpace,n);const e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Ua:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+HM(n.getShaderSource(e),a)}else return s}function WM(n,e){const t=VM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function XM(n,e){let t;switch(e){case Dg:t="Linear";break;case Lg:t="Reinhard";break;case Ug:t="Cineon";break;case zg:t="ACESFilmic";break;case Fg:t="AgX";break;case kg:t="Neutral";break;case Ng:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sa=new B;function qM(){gt.getLuminanceCoefficients(sa);const n=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function $M(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function no(n){return n!==""}function Vh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const KM=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(n){return n.replace(KM,JM)}const ZM=new Map;function JM(n,e){let t=Ze[e];if(t===void 0){const i=ZM.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lu(t)}const QM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(n){return n.replace(QM,ey)}function ey(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ty(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===fg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function ny(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Ps:e="ENVMAP_TYPE_CUBE";break;case ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ps&&(e="ENVMAP_MODE_REFRACTION"),e}function ry(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xu:e="ENVMAP_BLENDING_MULTIPLY";break;case Pg:e="ENVMAP_BLENDING_MIX";break;case Ig:e="ENVMAP_BLENDING_ADD";break}return e}function sy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function oy(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ty(t),c=ny(t),h=iy(t),f=ry(t),d=sy(t),p=YM(t),m=$M(s),_=r.createProgram();let v,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),u.length>0&&(u+=`
`)):(v=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),u=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ar?XM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,WM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=lu(o),o=Vh(o,t),o=Wh(o,t),a=lu(a),a=Vh(a,t),a=Wh(a,t),o=Xh(o),a=Xh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",t.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=g+v+o,y=g+u+a,M=Bh(r,r.VERTEX_SHADER,x),S=Bh(r,r.FRAGMENT_SHADER,y);r.attachShader(_,M),r.attachShader(_,S),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(I){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",U=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(S)||"",W=P.trim(),X=U.trim(),Z=O.trim();let Y=!0,se=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,M,S);else{const he=Hh(r,M,"vertex"),xe=Hh(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+he+`
`+xe)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||Z==="")&&(se=!1);se&&(I.diagnostics={runnable:Y,programLog:W,vertexShader:{log:X,prefix:v},fragmentShader:{log:Z,prefix:u}})}r.deleteShader(M),r.deleteShader(S),C=new ga(r,_),b=jM(r,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,BM)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=GM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}let ay=0;class ly{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new cy(e),t.set(e,i)),i}}class cy{constructor(e){this.id=ay++,this.code=e,this.usedTimes=0}}function uy(n,e,t,i,r,s,o){const a=new nf,l=new ly,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,E,I,P,U){const O=P.fog,W=U.geometry,X=b.isMeshStandardMaterial?P.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),Y=Z&&Z.mapping===ol?Z.image.height:null,se=m[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xe=he!==void 0?he.length:0;let Ue=0;W.morphAttributes.position!==void 0&&(Ue=1),W.morphAttributes.normal!==void 0&&(Ue=2),W.morphAttributes.color!==void 0&&(Ue=3);let lt,vt,it,Q;if(se){const Mt=di[se];lt=Mt.vertexShader,vt=Mt.fragmentShader}else lt=b.vertexShader,vt=b.fragmentShader,l.update(b),it=l.getVertexShaderID(b),Q=l.getFragmentShaderID(b);const ne=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,Re=U.isBatchedMesh===!0,nt=!!b.map,Qt=!!b.matcap,N=!!Z,Rt=!!b.aoMap,Ye=!!b.lightMap,Be=!!b.bumpMap,we=!!b.normalMap,Nt=!!b.displacementMap,Ae=!!b.emissiveMap,Ke=!!b.metalnessMap,rn=!!b.roughnessMap,Wt=b.anisotropy>0,L=b.clearcoat>0,w=b.dispersion>0,q=b.iridescence>0,J=b.sheen>0,re=b.transmission>0,K=Wt&&!!b.anisotropyMap,De=L&&!!b.clearcoatMap,fe=L&&!!b.clearcoatNormalMap,Ce=L&&!!b.clearcoatRoughnessMap,Pe=q&&!!b.iridescenceMap,le=q&&!!b.iridescenceThicknessMap,ve=J&&!!b.sheenColorMap,Oe=J&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,me=!!b.specularColorMap,$e=!!b.specularIntensityMap,F=re&&!!b.transmissionMap,ce=re&&!!b.thicknessMap,de=!!b.gradientMap,be=!!b.alphaMap,oe=b.alphaTest>0,ee=!!b.alphaHash,Te=!!b.extensions;let qe=ar;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(qe=n.toneMapping);const Pt={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:lt,fragmentShader:vt,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Re,batchingColor:Re&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Is,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:Qt,envMap:N,envMapMode:N&&Z.mapping,envMapCubeUVHeight:Y,aoMap:Rt,lightMap:Ye,bumpMap:Be,normalMap:we,displacementMap:d&&Nt,emissiveMap:Ae,normalMapObjectSpace:we&&b.normalMapType===Hg,normalMapTangentSpace:we&&b.normalMapType===Ju,metalnessMap:Ke,roughnessMap:rn,anisotropy:Wt,anisotropyMap:K,clearcoat:L,clearcoatMap:De,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:w,iridescence:q,iridescenceMap:Pe,iridescenceThicknessMap:le,sheen:J,sheenColorMap:ve,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:me,specularIntensityMap:$e,transmission:re,transmissionMap:F,thicknessMap:ce,gradientMap:de,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:be,alphaTest:oe,alphaHash:ee,combine:b.combine,mapUv:nt&&_(b.map.channel),aoMapUv:Rt&&_(b.aoMap.channel),lightMapUv:Ye&&_(b.lightMap.channel),bumpMapUv:Be&&_(b.bumpMap.channel),normalMapUv:we&&_(b.normalMap.channel),displacementMapUv:Nt&&_(b.displacementMap.channel),emissiveMapUv:Ae&&_(b.emissiveMap.channel),metalnessMapUv:Ke&&_(b.metalnessMap.channel),roughnessMapUv:rn&&_(b.roughnessMap.channel),anisotropyMapUv:K&&_(b.anisotropyMap.channel),clearcoatMapUv:De&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(b.sheenRoughnessMap.channel),specularMapUv:Ie&&_(b.specularMap.channel),specularColorMapUv:me&&_(b.specularColorMap.channel),specularIntensityMapUv:$e&&_(b.specularIntensityMap.channel),transmissionMapUv:F&&_(b.transmissionMap.channel),thicknessMapUv:ce&&_(b.thicknessMap.channel),alphaMapUv:be&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(we||Wt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(nt||be),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ue,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===At,decodeVideoTextureEmissive:Ae&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mi,flipSided:b.side===An,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function u(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)E.push(I),E.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(g(E,b),x(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function x(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const E=m[b.type];let I;if(E){const P=di[E];I=Uv.clone(P.uniforms)}else I=b.uniforms;return I}function M(b,E){let I;for(let P=0,U=h.length;P<U;P++){const O=h[P];if(O.cacheKey===E){I=O,++I.usedTimes;break}}return I===void 0&&(I=new oy(n,E,b,s),h.push(I)),I}function S(b){if(--b.usedTimes===0){const E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function fy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function hy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Yh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $h(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,m,_,v){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:m,renderOrder:f.renderOrder,z:_,group:v},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=m,u.renderOrder=f.renderOrder,u.z=_,u.group=v),e++,u}function a(f,d,p,m,_,v){const u=o(f,d,p,m,_,v);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):t.push(u)}function l(f,d,p,m,_,v){const u=o(f,d,p,m,_,v);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||hy),i.length>1&&i.sort(d||Yh),r.length>1&&r.sort(d||Yh)}function h(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function dy(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new $h,n.set(i,[o])):r>=s.length?(o=new $h,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function py(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Je};break;case"SpotLight":t={position:new B,direction:new B,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function my(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let gy=0;function vy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xy(n){const e=new py,t=my(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,s=new Tt,o=new Tt;function a(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,m=0,_=0,v=0,u=0,g=0,x=0,y=0,M=0,S=0,T=0;c.sort(vy);for(let b=0,E=c.length;b<E;b++){const I=c[b],P=I.color,U=I.intensity,O=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=P.r*U,f+=P.g*U,d+=P.b*U;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],U);T++}else if(I.isDirectionalLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Z=I.shadow,Y=t.get(I);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=I.shadow.matrix,g++}i.directional[p]=X,p++}else if(I.isSpotLight){const X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(P).multiplyScalar(U),X.distance=O,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[_]=X;const Z=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,Z.updateMatrices(I),I.castShadow&&S++),i.spotLightMatrix[_]=Z.matrix,I.castShadow){const Y=t.get(I);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=W,y++}_++}else if(I.isRectAreaLight){const X=e.get(I);X.color.copy(P).multiplyScalar(U),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=X,v++}else if(I.isPointLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const Z=I.shadow,Y=t.get(I);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=I.shadow.matrix,x++}i.point[m]=X,m++}else if(I.isHemisphereLight){const X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(U),X.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[u]=X,u++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==p||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==v||C.hemiLength!==u||C.numDirectionalShadows!==g||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=v,i.point.length=m,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,C.directionalLength=p,C.pointLength=m,C.spotLength=_,C.rectAreaLength=v,C.hemiLength=u,C.numDirectionalShadows=g,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=T,i.version=gy++)}function l(c,h){let f=0,d=0,p=0,m=0,_=0;const v=h.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){const x=c[u];if(x.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),f++}else if(x.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),p++}else if(x.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),o.identity(),s.copy(x.matrixWorld),s.premultiply(v),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(v),d++}else if(x.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:l,state:i}}function jh(n){const e=new xy(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function _y(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new jh(n),e.set(r,[a])):s>=o.length?(a=new jh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`;function Sy(n,e,t){let i=new ll;const r=new tt,s=new tt,o=new Vt,a=new Wv({depthPacking:Gg}),l=new Xv,c={},h=t.maxTextureSize,f={[fr]:An,[An]:fr,[mi]:mi},d=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:My,fragmentShader:yy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new dn;m.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Zt(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let u=this.type;this.render=function(S,T,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(or),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=u!==Ii&&this.type===Ii,O=u===Ii&&this.type!==Ii;for(let W=0,X=S.length;W<X;W++){const Z=S[W],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const se=Y.getFrameExtents();if(r.multiply(se),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,Y.mapSize.y=s.y)),Y.map===null||U===!0||O===!0){const xe=this.type!==Ii?{minFilter:Fn,magFilter:Fn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new hr(r.x,r.y,xe),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const he=Y.getViewportCount();for(let xe=0;xe<he;xe++){const Ue=Y.getViewport(xe);o.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),P.viewport(o),Y.updateMatrices(Z,xe),i=Y.getFrustum(),y(T,C,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===Ii&&g(Y,C),Y.needsUpdate=!1}u=this.type,v.needsUpdate=!1,n.setRenderTarget(b,E,I)};function g(S,T){const C=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hr(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,C,d,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,C,p,_,null)}function x(S,T,C,b){let E=null;const I=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=E.uuid,U=T.uuid;let O=c[P];O===void 0&&(O={},c[P]=O);let W=O[U];W===void 0&&(W=E.clone(),O[U]=W,T.addEventListener("dispose",M)),E=W}if(E.visible=T.visible,E.wireframe=T.wireframe,b===Ii?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:f[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const P=n.properties.get(E);P.light=C}return E}function y(S,T,C,b,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Ii)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const U=e.update(S),O=S.material;if(Array.isArray(O)){const W=U.groups;for(let X=0,Z=W.length;X<Z;X++){const Y=W[X],se=O[Y.materialIndex];if(se&&se.visible){const he=x(S,se,b,E);S.onBeforeShadow(n,S,T,C,U,he,Y),n.renderBufferDirect(C,null,U,he,S,Y),S.onAfterShadow(n,S,T,C,U,he,Y)}}}else if(O.visible){const W=x(S,O,b,E);S.onBeforeShadow(n,S,T,C,U,W,null),n.renderBufferDirect(C,null,U,W,S,null),S.onAfterShadow(n,S,T,C,U,W,null)}}const P=S.children;for(let U=0,O=P.length;U<O;U++)y(P[U],T,C,b,E)}function M(S){S.target.removeEventListener("dispose",M);for(const C in c){const b=c[C],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const by={[Sc]:bc,[Ec]:Ac,[Tc]:Rc,[Rs]:wc,[bc]:Sc,[Ac]:Ec,[Rc]:Tc,[wc]:Rs};function Ey(n,e){function t(){let F=!1;const ce=new Vt;let de=null;const be=new Vt(0,0,0,0);return{setMask:function(oe){de!==oe&&!F&&(n.colorMask(oe,oe,oe,oe),de=oe)},setLocked:function(oe){F=oe},setClear:function(oe,ee,Te,qe,Pt){Pt===!0&&(oe*=qe,ee*=qe,Te*=qe),ce.set(oe,ee,Te,qe),be.equals(ce)===!1&&(n.clearColor(oe,ee,Te,qe),be.copy(ce))},reset:function(){F=!1,de=null,be.set(-1,0,0,0)}}}function i(){let F=!1,ce=!1,de=null,be=null,oe=null;return{setReversed:function(ee){if(ce!==ee){const Te=e.get("EXT_clip_control");ee?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ce=ee;const qe=oe;oe=null,this.setClear(qe)}},getReversed:function(){return ce},setTest:function(ee){ee?ne(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ee){de!==ee&&!F&&(n.depthMask(ee),de=ee)},setFunc:function(ee){if(ce&&(ee=by[ee]),be!==ee){switch(ee){case Sc:n.depthFunc(n.NEVER);break;case bc:n.depthFunc(n.ALWAYS);break;case Ec:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Tc:n.depthFunc(n.EQUAL);break;case wc:n.depthFunc(n.GEQUAL);break;case Ac:n.depthFunc(n.GREATER);break;case Rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=ee}},setLocked:function(ee){F=ee},setClear:function(ee){oe!==ee&&(ce&&(ee=1-ee),n.clearDepth(ee),oe=ee)},reset:function(){F=!1,de=null,be=null,oe=null,ce=!1}}}function r(){let F=!1,ce=null,de=null,be=null,oe=null,ee=null,Te=null,qe=null,Pt=null;return{setTest:function(Mt){F||(Mt?ne(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Mt){ce!==Mt&&!F&&(n.stencilMask(Mt),ce=Mt)},setFunc:function(Mt,Ti,ci){(de!==Mt||be!==Ti||oe!==ci)&&(n.stencilFunc(Mt,Ti,ci),de=Mt,be=Ti,oe=ci)},setOp:function(Mt,Ti,ci){(ee!==Mt||Te!==Ti||qe!==ci)&&(n.stencilOp(Mt,Ti,ci),ee=Mt,Te=Ti,qe=ci)},setLocked:function(Mt){F=Mt},setClear:function(Mt){Pt!==Mt&&(n.clearStencil(Mt),Pt=Mt)},reset:function(){F=!1,ce=null,de=null,be=null,oe=null,ee=null,Te=null,qe=null,Pt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,p=[],m=null,_=!1,v=null,u=null,g=null,x=null,y=null,M=null,S=null,T=new Je(0,0,0),C=0,b=!1,E=null,I=null,P=null,U=null,O=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Z=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=Z>=2);let se=null,he={};const xe=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),lt=new Vt().fromArray(xe),vt=new Vt().fromArray(Ue);function it(F,ce,de,be){const oe=new Uint8Array(4),ee=n.createTexture();n.bindTexture(F,ee),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<de;Te++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ce+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ee}const Q={};Q[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Rs),Be(!1),we(Yf),ne(n.CULL_FACE),Rt(or);function ne(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function ye(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function ke(F,ce){return f[F]!==ce?(n.bindFramebuffer(F,ce),f[F]=ce,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Re(F,ce){let de=p,be=!1;if(F){de=d.get(ce),de===void 0&&(de=[],d.set(ce,de));const oe=F.textures;if(de.length!==oe.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Te=oe.length;ee<Te;ee++)de[ee]=n.COLOR_ATTACHMENT0+ee;de.length=oe.length,be=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,be=!0);be&&n.drawBuffers(de)}function nt(F){return m!==F?(n.useProgram(F),m=F,!0):!1}const Qt={[Ir]:n.FUNC_ADD,[dg]:n.FUNC_SUBTRACT,[pg]:n.FUNC_REVERSE_SUBTRACT};Qt[mg]=n.MIN,Qt[gg]=n.MAX;const N={[vg]:n.ZERO,[xg]:n.ONE,[_g]:n.SRC_COLOR,[Mc]:n.SRC_ALPHA,[Tg]:n.SRC_ALPHA_SATURATE,[bg]:n.DST_COLOR,[yg]:n.DST_ALPHA,[Mg]:n.ONE_MINUS_SRC_COLOR,[yc]:n.ONE_MINUS_SRC_ALPHA,[Eg]:n.ONE_MINUS_DST_COLOR,[Sg]:n.ONE_MINUS_DST_ALPHA,[wg]:n.CONSTANT_COLOR,[Ag]:n.ONE_MINUS_CONSTANT_COLOR,[Rg]:n.CONSTANT_ALPHA,[Cg]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(F,ce,de,be,oe,ee,Te,qe,Pt,Mt){if(F===or){_===!0&&(ye(n.BLEND),_=!1);return}if(_===!1&&(ne(n.BLEND),_=!0),F!==hg){if(F!==v||Mt!==b){if((u!==Ir||y!==Ir)&&(n.blendEquation(n.FUNC_ADD),u=Ir,y=Ir),Mt)switch(F){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $f:n.blendFunc(n.ONE,n.ONE);break;case jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $f:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}g=null,x=null,M=null,S=null,T.set(0,0,0),C=0,v=F,b=Mt}return}oe=oe||ce,ee=ee||de,Te=Te||be,(ce!==u||oe!==y)&&(n.blendEquationSeparate(Qt[ce],Qt[oe]),u=ce,y=oe),(de!==g||be!==x||ee!==M||Te!==S)&&(n.blendFuncSeparate(N[de],N[be],N[ee],N[Te]),g=de,x=be,M=ee,S=Te),(qe.equals(T)===!1||Pt!==C)&&(n.blendColor(qe.r,qe.g,qe.b,Pt),T.copy(qe),C=Pt),v=F,b=!1}function Ye(F,ce){F.side===mi?ye(n.CULL_FACE):ne(n.CULL_FACE);let de=F.side===An;ce&&(de=!de),Be(de),F.blending===_s&&F.transparent===!1?Rt(or):Rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const be=F.stencilWrite;a.setTest(be),be&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(F){E!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),E=F)}function we(F){F!==lg?(ne(n.CULL_FACE),F!==I&&(F===Yf?n.cullFace(n.BACK):F===cg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),I=F}function Nt(F){F!==P&&(X&&n.lineWidth(F),P=F)}function Ae(F,ce,de){F?(ne(n.POLYGON_OFFSET_FILL),(U!==ce||O!==de)&&(n.polygonOffset(ce,de),U=ce,O=de)):ye(n.POLYGON_OFFSET_FILL)}function Ke(F){F?ne(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function rn(F){F===void 0&&(F=n.TEXTURE0+W-1),se!==F&&(n.activeTexture(F),se=F)}function Wt(F,ce,de){de===void 0&&(se===null?de=n.TEXTURE0+W-1:de=se);let be=he[de];be===void 0&&(be={type:void 0,texture:void 0},he[de]=be),(be.type!==F||be.texture!==ce)&&(se!==de&&(n.activeTexture(de),se=de),n.bindTexture(F,ce||Q[F]),be.type=F,be.texture=ce)}function L(){const F=he[se];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(F){lt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),lt.copy(F))}function Oe(F){vt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),vt.copy(F))}function Ie(F,ce){let de=c.get(ce);de===void 0&&(de=new WeakMap,c.set(ce,de));let be=de.get(F);be===void 0&&(be=n.getUniformBlockIndex(ce,F.name),de.set(F,be))}function me(F,ce){const be=c.get(ce).get(F);l.get(ce)!==be&&(n.uniformBlockBinding(ce,be,F.__bindingPointIndex),l.set(ce,be))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},se=null,he={},f={},d=new WeakMap,p=[],m=null,_=!1,v=null,u=null,g=null,x=null,y=null,M=null,S=null,T=new Je(0,0,0),C=0,b=!1,E=null,I=null,P=null,U=null,O=null,lt.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:ye,bindFramebuffer:ke,drawBuffers:Re,useProgram:nt,setBlending:Rt,setMaterial:Ye,setFlipSided:Be,setCullFace:we,setLineWidth:Nt,setPolygonOffset:Ae,setScissorTest:Ke,activeTexture:rn,bindTexture:Wt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:Pe,texImage3D:le,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:J,texSubImage3D:re,compressedTexSubImage2D:K,compressedTexSubImage3D:De,scissor:ve,viewport:Oe,reset:$e}}function Ty(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return p?new OffscreenCanvas(L,w):Na("canvas")}function _(L,w,q){let J=1;const re=Wt(L);if((re.width>q||re.height>q)&&(J=q/Math.max(re.width,re.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(J*re.width),De=Math.floor(J*re.height);f===void 0&&(f=m(K,De));const fe=w?m(K,De):f;return fe.width=K,fe.height=De,fe.getContext("2d").drawImage(L,0,0,K,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+K+"x"+De+")."),fe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function v(L){return L.generateMipmaps}function u(L){n.generateMipmap(L)}function g(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,w,q,J,re=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=w;if(w===n.RED&&(q===n.FLOAT&&(K=n.R32F),q===n.HALF_FLOAT&&(K=n.R16F),q===n.UNSIGNED_BYTE&&(K=n.R8)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.R8UI),q===n.UNSIGNED_SHORT&&(K=n.R16UI),q===n.UNSIGNED_INT&&(K=n.R32UI),q===n.BYTE&&(K=n.R8I),q===n.SHORT&&(K=n.R16I),q===n.INT&&(K=n.R32I)),w===n.RG&&(q===n.FLOAT&&(K=n.RG32F),q===n.HALF_FLOAT&&(K=n.RG16F),q===n.UNSIGNED_BYTE&&(K=n.RG8)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RG8UI),q===n.UNSIGNED_SHORT&&(K=n.RG16UI),q===n.UNSIGNED_INT&&(K=n.RG32UI),q===n.BYTE&&(K=n.RG8I),q===n.SHORT&&(K=n.RG16I),q===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RGB8UI),q===n.UNSIGNED_SHORT&&(K=n.RGB16UI),q===n.UNSIGNED_INT&&(K=n.RGB32UI),q===n.BYTE&&(K=n.RGB8I),q===n.SHORT&&(K=n.RGB16I),q===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),q===n.UNSIGNED_INT&&(K=n.RGBA32UI),q===n.BYTE&&(K=n.RGBA8I),q===n.SHORT&&(K=n.RGBA16I),q===n.INT&&(K=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),w===n.RGBA){const De=re?Ua:gt.getTransfer(J);q===n.FLOAT&&(K=n.RGBA32F),q===n.HALF_FLOAT&&(K=n.RGBA16F),q===n.UNSIGNED_BYTE&&(K=De===At?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(L,w){let q;return L?w===null||w===Wr||w===po?q=n.DEPTH24_STENCIL8:w===gi?q=n.DEPTH32F_STENCIL8:w===ho&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Wr||w===po?q=n.DEPTH_COMPONENT24:w===gi?q=n.DEPTH_COMPONENT32F:w===ho&&(q=n.DEPTH_COMPONENT16),q}function M(L,w){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Fn&&L.minFilter!==ii?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){const w=L.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function T(L){const w=L.target;w.removeEventListener("dispose",T),E(w)}function C(L){const w=i.get(L);if(w.__webglInit===void 0)return;const q=L.source,J=d.get(q);if(J){const re=J[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(L),Object.keys(J).length===0&&d.delete(q)}i.remove(L)}function b(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const q=L.source,J=d.get(q);delete J[w.__cacheKey],o.memory.textures--}function E(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let re=0;re<w.__webglFramebuffer[J].length;re++)n.deleteFramebuffer(w.__webglFramebuffer[J][re]);else n.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)n.deleteFramebuffer(w.__webglFramebuffer[J]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const q=L.textures;for(let J=0,re=q.length;J<re;J++){const K=i.get(q[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(q[J])}i.remove(L)}let I=0;function P(){I=0}function U(){const L=I;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),I+=1,L}function O(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function W(L,w){const q=i.get(L);if(L.isVideoTexture&&Ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(q,L,w);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function X(L,w){const q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Q(q,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function Z(L,w){const q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Q(q,L,w);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function Y(L,w){const q=i.get(L);if(L.version>0&&q.__version!==L.version){ne(q,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}const se={[Ic]:n.REPEAT,[Br]:n.CLAMP_TO_EDGE,[Dc]:n.MIRRORED_REPEAT},he={[Fn]:n.NEAREST,[Og]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[Gr]:n.LINEAR_MIPMAP_LINEAR},xe={[Vg]:n.NEVER,[jg]:n.ALWAYS,[Wg]:n.LESS,[Mp]:n.LEQUAL,[Xg]:n.EQUAL,[$g]:n.GEQUAL,[qg]:n.GREATER,[Yg]:n.NOTEQUAL};function Ue(L,w){if(w.type===gi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ii||w.magFilter===wl||w.magFilter===ko||w.magFilter===Gr||w.minFilter===ii||w.minFilter===wl||w.minFilter===ko||w.minFilter===Gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,se[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,se[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,se[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,he[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fn||w.minFilter!==ko&&w.minFilter!==Gr||w.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function lt(L,w){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));const J=w.source;let re=d.get(J);re===void 0&&(re={},d.set(J,re));const K=O(w);if(K!==L.__cacheKey){re[K]===void 0&&(re[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),re[K].usedTimes++;const De=re[L.__cacheKey];De!==void 0&&(re[L.__cacheKey].usedTimes--,De.usedTimes===0&&b(w)),L.__cacheKey=K,L.__webglTexture=re[K].texture}return q}function vt(L,w,q){return Math.floor(Math.floor(L/q)/w)}function it(L,w,q,J){const K=L.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,J,w.data);else{K.sort((le,ve)=>le.start-ve.start);let De=0;for(let le=1;le<K.length;le++){const ve=K[De],Oe=K[le],Ie=ve.start+ve.count,me=vt(Oe.start,w.width,4),$e=vt(ve.start,w.width,4);Oe.start<=Ie+1&&me===$e&&vt(Oe.start+Oe.count-1,w.width,4)===me?ve.count=Math.max(ve.count,Oe.start+Oe.count-ve.start):(++De,K[De]=Oe)}K.length=De+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let le=0,ve=K.length;le<ve;le++){const Oe=K[le],Ie=Math.floor(Oe.start/4),me=Math.ceil(Oe.count/4),$e=Ie%w.width,F=Math.floor(Ie/w.width),ce=me,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,$e,F,ce,de,q,J,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function Q(L,w,q){let J=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=n.TEXTURE_3D);const re=lt(L,w),K=w.source;t.bindTexture(J,L.__webglTexture,n.TEXTURE0+q);const De=i.get(K);if(K.version!==De.__version||re===!0){t.activeTexture(n.TEXTURE0+q);const fe=gt.getPrimaries(gt.workingColorSpace),Ce=w.colorSpace===nr?null:gt.getPrimaries(w.colorSpace),Pe=w.colorSpace===nr||fe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let le=_(w.image,!1,r.maxTextureSize);le=rn(w,le);const ve=s.convert(w.format,w.colorSpace),Oe=s.convert(w.type);let Ie=x(w.internalFormat,ve,Oe,w.colorSpace,w.isVideoTexture);Ue(J,w);let me;const $e=w.mipmaps,F=w.isVideoTexture!==!0,ce=De.__version===void 0||re===!0,de=K.dataReady,be=M(w,le);if(w.isDepthTexture)Ie=y(w.format===go,w.type),ce&&(F?t.texStorage2D(n.TEXTURE_2D,1,Ie,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ie,le.width,le.height,0,ve,Oe,null));else if(w.isDataTexture)if($e.length>0){F&&ce&&t.texStorage2D(n.TEXTURE_2D,be,Ie,$e[0].width,$e[0].height);for(let oe=0,ee=$e.length;oe<ee;oe++)me=$e[oe],F?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Oe,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,ve,Oe,me.data);w.generateMipmaps=!1}else F?(ce&&t.texStorage2D(n.TEXTURE_2D,be,Ie,le.width,le.height),de&&it(w,le,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ie,le.width,le.height,0,ve,Oe,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,$e[0].width,$e[0].height,le.depth);for(let oe=0,ee=$e.length;oe<ee;oe++)if(me=$e[oe],w.format!==ri)if(ve!==null)if(F){if(de)if(w.layerUpdates.size>0){const Te=Th(me.width,me.height,w.format,w.type);for(const qe of w.layerUpdates){const Pt=me.data.subarray(qe*Te/me.data.BYTES_PER_ELEMENT,(qe+1)*Te/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,qe,me.width,me.height,1,ve,Pt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,le.depth,ve,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,me.width,me.height,le.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,le.depth,ve,Oe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,me.width,me.height,le.depth,0,ve,Oe,me.data)}else{F&&ce&&t.texStorage2D(n.TEXTURE_2D,be,Ie,$e[0].width,$e[0].height);for(let oe=0,ee=$e.length;oe<ee;oe++)me=$e[oe],w.format!==ri?ve!==null?F?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,me.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me.width,me.height,ve,Oe,me.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,me.width,me.height,0,ve,Oe,me.data)}else if(w.isDataArrayTexture)if(F){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ie,le.width,le.height,le.depth),de)if(w.layerUpdates.size>0){const oe=Th(le.width,le.height,w.format,w.type);for(const ee of w.layerUpdates){const Te=le.data.subarray(ee*oe/le.data.BYTES_PER_ELEMENT,(ee+1)*oe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,ve,Oe,Te)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,Oe,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,le.width,le.height,le.depth,0,ve,Oe,le.data);else if(w.isData3DTexture)F?(ce&&t.texStorage3D(n.TEXTURE_3D,be,Ie,le.width,le.height,le.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,Oe,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,le.width,le.height,le.depth,0,ve,Oe,le.data);else if(w.isFramebufferTexture){if(ce)if(F)t.texStorage2D(n.TEXTURE_2D,be,Ie,le.width,le.height);else{let oe=le.width,ee=le.height;for(let Te=0;Te<be;Te++)t.texImage2D(n.TEXTURE_2D,Te,Ie,oe,ee,0,ve,Oe,null),oe>>=1,ee>>=1}}else if($e.length>0){if(F&&ce){const oe=Wt($e[0]);t.texStorage2D(n.TEXTURE_2D,be,Ie,oe.width,oe.height)}for(let oe=0,ee=$e.length;oe<ee;oe++)me=$e[oe],F?de&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ve,Oe,me):t.texImage2D(n.TEXTURE_2D,oe,Ie,ve,Oe,me);w.generateMipmaps=!1}else if(F){if(ce){const oe=Wt(le);t.texStorage2D(n.TEXTURE_2D,be,Ie,oe.width,oe.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,le)}else t.texImage2D(n.TEXTURE_2D,0,Ie,ve,Oe,le);v(w)&&u(J),De.__version=K.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ne(L,w,q){if(w.image.length!==6)return;const J=lt(L,w),re=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);const K=i.get(re);if(re.version!==K.__version||J===!0){t.activeTexture(n.TEXTURE0+q);const De=gt.getPrimaries(gt.workingColorSpace),fe=w.colorSpace===nr?null:gt.getPrimaries(w.colorSpace),Ce=w.colorSpace===nr||De===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Pe&&!le?ve[ee]=_(w.image[ee],!0,r.maxCubemapSize):ve[ee]=le?w.image[ee].image:w.image[ee],ve[ee]=rn(w,ve[ee]);const Oe=ve[0],Ie=s.convert(w.format,w.colorSpace),me=s.convert(w.type),$e=x(w.internalFormat,Ie,me,w.colorSpace),F=w.isVideoTexture!==!0,ce=K.__version===void 0||J===!0,de=re.dataReady;let be=M(w,Oe);Ue(n.TEXTURE_CUBE_MAP,w);let oe;if(Pe){F&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,$e,Oe.width,Oe.height);for(let ee=0;ee<6;ee++){oe=ve[ee].mipmaps;for(let Te=0;Te<oe.length;Te++){const qe=oe[Te];w.format!==ri?Ie!==null?F?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,qe.width,qe.height,Ie,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,$e,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,qe.width,qe.height,Ie,me,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,$e,qe.width,qe.height,0,Ie,me,qe.data)}}}else{if(oe=w.mipmaps,F&&ce){oe.length>0&&be++;const ee=Wt(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,$e,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Ie,me,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$e,ve[ee].width,ve[ee].height,0,Ie,me,ve[ee].data);for(let Te=0;Te<oe.length;Te++){const Pt=oe[Te].image[ee].image;F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Pt.width,Pt.height,Ie,me,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,$e,Pt.width,Pt.height,0,Ie,me,Pt.data)}}else{F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ie,me,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$e,Ie,me,ve[ee]);for(let Te=0;Te<oe.length;Te++){const qe=oe[Te];F?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Ie,me,qe.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,$e,Ie,me,qe.image[ee])}}}v(w)&&u(n.TEXTURE_CUBE_MAP),K.__version=re.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ye(L,w,q,J,re,K){const De=s.convert(q.format,q.colorSpace),fe=s.convert(q.type),Ce=x(q.internalFormat,De,fe,q.colorSpace),Pe=i.get(w),le=i.get(q);if(le.__renderTarget=w,!Pe.__hasExternalTextures){const ve=Math.max(1,w.width>>K),Oe=Math.max(1,w.height>>K);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,K,Ce,ve,Oe,w.depth,0,De,fe,null):t.texImage2D(re,K,Ce,ve,Oe,0,De,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,re,le.__webglTexture,0,Nt(w)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,re,le.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(L,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const J=w.depthTexture,re=J&&J.isDepthTexture?J.type:null,K=y(w.stencilBuffer,re),De=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Nt(w);Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,L)}else{const J=w.textures;for(let re=0;re<J.length;re++){const K=J[re],De=s.convert(K.format,K.colorSpace),fe=s.convert(K.type),Ce=x(K.internalFormat,De,fe,K.colorSpace),Pe=Nt(w);q&&Ae(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ce,w.width,w.height):Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const re=J.__webglTexture,K=Nt(w);if(w.depthTexture.format===mo)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(w.depthTexture.format===go)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function nt(L){const w=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",re)};J.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=J}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const J=L.texture.mipmaps;J&&J.length>0?Re(w.__webglFramebuffer[0],L):Re(w.__webglFramebuffer,L)}else if(q){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=n.createRenderbuffer(),ke(w.__webglDepthbuffer[J],L,!1);else{const re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,K)}}else{const J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ke(w.__webglDepthbuffer,L,!1);else{const re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(L,w,q){const J=i.get(L);w!==void 0&&ye(J.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&nt(L)}function N(L){const w=L.texture,q=i.get(L),J=i.get(w);L.addEventListener("dispose",T);const re=L.textures,K=L.isWebGLCubeRenderTarget===!0,De=re.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=w.version,o.memory.textures++),K){q.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)q.__webglFramebuffer[fe][Ce]=n.createFramebuffer()}else q.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)q.__webglFramebuffer[fe]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(De)for(let fe=0,Ce=re.length;fe<Ce;fe++){const Pe=i.get(re[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Ae(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Ce=re[fe];q.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[fe]);const Pe=s.convert(Ce.format,Ce.colorSpace),le=s.convert(Ce.type),ve=x(Ce.internalFormat,Pe,le,Ce.colorSpace,L.isXRRenderTarget===!0),Oe=Nt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ve,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,q.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)ye(q.__webglFramebuffer[fe][Ce],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else ye(q.__webglFramebuffer[fe],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);v(w)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let fe=0,Ce=re.length;fe<Ce;fe++){const Pe=re[fe],le=i.get(Pe);let ve=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,le.__webglTexture),Ue(ve,Pe),ye(q.__webglFramebuffer,L,Pe,n.COLOR_ATTACHMENT0+fe,ve,0),v(Pe)&&u(ve)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),Ue(fe,w),w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)ye(q.__webglFramebuffer[Ce],L,w,n.COLOR_ATTACHMENT0,fe,Ce);else ye(q.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,fe,0);v(w)&&u(fe),t.unbindTexture()}L.depthBuffer&&nt(L)}function Rt(L){const w=L.textures;for(let q=0,J=w.length;q<J;q++){const re=w[q];if(v(re)){const K=g(L),De=i.get(re).__webglTexture;t.bindTexture(K,De),u(K),t.unbindTexture()}}}const Ye=[],Be=[];function we(L){if(L.samples>0){if(Ae(L)===!1){const w=L.textures,q=L.width,J=L.height;let re=n.COLOR_BUFFER_BIT;const K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(L),fe=w.length>1;if(fe)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Ce=L.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const le=i.get(w[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,q,J,0,0,q,J,re,n.NEAREST),l===!0&&(Ye.length=0,Be.length=0,Ye.push(n.COLOR_ATTACHMENT0+Pe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ye.push(K),Be.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);const le=i.get(w[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Nt(L){return Math.min(r.maxSamples,L.samples)}function Ae(L){const w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ke(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function rn(L,w){const q=L.colorSpace,J=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Is&&q!==nr&&(gt.getTransfer(q)===At?(J!==ri||re!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=Qt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ae}function wy(n,e){function t(i,r=nr){let s;const o=gt.getTransfer(r);if(i===yi)return n.UNSIGNED_BYTE;if(i===Yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dp)return n.BYTE;if(i===pp)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===qu)return n.INT;if(i===Wr)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Ro)return n.HALF_FLOAT;if(i===vp)return n.ALPHA;if(i===xp)return n.RGB;if(i===ri)return n.RGBA;if(i===mo)return n.DEPTH_COMPONENT;if(i===go)return n.DEPTH_STENCIL;if(i===al)return n.RED;if(i===ju)return n.RED_INTEGER;if(i===_p)return n.RG;if(i===Ku)return n.RG_INTEGER;if(i===Zu)return n.RGBA_INTEGER;if(i===ha||i===da||i===pa||i===ma)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Uc||i===zc||i===Nc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===kc||i===Oc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fc||i===kc)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bc||i===Gc||i===Hc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===jc||i===Kc||i===Zc||i===Jc||i===Qc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qc)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eu||i===tu||i===nu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===eu)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===ru||i===su||i===ou)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===iu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`;class Cy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Pp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Vi({vertexShader:Ay,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Py extends Ns{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",v=new Cy,u={},g=t.getContextAttributes();let x=null,y=null;const M=[],S=[],T=new tt;let C=null;const b=new Gn;b.viewport=new Vt;const E=new Gn;E.viewport=new Vt;const I=[b,E],P=new Kv;let U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Yl,M[Q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Yl,M[Q]=ne),ne.getGripSpace()},this.getHand=function(Q){let ne=M[Q];return ne===void 0&&(ne=new Yl,M[Q]=ne),ne.getHandSpace()};function W(Q){const ne=S.indexOf(Q.inputSource);if(ne===-1)return;const ye=M[ne];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,c||o),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<M.length;Q++){const ne=S[Q];ne!==null&&(S[Q]=null,M[Q].disconnect(ne))}U=null,O=null,v.reset();for(const Q in u)delete u[Q];e.setRenderTarget(x),p=null,d=null,f=null,r=null,y=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",X),r.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ke=null,Re=null;g.depth&&(Re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=g.stencil?go:mo,ke=g.stencil?po:Wr);const nt={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(nt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hr(d.textureWidth,d.textureHeight,{format:ri,type:yi,depthTexture:new of(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new hr(p.framebufferWidth,p.framebufferHeight,{format:ri,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(Q){for(let ne=0;ne<Q.removed.length;ne++){const ye=Q.removed[ne],ke=S.indexOf(ye);ke>=0&&(S[ke]=null,M[ke].disconnect(ye))}for(let ne=0;ne<Q.added.length;ne++){const ye=Q.added[ne];let ke=S.indexOf(ye);if(ke===-1){for(let nt=0;nt<M.length;nt++)if(nt>=S.length){S.push(ye),ke=nt;break}else if(S[nt]===null){S[nt]=ye,ke=nt;break}if(ke===-1)break}const Re=M[ke];Re&&Re.connect(ye)}}const Y=new B,se=new B;function he(Q,ne,ye){Y.setFromMatrixPosition(ne.matrixWorld),se.setFromMatrixPosition(ye.matrixWorld);const ke=Y.distanceTo(se),Re=ne.projectionMatrix.elements,nt=ye.projectionMatrix.elements,Qt=Re[14]/(Re[10]-1),N=Re[14]/(Re[10]+1),Rt=(Re[9]+1)/Re[5],Ye=(Re[9]-1)/Re[5],Be=(Re[8]-1)/Re[0],we=(nt[8]+1)/nt[0],Nt=Qt*Be,Ae=Qt*we,Ke=ke/(-Be+we),rn=Ke*-Be;if(ne.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(rn),Q.translateZ(Ke),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Re[10]===-1)Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Wt=Qt+Ke,L=N+Ke,w=Nt-rn,q=Ae+(ke-rn),J=Rt*N/L*Wt,re=Ye*N/L*Wt;Q.projectionMatrix.makePerspective(w,q,J,re,Wt,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function xe(Q,ne){ne===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ne.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ne=Q.near,ye=Q.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),P.near=E.near=b.near=ne,P.far=E.far=b.far=ye,(U!==P.near||O!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,O=P.far),P.layers.mask=Q.layers.mask|6,b.layers.mask=P.layers.mask&3,E.layers.mask=P.layers.mask&5;const ke=Q.parent,Re=P.cameras;xe(P,ke);for(let nt=0;nt<Re.length;nt++)xe(Re[nt],ke);Re.length===2?he(P,b,E):P.projectionMatrix.copy(b.projectionMatrix),Ue(Q,P,ke)};function Ue(Q,ne,ye){ye===null?Q.matrix.copy(ne.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ne.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=vo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(Q){return u[Q]};let lt=null;function vt(Q,ne){if(h=ne.getViewerPose(c||o),m=ne,h!==null){const ye=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ke=!1;ye.length!==P.cameras.length&&(P.cameras.length=0,ke=!0);for(let N=0;N<ye.length;N++){const Rt=ye[N];let Ye=null;if(p!==null)Ye=p.getViewport(Rt);else{const we=f.getViewSubImage(d,Rt);Ye=we.viewport,N===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let Be=I[N];Be===void 0&&(Be=new Gn,Be.layers.enable(N),Be.viewport=new Vt,I[N]=Be),Be.matrix.fromArray(Rt.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Rt.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),N===0&&(P.matrix.copy(Be.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ke===!0&&P.cameras.push(Be)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const N=f.getDepthInformation(ye[0]);N&&N.isValid&&N.texture&&v.init(N,r.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let N=0;N<ye.length;N++){const Rt=ye[N].camera;if(Rt){let Ye=u[Rt];Ye||(Ye=new Pp,u[Rt]=Ye);const Be=f.getCameraImage(Rt);Ye.sourceTexture=Be}}}}for(let ye=0;ye<M.length;ye++){const ke=S[ye],Re=M[ye];ke!==null&&Re!==void 0&&Re.update(ke,ne,c||o)}lt&&lt(Q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const it=new Up;it.setAnimationLoop(vt),this.setAnimationLoop=function(Q){lt=Q},this.dispose=function(){}}}const Tr=new Xn,Iy=new Tt;function Dy(n,e){function t(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,wp(n)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,g,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(v,u):u.isMeshToonMaterial?(s(v,u),f(v,u)):u.isMeshPhongMaterial?(s(v,u),h(v,u)):u.isMeshStandardMaterial?(s(v,u),d(v,u),u.isMeshPhysicalMaterial&&p(v,u,y)):u.isMeshMatcapMaterial?(s(v,u),m(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),_(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(o(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,g,x):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,t(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,t(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===An&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,t(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===An&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,t(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,t(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);const g=e.get(u),x=g.envMap,y=g.envMapRotation;x&&(v.envMap.value=x,Tr.copy(y),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),v.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(Tr)),v.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,v.aoMapTransform))}function o(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,t(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,g,x){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*g,v.scale.value=x*.5,u.map&&(v.map.value=u.map,t(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,t(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,t(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function f(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function d(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function p(v,u,g){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===An&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,u){u.matcap&&(v.matcap.value=u.matcap)}function _(v,u){const g=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ly(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,x){const y=x.program;i.uniformBlockBinding(g,y)}function c(g,x){let y=r[g.id];y===void 0&&(m(g),y=h(g),r[g.id]=y,g.addEventListener("dispose",v));const M=x.program;i.updateUBOMapping(g,M);const S=e.render.frame;s[g.id]!==S&&(d(g),s[g.id]=S)}function h(g){const x=f();g.__bindingPointIndex=x;const y=n.createBuffer(),M=g.__size,S=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function f(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const x=r[g.id],y=g.uniforms,M=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,T=y.length;S<T;S++){const C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,E=C.length;b<E;b++){const I=C[b];if(p(I,S,b,M)===!0){const P=I.__offset,U=Array.isArray(I.value)?I.value:[I.value];let O=0;for(let W=0;W<U.length;W++){const X=U[W],Z=_(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,P+O,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(g,x,y,M){const S=g.value,T=x+"_"+y;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{const C=M[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(g){const x=g.uniforms;let y=0;const M=16;for(let T=0,C=x.length;T<C;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,I=b.length;E<I;E++){const P=b[E],U=Array.isArray(P.value)?P.value:[P.value];for(let O=0,W=U.length;O<W;O++){const X=U[O],Z=_(X),Y=y%M,se=Y%Z.boundary,he=Y+se;y+=se,he!==0&&M-he<Z.storage&&(y+=M-he),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=Z.storage}}}const S=y%M;return S>0&&(y+=M-S),g.__size=y,g.__cache={},this}function _(g){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=48,x.storage=48):g.isMatrix4?(x.boundary=64,x.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),x}function v(g){const x=g.target;x.removeEventListener("dispose",v);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function u(){for(const g in r)n.deleteBuffer(r[g]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class Uy{constructor(e={}){const{canvas:t=pv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),_=new Int32Array(4);let v=null,u=null;const g=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=wn;let S=0,T=0,C=null,b=-1,E=null;const I=new Vt,P=new Vt;let U=null;const O=new Je(0);let W=0,X=t.width,Z=t.height,Y=1,se=null,he=null;const xe=new Vt(0,0,X,Z),Ue=new Vt(0,0,X,Z);let lt=!1;const vt=new ll;let it=!1,Q=!1;const ne=new Tt,ye=new B,ke=new Vt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function Qt(){return C===null?Y:1}let N=i;function Rt(A,H){return t.getContext(A,H)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wu}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",oe,!1),N===null){const H="webgl2";if(N=Rt(H,A),N===null)throw Rt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ye,Be,we,Nt,Ae,Ke,rn,Wt,L,w,q,J,re,K,De,fe,Ce,Pe,le,ve,Oe,Ie,me,$e;function F(){Ye=new W1(N),Ye.init(),Ie=new wy(N,Ye),Be=new F1(N,Ye,e,Ie),we=new Ey(N,Ye),Be.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),Nt=new Y1(N),Ae=new fy,Ke=new Ty(N,Ye,we,Ae,Be,Ie,Nt),rn=new O1(y),Wt=new V1(y),L=new Qv(N),me=new z1(N,L),w=new X1(N,L,Nt,me),q=new j1(N,w,L,Nt),le=new $1(N,Be,Ke),fe=new k1(Ae),J=new uy(y,rn,Wt,Ye,Be,me,fe),re=new Dy(y,Ae),K=new dy,De=new _y(Ye),Pe=new U1(y,rn,Wt,we,q,p,l),Ce=new Sy(y,q,Be),$e=new Ly(N,Nt,Be,we),ve=new N1(N,Ye,Nt),Oe=new q1(N,Ye,Nt),Nt.programs=J.programs,y.capabilities=Be,y.extensions=Ye,y.properties=Ae,y.renderLists=K,y.shadowMap=Ce,y.state=we,y.info=Nt}F();const ce=new Py(y,N);this.xr=ce,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Ye.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ye.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(X,Z,!1))},this.getSize=function(A){return A.set(X,Z)},this.setSize=function(A,H,$=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,Z=H,t.width=Math.floor(A*Y),t.height=Math.floor(H*Y),$===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(X*Y,Z*Y).floor()},this.setDrawingBufferSize=function(A,H,$){X=A,Z=H,Y=$,t.width=Math.floor(A*$),t.height=Math.floor(H*$),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(xe)},this.setViewport=function(A,H,$,j){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,H,$,j),we.viewport(I.copy(xe).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(Ue)},this.setScissor=function(A,H,$,j){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,H,$,j),we.scissor(P.copy(Ue).multiplyScalar(Y).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){we.setScissorTest(lt=A)},this.setOpaqueSort=function(A){se=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,$=!0){let j=0;if(A){let V=!1;if(C!==null){const ae=C.texture.format;V=ae===Zu||ae===Ku||ae===ju}if(V){const ae=C.texture.type,ge=ae===yi||ae===Wr||ae===ho||ae===po||ae===Yu||ae===$u,Ee=Pe.getClearColor(),Me=Pe.getClearAlpha(),Fe=Ee.r,Ge=Ee.g,ze=Ee.b;ge?(m[0]=Fe,m[1]=Ge,m[2]=ze,m[3]=Me,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=Fe,_[1]=Ge,_[2]=ze,_[3]=Me,N.clearBufferiv(N.COLOR,0,_))}else j|=N.COLOR_BUFFER_BIT}H&&(j|=N.DEPTH_BUFFER_BIT),$&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Pe.dispose(),K.dispose(),De.dispose(),Ae.dispose(),rn.dispose(),Wt.dispose(),q.dispose(),me.dispose(),$e.dispose(),J.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ci),ce.removeEventListener("sessionend",Ef),vr.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const A=Nt.autoReset,H=Ce.enabled,$=Ce.autoUpdate,j=Ce.needsUpdate,V=Ce.type;F(),Nt.autoReset=A,Ce.enabled=H,Ce.autoUpdate=$,Ce.needsUpdate=j,Ce.type=V}function oe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){const H=A.target;H.removeEventListener("dispose",ee),Te(H)}function Te(A){qe(A),Ae.remove(A)}function qe(A){const H=Ae.get(A).programs;H!==void 0&&(H.forEach(function($){J.releaseProgram($)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,$,j,V,ae){H===null&&(H=Re);const ge=V.isMesh&&V.matrixWorld.determinant()<0,Ee=Am(A,H,$,j,V);we.setMaterial(j,ge);let Me=$.index,Fe=1;if(j.wireframe===!0){if(Me=w.getWireframeAttribute($),Me===void 0)return;Fe=2}const Ge=$.drawRange,ze=$.attributes.position;let rt=Ge.start*Fe,wt=(Ge.start+Ge.count)*Fe;ae!==null&&(rt=Math.max(rt,ae.start*Fe),wt=Math.min(wt,(ae.start+ae.count)*Fe)),Me!==null?(rt=Math.max(rt,0),wt=Math.min(wt,Me.count)):ze!=null&&(rt=Math.max(rt,0),wt=Math.min(wt,ze.count));const Ht=wt-rt;if(Ht<0||Ht===1/0)return;me.setup(V,j,Ee,$,Me);let Ut,Ct=ve;if(Me!==null&&(Ut=L.get(Me),Ct=Oe,Ct.setIndex(Ut)),V.isMesh)j.wireframe===!0?(we.setLineWidth(j.wireframeLinewidth*Qt()),Ct.setMode(N.LINES)):Ct.setMode(N.TRIANGLES);else if(V.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),we.setLineWidth(Ne*Qt()),V.isLineSegments?Ct.setMode(N.LINES):V.isLineLoop?Ct.setMode(N.LINE_LOOP):Ct.setMode(N.LINE_STRIP)}else V.isPoints?Ct.setMode(N.POINTS):V.isSprite&&Ct.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))Ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ne=V._multiDrawStarts,Ot=V._multiDrawCounts,mt=V._multiDrawCount,Rn=Me?L.get(Me).bytesPerElement:1,Yr=Ae.get(j).currentProgram.getUniforms();for(let Cn=0;Cn<mt;Cn++)Yr.setValue(N,"_gl_DrawID",Cn),Ct.render(Ne[Cn]/Rn,Ot[Cn])}else if(V.isInstancedMesh)Ct.renderInstances(rt,Ht,V.count);else if($.isInstancedBufferGeometry){const Ne=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,Ne);Ct.renderInstances(rt,Ht,Ot)}else Ct.render(rt,Ht)};function Pt(A,H,$){A.transparent===!0&&A.side===mi&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,No(A,H,$),A.side=fr,A.needsUpdate=!0,No(A,H,$),A.side=mi):No(A,H,$)}this.compile=function(A,H,$=null){$===null&&($=A),u=De.get($),u.init(H),x.push(u),$.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),A!==$&&A.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const j=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ae=V.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){const Ee=ae[ge];Pt(Ee,$,V),j.add(Ee)}else Pt(ae,$,V),j.add(ae)}),u=x.pop(),j},this.compileAsync=function(A,H,$=null){const j=this.compile(A,H,$);return new Promise(V=>{function ae(){if(j.forEach(function(ge){Ae.get(ge).currentProgram.isReady()&&j.delete(ge)}),j.size===0){V(A);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Mt=null;function Ti(A){Mt&&Mt(A)}function ci(){vr.stop()}function Ef(){vr.start()}const vr=new Up;vr.setAnimationLoop(Ti),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(A){Mt=A,ce.setAnimationLoop(A),A===null?vr.stop():vr.start()},ce.addEventListener("sessionstart",ci),ce.addEventListener("sessionend",Ef),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,H,C),u=De.get(A,x.length),u.init(H),x.push(u),ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),vt.setFromProjectionMatrix(ne,vi,H.reversedDepth),Q=this.localClippingEnabled,it=fe.init(this.clippingPlanes,Q),v=K.get(A,g.length),v.init(),g.push(v),ce.enabled===!0&&ce.isPresenting===!0){const ae=y.xr.getDepthSensingMesh();ae!==null&&vl(ae,H,-1/0,y.sortObjects)}vl(A,H,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(se,he),nt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,nt&&Pe.addToRenderList(v,A),this.info.render.frame++,it===!0&&fe.beginShadows();const $=u.state.shadowsArray;Ce.render($,A,H),it===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=v.opaque,V=v.transmissive;if(u.setupLights(),H.isArrayCamera){const ae=H.cameras;if(V.length>0)for(let ge=0,Ee=ae.length;ge<Ee;ge++){const Me=ae[ge];wf(j,V,A,Me)}nt&&Pe.render(A);for(let ge=0,Ee=ae.length;ge<Ee;ge++){const Me=ae[ge];Tf(v,A,Me,Me.viewport)}}else V.length>0&&wf(j,V,A,H),nt&&Pe.render(A),Tf(v,A,H);C!==null&&T===0&&(Ke.updateMultisampleRenderTarget(C),Ke.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,H),me.resetDefaultState(),b=-1,E=null,x.pop(),x.length>0?(u=x[x.length-1],it===!0&&fe.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function vl(A,H,$,j){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)u.pushLight(A),A.castShadow&&u.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||vt.intersectsSprite(A)){j&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ne);const ge=q.update(A),Ee=A.material;Ee.visible&&v.push(A,ge,Ee,$,ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||vt.intersectsObject(A))){const ge=q.update(A),Ee=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ke.copy(ge.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(ne)),Array.isArray(Ee)){const Me=ge.groups;for(let Fe=0,Ge=Me.length;Fe<Ge;Fe++){const ze=Me[Fe],rt=Ee[ze.materialIndex];rt&&rt.visible&&v.push(A,ge,rt,$,ke.z,ze)}}else Ee.visible&&v.push(A,ge,Ee,$,ke.z,null)}}const ae=A.children;for(let ge=0,Ee=ae.length;ge<Ee;ge++)vl(ae[ge],H,$,j)}function Tf(A,H,$,j){const V=A.opaque,ae=A.transmissive,ge=A.transparent;u.setupLightsView($),it===!0&&fe.setGlobalState(y.clippingPlanes,$),j&&we.viewport(I.copy(j)),V.length>0&&zo(V,H,$),ae.length>0&&zo(ae,H,$),ge.length>0&&zo(ge,H,$),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function wf(A,H,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new hr(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Ro:yi,minFilter:Gr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const ae=u.state.transmissionRenderTarget[j.id],ge=j.viewport||I;ae.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);const Ee=y.getRenderTarget(),Me=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(O),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),nt&&Pe.render($);const Ge=y.toneMapping;y.toneMapping=ar;const ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),it===!0&&fe.setGlobalState(y.clippingPlanes,j),zo(A,$,j),Ke.updateMultisampleRenderTarget(ae),Ke.updateRenderTargetMipmap(ae),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let wt=0,Ht=H.length;wt<Ht;wt++){const Ut=H[wt],Ct=Ut.object,Ne=Ut.geometry,Ot=Ut.material,mt=Ut.group;if(Ot.side===mi&&Ct.layers.test(j.layers)){const Rn=Ot.side;Ot.side=An,Ot.needsUpdate=!0,Af(Ct,$,j,Ne,Ot,mt),Ot.side=Rn,Ot.needsUpdate=!0,rt=!0}}rt===!0&&(Ke.updateMultisampleRenderTarget(ae),Ke.updateRenderTargetMipmap(ae))}y.setRenderTarget(Ee,Me,Fe),y.setClearColor(O,W),ze!==void 0&&(j.viewport=ze),y.toneMapping=Ge}function zo(A,H,$){const j=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ae=A.length;V<ae;V++){const ge=A[V],Ee=ge.object,Me=ge.geometry,Fe=ge.group;let Ge=ge.material;Ge.allowOverride===!0&&j!==null&&(Ge=j),Ee.layers.test($.layers)&&Af(Ee,H,$,Me,Ge,Fe)}}function Af(A,H,$,j,V,ae){A.onBeforeRender(y,H,$,j,V,ae),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(y,H,$,j,A,ae),V.transparent===!0&&V.side===mi&&V.forceSinglePass===!1?(V.side=An,V.needsUpdate=!0,y.renderBufferDirect($,H,j,V,A,ae),V.side=fr,V.needsUpdate=!0,y.renderBufferDirect($,H,j,V,A,ae),V.side=mi):y.renderBufferDirect($,H,j,V,A,ae),A.onAfterRender(y,H,$,j,V,ae)}function No(A,H,$){H.isScene!==!0&&(H=Re);const j=Ae.get(A),V=u.state.lights,ae=u.state.shadowsArray,ge=V.state.version,Ee=J.getParameters(A,V.state,ae,H,$),Me=J.getProgramCacheKey(Ee);let Fe=j.programs;j.environment=A.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(A.isMeshStandardMaterial?Wt:rn).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",ee),Fe=new Map,j.programs=Fe);let Ge=Fe.get(Me);if(Ge!==void 0){if(j.currentProgram===Ge&&j.lightsStateVersion===ge)return Cf(A,Ee),Ge}else Ee.uniforms=J.getUniforms(A),A.onBeforeCompile(Ee,y),Ge=J.acquireProgram(Ee,Me),Fe.set(Me,Ge),j.uniforms=Ee.uniforms;const ze=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=fe.uniform),Cf(A,Ee),j.needsLights=Cm(A),j.lightsStateVersion=ge,j.needsLights&&(ze.ambientLightColor.value=V.state.ambient,ze.lightProbe.value=V.state.probe,ze.directionalLights.value=V.state.directional,ze.directionalLightShadows.value=V.state.directionalShadow,ze.spotLights.value=V.state.spot,ze.spotLightShadows.value=V.state.spotShadow,ze.rectAreaLights.value=V.state.rectArea,ze.ltc_1.value=V.state.rectAreaLTC1,ze.ltc_2.value=V.state.rectAreaLTC2,ze.pointLights.value=V.state.point,ze.pointLightShadows.value=V.state.pointShadow,ze.hemisphereLights.value=V.state.hemi,ze.directionalShadowMap.value=V.state.directionalShadowMap,ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ze.spotShadowMap.value=V.state.spotShadowMap,ze.spotLightMatrix.value=V.state.spotLightMatrix,ze.spotLightMap.value=V.state.spotLightMap,ze.pointShadowMap.value=V.state.pointShadowMap,ze.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=Ge,j.uniformsList=null,Ge}function Rf(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=ga.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Cf(A,H){const $=Ae.get(A);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Am(A,H,$,j,V){H.isScene!==!0&&(H=Re),Ke.resetTextureUnits();const ae=H.fog,ge=j.isMeshStandardMaterial?H.environment:null,Ee=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Is,Me=(j.isMeshStandardMaterial?Wt:rn).get(j.envMap||ge),Fe=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ge=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ze=!!$.morphAttributes.position,rt=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color;let Ht=ar;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ht=y.toneMapping);const Ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=Ut!==void 0?Ut.length:0,Ne=Ae.get(j),Ot=u.state.lights;if(it===!0&&(Q===!0||A!==E)){const _n=A===E&&j.id===b;fe.setState(j,A,_n)}let mt=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ot.state.version||Ne.outputColorSpace!==Ee||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==Me||j.fog===!0&&Ne.fog!==ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==fe.numPlanes||Ne.numIntersection!==fe.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==Ge||Ne.morphTargets!==ze||Ne.morphNormals!==rt||Ne.morphColors!==wt||Ne.toneMapping!==Ht||Ne.morphTargetsCount!==Ct)&&(mt=!0):(mt=!0,Ne.__version=j.version);let Rn=Ne.currentProgram;mt===!0&&(Rn=No(j,H,V));let Yr=!1,Cn=!1,Hs=!1;const Bt=Rn.getUniforms(),kn=Ne.uniforms;if(we.useProgram(Rn.program)&&(Yr=!0,Cn=!0,Hs=!0),j.id!==b&&(b=j.id,Cn=!0),Yr||E!==A){we.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Bt.setValue(N,"projectionMatrix",A.projectionMatrix),Bt.setValue(N,"viewMatrix",A.matrixWorldInverse);const Tn=Bt.map.cameraPosition;Tn!==void 0&&Tn.setValue(N,ye.setFromMatrixPosition(A.matrixWorld)),Be.logarithmicDepthBuffer&&Bt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Bt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,Cn=!0,Hs=!0)}if(V.isSkinnedMesh){Bt.setOptional(N,V,"bindMatrix"),Bt.setOptional(N,V,"bindMatrixInverse");const _n=V.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Bt.setValue(N,"boneTexture",_n.boneTexture,Ke))}V.isBatchedMesh&&(Bt.setOptional(N,V,"batchingTexture"),Bt.setValue(N,"batchingTexture",V._matricesTexture,Ke),Bt.setOptional(N,V,"batchingIdTexture"),Bt.setValue(N,"batchingIdTexture",V._indirectTexture,Ke),Bt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Bt.setValue(N,"batchingColorTexture",V._colorsTexture,Ke));const On=$.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&le.update(V,$,Rn),(Cn||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Bt.setValue(N,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(kn.envMap.value=Me,kn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(kn.envMapIntensity.value=H.environmentIntensity),Cn&&(Bt.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&Rm(kn,Hs),ae&&j.fog===!0&&re.refreshFogUniforms(kn,ae),re.refreshMaterialUniforms(kn,j,Y,Z,u.state.transmissionRenderTarget[A.id]),ga.upload(N,Rf(Ne),kn,Ke)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ga.upload(N,Rf(Ne),kn,Ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Bt.setValue(N,"center",V.center),Bt.setValue(N,"modelViewMatrix",V.modelViewMatrix),Bt.setValue(N,"normalMatrix",V.normalMatrix),Bt.setValue(N,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const _n=j.uniformsGroups;for(let Tn=0,xl=_n.length;Tn<xl;Tn++){const xr=_n[Tn];$e.update(xr,Rn),$e.bind(xr,Rn)}}return Rn}function Rm(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Cm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,H,$){const j=Ae.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ae.get(A.texture).__webglTexture=H,Ae.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const $=Ae.get(A);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const Pm=N.createFramebuffer();this.setRenderTarget=function(A,H=0,$=0){C=A,S=H,T=$;let j=!0,V=null,ae=!1,ge=!1;if(A){const Me=Ae.get(A);if(Me.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Me.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(Me.__hasExternalTextures)Ke.rebindTextures(A,Ae.get(A.texture).__webglTexture,Ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ze=A.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&Ae.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ge=!0);const Ge=Ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[H])?V=Ge[H][$]:V=Ge[H],ae=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?V=Ae.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[$]:V=Ge,I.copy(A.viewport),P.copy(A.scissor),U=A.scissorTest}else I.copy(xe).multiplyScalar(Y).floor(),P.copy(Ue).multiplyScalar(Y).floor(),U=lt;if($!==0&&(V=Pm),we.bindFramebuffer(N.FRAMEBUFFER,V)&&j&&we.drawBuffers(A,V),we.viewport(I),we.scissor(P),we.setScissorTest(U),ae){const Me=Ae.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,$)}else if(ge){const Me=H;for(let Fe=0;Fe<A.textures.length;Fe++){const Ge=Ae.get(A.textures[Fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Fe,Ge.__webglTexture,$,Me)}}else if(A!==null&&$!==0){const Me=Ae.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(A,H,$,j,V,ae,ge,Ee=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){we.bindFramebuffer(N.FRAMEBUFFER,Me);try{const Fe=A.textures[Ee],Ge=Fe.format,ze=Fe.type;if(!Be.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-j&&$>=0&&$<=A.height-V&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(H,$,j,V,Ie.convert(Ge),Ie.convert(ze),ae))}finally{const Fe=C!==null?Ae.get(C).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,H,$,j,V,ae,ge,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me)if(H>=0&&H<=A.width-j&&$>=0&&$<=A.height-V){we.bindFramebuffer(N.FRAMEBUFFER,Me);const Fe=A.textures[Ee],Ge=Fe.format,ze=Fe.type;if(!Be.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.bufferData(N.PIXEL_PACK_BUFFER,ae.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(H,$,j,V,Ie.convert(Ge),Ie.convert(ze),0);const wt=C!==null?Ae.get(C).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,wt);const Ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await mv(N,Ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ae),N.deleteBuffer(rt),N.deleteSync(Ht),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,$=0){const j=Math.pow(2,-$),V=Math.floor(A.image.width*j),ae=Math.floor(A.image.height*j),ge=H!==null?H.x:0,Ee=H!==null?H.y:0;Ke.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,ge,Ee,V,ae),we.unbindTexture()};const Im=N.createFramebuffer(),Dm=N.createFramebuffer();this.copyTextureToTexture=function(A,H,$=null,j=null,V=0,ae=null){ae===null&&(V!==0?(xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=V,V=0):ae=0);let ge,Ee,Me,Fe,Ge,ze,rt,wt,Ht;const Ut=A.isCompressedTexture?A.mipmaps[ae]:A.image;if($!==null)ge=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Me=$.isBox3?$.max.z-$.min.z:1,Fe=$.min.x,Ge=$.min.y,ze=$.isBox3?$.min.z:0;else{const On=Math.pow(2,-V);ge=Math.floor(Ut.width*On),Ee=Math.floor(Ut.height*On),A.isDataArrayTexture?Me=Ut.depth:A.isData3DTexture?Me=Math.floor(Ut.depth*On):Me=1,Fe=0,Ge=0,ze=0}j!==null?(rt=j.x,wt=j.y,Ht=j.z):(rt=0,wt=0,Ht=0);const Ct=Ie.convert(H.format),Ne=Ie.convert(H.type);let Ot;H.isData3DTexture?(Ke.setTexture3D(H,0),Ot=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ke.setTexture2DArray(H,0),Ot=N.TEXTURE_2D_ARRAY):(Ke.setTexture2D(H,0),Ot=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const mt=N.getParameter(N.UNPACK_ROW_LENGTH),Rn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Yr=N.getParameter(N.UNPACK_SKIP_PIXELS),Cn=N.getParameter(N.UNPACK_SKIP_ROWS),Hs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ut.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ze);const Bt=A.isDataArrayTexture||A.isData3DTexture,kn=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const On=Ae.get(A),_n=Ae.get(H),Tn=Ae.get(On.__renderTarget),xl=Ae.get(_n.__renderTarget);we.bindFramebuffer(N.READ_FRAMEBUFFER,Tn.__webglFramebuffer),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,xl.__webglFramebuffer);for(let xr=0;xr<Me;xr++)Bt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(A).__webglTexture,V,ze+xr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(H).__webglTexture,ae,Ht+xr)),N.blitFramebuffer(Fe,Ge,ge,Ee,rt,wt,ge,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Ae.has(A)){const On=Ae.get(A),_n=Ae.get(H);we.bindFramebuffer(N.READ_FRAMEBUFFER,Im),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,Dm);for(let Tn=0;Tn<Me;Tn++)Bt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,On.__webglTexture,V,ze+Tn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,On.__webglTexture,V),kn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_n.__webglTexture,ae,Ht+Tn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_n.__webglTexture,ae),V!==0?N.blitFramebuffer(Fe,Ge,ge,Ee,rt,wt,ge,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):kn?N.copyTexSubImage3D(Ot,ae,rt,wt,Ht+Tn,Fe,Ge,ge,Ee):N.copyTexSubImage2D(Ot,ae,rt,wt,Fe,Ge,ge,Ee);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else kn?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ot,ae,rt,wt,Ht,ge,Ee,Me,Ct,Ne,Ut.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Ot,ae,rt,wt,Ht,ge,Ee,Me,Ct,Ut.data):N.texSubImage3D(Ot,ae,rt,wt,Ht,ge,Ee,Me,Ct,Ne,Ut):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ae,rt,wt,ge,Ee,Ct,Ne,Ut.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ae,rt,wt,Ut.width,Ut.height,Ct,Ut.data):N.texSubImage2D(N.TEXTURE_2D,ae,rt,wt,ge,Ee,Ct,Ne,Ut);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Yr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Cn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Hs),ae===0&&H.generateMipmaps&&N.generateMipmap(Ot),we.unbindTexture()},this.initRenderTarget=function(A){Ae.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),we.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,we.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}function zy(n,e,t){const i=n.clone(),r=e.clone().multiplyScalar(-Math.max(0,n.max.y+4)/e.y);return i.union(n.clone().translate(r)).expandByScalar(t)}function Kh(n,e,t,i){const r=n.min,s=n.max,o=new B;let a=t,l=i,c=0,h=0;for(const f of[r.x,s.x])for(const d of[r.y,s.y])for(const p of[r.z,s.z]){if(o.set(f,d,p).applyMatrix4(e.matrixWorldInverse),o.z>=-e.near)return;o.applyMatrix4(e.projectionMatrix);const m=(o.x+1)*t/2,_=(o.y+1)*i/2;a=Math.min(a,Math.floor(m)-2),l=Math.min(l,Math.floor(_)-2),c=Math.max(c,Math.ceil(m)+2),h=Math.max(h,Math.ceil(_)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(t,c)-a),h:Math.max(0,Math.min(i,h)-l)}}let et=96,Zh=Xt.crossing.id,Hn=new Uint8Array(et*et),Op=Float64Array.from({length:et*et},(n,e)=>Le(e%et-48,Math.floor(e/et)-48));const Ny=Array.from({length:192},(n,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Fi=new Uint8Array(et*et),cu=new Uint8Array(Fi.length),Ls=0,uu,Jh;const hf=new WeakMap;let gs;function fu(n){n?Hn.set(n):Hn.fill(0),gs=void 0}function Bp(n,e,t){const i=hf.get(n);return i&&i.x===n.x&&i.z===n.z&&i.sign===t&&i.range===e&&i.generation===Ls?i:void 0}let va=new Uint32Array(Fi.length),xa=new Uint8Array(Fi.length);function Gp(n){Zh===n.id&&et===n.fog||(Zh=n.id,et=n.fog,Hn=new Uint8Array(et*et),Op=Float64Array.from({length:et*et},(e,t)=>Le(t%et-et/2,Math.floor(t/et)-et/2)),Fi=new Uint8Array(et*et),cu=new Uint8Array(et*et),va=new Uint32Array(et*et),xa=new Uint8Array(et*et),uu=void 0,gs=void 0,Ls++)}function Fy(n,e,t){if(!(t!==void 0&&n===uu&&t===Jh)){uu=n,Jh=t,Fi.fill(0);for(const i of n)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-e,Math.ceil(i.z-i.d/2));r<e&&r<i.z+i.d/2;r++)for(let s=Math.max(-e,Math.ceil(i.x-i.w/2));s<e&&s<i.x+i.w/2;s++)Si(k(s,r),i)&&(Fi[s+e+et*(r+e)]=1);Fi.some((i,r)=>i!==cu[r])&&(Ls++,cu.set(Fi))}}function ky(n,e,t){Gp(He(e));const i=et/2;Fy(e,i,t);const r=n.flatMap(s=>G(s).map(o=>({man:o,range:Au(s.vehicle?.kind),sign:o.port?.sign??0})));return gs?.generation===Ls&&gs.observers.length===r.length&&r.every(({man:s,range:o,sign:a},l)=>Bp(s,o,a)===gs?.observers[l])?!1:(Oy(n,i),gs={generation:Ls,observers:r.map(({man:s})=>hf.get(s))},!0)}function Oy(n,e){for(let t=0;t<Hn.length;t++)Hn[t]=Hn[t]>50?108:48;for(const t of n)for(let i of G(t)){const r=Au(t.vehicle?.kind),s=i.port?.sign??0,o=Bp(i,r,s);if(o){for(let c=0;c<o.cells.length;c++)Hn[o.cells[c]]=255;continue}let a=0;const l=Le(i.x,i.z);for(const[c,h]of Ny)if(!(i.port&&(h*i.port.sign<=0||Math.abs(c)>=3*Math.abs(h))))for(let f=0;f<r;f++){let d=Math.round(i.x+f*c),p=Math.round(i.z+f*h);if(d<-e||d>=e||p<-e||p>=e)break;let m=d+e+et*(p+e);if(xa[m]||(xa[m]=1,va[a++]=m,Hn[m]=255),Fi[m]&&(!i.port||f>1)||Op[m]>l+1.55)break}for(let c=0;c<a;c++)xa[va[c]]=0;hf.set(i,{x:i.x,z:i.z,range:r,sign:s,generation:Ls,cells:va.slice(0,a)})}}let Gi=Xt.crossing;const Jt=new sf,qt=new Gn(41,1,.3,230),St=new Uy({antialias:!1});document.body.append(St.domElement);Jt.background=new Je(14145216);Jt.fog=new rf(14998212,.006);const hn=new jv(16772559,2.35);hn.position.set(-32,47,-18);hn.castShadow=!0;Object.assign(hn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});hn.shadow.mapSize.set(2048,2048);hn.shadow.normalBias=.045;St.shadowMap.enabled=!0;St.shadowMap.autoUpdate=!1;St.shadowMap.needsUpdate=!0;St.shadowMap.type=sl;const Hp=new qv(14872063,9606013,1.72),li=new sf;li.background=Jt.background;li.fog=Jt.fog;Jt.background=null;const Vp=hn.clone();Vp.castShadow=!1;Jt.add(Vp,Hp);li.add(hn,Hp.clone());const Gt=new B(0,0,5);let Hi=.27,en=46;function gn(n=0,e=1){Hi+=n,en=dv.clamp(en*e,10,Gi.id==="crossing"?80:120),Gt.clampScalar(-Gi.bound,Gi.bound),qt.position.set(Math.sin(Hi)*.73,.69,Math.cos(Hi)*.73).multiplyScalar(en).add(Gt),qt.lookAt(Gt),qt.updateMatrixWorld()}let Wp=1;function Xp(n=1,e=1){Wp=e;const t=e<=1?ug:sl;if(St.shadowMap.type!==t){St.shadowMap.type=t;const r=new Set;li.traverse(s=>{if(s instanceof Zt&&s.receiveShadow)for(const o of Array.isArray(s.material)?s.material:[s.material])r.add(o)});for(const s of r)s.needsUpdate=!0;Do()}const i=[512,1024,1536,2048][e];hn.shadow.mapSize.x!==i&&(hn.shadow.map?.dispose(),hn.shadow.map=null,hn.shadow.mapSize.set(i,i),St.shadowMap.needsUpdate=!0,ys=""),St.setPixelRatio(n),St.setSize(innerWidth,innerHeight),qt.aspect=innerWidth/innerHeight,qt.updateProjectionMatrix(),gn()}const Ks=new Zv,By=new Qi(new B(0,1,0),0);function Sn(n,e){Ks.setFromCamera(new tt(n/innerWidth*2-1,1-e/innerHeight*2),qt);const t=Ks.ray.intersectPlane(By,new B);for(let i=0;i<5;i++)Ks.ray.at((Le(t.x,t.z)-Ks.ray.origin.y)/Ks.ray.direction.y,t);return t}const Fa=new hr(1,1);Fa.depthTexture=new of(1,1);let ys="",ka=0,co="";const Oa=new sf;Oa.background=li.background;Oa.fog=li.fog;const ki=new Cp(Hn,et,et,al);ki.magFilter=ki.minFilter=ii;const qp=new Tt,Xr=new Zt(new qn(2,2),new Vi({uniforms:{vision:{value:ki},fogSpan:{value:et},playableBound:{value:35.5},inverseVP:{value:qp},img:{value:Fa.texture},depth:{value:Fa.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));Xr.frustumCulled=!1;Xr.renderOrder=-100;Jt.add(Xr);let Lr,Yp=96;function Gy(n){if(Gi.id===n.id&&ki.image.width===n.fog)return;Gi=n,Gp(n),ki.dispose(),ki.image={data:Hn,width:et,height:et},ki.needsUpdate=!0,Xr.material.uniforms.fogSpan.value=et,Xr.material.uniforms.playableBound.value=n.bound+.5;const e=n.id==="crossing"?48:n.extent*4/3;Yp=e*2,Object.assign(hn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:n.id==="crossing"?140:n.extent*5}),hn.position.set(-32,47,-18).multiplyScalar(e/48),hn.shadow.camera.updateProjectionMatrix(),qt.far=Math.max(230,n.extent*4),qt.updateProjectionMatrix(),gn(),Do()}function Do(n){if(n&&ys&&!St.shadowMap.needsUpdate){Lr=n,St.shadowMap.needsUpdate=!0;return}Lr=void 0,ys="",St.shadowMap.needsUpdate=!0}const df=()=>[Gt.x,Gt.z,Hi,en].join();function $p(){co=df(),ka=0}function Hy(){return performance.now()<ka||co!==df()}let hu=!1;function Vy(){hu=!1;let{width:n,height:e}=St.domElement;const t=df(),i=performance.now();co&&t!==co&&(ka=i+220),co=t;const r=i<ka,s=[n,e,t].join();if(ys!==s||Lr||!r&&St.shadowMap.needsUpdate){hu=!0;const a=Fa,l=1;a.setSize(Math.round(n*l),Math.round(e*l));const c=li.userData.cutaway?.();c&&(St.shadowMap.needsUpdate=!0);const h=hn.shadow.map;if(Lr&&!r&&!c&&ys===s&&h){const d=4*Yp/h.width,p=Kh(Lr,hn.shadow.camera,h.width,h.height);p&&(h.scissor.set(p.x,p.y,p.w,p.h),h.scissorTest=!0);const m=Kh(zy(Lr,hn.position,d),qt,a.width,a.height);m&&(a.scissor.set(m.x,m.y,m.w,m.h),a.scissorTest=!0)}Lr=void 0;const f=St.shadowMap.needsUpdate;r&&(St.shadowMap.needsUpdate=!1),St.setRenderTarget(a),St.render(li,qt),a.scissorTest=!1,h&&(h.scissorTest=!1),St.setRenderTarget(null),r&&(St.shadowMap.needsUpdate=f),Xr.material.uniforms.img.value=a.texture,Xr.material.uniforms.depth.value=a.depthTexture,qp.multiplyMatrices(qt.matrixWorld,qt.projectionMatrixInverse),ys=s}const o=St.shadowMap.needsUpdate;return St.shadowMap.needsUpdate=!1,St.render(Jt,qt),St.shadowMap.needsUpdate=o,r}const Di=document.createElementNS("http://www.w3.org/2000/svg","svg");Di.id="fireArc";Di.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let Qh="",ed=[],td;function Wy(n,e,t,i,r){Di.parentElement||document.getElementById("hud").prepend(Di);const s=n?.mg||n?.atGun?G(n):[],o=n&&mr(n);if(!n||!o||s.length<2||n.boarding!=null||s.some(P=>P.route.length||P.walk>.2)){Di.style.display="none";return}Di.style.display="block",Di.classList.toggle("ready",n.atGun?n.atGun.setup>=Et.setup:Iu(n));const a=n.atGun?gr[_e(n)].range:void 0,l=[n.id,o.x,o.z,n.axis,a,o.port?.sign,t].join();(td!==e||l!==Qh)&&(td=e,Qh=l,ed=d0(o,n.axis,e,a));const c=P=>P.x.toFixed(1)+" "+P.z.toFixed(1),h=P=>new B(P.x,Le(P.x,P.z)+.18,P.z).applyMatrix4(qt.matrixWorldInverse),f=P=>{const U=P.clone().applyMatrix4(qt.projectionMatrix);return{x:(U.x+1)*i/2,z:(1-U.y)*r/2}},d=h(o),p=ed.map(h),m=-qt.near,_=(P,U)=>P.clone().lerp(U,(m-P.z)/(U.z-P.z)),v=[d,...p],u=[];let g=v[v.length-1];for(const P of v)P.z<=m!=g.z<=m&&u.push(_(g,P)),P.z<=m&&u.push(P),g=P;if(u.length<3){Di.style.display="none";return}const x=(P,U)=>{const O=Di.children[P];O.getAttribute("d")!==U&&O.setAttribute("d",U)};x(0,"M"+u.map(P=>c(f(P))).join("L")+"Z");const y=p[32];if(d.z>m&&y.z>m){x(1,""),x(2,"");return}const M=f(d.z>m?_(d,y):d),S=f(y.z>m?_(d,y):y),T=R(M,S);x(1,"M"+c(M)+"L"+c(S));const C=(S.x-M.x)/(T||1),b=(S.z-M.z)/(T||1),E=(P,U)=>c({x:M.x+C*P-b*U,z:M.z+b*P+C*U}),I=Math.min(T-3,58);x(2,T<22?"":"M"+E(I-11,6)+"L"+E(I,0)+"L"+E(I-11,-6))}function Ba(n){return n instanceof Uint8Array?n.slice():Array.isArray(n)?n.map(Ba):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Ba(t)])):n}function Xy(n,e){const{random:t,...i}=n;return Ba({schema:n.armies.includes(2)||n.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function qy(n){const e=Xt[n.state?.worldId??"crossing"];if(!e||n.schema!==1&&n.schema!==2||!Array.isArray(n.state?.squads)||!n.state.blocks?.length||n.view.fog.length!==e.fog*e.fog||n.state.winner!==-1)throw new Error("Несовместимое сохранение");const t=Ba(n.state),i=new Fu(t.blocks);Object.assign(i,t),bs(i.blocks,i.worldId),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const s=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&s?.reload>0?Math.max(0,s.cool):0,r.strength??=r.men.filter(o=>o.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const o of r.men)o.covering??=!1,o.fireteam??=r.men.indexOf(o)%2,o.pose??=0,o.alert??=0,o.fatigue??=0}return i}let wr;function jp(){if(wr)return wr;const n=new Promise((e,t)=>{let i=!1;const r=indexedDB.open("pereprava",1),s=o=>{i=!0,t(o)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const o=r.result;if(i){o.close();return}const a=()=>{wr===n&&(wr=void 0)};o.onversionchange=()=>{o.close(),a()},o.onclose=a,e(o)},r.onerror=()=>s(r.error),r.onblocked=()=>s(new Error("Хранилище занято"))});return wr=n,n.catch(()=>{wr===n&&(wr=void 0)}),n}async function Yy(n,e){const t=await jp();await new Promise((i,r)=>{const s=t.transaction("matches","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("matches").put(e,n)})}async function $y(n){const e=await jp();return new Promise((t,i)=>{const r=e.transaction("matches").objectStore("matches").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}const nd=n=>document.getElementById(n);let Zs=0;function Kp(n,e,t,i,r){return Yy(t,Xy(n,{x:Gt.x,z:Gt.z,yaw:Hi,zoom:en,selected:[...e],groups:i.map(s=>[...s]),reports:[...r.values()],fog:Hn.slice()}))}function Zp(n,e,t,i,r){const s=++Zs,o=nd("save");o&&(o.onclick=async()=>{try{await Kp(n,e,"manual",t,i),Zs===s&&(o.textContent="Сохранено",Zp(n,e,t,i,r))}catch{Zs===s&&(o.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=nd(a);$y(a).then(c=>{if(!c||Zs!==s)return;l.hidden=!1;const h=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":Ta[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",f=Xt[c.state.worldId??"crossing"]?.name??"Неизвестная карта",d=document.createElement("span"),p=document.createElement("span");d.className="saveSummary",d.textContent=h,p.className="saveWorld",p.textContent=f,l.replaceChildren(d,p),l.title=l.ariaLabel=h+" · "+f,l.onclick=()=>{try{r(qy(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{o&&Zs===s&&(o.textContent="Нет доступа")})}}let _o=[];const pf=new Map,Lo=new Map;let Mo=0,Hr=0,du=[];function jy(n,e){if(Mo!==n||Hr!==e){du=[];const t=Math.max(70,(n-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let s=80;s<=n-80;s+=t)du.push(k(s,r))}Mo=n,Hr=e,_o=[],pf.clear(),Lo.clear()}function oa(n,e,t){_o.push({...n,w:e,h:t})}function Ky(n,e){_o.push({...n,w:e*1.35,h:e})}const mf=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],Zy=[...mf,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],Jy=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function Ga(n,e,t,i=mf){if(!(n.x<0||n.x>Mo||n.z<0||n.z>Hr-45))for(const[r,s]of i){const o=n.x+r,a=n.z+s;if(!(a<t+54||a>Hr-74||o<e/2||o>Mo-e/2)&&!(o<Math.min(153,Hr*.22+18)+e/2&&a<Hr*.22+48)&&!_o.some(l=>Math.abs(l.x-o)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+t)/2+4))return _o.push({x:o,z:a,w:e,h:t}),k(o,a)}}function Qy(n,e,t){const i=Ga(k(e.x,e.z-13),t?107:50,23,Lo.size?Zy:mf);return i&&pf.set(n,i),i}function e2(n,e){return Ga(n,Math.max(48,e.length*7+10),14)}function t2(n,e){let t=Ga(e,132,30,Jy);if(!t&&e.x>=0&&e.x<=Mo&&e.z>=0&&e.z<=Hr-45){const i=du.map(r=>[r.x-e.x,r.z-e.z]).sort((r,s)=>r[0]*r[0]+r[1]*r[1]-s[0]*s[0]-s[1]*s[1]);t=Ga(e,132,30,i)}return t&&Lo.set(n,t),t}const id=.32;function Jp(n,e){return Math.abs(e)>(Math.abs(n)<3.8?3.85:3.15)}function n2(){let n=new Map,e=-1;return{reset(){n.clear(),e=-1},update(t,i,r){const s=new Map;(i<e||i-e>.5)&&n.clear(),e=i;for(const o of t){const a=o.men[0];if(!o.vehicle||!a?.hp)continue;const l=o.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const d of[-1,1]){const p=o.id*2+(d===1?1:0),m=a.x+Math.cos(a.angle)*h*d,_=a.z-Math.sin(a.angle)*h*d,v=n.get(p),u={x:m,z:_,remaining:id};if(s.set(p,u),!v)continue;const g=m-v.x,x=_-v.z,y=Math.hypot(g,x);if(y>5)continue;let M=v.remaining;for(;M<=y;M+=id){const S=v.x+g*M/y,T=v.z+x*M/y;Jp(S,T)&&r({x:S,z:T,width:f,tire:c,angle:Math.atan2(g,x)})}u.remaining=M-y}}n=s}}}function i2(n){return{clouds:n?Math.min(10,Math.floor(80/n)):0,fragments:n?Math.min(9,Math.floor(96/n)):0}}function r2(n,e,t,i,r){const s=n.createBufferSource(),o=n.createGain(),a=n.createStereoPanner();let l=!1;function c(h){l||(l=!0,s.onended=null,h&&s.stop(),s.disconnect(),o.disconnect(),a.disconnect(),r())}return s.buffer=e,s.loop=i,o.gain.value=0,s.connect(o).connect(a).connect(t),s.onended=()=>c(!1),s.start(),{source:s,gain:o,pan:a,dispose:()=>c(!0)}}let zn,yo;const ir={},rd=new WeakSet,nc=new WeakMap,sd=new WeakMap,fi=new Map,Ha=new Set;let ic=0,od=-1;function gf(){if(!zn){let n;try{n=new AudioContext;const e=n.createGain();e.gain.value=0,e.connect(n.destination),zn=n,yo=e,zn.suspend().catch(console.warn)}catch(e){return n?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(t=>t.arrayBuffer()).then(t=>zn.decodeAudioData(t)).then(t=>ir[e]=t).catch(console.warn)}return!0}function s2(){gf()&&zn.resume().catch(console.warn)}function o2(){if(zn){yo.gain.cancelScheduledValues(zn.currentTime),yo.gain.value=0;for(const n of Ha)n.dispose();for(const n of fi.values())n.dispose();fi.clear(),zn.suspend().catch(console.warn)}}function pu(n,e){const t=r2(zn,n,yo,e,()=>Ha.delete(t));return e||Ha.add(t),t}function Qp(n,e,t){const i=e.x-Gt.x,r=e.z-Gt.z,s=t/(1+Math.hypot(i,r,en*.25)*.075);n.gain.gain.setTargetAtTime(s,zn.currentTime,.012),n.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(Hi)-r*Math.sin(Hi))/Math.max(8,en*.43)))}function Js(n,e,t,i=10){if(!ir[n]||Ha.size>=i)return;const r=pu(ir[n],!1);Qp(r,e,t)}function a2(n,e,t,i){if(!zn)return;yo.gain.setTargetAtTime(i?0:1,zn.currentTime,.016),t<od&&(ic=0),od=t;const r=new Set;if(!i){ir.breeze&&(fi.has(-1)||fi.set(-1,pu(ir.breeze,!0)),fi.get(-1).gain.gain.setTargetAtTime(.33,zn.currentTime,.4),r.add(-1)),t>=ic&&ir.distant&&(Js("distant",{x:-20,z:0},.5,5),ic=t+18+6*Math.sin(t));for(const s of n)if(!rd.has(s)){if(rd.add(s),s.age>.2)continue;const o=s.kind==="rocket"?"cannon":s.kind==="bounce"?"impact":s.kind??"rifle";Js(o,s.from,s.kind?.66:.32,s.kind?10:7),s.breakage&&Js("crash",s.from,.75)}for(const s of e)if(s.vehicle&&s.men[0].hp>0&&ir.motor){const o=s.men[0];fi.has(s.id)||fi.set(s.id,pu(ir.motor,!0));const a=fi.get(s.id);r.add(s.id),a.source.playbackRate.value=.79+o.walk*.08,Qp(a,o,.08+o.walk*.025)}else if(!s.vehicle){for(const o of s.men)if(o.hp>0){const a=Math.floor(o.phase/Math.PI);o.walk>.15&&nc.has(o)&&nc.get(o)!==a&&Js("stride",o,.095,3),nc.set(o,a),o.reload>0&&o.reload>(sd.get(o)??0)&&Js("reload",o,.35,6),sd.set(o,o.reload)}}}for(const[s,o]of fi)r.has(s)||(o.dispose(),fi.delete(s))}const er=new Ei(new bi,new En({color:16768914}),64);er.frustumCulled=!1;const dl=new Zt(new Os(4.27,4.36,72),new En({color:16766856,transparent:!0,opacity:.76}));dl.rotation.x=-Math.PI/2;dl.position.y=.21;Jt.add(er,dl);function l2(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d");let t=e.createRadialGradient(32,32,1,32,32,31);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.48,"rgba(255,255,255,.62)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new cl(n)}const vf=l2(),ni=new Ei(new qn(2.4,2.4),new En({transparent:!0,map:vf,opacity:.87,depthWrite:!1}),100);ni.frustumCulled=!1;Jt.add(ni);const c2=new Je;let mu=100;function hs(n,e,t,i,r){ni.count>=mu||(xt.quaternion.copy(qt.quaternion),xt.position.set(n,e,t),xt.scale.setScalar(i),xt.updateMatrix(),ni.setMatrixAt(ni.count,xt.matrix),ni.setColorAt(ni.count++,c2.setHex(r)))}const Ur=new Ei(new bi,new En({color:5982517}),96);Ur.frustumCulled=!1;Jt.add(Ur);const u2=[0,1].map(()=>{const n=new Zt(new Os(bn-.17,bn,48),new En({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=8,Jt.add(n),n}),xt=new Yt;function xf(n,e,t,i,r){a2(n,i,r,e),Ur.count=0,ni.count=0;const s=Math.max(0,n.length-32);let o=0;for(let c=s;c<n.length;c++){const h=n[c].kind;(h==="impact"||h==="bounce")&&o++}const{clouds:a,fragments:l}=i2(o);mu=100-o*a,d2(i,r),u2.forEach((c,h)=>{const f=t.find(d=>d.team===h&&d.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,Le(f.from.x,f.from.z)+.1,f.from.z))});for(const c of t){if(c.kind==="barrage"){const p=c.duration-c.age;p<.55&&hs(c.to.x,Le(c.to.x,c.to.z)+p*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,d=c.from.z+(c.to.z-c.from.z)*h;hs(f,Le(f,d)+2-h+(c.kind==="mortar"?9:.7)*Math.sin(Math.PI*h),d,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const d=(r*.45+f/9)%1;hs(h.x+1.6*d,Le(h.x,h.z)+1.6+d*4,h.z+.28*Math.sin(f),.25+d*.55,h.hp<=0&&d<.18?16748327:3552305)}}er.count=0;for(let c=s;c<n.length;c++){const h=n[c];let f=h.from,d=h.to;if(h.kind==="impact"||h.kind==="bounce"){mu+=a;const _=h.age;for(let v=0;v<l;v++){const u=Math.floor(v*9/l),g=.18+(2+u*.47)*_-6*_*_;g<=0||(xt.position.set(f.x+Math.cos(u*2.4)*_*3,Le(f.x,f.z)+g,f.z+Math.sin(u*2.4)*_*3),xt.rotation.set(u+_*8,u-_*4,_*9),xt.scale.set(.12,.1,.27),xt.updateMatrix(),Ur.count<96&&Ur.setMatrixAt(Ur.count++,xt.matrix))}for(let v=0;v<a;v++){const u=a===10?v:v*2*Math.PI/a;hs(f.x+Math.cos(u)*Math.min(.25,_)*7+_,Le(f.x,f.z)+.3+_*(u+2)*.28,f.z+Math.sin(u)*Math.min(.25,_)*7,(.55+Math.sqrt(_)*1.7)*(1-_/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const _=4/Math.max(1,Math.hypot(f.x-d.x,f.z-d.z));hs(f.x+(d.x-f.x)*_,Le(f.x,f.z)+2,f.z+(d.z-f.z)*_,.6-h.age*2,16760649);continue}let p=new B(f.x,Le(f.x,f.z)+(h.muzzle??1.4),f.z),m=new B(d.x,Le(d.x,d.z)+(h.chest??1),d.z);xt.position.copy(p).lerp(m,.17+h.age*4),xt.lookAt(m),xt.scale.set(.042,.042,p.distanceTo(m)*.23),xt.updateMatrix(),er.setMatrixAt(er.count++,xt.matrix),xt.position.copy(p).lerp(m,Math.min(1,1.3/Math.max(.01,p.distanceTo(m)))),xt.scale.setScalar(.17),xt.updateMatrix(),er.setMatrixAt(er.count++,xt.matrix)}Ur.instanceMatrix.needsUpdate=!0,ni.instanceMatrix.needsUpdate=!0,ni.instanceColor&&(ni.instanceColor.needsUpdate=!0),er.instanceMatrix.needsUpdate=!0}const zr=new Ei(new qn(2.9,2.9),new En({map:vf,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);zr.frustumCulled=!1;Jt.add(zr);let ad;function f2(n){if(!(zr.count===n.length&&ad===n.at(-1))){ad=n.at(-1),zr.count=0;for(const{x:e,z:t}of n)xt.rotation.set(-Math.PI/2+Math.atan((Le(e,t-1)-Le(e,t+1))*.5),Math.atan((Le(e-1,t)-Le(e+1,t))*.5),0),xt.position.set(e,Le(e,t)+.055,t),xt.scale.set(1.15,.92,1),xt.updateMatrix(),zr.setMatrixAt(zr.count++,xt.matrix);zr.instanceMatrix.needsUpdate=!0}}const Nr=new Ei(new qn(1,1),new En({map:vf,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function em(n,e){const t=document.createElement("canvas");t.width=64,t.height=48;const i=t.getContext("2d"),r=(l,c,h,f,d)=>{i.fillStyle="rgba(255,255,255,"+d+")",i.fillRect(l,c,h,f)},s=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])s.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=s,i.fillRect(0,0,64,48),n){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const o=new Ei(new qn(1,.34),new En({map:new cl(t),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);o.count=0,o.name=n?"tire-marks":"tread-marks",o.frustumCulled=!1,o.renderOrder=-12,Jt.add(o);let a=0;return{clear(){a=o.count=0},stamp(l){o.setMatrixAt(a,rm(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,o.count=Math.min(o.count+1,e),o.instanceMatrix.needsUpdate=!0}}}const tm=em(!1,640),nm=em(!0,240),im=n2();Nr.frustumCulled=!1;Jt.add(Nr);let _a=-1;function h2(n,e){return Math.abs(n)<3.5&&Math.abs(e)<3.54?.17:Le(n,e)+.055}function rm(n,e,t,i,r){const s=Math.atan((Le(n,e-1)-Le(n,e+1))*.5),o=Math.atan((Le(n+1,e)-Le(n-1,e))*.5);return xt.position.set(n,h2(n,e),e),xt.rotation.set(s,0,o),xt.rotateY(t),xt.rotateX(-Math.PI/2),xt.scale.set(i,r,1),xt.updateMatrix(),xt.matrix}function gu(){im.reset(),tm.clear(),nm.clear(),_a=-1}function d2(n,e){(e<_a||_a<0)&&gu(),_a=e,im.update(n,e,t=>(t.tire?nm:tm).stamp(t)),Nr.count=0;for(const t of n)for(const i of t.men)if(!(i.hp<=0)){if(!t.vehicle){Nr.count<160&&Nr.setMatrixAt(Nr.count++,rm(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const s=(e*1.4+r/3)%1,o=i.x-1.9*Math.sin(i.angle)*Math.sign(t.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(t.vehicle.speed);Jp(o,a)&&hs(o,Le(o,a)+s*.8,a,.16*i.walk*(1-s),11639672)}}Nr.instanceMatrix.needsUpdate=!0}const yt=n=>document.getElementById(n);function Va(){const n=rr?.armies[rr.player]??0;return{heavy:"Тяжёлый "+Qe(n,"heavy").name,destroyer:"ПТ-САУ "+Qe(n,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",mortar:"Миномёт · "+Fd[n],atGun:"ПТ-пушка · "+gr[n].name,infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Ремонт",rally:"Снять подавление"}}const vu=["infantry","mg","mortar","atGun","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function sm(n){const e=ei[n];return Va()[n]+"<span>"+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+"</span>"}const ld=[7983871,16482405,16241034,10066312],cd=Array.from({length:11},(n,e)=>{const i=new Os(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new Zt(i,new En({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Jt.add(r),r});let rr,xu=[],rc;function p2(n,e){const t=n.supply,i=t.nodes[e];return i.contested||i.owner===-1?2:i.owner===n.player?Ft(t,n.player,e)?0:3:1}function m2(n){Gt.set(n.x,0,n.z),gn(),yt("hq").hidden=!0}function g2(n){yt("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps"></nav>
</section>`),yt("openHQ").onclick=()=>{yt("hq").hidden=!yt("hq").hidden},yt("closeHQ").onclick=()=>yt("hq").hidden=!0;for(const e of vu){const t=document.createElement("button"),i=ei[e];t.id="buy-"+e,Dn(t,sm(e)),t.onclick=()=>{const r=xu.length===1?rr.squads[xu[0]]:void 0;if(e==="barrage"){const o=il(rr,rr.player,e);if(o){yt("why").textContent=o;return}yt("hq").hidden=!0,n();return}const s=cn(rr,rr.player,e,r);yt("why").textContent=s||(e==="atGun"?`Заказ принят. «Сектор» задаёт направление огня. Два бойца, установка ${Et.setup} с; выстрел — ${Et.ammo} боеп. Перекатка медленная, посадка в БТР недоступна.`:e==="mortar"?`Заказ принят. Три бойца, установка ${zt.setup} с. «Навесной огонь» — по видимой области, ${zt.ammo} боеп. за мину.`:e==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":Va()[e]+(i.time?" — заказ принят":" — выполнено"))},yt("orders").append(t)}}function v2(n,e,t,i){rr=n,xu=e;const r=n.supply;if(dl.visible=!r&&!n.annihilation,yt("hud").classList.toggle("supply",!!r),yt("openHQ").hidden=yt("sites").hidden=!r,(i||!r||rc!==n)&&(yt("hq").hidden=!0),rc!==n){rc=n,yt("buy-heavy").hidden=!hc(n.armies[n.player],"heavy"),yt("buy-destroyer").hidden=!hc(n.armies[n.player],"destroyer");for(const f of vu)Dn(yt("buy-"+f),sm(f));if(yt("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",yt("jumps").replaceChildren(),r)for(const f of[r.nodes.length,...r.nodes.keys()]){const d=document.createElement("button");d.id="go-"+f,d.textContent=f===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][f]:Of(r)[f],d.onclick=()=>m2(f===r.nodes.length?si(r)[n.player]:r.nodes[f]),yt("jumps").append(d)}cd.forEach((f,d)=>{if(f.visible=!!r&&d<r.nodes.length+2,!r||!f.visible)return;f.geometry.dispose();const p=d>=r.nodes.length?5.95:4.4;f.geometry=new Os(p-.15,p,64),f.geometry.rotateX(-Math.PI/2);const m=d>=r.nodes.length?si(r)[d-r.nodes.length]:r.nodes[d];f.position.set(m.x,0,m.z);const _=f.geometry.attributes.position;for(let v=0;v<_.count;v++)_.setY(v,Le(m.x+_.getX(v),m.z+_.getZ(v))+(d===3?.21:.12));_.needsUpdate=!0})}if(!r)return;const s=n.player,o=r.teams[s],a=Da(r,s),l=Da(r,1-s),c=o.queue;Dn(yt("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":"")+"</b><span>"+Math.floor(o.men)+" Р　"+Math.floor(o.ammo)+" Б　"+Math.floor(o.fuel)+" Т</span>"),Dn(yt("score"),"<span>"+Math.ceil(n.score[s])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(n.score[1-s])+"</span>");let h="";for(const f of[0,1]){const d=n.shells.find(m=>m.kind==="barrage"&&m.team===f);if(!d)continue;const p=Lo.get(f);p&&(h+='<b class="incoming" style="left:'+p.x+"px;top:"+p.z+'px">'+(f===s?"Залп":"Обстрел")+" · "+Math.ceil(d.duration-d.age)+" с</b>")}if(cd.forEach((f,d)=>{if(!f.visible)return;const p=d>=r.nodes.length?si(r)[d-r.nodes.length]:r.nodes[d],m=d>=r.nodes.length?d-r.nodes.length===s?0:1:p2(n,d);f.material.color.setHex(ld[m]);const _=t({x:p.x,z:p.z+(n.player?3.1:-3.1)},.3),v=r.nodes[d],u=v?Math.floor(Math.abs(v.progress)*100):0;let g=d>=r.nodes.length?"База":Of(r)[d];v?.contested?g+=" · бой":u>0&&u<100?g+=" "+u+"%":m===3&&(g+=" ×");const x=e2(_,g);x&&(h+='<span style="left:'+x.x+"px;top:"+x.z+"px;color:#"+ld[m].toString(16)+'">'+g+"</span>")}),Dn(yt("sites"),h),!yt("hq").hidden){yt("limit").textContent="Армия "+Xd(n,s)+" / "+Wd,yt("holdings").textContent="Резервы "+Math.floor(o.men)+"　 Боеприпасы "+Math.floor(o.ammo)+"　 Топливо "+Math.floor(o.fuel),yt("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",yt("queue").textContent=c?Va()[c.unit]+" · "+Math.max(0,Math.ceil(c.due-n.time))+" с":o.trained?"Подготовка завершена":"Производство свободно";for(const f of vu){const d=il(n,s,f,e.length===1?n.squads[e[0]]:void 0),p=yt("buy-"+f);p.classList.toggle("unavailable",!!d),p.title=d||Va()[f]}}}const lr=document.createElement("canvas");lr.width=lr.height=216;lr.id="mini";const Se=lr.getContext("2d");function x2(){document.getElementById("hud").append(lr),lr.onpointerdown=n=>{let e=lr.getBoundingClientRect();Gt.set(((n.clientX-e.left)/e.width-.5)*Gi.extent*2,0,((n.clientY-e.top)/e.height-.5)*Gi.extent*2),gn()}}const Wa=document.createElement("canvas");Wa.width=Wa.height=lr.width;const ln=Wa.getContext("2d",{alpha:!1});let ud,fd=-1,hd=-1;function _2(n,e,t){if(n===ud&&e===fd&&t===hd)return;const i=He(n),r=i.extent,s=108/r;if(ln.setTransform(s,0,0,s,108,108),ln.fillStyle="#4b503e",ln.fillRect(-r,-r,r*2,r*2),i.id!=="crossing"){ln.strokeStyle="#938468",ln.lineWidth=4;for(const[a,l,c,h]of i.roads)ln.beginPath(),ln.moveTo(a,l),ln.lineTo(c,h),ln.stroke()}ln.fillStyle="#365761",i.river&&ln.fillRect(-r,-3,r*2,6),ln.fillStyle="#938468";for(let a of i.crossings)ln.fillRect(a-3,-3,6,6);for(let a of n)ln.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",ln.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);const o=r/18;for(let a=0;a<36;a++)for(let l=0;l<36;l++){const c=-r+a*o,h=-r+l*o;let f=Hn[Math.floor(c+et/2)+Math.floor(h+et/2)*et];f!=255&&(ln.fillStyle=f<60?"#111821bb":"#11182170",ln.fillRect(c,h,o,o))}ud=n,fd=e,hd=t}function M2(n,e,t,i,r,s,o,a,l,c){const h=He(n),f=h.extent,d=108/f,p=f/36;if(_2(n,l,c),Se.setTransform(1,0,0,1,0,0),Se.drawImage(Wa,0,0),Se.setTransform(d,0,0,d,108,108),Se.lineWidth=.64*p,i){for(let m of[0,1]){const _=i.nodes[m];Se.strokeStyle=m===t?"#8dbddb98":"#e0937998",Se.beginPath(),Se.moveTo(si(i)[m].x,si(i)[m].z),Se.lineTo(_.x,_.z);for(const v of He(n).links?[]:i.nodes.slice(2))Se.moveTo(_.x,_.z),Se.lineTo(v.x,v.z);Se.stroke()}for(const[m,_]of He(n).links??[]){const v=i.nodes[m],u=i.nodes[_];Se.strokeStyle=Ft(i,t,m)&&Ft(i,t,_)?"#77dcff":"#a79c7877",Se.beginPath(),Se.moveTo(v.x,v.z),Se.lineTo(u.x,u.z),Se.stroke()}i.nodes.forEach((m,_)=>{Se.strokeStyle=m.owner===-1||m.contested?"#ffdf93":m.owner===t?Ft(i,t,_)?"#77dcff":"#888":"#ff7055",Se.beginPath(),Se.arc(m.x,m.z,4*p,0,7),Se.stroke()})}else r||(Se.strokeStyle="#ffdf93",Se.beginPath(),Se.arc(0,0,4*p,0,7),Se.stroke());for(const m of o)Se.strokeStyle="#ffd3a4",Se.lineWidth=.85*p,Se.beginPath(),m.vehicle?Se.rect(m.x-2.4*p,m.z-2.4*p,4.8*p,4.8*p):Se.arc(m.x,m.z,2.5*p,0,Math.PI*2),Se.stroke();for(const m of e){if(m.team!==t||!a.includes(m.id))continue;const _=fp(m);if(!_)continue;if(_.mover){Se.beginPath(),Se.moveTo(_.mover.x,_.mover.z);for(const x of _.path)Se.lineTo(x.x,x.z);Se.lineWidth=p,Se.strokeStyle="#b7ebff",Se.stroke()}const{x:v,z:u}=_.goal,g=2.8*p;Se.beginPath(),Se.moveTo(v,u-g),Se.lineTo(v+g,u),Se.lineTo(v,u+g),Se.lineTo(v-g,u),Se.closePath(),Se.fillStyle=_.pending?"#ffd68a":"#b7ebff",Se.fill(),Se.lineWidth=.6*p,Se.strokeStyle="#142326",Se.stroke()}for(let m of e){const _=ie(m);Se.fillStyle=m.team==t?"#77dcff":"#ff7055",Se.beginPath(),Se.arc(_.x,_.z,2*p,0,7),Se.fill()}for(const m of[0,1]){const _=s.find(v=>v.kind==="barrage"&&v.team===m);_&&(Se.beginPath(),Se.arc(_.from.x,_.from.z,bn,0,Math.PI*2),Se.fillStyle=m===t?"#ffbb473f":"#ff462050",Se.strokeStyle=m===t?"#ffda82":"#ff5636",Se.lineWidth=1.1*p,Se.fill(),Se.stroke())}Se.lineWidth=.64*p,Se.strokeStyle="#ffffffa6",Se.beginPath();for(let[m,_]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let v=Sn(m,_);Se.lineTo(v.x,v.z)}Se.closePath(),Se.stroke()}function y2(n,e,t,i=16){const r=n.index,s=n.getAttribute("position");if(![e,t,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*t*6||s.count!==(e+1)*(t+1))throw new Error("Некорректная сетка земли");const o=[],a=new B;for(let l=0;l<t;l+=i)for(let c=0;c<e;c+=i){const h=new dn,f=[],d=new fn;for(const[p,m]of Object.entries(n.attributes))h.setAttribute(p,m);for(let p=l;p<Math.min(t,l+i);p++)for(let m=c;m<Math.min(e,c+i);m++)for(let _=0;_<6;_++){const v=r.getX((p*e+m)*6+_);f.push(v),d.expandByPoint(a.fromBufferAttribute(s,v))}h.setIndex(f),h.boundingBox=d,h.boundingSphere=d.getBoundingSphere(new Wi),o.push(h)}return o}function S2(n){const e=new Map,t=new fn;for(const[i,r]of n){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const s=new fn;for(const o of r)s.union(t.copy(i.boundingBox).applyMatrix4(o.matrix));e.set(i,s)}return e}function b2(n,e,t=new Wi){return t.center.copy(e),t.radius=Math.hypot(Math.max(Math.abs(n.min.x-e.x),Math.abs(n.max.x-e.x)),Math.max(Math.abs(n.min.y-e.y),Math.abs(n.max.y-e.y)),Math.max(Math.abs(n.min.z-e.z),Math.abs(n.max.z-e.z)))+1e-4,t}function E2(n,e=0){const t=new WeakMap,i=new Map;return r=>{const s=pc(r);let o=t.get(r);if(!o||o.level!==s){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,s]);o=i.get(a),o?i.delete(a):o={level:s,data:n(r)},i.set(a,o),i.size>e&&i.delete(i.keys().next().value)}else o={level:s,data:n(r)};t.set(r,o)}return o.data}}const T2=new bi,w2=new lf(.55),A2=new B(-32,47,-18).normalize(),R2=new En({vertexColors:!0}),_u=new Zt(new dn,R2);function C2(n){const e=[],t=[],i=[],r=new B,s=new B,o=new Je,a=new Tt,l=new Xn;function c(f,d,p,m,_,v,u,g=0,x=T2){const y=e.length/3;a.makeRotationFromEuler(l.set(g,0,0)),o.setHex(u);const{position:M,normal:S}=x.attributes;for(let T=0;T<M.count;T++){r.fromBufferAttribute(M,T),r.set(r.x*m,r.y*_,r.z*v).applyMatrix4(a),e.push(r.x+f,r.y+d,r.z+p),s.fromBufferAttribute(S,T).applyMatrix4(a);const C=.64+.65*Math.max(0,s.dot(A2));t.push(o.r*C,o.g*C,o.b*C)}for(let T=0;T<(x.index?.count??M.count);T++)i.push(y+(x.index?.getX(T)??T))}for(const{x:f,z:d,w:p,d:m,kind:_,hp:v}of n){const u=Le(f,d);if(v<=0){_!=="tree"&&c(f,u+.12,d,p,.36,m,7365201);continue}if(_==="house"){c(f,u+1.74,d,p,4.6,m,12298634);const g=(17123+(f+60)*541+(d+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const x of[-1,1]){v>130&&c(f,u+4.96,d+x*1.57,p+.65,.22,4.05,g,x*.53);for(let y=-1;y<=1;y++)c(f+y*p*.32,u+2,d+x*m/2,1,2.7,.13,4801593)}}else if(_==="tree")c(f,u+2.6,d,.45,5.4,.45,5718832),c(f,u+6,d,5,7,5,5660724,0,w2);else if(_==="wall"){const g=v>60?.94:.4;c(f,u+g/2-.12,d,p,g,m,9865843)}else c(f,u+.62,d,m>p?.14:p,.64,m>p?m:.14,8941132)}for(const f of He(n).bridges){c(f,.035,0,6.9,.13,7,7953732);for(const d of[-1,1])c(f+d*3.46,.78,0,.14,.16,7,5326136)}const h=new dn;h.setAttribute("position",new Lt(e,3)),h.setAttribute("color",new Lt(t,3)),h.setIndex(i),_u.geometry.dispose(),_u.geometry=h}function P2(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=431;const i=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<100;s++){let o=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(o),c=128+a*Math.cos(o),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let d=i()*6.28,p=i()*23,m=Math.floor(h+i()*64-32);e.fillStyle="rgb("+m+","+m+","+m+")",e.beginPath(),e.ellipse(l+Math.cos(d)*p,c+Math.sin(d)*p,2+i()*4,1+i()*2,d,0,7),e.fill()}}const r=new cl(n);return r.colorSpace=wn,new uf({map:r,alphaTest:.43,side:mi})}const _f=6.9,om=.13,am=.465,Xa=.48,Mu=7,lm=.035,cm=lm+om/2,um=Mu*Xa+am/2;function I2(n,e,t,i){return Math.abs(e)<=um&&t.bridges.some(r=>Math.abs(n-r)<=_f/2)?Math.max(i,cm):i}let So=23;const ft=()=>(So=So*16807%2147483647)/2147483647,qa=new qn,D2=P2(),Fr=new bi,Ma=new af(.55),ds=new Po(.38,.55,1,7),fm=new Ip({roughness:.94,flatShading:!0});function pl(){return{parts:new Map,groups:new Map([Fr,ds,qa,Ma].map(n=>[n,[]]))}}let xi=pl();const Qs=new Yt,L2=E2(n=>{xi=pl(),U2(n);const e=S2(xi.parts),t=new fn;for(const i of e.values())t.union(i);return{...xi,bounds:t,byGeometry:e}},1024),sc=new Map,yu=new cf(.55);function Li(n,e,t,i,r,s,o,a,l=0,c=0,h=0){Qs.position.set(t,i,r),Qs.rotation.set(l,c,h),Qs.scale.set(s,o,a),Qs.updateMatrix(),xi.parts.has(n)||xi.parts.set(n,[]),xi.parts.get(n).push({matrix:Qs.matrix.clone(),color:new Je(e)})}const dt=Li.bind(null,Fr),bo=new ps;li.add(bo);function U2({x:n,z:e,w:t,d:i,kind:r,hp:s}){const o=xi.parts,a=xi.groups,l=a.get(Fr);So=Math.abs(17123+(n+60)*541+(e+60)*173)||1;let c=Le(n,e);if(s<=0){if(r==="tree"&&Li(ds,4863266,n,c+.27,e,.55,.85,.54),r==="house")for(let f=0;f<16;f++)dt(7759443,n+(ft()-.5)*t,c+.15,e+(ft()-.5)*i,1.4,.58,.42,ft(),ft()*3);const h=r==="tree"||r==="fence";for(let f=0;f<(r==="house"?85:16);f++)Li(h?Fr:Ma,h?7888963:7497814,n+(ft()-.5)*t,c+.15,e+(ft()-.5)*i,h?.3+ft()*1.1:.7,h?.1:.65*ft(),h?.14:.65,ft(),ft());return}if(r==="fence"){const h=i>t,f=Math.max(t,i);for(let d=0;d<=f;d+=1.5){const p=h?n:n-t/2+d,m=h?e-i/2+d:e;dt(6377532,p,Le(p,m)+.58,m,.13,1.25,.14)}for(let d of[.36,.91])dt(8941132,n,c+d,e,h?.08:t,.15,h?i:.08)}else if(r=="house"){c=Td({x:n,z:e,w:t,d:i})-.115,dt(6116679,n,c-.49,e,t,1.17,i);for(let d=0;d<12;d++)dt(d%3===0?8678736:9533785,n,c+.108,e-i/2+(d+.5)*i/12,t,.014,i/12-.025);for(const d of[-1,1]){for(const p of[-.32,0,.32])dt(12101513,n+p*t,c+.4,e+d*i/2,1.08,.13,.33);dt(5588021,n+d*(t/2-.2),c+.135,e,.47,.04,1.18)}for(const d of[-1,1])dt(9733224,n+d*t/2,c+.17,e,.18,.38,i),dt(9733224,n,c+.17,e+d*i/2,t,.38,.18);const h={start:o.get(Fr).length,end:0,cut:!1,bounds:new fn(new B(n-t/2-1.6,c-.5,e-i/2-1.6),new B(n+t/2+1.6,c+(s<=130?4.1:6),e+i/2+1.6))};l.push(h);const f=ft()>.45?8669491:5001296;dt(ft()>.4?12891285:10061938,n,c+1.74,e,t,4.6,i);for(let d of[-1,1]){if(s>130){dt(f,n,c+4.96,e+d*1.57,t+.65,.22,4.05,d*.53);for(let m=0;m<10;m++)dt(3747113,n,c+5.99-m*.203,e+d*(.07+m*.345),t+.72,.042,.065)}for(let m=-1;m<=1;m++)for(let _=0;_<2;_++){const v=n+m*t*.32,u=c+1.03+1.93*_,g=e+d*(i/2+.05);dt(2631977,v,u,g,.88,1.28,.12),dt(11708043,v,u-.67,g,1.19,.11,.36),dt(8550241,v,u,g,.07,1.32,.17);for(let x of[-1,1])dt(4543046,v+x*.68,u,g,.35,1.31,.1)}let p=n+d*(t/2+.035);dt(5060652,p,c+1.01,e,.12,2.19,1.22),dt(7561806,p+d*.23,c+.04,e,.64,.3,1.69),dt(6178102,p+d*.16,c+2.22,e,.49,.14,1.65);for(let m of[-1,1])dt(3223335,p,c+2.98,e+m*1.5,.11,1.15,.87),dt(12297866,p+d*.04,c+2.98,e+m*1.5,.13,1.15,.07),dt(12297866,p+d*.04,c+2.98,e+m*1.5,.13,.07,.87),dt(9668471,p+d*.04,c+2.37,e+m*1.5,.27,.1,1.1);if(s>130)for(let m=0;m<7;m++)dt(11903876,n+d*(t/2-.1),c+4+m*.29,e,.2,.32,6-m*.86)}if(s<=130){dt(4142123,n,c+4.06,e,t,.1,i),h.end=o.get(Fr).length;return}dt(8611410,n+1.9,c+5.8,e-.55,.74,2,.78),dt(4799281,n+1.9,c+6.82,e-.55,.88,.21,.88),h.end=o.get(Fr).length}else if(r=="wall"){let h=Math.ceil(Math.max(t,i));for(let f=0;f<h;f++)for(let d=0;d<(s<=60?2:4);d++){let p=f+.5-h/2+d%2*.18,m=n+(t>i?p:0),_=e+(i>t?p:0);dt([9865843,7958369,10853255][Math.floor(ft()*3)],m,Le(m,_)+d*.28-.025,_,t>i?.99:.64,.29,i>t?.99:.64,0,ft()*.08)}}else{let h=5+ft()*3;const f=[qa,Ma,ds].map(d=>{const p={start:o.get(d)?.length??0,end:0,cut:!1,bounds:new fn(new B(n-4.1,c+.4,e-4.1),new B(n+4.1,c+h+3.5,e+4.1))};return a.get(d).push(p),()=>{p.end=o.get(d).length}});Li(ds,5718832,n,c+h*.4,e,.56,h*.95,.56,.08);for(let d=0;d<42;d++){let p=d*2.4,m=Math.sqrt(ft())*2.35,_=ft()*2.6-m*.76,v=n+m*Math.sin(p),u=e+m*Math.cos(p);d<12&&Li(Ma,3620900,v,c+h+_,u,1.8,1.7,1.8,p,_),d<8&&Li(ds,5522482,n+m*.4*Math.sin(p),c+h-1.9,e+m*.4*Math.cos(p),.18,2.7,.18,.65,p),Li(qa,[8622913,7701564,9738322,7702321,8753475][d%5],v,c+h+_,u,3.2+ft(),3.7+ft(),1,-.6+ft()*.9,p)}for(const d of f)d();Li(ds,5718832,n,c+.2,e,.55,.6,.55)}}function z2(n){if(n.id==="railway")for(const e of[-16,-8,8,16]){for(let t=-88;t<=88;t+=1.6)dt(5325619,e,Le(e,t)+.04,t,3.2,.09,.3);for(const t of[-.9,.9])for(let i=-88;i<88;i+=4)dt(9800053,e+t,Le(e+t,i)+.12,i+2,.12,.12,4)}for(const e of n.bridges){for(let t=-Mu;t<=Mu;t++)dt(7953732,e,lm,t*Xa,_f,om,am);for(let t of[-1,1]){dt(5326136,e+3.46*t,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)dt(6639932,e+t*3.46,.1,i,.24,1.85,.24)}}So=714;for(let e=0;e<(n.id==="crossing"?2400:4500);e++){let t=n.id==="crossing"?ft()*86-43:(ft()*2-1)*(n.extent+4),i=n.id==="crossing"?ft()*80-40:(ft()*2-1)*(n.extent+4);if(n.id==="crossing"?Math.abs(t)<3||Math.abs(i)<3:n.roads.some(s=>rp(t,i,s)<3)||n.river&&Math.abs(i)<3)continue;let r=ft()*.32;Li(yu,e%2?8551485:6645550,t,Le(t,i),i,.12+ft()*.33,r,.24)}}let Ji=[],Su=0;function bu(n){const e=n.map(L2);if(e.length===Ji.length&&e.every((f,d)=>f===Ji[d]))return;const t=new fn;for(let f=0;f<Math.max(e.length,Ji.length);f++)e[f]!==Ji[f]&&(Ji[f]&&t.union(Ji[f].bounds),e[f]&&t.union(e[f].bounds));Ji=e,C2(n);const i=new Map,r=new Map,s=new Map;for(let f=0;f<e.length;f++){const d=n[f],p=`${Math.floor(d.x/32)}/${Math.floor(d.z/32)}`;let m=i.get(p);m||(m=pl(),i.set(p,m),r.set(p,new fn),s.set(p,new Map)),r.get(p).union(e[f].bounds);for(const[_,v]of e[f].parts){const u=s.get(p);u.has(_)||u.set(_,new fn),u.get(_).union(e[f].byGeometry.get(_)),m.parts.has(_)||m.parts.set(_,[]);const g=m.parts.get(_);for(const x of e[f].groups.get(_))m.groups.get(_).push({...x,start:x.start+g.length,end:x.end+g.length});g.push(...v)}}for(const f of sc.values())f.visible=!1;const o=new tf,a=new B,l=new Tt().makeTranslation(0,-100,0),c=[];let h=!1;li.userData.cutaway=()=>{const f=en<26;if(!f&&!h)return!1;h=f,f&&(o.origin.copy(Gt),o.origin.y=Le(Gt.x,Gt.z)+.9,o.direction.subVectors(qt.position,o.origin).normalize());let d=!1;for(const p of c)p(f)&&(d=!0);return d};for(const[f,{parts:d,groups:p}]of i)for(const[m,_]of d){const v=m.uuid+"/"+f,u=sc.get(v),g=u&&u.instanceMatrix.count>=_.length?u:new Ei(m,m===qa?D2:fm,Math.ceil(_.length*1.2));g!==u&&(u&&(bo.remove(u),u.dispose()),g.castShadow=!0,g.receiveShadow=!0,sc.set(v,g),bo.add(g)),g.visible=!0,g.count=_.length,_.forEach((y,M)=>{g.setMatrixAt(M,y.matrix),g.setColorAt(M,y.color)}),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.boundingSphere=r.get(f).getBoundingSphere(new Wi),b2(s.get(f).get(m),g.boundingSphere.center,g.boundingSphere);const x=p.get(m);if(x?.length){const y=new fn;for(const S of x)y.union(S.bounds);let M=!1;c.push(S=>{const T=S&&(y.containsPoint(o.origin)||!!o.intersectBox(y,a));if(!T&&!M)return!1;M=!1;let C=!1;for(const b of x){const E=T&&(b.bounds.containsPoint(o.origin)||!!o.intersectBox(b.bounds,a)&&o.origin.distanceTo(a)<en);if(M||=E,E!==b.cut){b.cut=E,C=!0;for(let I=b.start;I<b.end;I++)g.setMatrixAt(I,E?l:_[I].matrix)}}return C&&(g.instanceMatrix.needsUpdate=!0),C})}}return Su++,t.isEmpty()?void 0:t}let dd,pd="",aa;const vs=new ps;vs.name="terrain-ground";li.add(vs);let us;const oc=[];function hm(n){const e=He(n),t=Z0(n);if(dd===e.id&&pd===t)return bu(n);if(dd=e.id,pd=t,aa){for(const u of vs.children)u.geometry.dispose();vs.clear(),aa.material.map?.dispose(),aa.material.dispose()}us&&(Oa.remove(us),us.geometry.dispose(),us.material.dispose());for(const u of oc)bo.remove(u),u.dispose();oc.length=0,Ji=[],So=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const s=2048/e.span,o=e.span/2;r.scale(s,s);for(let u=0;u<7e3;u++)r.fillStyle=u%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(ft()*e.span-o,ft()*e.span-o,ft()*2.3,0,7),r.fill();if(e.id==="farmland")for(let u=-100;u<=100;u+=40)for(let g of[-82,-34,22,70]){r.fillStyle=(u+g)%3?"#a68b4c":"#737d45",r.fillRect(u-14,g-10,28,20),r.fillStyle="#55452c55";for(let x=0;x<32;x++)r.fillRect(u-14+x*.88,g-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const u of[-16,-8,8,16]){r.fillStyle="#5c5650",r.fillRect(u-2.3,-90,4.6,180),r.fillStyle="#40332b";for(let g=-88;g<=88;g+=1.6)r.fillRect(u-1.6,g,3.2,.3);r.fillStyle="#c8bfaa";for(const g of[-.9,.9])r.fillRect(u+g,-90,.16,180)}}if(e.id==="crossing"){for(let u of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*u,20*u,30*u,19*u);for(let g=0;g<52;g++)r.fillStyle="#71583066",r.fillRect(u*(12+g*.57),20*u,.18,19*u)}for(let u=-10;u<=10;u++){r.lineWidth=u==0?4.9:.22,r.strokeStyle=u==0?"#bc9f72":Math.abs(u)==5?"#77543799":"#b09770aa",r.beginPath();for(let g=-65;g<=65;g++)r.lineTo(u*.24+1.32*Math.sin(g*.18)+ft()*.19,g);r.stroke();for(let g of[-1,1]){r.beginPath();for(let x=-50;x<50;x++)r.lineTo(x,g*(4.6+Math.sin(x*.21))+u*.168+ft()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[u,g]of e.villages){r.fillStyle="#99844f",r.fillRect(u-11,g-8,22,16),r.fillStyle="#645a3566";for(let x=0;x<18;x++)r.fillRect(u-11+x*1.25,g-8,.18,16)}for(const[u,g,x,y]of e.roads){for(const[C,b]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=C,r.strokeStyle=b,r.beginPath(),r.moveTo(u,g),r.lineTo(x,y),r.stroke();const M=Math.hypot(x-u,y-g),S=(y-g)/M,T=(u-x)/M;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const C of[-1,1])r.beginPath(),r.moveTo(u+S*C,g+T*C),r.lineTo(x+S*C,y+T*C),r.stroke()}}for(let u of n){let g=r.createRadialGradient(u.x,u.z,0,u.x,u.z,Math.max(u.w,u.d)*.6+1.8);g.addColorStop(0,"#1f2317bb"),g.addColorStop(1,"#34362200"),r.fillStyle=g,r.fillRect(u.x-8,u.z-8,16,16)}for(let u=0;u<(e.river?95:0);u++)r.fillStyle=u%2?"#d3dec414":"#39565e25",r.fillRect(-o,ft()*5.7-2.85,e.span,.14);const a=new Float32Array(2048);for(let u=0;u<a.length;u++)a[u]=Math.sin(u/(s*5.7));let l=r.getImageData(0,0,2048,2048),c=l.data,h=0;for(let u=0;u<c.length;u+=4){const g=u>>>13;(u&8191)===0&&(h=Math.sin(g/(s*6.3)));let x=Math.abs(g/s-o),y=u%8192/4/s-o,M=(ft()-.5)*42;if(e.river&&x<2.72+ft()*.27&&!e.crossings.some(S=>!e.bridges.includes(S)&&Math.abs(y-S)<=3))c[u]=68+M*.36,c[u+1]=97+M*.36,c[u+2]=95+M*.36;else{const S=a[(u&8191)>>>2]*h;c[u]+=M+S*7,c[u+1]+=M+S*9,c[u+2]+=M+S*5}}r.putImageData(l,0,0);const f=new cl(i);f.colorSpace=wn,f.anisotropy=4;const d=new qn(e.span,e.span,160,160);d.rotateX(-Math.PI/2);let p=d.attributes.position;for(let u=0;u<p.count;u++)p.setY(u,Le(p.getX(u),p.getZ(u)));d.computeVertexNormals();const m=new uf({map:f});for(const u of y2(d,160,160)){const g=new Zt(u,m);g.name="ground",g.receiveShadow=!0,vs.add(g)}aa=vs.children[0];const _=new qn(e.span,e.span,48,48);_.rotateX(-Math.PI/2);const v=_.attributes.position;for(let u=0;u<v.count;u++)v.setY(u,Le(v.getX(u),v.getZ(u)));us=new Zt(_,new En({map:f,color:15392713})),Oa.add(_u,us),xi=pl(),z2(e);for(const[u,g]of xi.parts){const x=new Map;for(const y of g){const M=y.matrix.elements,S=`${Math.floor(M[12]/32)}/${Math.floor(M[14]/32)}`;x.has(S)||x.set(S,[]),x.get(S).push(y)}for(const y of x.values()){const M=new Ei(u,fm,y.length);M.name=u===yu?"grass":"bridge",M.castShadow=u!==yu,M.receiveShadow=!0,y.forEach((S,T)=>{M.setMatrixAt(T,S.matrix),M.setColorAt(T,S.color)}),M.computeBoundingSphere(),bo.add(M),oc.push(M)}}bu(n)}const N2=2*Math.PI;function F2(n,e,t){const i=n/N2,r=Math.min(1,Math.max(0,e/.65)),s=Math.min(1,t),o=Math.max(0,t-1),a=.38-.12*s-.08*o,l=.19-.06*s-.08*o,c=(.5-.5*Math.cos(2*n))*r,h=.91-.37*s-.34*o+(.031-.022*o)*c,f=-.14*s-.08*o,d=r*(.07+.24*s)*(1-o);function p(m){const _=i+(m===1?0:.5),v=_-Math.floor(_),u=Math.max(0,2*v-1),g=v<.5?1-4*v:2*u*u*(3-2*u)-1,x=l*Math.sin(Math.PI*u)**2*r,y=m===1,M=(.485-(y?.035:.36)*s)*(1-o)+.124*o,S=(.065+(y?.24:-.08)*s)*(1-o)-.62*o,T=(y?.29:-.47)*s*(1-o)-1.04*o,C=(.49-.23*s)*(1-o)+.124*o,b=(.1+.04*s)*(1-o)-.62*o;return{kneeY:M+(C-M)*r+.66*x,kneeZ:S+(b-S+a*g*.6)*r+x*.46,footY:.095+x,footZ:T*(1-r)+(f-.82*o+a*g)*r,toe:.38*o+x*(.9-2*u)}}return{hip:h,back:f,lean:d,kneel:s,prone:o,leg:p}}const Mf=.3,dm=.04,pm=.165,ac=Mf/2;function k2(n,e,t,i,r){const s=Math.sin(i),o=Math.cos(i);function a(l,c){const h=e+l*o+c*s,f=t-l*s+c*o;return I2(h,f,n,Le(h,f))}return(l,c,h)=>{const f=c+dm,d=a(l,f-ac),p=a(l,f+ac),m=-Math.atan2(p-d,Mf),_=Math.abs(Math.sin(h))*ac+(Math.cos(h)-1)*(pm/2);return{lift:(d+p)/2-r-.045+_,pitch:h+m}}}const Zn=6,Vr=10,Ya=(Zn+1)*(Vr+1);function md(n){const e=new dn,t=[],i=[];for(let r=0;r<n;r++)for(let s=0;s<=Vr;s++)for(let o=0;o<=Zn;o++){const a=Math.min(o,Zn-o),l=Math.min(s,Vr-s),c=Math.min(1,a/1.5,l/1.7);if(t.push(.012,.009,.006,c*.59),o<Zn&&s<Vr){const h=r*Ya+s*(Zn+1)+o;i.push(h,h+Zn+1,h+1,h+1,h+Zn+1,h+Zn+2)}}return e.setAttribute("color",new Lt(t,4)),e.setAttribute("position",new Vn(new Float32Array(Ya*n*3),3).setUsage(Kg)),e.setIndex(i),e}function O2(n){let e=8,t=0;const i=new Zt(md(e),new En({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",n.add(i),{begin(){t=0},add(r,s){if(t===e){const m=i.geometry;i.geometry=md(e*=2),i.geometry.attributes.position.array.set(m.attributes.position.array),m.dispose()}const o=r.men[0],a=r.vehicle.kind,l=Math.sin(o.angle),c=Math.cos(o.angle),h=a==="heavy"?2.42:a==="scout"||a==="carrier"||a==="light"?1.76:2.08,f=a==="heavy"?3.8:a==="scout"||a==="light"?2.8:3.37,d=i.geometry.attributes.position;let p=t++*Ya;for(let m=0;m<=Vr;m++)for(let _=0;_<=Zn;_++){const v=h*(2*_/Zn-1),u=f*(2*m/Vr-1),g=o.x+v*c+u*l,x=o.z-v*l+u*c;d.setXYZ(p++,g,s(g,x)+.034,x)}},finish(){if(i.visible=t>0,i.geometry.setDrawRange(0,t*Zn*Vr*6),!t)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,t*Ya*3),r.needsUpdate=!0}}}function mm(n,e,t=Xt.crossing){const i=Le(n,e),r=um-Math.abs(e);if(r<=-Xa/2)return i;let s=-1/0;for(const o of t.bridges)s=Math.max(s,Math.min(_f/2-Math.abs(n-o),r));return i+Math.max(0,cm-i)*Math.min(1,Math.max(0,.5+s/Xa))}function B2(n,e,t,i="armor",r=mm){const s=i==="heavy",o=i==="scout",a=i==="light",l=i==="carrier",c=s?1.16:1,h=s?1.08:1,f=s?1.14:1,d=(o?1:l?1.04:a?1.06:1.19)*c,p=(o?1.4:a?1.6:l?1.9:2.16)*f,m=Math.sin(t),_=Math.cos(t),v=(P,U)=>r(n+P*_+U*m,e-P*m+U*_),u=[],g=[];let x=0,y=0,M=0;const S=p/3;for(let P=-3;P<=3;P++){const U=v(-d,P*S),O=v(d,P*S);u.push(U),g.push(O),x+=U+O,y+=O-U,M+=(U+O)*P}const T=x/14;y/=14*d,M/=56*S;const C=-Math.atan(M),b=Math.atan(y*Math.cos(C));for(const P of[-1,1]){const U=P<0?u:g;for(let O=0;O<7;O++){const W=U[O]-T-y*P*d-M*(O-3)*S;U[O]=Math.max(-.14,Math.min(.14,W/h))}}function E(P,U){const O=Math.max(0,Math.min(6,3+U*f/S)),W=Math.min(5,Math.floor(O)),X=P<0?u:g;return X[W]+(X[W+1]-X[W])*(O-W)}function I(P,U){const O=(1+Math.cos(U.angle))/2;if(O<1e-6)return;const W=(E(P,U.z+.1)-E(P,U.z-.1))/.2;U.y+=O*E(P,U.z),U.angle-=Math.atan(W)*O}return{y:T,pitch:C,roll:b,offset:E,flex:I}}function G2(n,e,t,i,r){return(n-t*1.19*i*e)/r}function gm(n,e,t,i){const r=2*n,s=Math.PI*e,o=2*(r+s);return{count:i,length:o,pitch:o/i,pose(a){let l=(a%o+o)%o;if(l<r)return{z:n-l,y:t-e,angle:0};if(l-=r,l<s){const h=l/e;return{z:-n-e*Math.sin(h),y:t-e*Math.cos(h),angle:h}}if(l-=s,l<r)return{z:l-n,y:t+e,angle:Math.PI};const c=(l-r)/e;return{z:n+e*Math.sin(c),y:t+e*Math.cos(c),angle:Math.PI+c}}}}const H2=gm(2.16,.47,.54,50),{count:V2,pitch:gd,pose:W2}=H2,la=gm(1.73,.42,.46,42),Ar=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function X2(n,e,t,i,r=n.reload*gc/2.6,s=!1){const o=Math.min(1,n.walk/2.6),a=n.port?0:(1-Ar(e/(kr*.38)))*(1-Ar(n.pose-1)),l=a*o*Math.sin(n.phase),c=s?0:a*.265+l*.045,h=s?1-Ar((e-.4)/(xs-.4))+Ar((e-xs)/(Lu-xs)):1,f=.2+(t-.148*a+.014*l-.2)*h,d=(i-.055*a-.027*n.kick)*h,p=Math.sin(c),m=Math.cos(c),_=1-Math.max(0,Math.min(1,r/gc)),v=(T,C)=>Ar((_-T)/(C-T)),u=(v(0,.15)-v(.81,1))*(1-a),g=(v(.18,.43)-v(.49,.74))*(1-a),x=(v(.04,.18)-v(.74,.9))*(1-a),y={x:-.05-.29*g,distance:.54-.235*g,up:-.09-.093*g,fresh:_>=.46||r<=0,lid:x};function M(T,C=0){return{y:f-T*p+C*m,z:d+T*m+C*p}}function S(T){const C=T>0,b=C?M(.26,-.105):M(.575+u*(y.distance-.575),-.063+u*(y.up+.063)),E={x:C?.11:.04+u*(y.x-.135-.04),...b},I=E.x-T*.2,P=E.y-t,U=E.z-i,O=Math.hypot(I,P,U),W=I/O,X=P/O,Z=U/O,Y=T*(.55+.5*Ar(n.pose-1)),se=-1+.55*Ar(n.pose-1),he=W*Y+X*se,xe=Y-he*W,Ue=se-he*X,lt=-he*Z,vt=Math.sqrt(Math.max(0,.343**2-O**2/4))/Math.hypot(xe,Ue,lt),it={x:T*.2+I/2+xe*vt,y:t+P/2+Ue*vt,z:i+U/2+lt*vt};return{hand:E,elbow:it}}return{y:f,z:d,lower:c,point:M,arm:S,box:y}}function q2(n,e,t,i,r,s=0){const o=Math.min(1,Math.max(0,(t/kr-.38)/.62)),a=o*o*(3-2*o),l=i+.32*Math.sin(s)-.055*Math.cos(s),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(s)+.055*Math.sin(s))*(1-a)+.055*a,f=Math.sin(n.angle),d=Math.cos(n.angle),p=Le(n.x+c*d+h*f,n.z-c*f+h*d)-Le(n.x,n.z)-.05,m=l+a*(p+.02-l);return{x:c,y:m,z:h,opened:a}}function Gs(n,e=!1){const t=[],i=[],r=n[0].points.length;for(const a of n)for(const[l,c]of a.points)t.push(l,a.y,c);for(let a=0;a<n.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,h=a*r+(l+1)%r;i.push(c,c+r,h,h,c+r,h+r)}for(const a of[!1,!0]){const l=n[a?n.length-1:0],c=a?(n.length-1)*r:0,h=t.length/3;t.push(l.points.reduce((f,d)=>f+d[0],0)/r,l.y,l.points.reduce((f,d)=>f+d[1],0)/r);for(let f=0;f<r;f++){const d=c+f,p=c+(f+1)%r;i.push(...a?[h,p,d]:[h,d,p])}}const s=new dn;s.setAttribute("position",new Lt(t,3)),s.setIndex(i);const o=e?s:s.toNonIndexed();return e||s.dispose(),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function Y2(){return Gs([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function $2(){return Gs([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function j2(){const n=(e,t,i,r)=>({y:e,points:Array.from({length:16},(s,o)=>{const a=-Math.PI/2+o*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[t*c,l*(l>0?i:r)-.08]})});return Gs([n(1.63,.87,.86,.95),n(1.89,1.12,1.09,1.19),n(2.28,1.01,.96,1.14),n(2.47,.77,.64,.94)],!0)}function K2(){return Gs([{y:.61,points:[[-.64,-1.78],[.64,-1.78],[.82,-1.33],[.83,1.43],[.5,1.99],[-.5,1.99],[-.83,1.43],[-.82,-1.33]]},{y:1.03,points:[[-.71,-1.62],[.71,-1.62],[.92,-1.18],[.91,1.37],[.49,1.88],[-.49,1.88],[-.91,1.37],[-.92,-1.18]]},{y:1.46,points:[[-.48,-1.22],[.48,-1.22],[.65,-.92],[.64,.85],[.4,1.06],[-.4,1.06],[-.64,.85],[-.65,-.92]]}])}function Z2(){return Gs([{y:1.47,points:[[-.34,-.52],[.34,-.52],[.54,-.16],[.5,.36],[.28,.55],[-.28,.55],[-.5,.36],[-.54,-.16]]},{y:2.06,points:[[-.28,-.48],[.28,-.48],[.45,-.15],[.42,.33],[.24,.49],[-.24,.49],[-.42,.33],[-.45,-.15]]}])}function J2(){return Gs([{y:1.58,points:[[-.65,-.68],[.56,-.68],[.72,.13],[.43,.78],[-.43,.78],[-.69,.19]]},{y:2.18,points:[[-.47,-.55],[.43,-.55],[.56,.12],[.32,.61],[-.33,.61],[-.51,.15]]}])}const lc=O2(Jt),Ui=[new bi,new ul(.5,9,7),new Po(.46,.52,1,9),new fl(.54,.023,5,26),Y2(),$2(),j2(),K2(),Z2(),J2()],Q2=[Ui[0],new ul(.5,6,4),new Po(.46,.52,1,5),new fl(.54,.023,3,16),Ui[4],Ui[5],Ui[6],Ui[7],Ui[8],Ui[9]],vm=new ll,cc=new Wi,eS=new uf,xm=new Ip;let Kt=!1;function eo(n,e,t){return cc.center.set(n,Le(n,e)+1,e),cc.radius=t,vm.intersectsSphere(cc)}const $a=Ui.map((n,e)=>{let t=new Ei(n,e===3?new En:xm,2048);return t.castShadow=!1,t.frustumCulled=!1,Jt.add(t),t}),bt=new Yt,to=new Yt,_m=new Tt,vd=new Je;function z(n,e,t,i,r,s,o,a,l=0,c=0,h=0){to.position.set(t,i,r),to.scale.set(s,o,a),to.rotation.set(l,h,c,"YXZ"),to.updateMatrix();let f=$a[n];if(f.count===f.instanceMatrix.count){const d=new Ei(f.geometry,f.material,f.count*2);d.frustumCulled=!1,d.instanceMatrix.array.set(f.instanceMatrix.array),d.setColorAt(0,vd),d.instanceColor.array.set(f.instanceColor.array),d.count=f.count,Jt.remove(f),f.dispose(),Jt.add(d),f=$a[n]=d}f.setMatrixAt(f.count,_m.multiplyMatrices(bt.matrix,to.matrix)),f.setColorAt(f.count++,vd.setHex(e))}function Zi(n,e,t,i,r,s,o,a){const l=s-t,c=o-i,h=a-r;z(2,n,(t+s)/2,(i+o)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function tS(n,e){vm.setFromProjectionMatrix(_m.multiplyMatrices(qt.projectionMatrix,qt.matrixWorldInverse)),Kt=en>54||en>30&&Wp<=1;const t=Kt&&St.domElement.height/(en*.748)<16;$a.forEach((i,r)=>{i.count=0,i.geometry=(Kt?Q2:Ui)[r],r!==3&&(i.material=Kt?eS:xm)}),lc.begin();for(const i of n)i.vehicle&&eo(i.men[0].x,i.men[0].z,5)&&(lc.add(i,Mm),nS(i,e.includes(i.id)));lc.finish();for(const i of n){if(!i.atGun)continue;const r=G(i)[0];if(!r||!eo(r.x,r.z,4))continue;bt.position.set(r.x,Le(r.x,r.z)+.06,r.z),bt.rotation.set(0,r.angle,0),bt.updateMatrix();const s=_e(i),o=s===1?6054742:s===2?5661500:6710084,a=s===1?2.45:s===2?2.1:1.8;e.includes(i.id)&&z(3,7988470,0,.03,0,2.2,2.2,2.2,Math.PI/2),z(0,o,0,.4,.1,1.5,.16,.38),z(0,o,0,.9,.35,1.45,.78,.1,-.12),z(0,o,0,.88,.2-r.kick*.13,.28,.25,.6),z(2,3291438,0,.94,.35+a/2-r.kick*.13,.13,a,.13,Math.PI/2),s===1&&z(0,3423025,0,.94,.38+a-r.kick*.13,.24,.19,.27);for(const l of[-1,1])z(2,2435879,l*.82,.43,.24,.76,.2,.76,0,Math.PI/2),z(2,o,l*.94,.43,.24,.5,.035,.5,0,Math.PI/2),z(0,3488816,l*.97,.43,.24,.04,.52,.06,r.phase*.4),Zi(o,.075,l*.24,.32,0,l*.58,.11,-1.2),z(0,o,l*.58,.08,-1.2,.3,.12,.24)}for(const i of n){if(!i.mortar||i.carrier!=null)continue;const r=G(i)[0];if(!r||!eo(r.x,r.z,3))continue;const s=i.mortar.setup>0,o=i.mortar.aim?Math.atan2(i.mortar.aim.x-r.x,i.mortar.aim.z-r.z):r.angle;bt.position.set(r.x,Le(r.x,r.z)+.06,r.z),bt.rotation.set(0,o,0),bt.updateMatrix();const a=_e(i)===1?4870475:_e(i)===2?5660987:6447174;if(s){z(2,a,0,.04,.65,.7,.09,.7),z(2,2962481,0,.56-r.kick*.05,.85,.15,1.15,.15,Math.PI/5);for(const l of[-1,1])Zi(a,.035,l*.42,.02,1.04,0,.65,.92);z(0,a,.64,.14,.5,.37,.28,.58)}else z(2,a,0,1.15,-.3,.16,1.12,.16,-.2),z(0,a,0,.95,-.44,.62,.09,.62,Math.PI/2)}for(const i of n){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=xs||!eo(r.x,r.z,1.65))){bt.position.set(r.x,Le(r.x,r.z)+.25,r.z),bt.rotation.set(0,r.angle,0),bt.updateMatrix(),z(0,3684658,.083,0,.43,.081,.104,.87),z(0,2698797,.083,0,.45,.15,.17,.48),z(0,6579007,-.05,-.09,.54,.18,.21,.26),z(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const s of[-1,1])Zi(2501414,.035,.083+s*.032,0,.8,.083+s*.2,-.22,.855)}}for(let i of n)for(let r of G(i)){if(i.vehicle||!eo(r.x,r.z,1.65))continue;bt.rotation.set(0,0,0,"XYZ");const s=r.port?.floor??Le(r.x,r.z);bt.position.set(r.x,s+.05,r.z),bt.rotation.x=r.hit>0?-.13:0,bt.rotation.y=r.angle,bt.updateMatrix();const o=_e(i)===1,a=_e(i)===2;let l=a?7566922:o?5527894:8418375,c=a?4673330:o?3949380:4868657,h=3024159;const{prone:f,hip:d,back:p,lean:m,leg:_}=F2(r.phase,r.walk,r.pose),v=!Kt&&!r.port&&r.hit<=0?k2(Gi,r.x,r.z,r.angle,s):void 0,u=i.retrieval&&r===i.men[i.gunner]&&i.setup<xs,g=!u&&i.mg&&i.strength>=2&&r===i.men[i.gunner],x=g&&!r.port&&f>.85&&i.setup>0,y=Math.sin(Math.PI*r.reload/2.6),M=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-xs)/.4):0,S=.14+f*1.14+m+M*(1-f)*1.14,T=d+.5*Math.cos(S),C=p+.5*Math.sin(S),b=g||u&&i.retrieval?.lifting&&i.setup>.4?X2(r,i.setup,T,C,i.beltTime,!!i.retrieval&&i.setup<Lu):void 0,E=b?.lower??(.5-.29*f)*y,I=b?0:.092*r.kick,P=b?.y??T,U=b?.z??C-I;e.includes(i.id)&&z(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const X of[-1,1]){const Z=X===1,{kneeY:Y,kneeZ:se,footY:he,footZ:xe,toe:Ue}=_(X),lt=X*(.115+.09*f),vt=v?.(lt,xe,Ue),it=vt?.lift??0,Q=Y+it*.38;Zi(c,.2,X*.1,d,p,lt,Q,se),Zi(c,.166,lt,Q,se,lt,he+it,xe),z(0,h,lt,he+it,xe+dm,.17,pm,Mf,vt?.pitch??Ue);const ne=b?.arm(X),ye=Z?.28:.61,ke=ne?.hand.x??.077,Re=ne?.hand.z??C+ye*Math.cos(E)-I,nt=ne?.hand.y??T-ye*Math.sin(E)-.055,Qt=ne?.elbow.x??X*.3,N=ne?.elbow.y??T-.245-E*.16+.065*f,Rt=ne?.elbow.z??C+(Z?.04:.31);Zi(l,.174,X*.2,T,C,Qt,N,Rt),Zi(l,.142,Qt,N,Rt,ke,nt,Re),!t&&(z(1,11765347,ke,nt,Re,.13,.14,.15),z(0,5919029,.17*X,d+.105,p+.165,.146,.18,.09,S))}z(2,l,0,(d+T)/2,(p+C)/2,.505,.62,.37,S),t||z(2,h,0,d+.058,p,.51,.09,.39,S),z(0,c,0,T-.15*Math.cos(S)+.214*Math.sin(S),C-.15*Math.sin(S)-.214*Math.cos(S),.385,.41,.225,S);const O=T+.197-.068*f,W=C+.062+.139*f;if(z(1,11897960,-.025,O,W,.275,.37,.29),z(1,c,-.025,O+.13,W-.025,.406,.279,.413),t||z(2,c,-.025,O+.083,W,.42,.05,.445),!(u&&i.retrieval?.lifting)&&!((i.mortar||i.atGun)&&r===G(i)[0])){if(z(0,g?3684658:5256479,.083,P-.43*Math.sin(E),U+.43*Math.cos(E),.081,.104,.87,E),b){if(!t){const Y=b.point(.26,-.09);z(0,3156e3,.083,Y.y,Y.z,.072,.16,.065,E-.16);const{y:se,z:he}=b.point(.8,-.025);z(0,2435362,.083,se,he,.128,.095,.087,E);for(const xe of[-1,1]){const Ue=q2(r,xe,x?i.setup:0,se,he,E);Zi(2501414,.035,.083+xe*.032,se,he,Ue.x,Ue.y,Ue.z),Ue.opened>.5&&z(0,1514777,Ue.x,Ue.y,Ue.z,.076,.034,.1)}z(0,1777180,.083,b.point(.99,.09).y,b.point(.99,.09).z,.034,.097,.041,E)}z(0,2698797,.083,b.point(.45).y,b.point(.45).z,.15,.17,.48,E);const X=b.box,Z=b.point(X.distance,X.up);if(z(0,X.fresh?6579007:4736817,X.x,Z.y,Z.z,.18,.21,.26,E),!t){const Y=b.point(.66,.09),se=E+X.lid*1.12;z(0,4475202,.083,Y.y+.135*Math.sin(se),Y.z-.135*Math.cos(se),.155,.034,.27,se);const he=b.point(X.distance,X.up+.103);if(z(0,3685416,X.x,he.y,he.z,.19,.026,.27,E),X.fresh)for(let xe=0;xe<Math.min(4,i.belt);xe++){const Ue=b.point(X.distance,X.up+.13+.013*xe);z(0,11766595,X.x-.055+.038*xe,Ue.y,Ue.z,.029,.03,.13,E)}}z(2,3684918,.083,b.point(.87,.022).y,b.point(.87,.022).z,.09,.54,.09,Math.PI/2+E)}z(2,2631202,.083,P+.022-.94*Math.sin(E),U+.94*Math.cos(E),.047,.48,.047,Math.PI/2+E)}}for(let i of $a)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}const Mm=(n,e)=>mm(n,e,Gi);function nS(n,e){const t=n.men[0],i=n.vehicle,r=t.hp<=0,s=_e(n)===1,o=_e(n)===2,a=r?3156258:o?5005371:s?10061669:5594424,l=r?2235931:3422001,c=2105117,h=B2(t.x,t.z,t.angle,i.kind,Mm);bt.scale.setScalar(1),bt.position.set(t.x,h.y+(i.kind==="light"?.03:.008),t.z),bt.rotation.set(h.pitch,t.angle,h.roll,"YXZ"),bt.updateMatrix();function f(){bt.rotateY(i.turret-t.angle),r&&(bt.rotateX(.18),bt.rotateZ(.16)),bt.updateMatrix()}function d(u,g,x){const y=t.phase-u*t.angle;for(let M=0;M<x;M++){const S=g+M*.22+(-y%.22+.22)%.22;z(0,l,u,.1+h.offset(u,S),S,.48,.15,.13)}}if(e&&!r&&z(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const u=s?.33:0;z(0,l,0,.62,0,1.73,.54,4.76),z(0,a,0,.92,-.6,2.1,.38,3.8),z(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),z(0,l,0,1.02,2.53,1.55,.61,.09);for(let g=-4;g<=4;g++)z(0,a,g*.16,1.04,2.59,.07,.53,.06);z(0,a,0,1.51,.94,2,.75,.19,-.36),z(0,a,0,1.39,-2.46,2.02,.92,.16,.12),z(0,l,0,1.13,-.98,1.89,.1,2.75);for(const g of[-1,1]){const x=g*1.04;z(0,a,x,1.42,-.75,.14,.95,3.55,0,g*u),z(0,l,g*.47,1.65,.99,.59,.13,.09,-.36),z(0,a,x,1.04,1.68,.56,.11,1.32),z(1,13547653,g*.79,1.31,2.31,.24,.21,.23),z(0,5654328,g*.68,1.24,-1.07,.42,.18,2.48),z(0,a,x*1.08,.96,-.84,.5,.1,3.07);for(const y of[.075,.78])z(0,c,x,y,-.85,.44,.14,2.78);Kt||d(x,-2.18,13);for(const y of[-2,-1.41,-.82,-.23,.36,1.76]){const M=y>1?.97:.66,S=(y>1?.48:.42)+h.offset(g,y);z(2,c,x,S,y,M,.41,M,0,Math.PI/2),z(2,a,x+g*.22,S,y,M*.71,.05,M*.71,0,Math.PI/2),z(2,l,x+g*.26,S,y,.19,.07,.19,0,Math.PI/2),Kt||z(0,l,x+g*.25,S+.16*Math.cos((t.phase-x*t.angle)*2/M),y+.16*Math.sin((t.phase-x*t.angle)*2/M),.04,.07,.07)}}if(!Kt){for(const g of[-1,1]){z(0,l,1.14*g,1.55,.65,.045,.36,.15),z(0,a,1.06*g,1.89,-.75,.11,.08,3.55),z(0,l,g*.93,.93,-2.47,.15,.22,.12),z(0,8535085,g*.93,.99,-2.54,.12,.08,.05);for(let x=0;x<3;x++){const y=-1.98+x*.47;z(0,6709833,g*1.14,1.34,y,.21,.53,.42),z(0,l,g*1.26,1.33,y,.025,.54,.055),z(0,l,g*1.26,1.33,y,.025,.048,.42)}for(let x=0;x<8;x++)z(1,9932145,1.14*g,1.73,.79-x*.42,.044,.044,.044);z(0,l,g*.86,1.04,2.52,.11,.07,.29),z(2,l,g*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}z(2,l,-.94,2.69,-2.01,.028,1.93,.028),z(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const g of[-1,1])z(0,l,g*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let g=0;g<(i.riders??0);g++){const x=g%2?.63:-.63,y=-.31-.7*Math.floor(g/2);if(z(0,s?5527894:8418375,x,1.59,y,.43,.57,.45),z(1,11766377,x,1.9,y,.28,.31,.28),!Kt){const M=Math.sign(x),S=s?5527894:8418375;for(const T of[-1,1])z(2,S,x-M*.14,1.61,y+T*.22,.15,.43,.15,0,-M*.49),z(2,4537904,x-M*.28,1.46,y+T*.11,.17,.42,.17,0,Math.PI/2);z(0,5849902,x-M*.22,1.82,y+.16,.065,.83,.09,-.22),z(2,l,x-M*.22,2.31,y+.05,.041,.32,.041,-.22),z(2,s?4014654:5461559,x,1.96,y,.43,.04,.43)}z(1,s?4014654:5461559,x,2.01,y,.42,.27,.42)}z(0,l,0,1.92,0,.09,.83,.09),f(),z(0,l,0,2.28,.08,.21,.19,.68),z(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),s&&z(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const u=i.kind==="scout",g=u?1.39:1.55;z(0,l,0,.68,0,1.52,.62,3.8),o&&u?(z(7,a,0,0,0,1,1,1),z(0,l,0,1.37,.97,.58,.11,.06,-.48),Kt||z(0,a,0,1.46,.93,.71,.045,.17)):o?(z(4,a,0,.17,0,.84,.88,.84),z(0,a,-.37,1.46,.93,.55,.1,.48,-.16),z(0,l,-.37,1.52,1.11,.24,.055,.08)):(z(0,a,0,g-.34,-.16,u?1.88:2.08,.67,3.58),z(0,a,0,g-.5,1.78,u?1.88:2.08,.86,.27,-.7),z(0,a,0,g-.37,-1.92,1.77,.62,.22,.38));for(const M of[-1,1]){const S=M*(u?1:1.06);if(o&&u)for(const C of[-1.28,1.28])z(0,a,S,.96,C,.48,.095,1.25);else z(0,a,S,1.01,0,.49,.11,4.14);if(!u)if(o&&!Kt&&en<31){const C=t.phase-S*t.angle;for(let b=0;b<la.count;b++){const E=la.pose(b*la.pitch+C);h.flex(M,E),z(0,i.tracks&&M===1&&b%10===0?6766375:l,S,E.y,E.z,.46,.1,la.pitch*.88,E.angle)}}else{for(const C of[.04,.87])z(0,c,S,C,0,.46,.14,3.73);!o&&!Kt&&d(S,-1.85,17)}const T=u?s||o?[-1.28,1.28]:[-1.51,-.47,1.38]:s||o?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const C of T){const b=u?.94:s||o?.82:.68,E=(u?.47:b*.5+.075)+h.offset(M,C),I=o&&u&&C>0&&!Kt&&!r?Qm(i,S):0,P=Math.cos(I),U=Math.sin(I),O=(W,X,Z,Y)=>z(2,W,S+X*P,E,C-X*U,Z,Y,Z,0,Math.PI/2,I);if(O(c,0,b,.41),O(a,M*.217,b*.68,.055),O(l,M*.257,.22,.08),!Kt)for(let W=0;W<4;W++){const X=2*(t.phase-S*t.angle)/b+W*Math.PI/2,Z=M*.25,Y=.21*Math.sin(X);z(0,l,S+Z*P+Y*U,E+.21*Math.cos(X),C-Z*U+Y*P,.04,.054,.054,0,0,I)}}z(1,14863509,M*.74,g-.14,1.64,.18,.18,.15),z(0,l,M*.47,g+.02,1.11,.44,.07,.29),z(0,a,M*.93,g-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)z(0,l,0,g+.015,-1.05-M*.13,1.15,.048,.077);f();const x=o&&!u?.16:0;o&&u?(z(8,a,0,0,0,1,1,1),z(0,l,0,2.065,-.035,.54,.025,.64),z(0,l,0,g+.43,.49,.2,.18,.37)):o?(z(9,a,x,0,0,1,1,1),z(0,a,x,2.2,-.18,.72,.065,.68),z(0,l,x,g+.43,.69,.45,.32,.26),Kt||z(2,l,x-.42,2.43,-.4,.027,.58,.027)):(z(2,l,0,g+.06,0,1.58,.14,1.58),z(u||!s?2:0,a,0,g+.43,0,1.47,.66,1.53),u?(z(2,c,0,g+.77,0,1.15,.045,1.18),z(1,a,.29,g+.84,-.15,.38,.32,.38),z(0,l,0,g+.94,.37,.11,.14,.95)):(z(2,l,.26,g+.79,-.26,.62,.11,.62),z(2,a,.26,g+.89,-.26,.58,.11,.58),z(0,a,0,g+.43,-.69,1.18,.54,.42)),z(2,l,-.56,g+1.24,-.39,.027,1.65,.027),z(0,l,0,g+.43,.75,.66,.42,.26));const y=o?u?.65:1.7:s?1.29:1.67;z(2,a,x,g+.43,.78+y/2-i.recoil,.13,y,.13,Math.PI/2),z(2,l,x,g+.43,.78+y-i.recoil,.15,.22,.15,Math.PI/2);return}const p=i.kind==="heavy",m=p&&!o,_=i.kind==="destroyer";p&&(bt.scale.set(1.16,1.08,1.14),bt.updateMatrix()),z(0,l,0,.78,0,2,.85,4.8),o?z(4,a,0,0,0,1,1,1):(z(0,a,0,1.23,-.12,2.56,.68,4.47),z(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let u of[-1,1]){let g=u*1.19;const x=G2(t.phase,t.angle,u,bt.scale.x,bt.scale.z),y=!Kt&&en<31;if(z(0,c,g,.94,0,.54,.15,4.5),!y)z(0,c,g,.08,0,.54,.15,4.5);else for(let S=0;S<6;S++){const T=-2.16+.72*S,C=h.offset(u,T),b=h.offset(u,T+.72);z(0,c,g,.08+(C+b)/2,T+.36,.54,.12,Math.hypot(.72,b-C)+.008,-Math.atan2(b-C,.72))}let M=o?p?6:5:s?8:6;for(let S=0;S<M;S++){const T=-1.69+3.38*S/(M-1),C=o||m?.79:s?.48:.64;m&&(g=u*(S%2?1.25:1.13));const b=x*2/C,E=C*.5+.112+h.offset(u,T);if(z(2,c,g,E,T,C,.5,C,0,Math.PI/2),y)for(const I of[-1,1])z(0,l,g+u*.292,E+I*C*.26*Math.cos(b),T+I*C*.26*Math.sin(b),.04,.066,.066,b);z(2,a,g+u*.26,E,T,C*.76,.05,C*.76,0,Math.PI/2),z(2,l,g+u*.29,E,T,.19,.06,.19,0,Math.PI/2)}g=u*1.19;for(let S of[-1,1]){const T=.54+.5*h.offset(u,S*2.16);z(2,c,g,T,2.16*S,.97,.53,.97,0,Math.PI/2),z(2,a,g+.26*u,T,2.16*S,.74,.07,.74,0,Math.PI/2)}if(g=u*1.19,y)for(let S=0;S<V2;S++){const T=W2(S*gd+x);h.flex(u,T);const C=i.tracks&&u===1&&S%10===0;z(0,C?6766375:S%3===0?4933952:l,g,T.y,T.z,.606,.108,gd*.86,T.angle)}if(z(0,a,g,1.08,0,.66,.12,5.04),z(1,13942937,u*.93,1.43,2.18,.21,.21,.16),z(0,l,u*.97,1.64,-1.85,.42,.3,.59),m){z(2,l,.64*u,1.26,-2.46,.36,.95,.36),z(2,a,.64*u,1.76,-2.46,.41,.07,.41),z(0,a,u*1.49,1.06,0,.18,.32,4.52);for(let S=0;S<6;S++)z(0,l,u*1.59,1.06,-1.86+.74*S,.04,.25,.042)}else if(s)for(let S=0;S<4;S++)z(0,a,u*1.54,1,-1.58+S*1.03,.08,.95,1)}for(let u=0;u<8;u++)z(0,l,0,1.58,-1.19-u*.14,1.44,.045,.076);if(!Kt&&en<31){const u=r?l:s?11903094:7502162;for(const g of[-1,1]){o||(z(2,l,g*.59,1.58,1.54,.64,.06,.65),z(2,a,g*.59,1.64,1.54,.59,.08,.61),z(0,u,g*.59,1.72,1.66,.25,.12,.15),z(0,c,g*.59,1.73,1.742,.18,.052,.025)),z(0,l,g*.93,1.55,2.18,.34,.043,.24),z(0,l,g*1.36,1.16,-.54,.25,.08,1.5);for(const x of[-1.12,-.07])z(0,u,g*1.36,1.23,x,.29,.066,.087);if(m){z(2,l,g*.45,1.63,-1.7,.78,.1,.78),z(2,a,g*.45,1.69,-1.7,.32,.08,.32);for(let x=0;x<5;x++)z(0,u,g*.45,1.69,-1.94+x*.12,.58,.04,.039)}}if(!s){z(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const g of[-1,1])z(2,4209198,.45*g,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||t.hp<70)&&z(1,1644826,-.62,1.63,-1.52,.84,.15,.8),o){_||(z(0,l,-.48,1.37,1.84,.68,.065,.61,.59),z(0,a,-.48,1.41,1.81,.59,.055,.53,.59),z(0,l,-.48,1.6,1.61,.32,.1,.07,.59),z(1,l,.68,1.36,1.84,.23,.22,.24));for(const g of[-1,1]){z(2,a,g*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const x of[-1.97,-.67])z(2,l,g*1.23,1.51,x,.43,.055,.43,Math.PI/2);if(!Kt)for(const x of[-1.73,-.91])z(2,l,g*1.23,1.51,x,.45,.045,.45,Math.PI/2)}if(_)z(0,a,0,1.93,.22,2.08,.82,2.7),z(0,a,0,2.01,1.52,2.02,.77,.22,-.34),z(0,l,-.55,2.37,-.32,.62,.08,.6),z(2,a,.53,2.4,-.3,.52,.08,.52),f(),z(1,l,0,2.03,1.45,.86,.76,.43);else{if(f(),z(p?6:5,a,0,0,0,1,1,1),p)z(2,l,-.43,2.48,-.45,.58,.19,.58),z(2,a,-.43,2.61,-.45,.62,.075,.62),z(2,a,.43,2.47,-.12,.54,.06,.54),z(1,a,0,2.03,.98,1.05,.7,.69);else{for(const g of[-1,1])z(2,l,g*.36,2.305,-.16,.51,.04,.55),z(2,a,g*.36,2.34,-.16,.46,.04,.49);z(0,a,0,2.02,.91,.88,.48,.33)}if(!Kt){z(0,l,-.37,p?2.67:2.39,.17,.2,.12,.11),z(2,l,.47,p?2.48:2.3,-.56,.035,.47,.035);for(const g of[-1,1]){z(0,l,g*(p?1.01:.85),2.02,-.19,.04,.055,.63);for(const x of[-.46,.08])z(0,a,g*(p?1.01:.85),1.96,x,.06,.15,.055)}}}const u=p?3.8:_?3.55:2.85;if(z(2,a,0,2.03,1.14+u/2-i.recoil,p?.24:.18,u,p?.24:.18,Math.PI/2),p){const g=1.14+u-i.recoil;z(0,l,0,2.03,g+.1,.39,.31,.5);for(const x of[-1,1])for(const y of[-.04,.2])z(0,1316370,x*.198,2.03,g+y,.012,.17,.13)}else z(2,l,0,2.03,1.14+u-i.recoil,.23,.2,.23,Math.PI/2);z(2,1382163,0,2.03,1.14+u+(p?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),bt.scale.setScalar(1);return}if(f(),z(2,l,0,1.66,0,1.92,.23,1.92),_){z(2,c,0,1.79,0,1.84,.08,1.88),z(0,a,0,2.1,.88,1.9,.84,.22,-.26),z(0,l,0,2,1.08,.88,.71,.45,-.14);for(const u of[-1,1])z(0,a,u*.94,2.08,-.07,.16,.83,1.93,0,u*.27),z(0,a,u*.54,2.15,-1.08,.92,.69,.48),z(0,l,u*.55,2.5,-1.09,.8,.05,.39),r||(z(1,4474930,u*.48,2.11,-.18,.53,.6,.45),z(1,11305823,u*.48,2.43,-.15,.29,.33,.3),z(1,4343857,u*.48,2.57,-.15,.41,.28,.43));z(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),z(2,l,-.65,2.77,-1,.06,.61,.06),z(0,l,-.65,3.05,-.7,.12,.14,1.28),z(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(m){z(2,a,0,2.07,0,2.12,.95,2.19),z(0,a,0,2.05,-1.1,1.88,.72,.57),z(0,l,0,2.44,-1.1,1.9,.045,.55),z(2,l,.48,2.6,-.42,.77,.24,.77),z(2,a,.48,2.76,-.42,.81,.11,.81),z(2,a,-.42,2.58,.04,.59,.08,.59),z(0,a,0,2.04,.93,1.66,.81,.45);for(let u of[-1,1])for(let g=-1;g<=1;g++)z(0,l,u*1.04,2.13,g*.24,.14,.55,.18);z(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),z(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else z(s?0:2,a,0,2,-.02,1.92,.85,2.19),z(0,a,0,2.02,-1.04,1.5,.69,.55),z(2,l,.48,2.44,-.31,.76,.2,.76),z(2,a,.48,2.58,-.31,.8,.12,.8),z(2,l,-.45,2.44,-.15,.57,.08,.57),z(2,l,-.79,3.01,-.73,.026,1.8,.026),z(0,l,0,2.01,1.02,.97,.6,.32);if(!Kt&&en<31){if(_)for(const u of[-1,1]){z(0,l,u*.79,2.29,-.47,.15,.19,.66);for(let g=0;g<4;g++)z(2,11571797,u*.79,2.4,-.68+g*.137,.085,.12,.085)}else{const u=m?2.82:2.64,g=m?-.42:-.31;z(0,l,.48,u,g,.24,.078,.073);for(let x=0;x<8;x++){const y=x*Math.PI/4;z(2,a,.48+.338*Math.cos(y),u-.146,g+.338*Math.sin(y),.092,.147,.092)}}z(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let v=m?3.72:_?3.68:s?3.24:2.76;z(2,a,0,2,1+v/2-i.recoil,.18,v,.18,Math.PI/2),z(2,l,0,2,1+v-i.recoil,.23,.24,.23,Math.PI/2),z(2,1447446,0,2,1.13+v-i.recoil,.14,.03,.14,Math.PI/2),bt.scale.setScalar(1)}function iS(n,e,t,i){let r=new Map,s=!1,o=!1,a;const l=St.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),s=r.size>1,s&&t(),o=!s&&e(c.clientX,c.clientY),!o&&!s&&(a=window.setTimeout(()=>{!s&&r.has(c.pointerId)&&(o=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let h=r.get(c.pointerId);if(!h)return;if(o){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const f=[...r.values()].find(d=>d!==h);if(f){let d=f.clientX,p=f.clientY,m=v=>Math.atan2(v.clientY-p,v.clientX-d),_=v=>Math.max(10,Math.hypot(v.clientY-p,v.clientX-d));gn(m(c)-m(h),_(h)/_(c))}else{if(!s&&Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY)<7)return;s=!0,Gt.add(Sn(h.clientX,h.clientY).sub(Sn(c.clientX,c.clientY))),gn()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!s&&r.has(c.pointerId)&&(!o||e(c.clientX,c.clientY))&&n(c.clientX,c.clientY),o=!1,t(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),o=!1,t(),r.delete(c.pointerId),s=!0},l.onwheel=c=>gn(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>Xp(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&gn(c.key=="q"?-.15:.15)}}let at=-1,ot=-1,$t=!1,Eo=!0,ml=!1,Xe=wd(),To=0;hm(Xe);const ym=tg();let D=new Fu(Xe,0,1,Math.random,!0),ue=[0],cr=_c(),Ss=La(),We=!0,Nn=!1,hi=ym.muted,io=ym.quality,zi=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button><button id="antiTank" hidden>ПТ</button></div><button id="repair" hidden>Ремонт</button><button id="reverse" hidden>Назад</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const te=n=>document.getElementById(n),ya=te("menu");x2();g2(lS);const ro=n=>n.vehicle?Qe(_e(n),n.vehicle.kind).name:n.atGun?"ПТ-пушка "+gr[_e(n)].name:n.mortar?"Миномёт "+Fd[_e(n)]:n.mg?"ПЛ"+(n.id-4):n.id<4?["А","Б"][n.id%2]:"П"+(n.id-4);function Eu(){const n=Su;Gy(He(Xe)),hm(Xe),Su!==n&&Do()}let ja=15;function yf(){zi&&D.winner<0&&Kp(D,ue,"auto",cr,Ss).catch(()=>{Dt="Автосохранение недоступно",pt=D.time+3})}function Uo(){o2(),an=void 0,Ka=void 0,ut=!1,at=-1,ot=-1,$t=!1,Eo=!0;for(const[s,o]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])te(s).textContent=o;We=!0,ya.hidden=!1,ya.setAttribute("aria-labelledby","menuTitle"),ya.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${D.armies[D.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1 id="menuTitle">${D.winner<0?zi?"Пауза":"Переправа":D.winner===2?"Ничья":D.winner==D.player?"Победа":"Поражение"}</h1><p id="brief">${D.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(D.time)+" с боя · Выжило "+D.squads.filter(s=>s.team===D.player&&!s.vehicle).flatMap(s=>s.men).filter(s=>s.hp>0).length+(D.supply?" бойцов · Захватов "+D.supply.teams[D.player].captured:" из 10")}</p><p id="mapBrief" hidden></p>${og(D)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${hi?"Без звука":"Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${zi&&D.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${zi?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${zi&&D.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,te("help").onclick=ng,Zp(D,ue,cr,Ss,(s,o)=>{D=s,Xe=D.blocks,To=D.revision,Eu(),gu(),te("cards").replaceChildren(),It=void 0,fu(o.fog),qr=-1,uo=0,ue=o.selected,cr=_c(o.groups),Ss=La(o.reports),zi=!0,Nn=kt=ut=!1,pt=0,te("group").className="",Gt.set(o.x,0,o.z),gn(o.yaw-Hi,o.zoom/en),$p(),ja=D.time+15,uc()});for(let[s,o]of[["side",D.armies[D.player]],["mode",Q0(D)],["level",D.level],["quality",io]])te(s).selectedIndex=o;const n=te("mapSelect");n.value=D.worldId;const e=te("mode"),t=te("lesson");t.value=eg(D);const i=te("brief").textContent;function r(){const s=e.selectedIndex===4;if(n.disabled=s,s&&(n.value="crossing"),rS(),t.hidden=!s,te("level").hidden=s,t.parentElement.hidden=!s,te("level").parentElement.hidden=s,D.winner>=0)return;te("theatre").textContent="РУБЕЖ 1944",zi||(te("menuTitle").textContent=Xt[n.value].name);const o={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};te("brief").textContent=s?o[t.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+Qe(te("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=J0(te("side").selectedIndex,e.selectedIndex,Xt[n.value].allies);a&&(te("brief").textContent+=" "+a);const l=te("mapBrief");if(l.hidden=n.value==="crossing",n.value!=="crossing"){n.value==="valley"&&(te("brief").textContent=te("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода."));const c=Xt[n.value];l.textContent=c.description??(c.id==="valley"?"144 × 144 м · Два моста, центральный брод и шесть деревень.":"192 × 192 м · Три направления наступления и восемь деревень."),Xt[n.value].links&&[2,5].includes(e.selectedIndex)&&(te("brief").textContent="Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника."),Xt[n.value].river||(te("brief").textContent=te("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел"))}}te("side").onchange=te("level").onchange=r,e.onchange=t.onchange=n.onchange=r,r(),te("mute").onclick=()=>{hi=!hi,hi||gf(),Wf({quality:io,muted:hi}),te("mute").textContent=hi?"Без звука":"Звук вкл."},te("quality").onchange=()=>{io=te("quality").selectedIndex,Wf({quality:io,muted:hi}),gl()},te("new").onclick=()=>{gu(),Xe=Vu(e.selectedIndex===4?"crossing":n.value),pt=0,Eu(),To=0,D=sp(Xe,te("side").selectedIndex,te("level").selectedIndex,e.selectedIndex,t.value),ja=15,te("cards").replaceChildren(),It=void 0,fu(),qr=-1,uo=0,ue=[D.player*2],cr=_c(),Ss=La(),zi=!0,Nn=!1,pt=0,kt=ut=!1,te("group").className="",Sm(D.player),uc()},te("resume")&&(te("resume").onclick=uc)}let Ln=innerWidth,Un=innerHeight;function gl(){Ln=innerWidth,Un=innerHeight;const n=io;Xp(ag(n,innerWidth,innerHeight,devicePixelRatio),n),Eo=!0}function Sm(n){Gt.set(0,0,(n?-1:1)*(He(Xe).hub-4)),gn(.27+Math.PI*n-Hi,46/en),$p()}function rS(){zi||(Xe=Vu(te("mode").selectedIndex===4?"crossing":te("mapSelect").value),D=sp(Xe,te("side").selectedIndex,te("level").selectedIndex,te("mode").selectedIndex,te("lesson").value),To=D.revision,Eu(),ue=[D.player*2],Ss=La(),fu(),qr=-1,Sa=0,te("cards").replaceChildren(),Sm(D.player),Eo=!0)}function uc(){ml||(ba=0,Ea=performance.now(),Za=performance.now(),hi||s2(),ya.hidden=!0,We=!1)}function bm(n){at=-1,ot=-1,$t=!1,D.armorCourse?.step===0&&n.id===D.armorCourse.unit&&(D.armorCourse.step=1),D.supplyCourse?.step===3&&n.id===D.supplyCourse.unit&&(D.supplyCourse.step=4),D.recoveryCourse?.step===0&&n.id===D.recoveryCourse.infantry&&(D.recoveryCourse.step=1),D.recoveryCourse?.step===4&&n.id===D.recoveryCourse.armor&&(D.recoveryCourse.step=5),D.transportCourse?.step===0&&n.id===D.transportCourse.infantry&&(D.transportCourse.step=1),D.tutorial===0&&!D.armorCourse&&!D.supplyCourse&&!D.transportCourse&&!D.recoveryCourse&&(D.tutorial=1,D.trainee=n.id),kt=ut=!1,Nn?ue.includes(n.id)&&ue.length>1?ue=ue.filter(e=>e!=n.id):ue.includes(n.id)||ue.push(n.id):ue=[n.id]}const sS=new B;function on(n,e=0){let t=sS.set(n.x,Le(n.x,n.z)+e,n.z).project(qt);return k((t.x+1)*Ln/2,(1-t.y)*Un/2)}let Qn=[],It,xd=0,qr=-1,Sa=0,_d;function oS(){const n=D.side(D.player);D.time>=qr&&(ky(n,Xe,D.revision)&&(xd++,ki.needsUpdate=!0),qr=D.time+.3);const e=D.contacts(D.player),t=rg(Ss,e,n,Xe,D.time);Qn=[...n,...e],ue=[...new Set(ue.map(M=>D.squads[M].carrier??M))].filter(M=>G(D.squads[M]).length),!ue.length&&n.length&&(ue=[n[0].id],kt=ut=!1);for(const[M,S]of Md.entries()){const T=up(D,cr[M]);if(S.hidden=!Nn&&!T.length,S.hidden)continue;const C=(Nn?T.length?"↻ ":"+ ":"")+(M+1);S.textContent!==C&&(S.textContent=C),S.title=(Nn?"Назначить группу ":"Выбрать группу ")+(M+1),S.classList.toggle("active",T.length===ue.length&&T.every(b=>ue.includes(b)))}(D.time>=Sa||_d!==Xe||D.time<Sa-.1)&&(M2(Xe,Qn,D.player,D.supply,D.annihilation,D.shells,t,ue,D.revision,xd),Sa=D.time+.1,_d=Xe);const i=D.armies.map(M=>M===1?"ГЕР":Ta[M]);D.annihilation?Dn(te("score"),"<span>"+i[D.player]+"　"+n.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-D.player]+"　видно "+e.length+"</span>"):D.supply||Dn(te("score"),`<span>${i[D.player]}　${Math.ceil(D.score[D.player])}</span><small>${He(Xe).river?"МОСТ":"УЗЕЛ"}　${D.zone==0?"◇":i[D.zone>0?0:1]+" "+Math.round(Math.abs(D.zone)*100)+"%"}</small><span>${Math.ceil(D.score[1-D.player])}　${i[1-D.player]}</span>`);const r=Qn.filter(M=>M.team!==D.player).flatMap(G);for(let M of n){let S="s"+M.id;if(!te(S)){let P=document.createElement("button");P.id=S,te("cards").append(P),P.onclick=()=>{if(!We){if(ue.includes(M.id)&&!Nn){let U=ie(M);Gt.set(U.x,0,U.z),gn()}bm(M)}}}let T=te(S),C=M.vehicle?[]:G(M).map(P=>$d(P,M.team,r,Xe)),b=C.filter(Boolean).length,E=C.filter(P=>P>=.5).length;T.classList.toggle("active",ue.includes(M.id));const I=String(ue.includes(M.id));if(T.getAttribute("aria-pressed")!==I&&T.setAttribute("aria-pressed",I),M.vehicle){const P=M.vehicle,U=[P.tracks?"Ходовая":"",P.engine?"Мотор":"",P.gun?"Орудие":""].filter(Boolean);T.title=U.length?"Повреждения: "+U.join(", ")+". Требуется ремонт.":"",Dn(T,ro(M)+(P.passenger!=null?" + "+ro(D.squads[P.passenger]):"")+(M.marchContact?" · Бой":"")+" · "+Math.ceil(M.men[0].hp)+"%"+(P.repair?" · Ремонт":P.traffic?" · Уступает":"")+'<i style="background:linear-gradient(90deg,#91caa2 '+M.men[0].hp+'%,#454b47 0)"></i>'+(U.length?'<small class="spirit faults">'+U.join(" · ")+"</small>":""));continue}Dn(T,ro(M)+(M.marchContact?" · Бой":"")+"　"+G(M).length+"/"+M.men.length+"　"+(M.house!=null?M.inside?"В доме":"К дому":M.boarding!=null?"Посадка":M.atGun?X0(D,M):M.mortar?x0(D,M):M.stress>.5?"Подавлен":M.mg?G(M).length<2?"Один":M.retrieval&&M.setup<Lu?"Подбор":M.beltTime>0?"Лента "+Math.ceil(M.beltTime):Iu(M)?"Готов":M.setup>0?"Установка":"Перенос":M.bounding?"Рывок":M.morale<.38?"Дух низок":b?E?"Тяж. "+E+(b>E?" + "+(b-E):""):"Лёгк. "+b:G(M).some(P=>P.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+G(M).reduce((P,U)=>P+U.hp,0)/M.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(M.morale*100)+"%　Опыт "+M.xp+(Ra(M)?" · "+["","I","II"][Ra(M)]:"")+"</small>")}for(let M of[...te("cards").children])n.some(S=>"s"+S.id==M.id)||M.remove();ig(te("cards"),ue);const s=ue.length===1?D.squads[ue[0]]:void 0,o=te("turn");o.classList.toggle("hull",!!s?.vehicle),o.hidden=!s?.vehicle&&(!s?.mg&&!s?.atGun||G(s).length<2||s.boarding!=null||s.house!=null&&!s.inside),(o.hidden||s?.id!==at)&&(at=-1),o.hidden||(o.textContent=at>=0?"Отмена":s?.vehicle?"Корпус":"Сектор"),o.classList.toggle("active",at>=0||s?.vehicle?.facing!=null),Wy(o.hidden?void 0:s,Xe,D.revision,Ln,Un);const a=te("antiTank");if(a.hidden=!s||!tp(D,s),(a.hidden||s?.id!==ot)&&(ot=-1),!a.hidden&&s){const M=Hu[_e(s)],S=Math.ceil((s.nextAntiTank??0)-D.time),T=ot>=0?"Отмена":S>0?`ПТ · ${S} с`:"ПТ";a.textContent!==T&&(a.textContent=T),a.title=M+(D.supply?` · ${Gu} боеп.`:""),a.setAttribute("aria-label",ot>=0?"Отменить противотанковый приказ":a.title)}a.classList.toggle("active",ot>=0);const l=te("stance"),c=te("house");c.hidden=!s||!!s.mortar||!!s.atGun||!!s.vehicle||s.boarding!=null||!s.inside&&s.house==null&&!Bd(D,s),!c.hidden&&s&&(c.textContent=s.inside?"Выйти":s.house!=null?"Отмена":"Занять дом"),l.hidden=s?.house!=null||!s||!!s.vehicle||!!s.mortar||!!s.atGun||s.boarding!=null,!l.hidden&&s&&(l.textContent=["Поза · авто","С колена","Лёжа "+G(s).filter(M=>M.pose>1.8).length+"/"+G(s).length][s.stance],l.classList.toggle("active",s.stance>0));const h=te("bounds");h.hidden=l.hidden||!s||G(s).length<2,!h.hidden&&s&&(h.textContent=s.bounding?"Вместе":s.byRush?"Отменить":"Перебежки",h.classList.toggle("active",s.byRush||s.bounding));const f=s?.vehicle?.kind==="carrier"||s&&!s.mortar&&!s.atGun&&!s.vehicle&&n.some(M=>M.vehicle?.kind==="carrier"&&M.vehicle.passenger==null);te("bomb").hidden=s?.house!=null||!s?.vehicle&&!s?.mortar&&!f||!!s?.vehicle&&s.vehicle.kind!=="carrier"&&Ts(_e(s),s.vehicle.kind);const d=s?.mortar?"Навесной огонь":f?s?.vehicle?.passenger!=null?"Высадить":s?.boarding!=null?"Отмена":"Посадка":"По цели";te("bomb").textContent!==d&&(te("bomb").textContent=d),te("bomb").classList.toggle("ride",!!f&&!s?.vehicle),te("bomb").classList.toggle("active",ut||!!s?.vehicle?.aim||!!s?.mortar?.aim),te("bomb").title=s?.mortar?`${zt.minimum}–${zt.range} м · ${zt.ammo} боеп. за мину · только видимая область`:"",te("repair").hidden=te("reverse").hidden=!s?.vehicle;const p=te("repair"),m=!!s?.vehicle?.repair;if(p.classList.toggle("active",m),s?.vehicle){const M=D.supply&&!m?il(D,D.player,"repair",s):"",S=D.supply?ei.repair.fuel+" топлива":"Без затрат",T=m?"ремонт":M==="Нужна база или связанный сектор"?"К базе":M==="Ремонт не требуется"?"Не нужен":M==="Не хватает топлива"?"Нет топлива":M?"Недоступен":S,C=m?"Прервать ремонт"+(D.supply?". Топливо не возвращается":""):"Ремонт · "+S+". "+(M||"Машина остановится до завершения ремонта");Dn(p,(m?"Прервать":"Ремонт")+"<small>"+T+"</small>"),p.title=C,p.setAttribute("aria-label",C),p.dataset.unavailable=String(!!M)}if(te("reverse").classList.toggle("active",kt&&!!s?.vehicle),te("hint").hidden=!!D.supply||We||D.time>5||Un<450||!!s?.vehicle,te("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",jy(Ln,Un),D.tutorial>=0&&!We){oa(k(Ln/2,80),Ln*.8,64);const M=te("lessonTarget");M.hidden||oa(k(parseFloat(M.style.left),parseFloat(M.style.top)),155,60)}if(Md.some(M=>!M.hidden)){const M=te("squadsBar").getBoundingClientRect();oa(k(M.x+M.width/2,M.y+M.height/2),M.width,M.height)}if(D.shells.some(M=>M.kind==="barrage"))for(const M of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const S=te(M).getBoundingClientRect();S.width&&S.height&&oa(k(S.x+S.width/2,S.y+S.height/2),S.width,S.height)}for(const M of[0,1]){const S=D.shells.find(T=>T.kind==="barrage"&&T.team===M);if(S){const T=on(S.from,.6);t2(M,k(T.x,T.z-32))}}for(const M of Qn)if(M.vehicle){const S=ie(M);Ky(on(S,1.2),Math.min(160,Un*3.1/en))}const _=ue.length===1?D.squads[ue[0]]:void 0,v=_?.team===D.player?fp(_)?.pending:void 0,u=v&&on(v.goal),g=u&&u.x>=65&&u.x<=Ln-65&&u.z>=65&&u.z<=Un-80,x=ot>=0?D.squads[ot]:void 0,y=x&&!rl(D,x);Dn(te("tags"),(Lo.size?[...Qn].sort((M,S)=>+!!S.vehicle-+!!M.vehicle):Qn).map(M=>{const S=Qy(M.id,on(ie(M),M.inside?6.5:M.vehicle?3.3:2.25),!!M.vehicle);if(!S)return"";const T=y&&M.vehicle&&np(D,x,M);return`<div class="tag ${M.team!=D.player?"enemy":ue.includes(M.id)?"sel":""}${T?" antiTankTarget":""}" style="left:${S.x}px;top:${S.z+13}px">${ro(M)}　${M.vehicle?Math.ceil(M.men[0].hp)+"%":G(M).length}</div>`}).join("")+t.map(M=>{const S=on(M,1.5);if(S.x<16||S.x>Ln-16||S.z<64||S.z>Un-58)return"";const T=Math.min(1,(cp-D.time+M.time)/3);return`<div class="memory ${M.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(S.x)}px;top:${Math.round(S.z)}px;opacity:${T.toFixed(1)}"><b>?</b></div>`}).join("")+(v&&g?`<div class="tag pendingOrder" style="left:${u.x}px;top:${u.z}px">${v.caption}</div>`:It&&!v?'<div class="tag" style="left:'+on(It).x+"px;top:"+on(It).z+'px">⌖</div>':""))}let Ka,an;function Sf(n){return ue.length===n.length&&n.every((e,t)=>D.squads[ue[t]]===e)}function aS(){const n=te("slotsPreview");if(!an||We||!Sf(an.squads)||$t||at>=0){an=void 0,Dn(n,"");return}const e=Qn.filter(s=>s.team!==D.player).flatMap(G);n.classList.toggle("multiple",an.squads.length>1);const t=jd(an.squads,an.p,Xe,e,D.squads);if(Dn(n,t?.map(({dest:s,quality:o,squad:a})=>{const l=on(s,.15);return`<i data-unit="${a}" class="${o>=.5?"hard":o?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!t)return"Здесь нельзя построиться";const i=t.filter(s=>s.quality>=.5).length,r=t.filter(s=>s.quality>0&&s.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(t.length-i-r)}let kt=!1,ut=!1,Dt="",pt=0;te("turn").onclick=()=>{We||(ot=-1,$t=ut=kt=!1,at=at<0?ue[0]:-1,pt=0)};function lS(){at=-1,ot=-1,$t=!0,ut=kt=!1}te("antiTank").onclick=()=>{const n=ue.length===1?D.squads[ue[0]]:void 0;if(We||!n)return;if(ot===n.id){ot=-1;return}at=-1,$t=ut=kt=!1,an=void 0;const e=rl(D,n);if(e){Dt=e,pt=D.time+2.5;return}ot=n.id,pt=0};te("bomb").onclick=()=>{at=-1,ot=-1,$t=!1;const n=D.squads[ue[0]];if(!(!n||We)){if(n.mortar){ut=!ut,kt=!1;return}if(!(n.vehicle?.kind==="scout"&&Ts(_e(n),"scout"))){if(!n.vehicle||n.vehicle.kind==="carrier"){ut=kt=!1;const e=D.side(D.player).sort((i,r)=>R(ie(i),ie(n))-R(ie(r),ie(n))),t=n.vehicle?n:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!t)return;if(n.boarding!=null){n.boarding=void 0;for(const i of G(n))i.route=[];Dt="Посадка отменена"}else if(t.vehicle.passenger!=null){const i=t.vehicle.passenger;Dt=zu(D,t),Dt||(ue=[i],Dt="Отряд высажен")}else{const i=n.vehicle?e.find(r=>!r.vehicle&&!r.atGun&&r.boarding==null&&r.house==null):n;Dt=i?Hd(D,t,i)||"К машине · "+ro(i):"Нет свободного отряда"}pt=D.time+2.5;return}ut=!ut,kt=!1}}};te("repair").onclick=()=>{at=-1,ot=-1,$t=!1;const n=D.squads[ue[0]];if(!(We||!n?.vehicle)){if(ut=!1,D.supply&&!n.vehicle.repair){const e=cn(D,D.player,"repair",n);e&&(Dt=e,pt=D.time+2);return}n.marchContact=void 0,pr(n),n.vehicle.facing=void 0,n.vehicle.coverMove=void 0,n.vehicle.aim=void 0,n.vehicle.repair=!n.vehicle.repair,n.men[0].route=[],kt=ut=!1}};te("reverse").onclick=()=>{at=-1,ot=-1,$t=!1,ut=!1,kt=!kt};function Em(n,e,t=!1){const i=t?Qn.filter(r=>r.team!==D.player&&r.vehicle):Qn;return i.find(r=>{let s=pf.get(r.id);return s&&Math.abs(s.x-n)<(r.vehicle?43:25)&&Math.abs(s.z-e)<17})??i.find(r=>[on(ie(r),r.vehicle?3.6:2.6),...G(r).map(s=>on(s,1))].some(s=>R(k(n,e),s)<22))}function Tm(n,e){if(an){const{squads:o,p:a}=an;!We&&Sf(o)&&jd(o,a,Xe,[],D.squads)&&(Hf(o,a,Xe,D.squads),It=a,pt=0);return}if(We)return;if(at>=0){const o=D.squads[at];if(at=-1,ot=-1,o.vehicle){a0(o,Sn(n,e))?(bl(D,o.id,"hull",Sn(n,e)),It=void 0,Dt="Разворот корпуса"):Dt="Укажите точку дальше от машины",pt=D.time+1.5;return}if(o.atGun?ku(o,Sn(n,e)):Pa(o,Sn(n,e))){o.marchContact=void 0,vn(o);for(const a of G(o))a.route=[];o.goal=ie(o),o.target=-1,It=void 0}else Dt=o.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",pt=D.time+2;return}if($t){const o=Sn(n,e);at=-1,ot=-1,$t=!1,Dt=cn(D,D.player,"barrage",void 0,k(o.x,o.z))||"Батарея открывает огонь",pt=D.time+2;return}if(ut&&ue.length===1&&(D.squads[ue[0]].vehicle||D.squads[ue[0]].mortar)){const o=D.squads[ue[0]];if(ut=!1,o.mortar){Dt=vc(D,o,Sn(n,e))||"Миномёт: огонь по области · Стоп для прекращения",It=o.mortar.aim,pt=D.time+3;return}s0(o,Sn(n,e),Xe)?(It=o.vehicle.aim,bl(D,o.id,"fire",Sn(n,e))):(Dt="Цель вне допустимой дальности",pt=D.time+2);return}const t=Em(n,e,ot>=0);if(ot>=0){const o=D.squads[ot],a=t&&D.squads[t.id],l=ip(D,o,a);l||(ot=-1),Dt=l||`${Hu[_e(o)]} · ${a?.vehicle?.engine?"двигатель повреждён":"машина поражена"}`,pt=D.time+2.5;return}if(t?.team===D.player){bm(t);return}let i=Sn(n,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>He(Xe).bound)return;if(!t&&ue.length===1){const o=D.squads[ue[0]],a=Xe.find(l=>l.kind==="house"&&l.hp>0&&Si(i,l));if(a&&!o.vehicle&&o.house==null){Dt=Uu(D,o,a)||"К боковому входу",It=o.goal,pt=D.time+2;return}}const r=ue.map(o=>D.squads[o]);if(!t&&D.tutorial<0&&r.length>1&&r.some(o=>o.vehicle)){It=k(i.x,i.z);const o=lp(r,It,Xe,D.squads);kt=ut=!1,o?(Dt="Машинам тесно. Выберите другую точку",pt=D.time+2.5):pt=0;return}if(!t&&D.tutorial<0&&Nu(r)){It=k(i.x,i.z),Hf(r,It,Xe,D.squads),kt=ut=!1,pt=0;return}const s=D.tutorial<0?Ao(r,D.squads):[];for(let[o,a]of ue.entries()){let l=D.squads[a];if(t){if(l.atGun){Dt=W0(D,l,D.squads[t.id])||"ПТ-пушка: приоритетная цель",pt=D.time+2;continue}if(l.mortar){Dt=vc(D,l,ie(t))||"Миномёт: огонь по области",pt=D.time+2;continue}if(l.marchContact=void 0,l.vehicle&&(pr(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),vn(l),l.target=t.id,l.mg&&!t.vehicle&&G(l).length>=2){const c=mr(l),h=G(t).find(f=>R(c,f)<nl.range&&ct(c,f,Xe));if(h&&Pa(l,h)){G(l).forEach(f=>f.route=[]),l.goal=ie(l);continue}}R(ie(l),ie(t))<(l.vehicle?Qe(_e(l),l.vehicle.kind).range-.5:t.vehicle?8:16)?G(l).forEach(c=>c.route=[]):(ht(l,ie(t),Xe,!1,s),l.target=t.id)}else{if(D.tutorial<=1&&D.tutorial>=0&&!D.armorCourse&&!D.supplyCourse&&!D.transportCourse&&!D.recoveryCourse){const c=D.player?-1:1;l.byRush&&R(i,k(-6*c,6*c))<3.8?(D.tutorial=1,D.lesson=2,D.trainee=l.id):D.tutorial=2}pt=0,It=k(i.x,i.z),ht(l,k(i.x+3*o,i.z),Xe,l.byRush,s),l.vehicle&&(l.vehicle.reverse=kt,kt&&bl(D,l.id,"reverse",i))}}kt=ut=!1}iS(Tm,(n,e)=>{if(an){if(We||!Sf(an.squads)||$t||ot>=0||at>=0)return!1;const i=Sn(n,e);return an.p=k(i.x,i.z),!0}if(We||ue.length!==1||!D.squads[ue[0]]?.vehicle&&!D.squads[ue[0]]?.mortar&&!D.squads[ue[0]]?.atGun||!ut&&at!==ue[0])return!1;const t=Sn(n,e);return Ka=k(t.x,t.z),!0},()=>{Ka=void 0,an=void 0},(n,e)=>{const t=ue.map(r=>D.squads[r]);if(We||D.tutorial>=0||$t||ot>=0||at>=0||!Nu(t)||Em(n,e))return!1;const i=Sn(n,e);return Xe.some(r=>r.hp>0&&r.kind==="house"&&Si(i,r))?!1:(an={squads:t,p:k(i.x,i.z)},!0)});te("house").onclick=()=>{at=-1,ot=-1;const n=D.squads[ue[0]];if(We||!n||n.vehicle||ue.length!==1)return;if(n.house!=null){As(n,Xe);return}const e=Bd(D,n);e&&(Dt=Uu(D,n,e)||"К боковому входу",pt=D.time+2,It=n.goal)};te("bounds").onclick=()=>{const n=D.squads[ue[0]];if(!(We||!n||n.vehicle||ue.length!==1)){if(at=-1,ot=-1,$t=!1,n.bounding){vn(n);return}n.byRush=!n.byRush,n.marchContact&&(n.marchContact.rush=n.byRush,n.marchContact.bounds=n.byRush),n.byRush||(pt=0),n.byRush&&D.tutorial<0&&(Dt="Укажите цель перебежек",pt=D.time+2)}};te("stance").onclick=()=>{at=-1,ot=-1;const n=D.squads[ue[0]];We||!n||n.vehicle||ue.length!==1||(n.stance=(n.stance+1)%3)};function wm(n,e){if(We||D.winner>=0)return;const t=up(D,e?ue:cr[n]);if(t.length){if(e)cr[n]=t,Dt="Группа "+(n+1)+" сохранена",pt=D.time+2;else{if(t.length===ue.length&&t.every(i=>ue.includes(i))){const i=t.map(r=>ie(D.squads[r]));Gt.set(i.reduce((r,s)=>r+s.x,0)/t.length,0,i.reduce((r,s)=>r+s.z,0)/t.length),gn()}ue=t,pt=0}at=-1,ot=-1,$t=kt=ut=Nn=!1,te("group").classList.remove("active")}}const Md=cr.map((n,e)=>{const t=document.createElement("button");return t.id="squadKey"+(e+1),t.hidden=!0,t.onclick=()=>wm(e,Nn),te("squadsBar").append(t),t});addEventListener("keydown",n=>{We||n.repeat||n.altKey||n.metaKey||n.shiftKey||!/^[123]$/.test(n.key)||(n.preventDefault(),wm(Number(n.key)-1,n.ctrlKey))});te("group").onclick=()=>{at=-1,ot=-1,$t=!1,We||(Nn=!Nn,kt=ut=!1,Dt="Выберите отряды и номер · ↻ заменить",pt=Nn?D.time+4:0,te("group").classList.toggle("active",Nn))};te("stop").onclick=()=>{if(an){an=void 0;return}if($t||ut||at>=0||ot>=0){ut=!1,at=-1,ot=-1,$t=!1;return}if(!We)for(let n of ue){It=void 0,D.squads[n].inside||As(D.squads[n],Xe),D.squads[n].retrieval&&ai(D.squads[n]),kd(D.squads[n]),D.squads[n].atGun&&(D.squads[n].atGun.setup=0),D.squads[n].marchContact=void 0,vn(D.squads[n]),D.squads[n].boarding=void 0,D.squads[n].target=-1,ut=kt=!1;const e=D.squads[n].vehicle;e&&(pr(D.squads[n]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),G(D.squads[n]).forEach(t=>t.route=[])}};te("back").onclick=()=>{if(We)return;at=-1,ot=-1,$t=ut=kt=!1,an=void 0,pt=0;const n=ue.map(t=>D.squads[t]),e=(D.player?-1:1)*(He(Xe).base-5);if(D.tutorial<0&&n.length>1&&n.some(t=>t.vehicle)){It=k(0,e),lp(n,It,Xe,D.squads,!0)&&(Dt="Часть техники ждёт свободного места",pt=D.time+2.5);return}for(const t of n)ht(t,k(t.id%2*4,e),Xe),t.forceMarch=!0};te("pause").onclick=()=>{We||Uo()};function bf(){We||(xf([],!0,[],[],D.time),yf(),Uo())}document.addEventListener("visibilitychange",()=>{document.hidden&&bf()});document.addEventListener("freeze",bf);window.addEventListener("pagehide",bf);St.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),ml=!0,We||(yf(),Uo()),xf([],!0,[],[],D.time)});St.domElement.addEventListener("webglcontextrestored",()=>{ml=!1,Do(),ki.needsUpdate=!0,qr=-1,gl()});onresize=gl;gl();Uo();hi||gf();let Za=performance.now(),uo=0,ba=0,Ea=Za,fc;function ui(n){const e=n?te(n):void 0;e!==fc&&(fc?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),fc=e,n?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function cS(){const n=te("lessonTarget");n.hidden=!0;const e=te("hint");if(e.classList.toggle("practice",D.tutorial>=0),te("hqLesson").hidden=!0,(We||!D.supplyCourse&&!D.transportCourse&&!D.recoveryCourse)&&ui(),We||D.tutorial<0)return;e.hidden=!1;const t=D.squads[ue[0]],i=D.player?-1:1,r=D.recoveryCourse;if(r){const l=r,c=D.squads[l.infantry],h=D.squads[l.armor],f=te("hq");if(l.step<9&&(!c.men.some(m=>m.hp>0)||!G(h).length)){ui(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const d=l.step<=3?c:h,p=ue.length===1&&t?.id===d.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Нажмите «Ремонт». Будет списано 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(h.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(f.hidden=!0),l.step===0||l.step===4||l.step<9&&!p){f.hidden=!0,ui("s"+d.id),l.step>0&&l.step!==4&&(e.textContent=d===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(ui(l.step===3?f.hidden?"openHQ":"buy-replace":l.step===7?"repair":void 0),l.step===3&&!f.hidden&&(te("hqLesson").hidden=!1,te("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&f.hidden){const m=Ia(D,l.step===1?"infantry":"armor"),_=on(m,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="К складу",n.style.left=Math.max(70,Math.min(Ln-90,_.x))+"px",n.style.top=Math.max(119,Math.min(Un-184,_.z))+"px",n.onclick=()=>{We||ue.length!==1||ue[0]!==d.id||(ht(d,m,Xe),It=m,Gt.set(m.x,0,m.z+4*i),gn())}}return}const s=D.transportCourse;if(s){const l=D.squads[s.infantry],c=D.squads[s.carrier];if(!l.men.some(d=>d.hp>0)||!G(c).length){ui(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(s.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const d=ue.length===1&&t?.id===c.id;ui(d?"bomb":"s"+c.id),e.textContent=d?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const h=s.step<=2?l:c,f=ue.length===1&&t?.id===h.id;if(ui(s.step===0||!f&&s.step<6?"s"+h.id:s.step===1||s.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][s.step],s.step>0&&s.step<6&&!f){e.textContent=h===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(s.step===3&&f){const d=Od(D),p=on(d);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Позиция",n.style.left=Math.max(70,Math.min(Ln-90,p.x))+"px",n.style.top=Math.max(119,Math.min(Un-184,p.z))+"px",n.onclick=()=>{We||ue.length!==1||ue[0]!==c.id||(ht(c,d,Xe),It=d,Gt.set(d.x,0,d.z+4*i),gn())}}return}const o=D.supplyCourse;if(o){const l=o,c=te("hq");if(l.step===0&&!c.hidden&&(l.step=1),ui(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const h=te("hqLesson");h.hidden=!1,h.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!G(D.squads[l.unit]).length){ui(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const h=D.squads[l.unit];if(!h||!G(h).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(ue.length!==1||t?.id!==l.unit)ui("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const f=D.supply.nodes[3],d=on(f,.6);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent="Мост",n.style.left=Math.max(70,Math.min(Ln-90,d.x))+"px",n.style.top=Math.max(119,Math.min(Un-184,d.z))+"px",n.onclick=()=>{We||ue.length!==1||ue[0]!==l.unit||(ht(h,f,Xe),It=f,Gt.set(f.x,0,f.z+4*i),gn())}}}return}const a=D.armorCourse;if(a&&a.step<7){if(D.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||ue.length!==1||t?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&at===a.unit?"hull":a.step===3&&kt?"reverse":a.step===5&&ut?"fire":void 0;if(c){const h=oo(D,c),f=on(h);n.hidden=!1,n.classList.remove("wallTarget"),n.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",n.style.left=Math.max(70,Math.min(Ln-90,f.x))+"px",n.style.top=Math.max(119,Math.min(Un-184,f.z))+"px",n.onclick=()=>{if(We||ue.length!==1||ue[0]!==a.unit)return;const d=on(h);Tm(d.x,d.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(D.tutorial===1&&t){if(t.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(ue.length!==1||G(t).length<2)e.textContent="Выберите один полный отряд";else{const l=k(-6*i,6*i);t.id!==D.trainee&&(D.trainee=t.id,D.lesson=0),D.lesson===0&&t.stance===1&&(D.lesson=1),D.lesson===2&&R(ie(t),l)<2.7&&!t.bounding&&(D.lesson=3);const c=D.lesson===3?4:D.lesson===2?3:t.byRush?2:D.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],D.lesson===2&&!t.bounding&&R(ie(t),l)>=2.7&&(D.lesson=1),c===2||c===4){const h=c===2?l:k(0,0),f=on(h,.6);n.hidden=!1,n.classList.toggle("wallTarget",c===2),n.textContent=c===2?"Стена":"Мост",n.style.left=Math.max(50,Math.min(Ln-76,f.x+(c===2?84:0)))+"px",n.style.top=Math.max(119,Math.min(Un-184,f.z))+"px",n.onclick=()=>{We||(ht(t,h,Xe,c===2),It=h,c===2?D.lesson=2:D.tutorial=2,Gt.set(h.x,0,h.z+4*i),gn())}}}return}e.textContent=D.tutorial===0?"1 / 6　Выберите карточку стрелков":D.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const Pr=new URLSearchParams(location.search).has("profile"),Tu=[];Pr&&Object.assign(window,{frameCosts:Tu});let yd=!0,Sd=!1;function wu(n){if(ml||We&&!Eo&&!Sd&&!Hy()){requestAnimationFrame(wu);return}const e=Pr?performance.now():0;for(Eo=!1,We||(uo+=Math.max(0,Math.min(.5,(n-Za)/1e3))),Za=n;uo>=.05;)D.step(),uo-=.05;!We&&D.time>=ja&&(ja=D.time+15,yf()),D.winner>=0&&!We&&Uo(),It&&!ue.some(d=>D.squads[d].vehicle?.aim||D.squads[d].mortar?.aim||D.squads[d].vehicle?.traffic||D.squads[d].marchContact||G(D.squads[d]).some(p=>p.route.length))&&(It=void 0);const t=Pr?performance.now():0;let i=-1;D.revision!==To&&(Do(bu(Xe)),To=D.revision,Pr&&(i=performance.now()-t),qr=-1),f2(D.craters),oS(),v2(D,ue,on,We),cS();const r=sg(!We&&ue.length===1&&(ut||at===ue[0])?D.squads[ue[0]]:void 0,ut,Ka,Xe,on,D),s=aS();te("hint").classList.toggle("direction",at>=0||ot>=0||ut||!!s),!We&&at>=0?(te("hint").hidden=!1,te("hint").textContent=D.squads[at].vehicle?"Укажите направление лобовой брони":D.squads[at].atGun?`Сектор ПТ-пушки · 90° / ${gr[_e(D.squads[at])].range} м`:"Коснитесь карты для поворота · 90° / 23 м"):!We&&ot>=0?(te("hint").hidden=!1,te("hint").textContent=D.time<pt?Dt:`${Hu[_e(D.squads[ot])]} · выберите машину в пределах ${Qd} м`):!We&&($t||ut||D.time<pt)&&(te("hint").hidden=!1,te("hint").textContent=$t?"Укажите видимую точку · Стоп для отмены":ut?D.squads[ue[0]]?.mortar?`Видимая область · ${zt.minimum}–${zt.range} м · ${zt.ammo} боеп. за мину`:"Ведите прицел · 3–"+Qe(D.squads[ue[0]]?.army??D.armies[D.player],D.squads[ue[0]]?.vehicle?.kind).range+" м":Dt),r&&(te("hint").textContent=r),s&&(te("hint").hidden=!1,te("hint").textContent=s);const o=Pr?performance.now():0,a=D.side(D.player),l=D.squads.filter(d=>d.vehicle&&!G(d).length&&(d.team===D.player||oi(d.men[0],a,Xe))),c=l.length?[...Qn,...l]:Qn;tS(c,ue),xf(D.shots.filter(d=>oi(d.from,a,Xe)),hi||We,D.shells.filter(d=>d.kind==="barrage"||oi(d.from,a,Xe)),c,D.time);const h=Pr?performance.now():0,f=Vy();Sd=f,yd&&(yd=!1,window.dispatchEvent(new Event("game-ready"))),Pr&&!We&&Tu.length<1e3&&Tu.push([t-e,o-t,h-o,performance.now()-h,i,D.time,n,Number(f),Number(hu)]),ba++,n-Ea>=1500&&(te("fps").textContent=(ba*1e3/(n-Ea)).toFixed(1)+" кадр/с",ba=0,Ea=n),requestAnimationFrame(wu)}requestAnimationFrame(wu);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(n=>console.warn("Автономная загрузка",n));
